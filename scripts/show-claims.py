"""Prints articles compactly for a checking pass: python scripts/show-claims.py content/<track>/<slug>.md ..."""
import json, sys, re
for p in sys.argv[1:]:
    _, m, b = open(p, encoding='utf-8').read().split('---\n', 2)
    m = json.loads(m)
    b = re.sub(r'\n{2,}', '\n', b.replace('==', '').replace('**', '').replace('{{predict}}', ''))
    print(f"### {m['slug']}\nHOOK {m['hook']}\nBYTE {m['byte']}\n{b.strip()}")
    for q in [x['data'] for x in m['blocks']] + m['quiz']:
        print(f"Q {q['q']} -> {q['options'][q['answer']]} | not: {' / '.join(o for i, o in enumerate(q['options']) if i != q['answer'])} | {q['why']}")
