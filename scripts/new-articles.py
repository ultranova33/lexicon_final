"""Turn a compact draft file into article files.  python scripts/new-articles.py drafts.txt

Draft format, one block per article:
=== slug | category
T: headline          H: hook        B: daily byte      N: next stop      E: you can now explain
L: link title | url  (further reading)
G: term | meaning
P: prediction question | option | option | option | answer index | why
Q: quiz question | option | option | option | answer index | why   (twice)
---
markdown body with {{predict}}
"""
import json
import os
import sys

topics = {t['slug']: t for t in json.load(open('content/topics.json', encoding='utf-8'))['topics']}


def question(line):
    parts = [p.strip() for p in line.split('|')]
    return {"q": parts[0], "options": parts[1:4], "answer": int(parts[4]), "why": parts[5]}


made = 0
for block in open(sys.argv[1], encoding='utf-8').read().split('\n=== '):
    block = block.removeprefix('=== ').strip()
    if not block:
        continue
    head, body = block.split('\n---\n', 1)
    lines = head.split('\n')
    slug, category = [p.strip() for p in lines[0].split('|')]
    fields, links, glossary, quiz, predict = {}, [], [], [], None
    for line in lines[1:]:
        key, value = line[0], line[3:].strip()
        if key == 'L':
            title, url = [p.strip() for p in value.split('|')]
            links.append({"title": title, "url": url})
        elif key == 'G':
            term, meaning = [p.strip() for p in value.split('|')]
            glossary.append({"term": term, "def": meaning})
        elif key == 'P':
            predict = question(value)
        elif key == 'Q':
            quiz.append(question(value))
        else:
            fields[key] = value
    t = topics[slug]
    meta = {"title": fields['T'], "topic": t['title'], "slug": slug, "track": t['track'], "order": t['order'], "level": t['level'],
            "category": category, "minutes": 3, "hook": fields['H'], "byte": fields['B'], "teaser": fields['N'], "explain": fields['E'],
            "sources": links, "sourced": False, "glossary": glossary, "quiz": quiz, "prerequisites": [],
            "blocks": [{"type": "predict", "data": predict}], "checked": False}
    os.makedirs(f"content/{t['track']}", exist_ok=True)
    with open(f"content/{t['track']}/{slug}.md", 'w', encoding='utf-8', newline='\n') as f:
        f.write('---\n' + json.dumps(meta, indent=1, ensure_ascii=False) + '\n---\n\n' + body.strip() + '\n')
    made += 1
print(made, 'articles written')
