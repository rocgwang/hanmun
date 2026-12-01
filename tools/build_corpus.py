"""Build a compact corpus JSON from Kanripo repos for the allusion detector.

corpus.js와 함께 원천 기록(--manifest)을 남긴다: 저장소마다 쓴 Kanripo 커밋과
생성물의 SHA-256. 같은 커밋으로 다시 만들면 corpus.js가 바이트 단위로 같아야 한다.
"""
import argparse, datetime, glob, hashlib, json, os, re, subprocess, sys

ap = argparse.ArgumentParser(description='Kanripo 저장소에서 corpus.js를 만든다')
ap.add_argument('--src', default='kanripo', help='kanripo/KRxxxx 저장소를 kr_KRxxxx 이름으로 clone해 둔 폴더')
ap.add_argument('--out', default='corpus.js')
ap.add_argument('--manifest', default='tools/corpus_sources.json', help='원천 커밋과 체크섬 기록(빈 문자열이면 쓰지 않음)')
ARGS = ap.parse_args()
DL = ARGS.src

BOOKS = [
    # id, display name, group
    ('KR1h0004', '論語', '經'),
    ('KR1h0001', '孟子', '經'),
    ('KR1d0052', '禮記', '經'),
    ('KR1d0001', '周禮', '經'),
    ('KR1b0001', '尚書', '經'),
    ('KR1c0001', '詩經(毛詩)', '經'),
    ('KR1a0001', '周易', '經'),
    ('KR1e0001', '春秋左傳', '經'),
    ('KR2a0001', '史記', '史'),
    ('KR5c0126', '莊子', '子'),
    ('KR5c0045', '老子(道德真經)', '子'),
    ('KR4a0001', '楚辭', '集'),
    ('KR4h0001', '文選', '集'),
]

TAG = re.compile(r'<[^>]*>')
PAREN = re.compile(r'\([^)]*\)')  # inline commentary in Kanripo
ENT = re.compile(r'&[A-Za-z0-9]+;')


def clean_line(l):
    l = TAG.sub('', l)
    l = ENT.sub('', l)
    l = PAREN.sub('', l)
    l = l.replace('¶', '').replace('　', '').strip()
    l = re.sub(r'[A-Za-z0-9.]+', '', l)  # TLS numbering / markers
    return l


def heading_text(l):
    h = re.sub(r'^\*+\s*', '', l)
    h = re.sub(r'^[0-9.]+\s*', '', h)
    h = h.replace('《', '').replace('》', '').replace('　', ' ').strip()
    return h


def parse_book(bid, name):
    files = sorted(glob.glob(f'{DL}/kr_{bid}/*.txt'))
    sections = []
    cur_title, buf = None, []

    def flush():
        txt = ''.join(buf).strip()
        if txt:
            sections.append({'s': cur_title or '', 't': txt})

    for f in files:
        juan = re.search(r'_(\d+)\.txt$', f).group(1)
        file_has_heading = False
        for raw in open(f, encoding='utf-8'):
            raw = raw.rstrip('\n')
            if raw.startswith('#'):
                continue
            if '|' in raw:
                continue
            m = re.match(r'^[0-9]+(?:\.[0-9]+)+\s*《([^》]+)》\s*$', raw.replace('¶','').strip())
            if m:
                flush(); buf = []
                cur_title = m.group(1)
                file_has_heading = True
                continue
            if raw.startswith('*'):
                flush(); buf = []
                cur_title = heading_text(raw)
                file_has_heading = True
                continue
            l = clean_line(raw)
            if not l:
                continue
            buf.append(l)
        if not file_has_heading:
            # books without ** headings: split per juan
            flush(); buf = []
            cur_title = f'卷{int(juan)}'
    flush()
    return sections


def slice_between(text, start, end):
    i = text.find(start)
    j = text.find(end, i + len(start)) if end else -1
    if i < 0:
        raise SystemExit(f'marker not found: {start}')
    return text[i: j if j > 0 else None]


def raw_join(path):
    out = []
    for raw in open(path, encoding='utf-8'):
        if raw.startswith('#'):
            continue
        out.append(clean_line(raw.rstrip('\n')))
    return ''.join(out)


def repo_commit(bid):
    """clone해 둔 저장소의 HEAD 커밋과 날짜. git 저장소가 아니면 None."""
    try:
        out = subprocess.run(['git', '-C', f'{DL}/kr_{bid}', 'log', '-1', '--format=%H %cs'],
                             capture_output=True, text=True, check=True).stdout.split()
        return {'commit': out[0], 'date': out[1]}
    except (OSError, subprocess.CalledProcessError, IndexError):
        return None


EXTRA = [('KR4d0079', '蘇軾 文集(赤壁賦)', '集'), ('KR6r0137', '弘明集', '子')]


def main():
    docs = []
    for bid, name, grp in BOOKS:
        secs = parse_book(bid, name)
        n = sum(len(s['t']) for s in secs)
        print(bid, name, len(secs), n, file=sys.stderr)
        docs.append({'b': name, 'g': grp, 'sec': secs})

    # 蘇軾 赤壁賦 (前·後) only
    t = raw_join(f'{DL}/kr_KR4d0079/KR4d0079_001.txt')
    chibi = slice_between(t, '壬戍之秋', '灔澦堆賦')
    # drop the trailing heading text if present
    print('赤壁賦', len(chibi), file=sys.stderr)
    docs.append({'b': '蘇軾 文集(赤壁賦)', 'g': '集', 'sec': [{'s': '前赤壁賦·後赤壁賦', 't': chibi}]})

    # 弘明集 卷1 (牟子理惑論 수록)
    t = raw_join(f'{DL}/kr_KR6r0137/KR6r0137_001.txt')
    print('弘明集1', len(t), file=sys.stderr)
    docs.append({'b': '弘明集', 'g': '子', 'sec': [{'s': '卷1 (牟子理惑論 등)', 't': t}]})

    data = json.dumps(docs, ensure_ascii=False, separators=(',', ':'))
    with open(ARGS.out, 'w', encoding='utf-8') as fp:
        # .js면 <script>로 읽히게 감싼다(file://로 열어도 동작)
        fp.write('window.CORPUS=' + data + ';\n' if ARGS.out.endswith('.js') else data)
    total = sum(len(s['t']) for d in docs for s in d['sec'])
    print('TOTAL chars', total, file=sys.stderr)

    with open(ARGS.out, 'rb') as fp:
        sha = hashlib.sha256(fp.read()).hexdigest()
    print('SHA-256', sha, file=sys.stderr)
    if ARGS.manifest:
        sources = []
        for bid, name, grp in BOOKS + EXTRA:
            r = {'id': bid, 'book': name, 'url': f'https://github.com/kanripo/{bid}'}
            r.update(repo_commit(bid) or {'commit': None, 'date': None})
            sources.append(r)
        man = {'output': os.path.basename(ARGS.out), 'sha256': sha, 'chars': total,
               'built': datetime.date.today().isoformat(), 'sources': sources}
        with open(ARGS.manifest, 'w', encoding='utf-8') as fp:
            json.dump(man, fp, ensure_ascii=False, indent=1)
            fp.write('\n')
        missing = [r['id'] for r in sources if not r['commit']]
        if missing:
            print('커밋을 알 수 없는 저장소(git clone이 아님):', ' '.join(missing), file=sys.stderr)


if __name__ == '__main__':
    main()
