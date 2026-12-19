"""Read the curriculum export on stdin and the grader CSV from argv[1]."""
import csv
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path

root = Path(__file__).parent
levels = defaultdict(Counter)
seen = set()
lessons = defaultdict(set)
issues = []
locations = {}

def flag(row, code):
    issues.append((*row[1:6], code))

for line in sys.stdin:
    row = json.loads(line)
    kind, lang, level, slug, pos, uid = row[:6]
    group = lang, level
    counts = levels[group]
    counts[kind] += 1
    if kind == 'exercise':
        locations[uid] = row[:6]
        lessons[group].add(slug)
        typ, prompt, content = row[6:9]
        if ('placement' in slug and typ == 'fill_blank' and content.get('sentence_template')
                and not (content.get('question') or content.get('sentence') or '___' in prompt)):
            flag(row, 'placement_template')
        continue
    if not uid or not all(str(x or '').strip() for x in row[6:9]):
        flag(row, 'missing_field')
    if kind == 'grammar':
        for example in row[8] or []:
            counts['examples'] += 1
            if not all((example.get(k) or '').strip() for k in ('jp', 'id', 'reading')):
                flag(row, 'incomplete_example')
    if kind == 'card':
        pair = lang, row[6], row[7]
        if pair in seen:
            counts['repeated_card'] += 1
            flag(row, 'repeated_card')
        seen.add(pair)

with open(sys.argv[1], encoding='utf8') as f:
    for result in csv.DictReader(f):
        flag(locations[result['id']], result['check'])

for lang, level, *_, code in issues:
    if code != 'repeated_card':
        levels[lang, level][code] += 1
with (root/'findings.csv').open('w', newline='', encoding='utf8') as f:
    writer = csv.writer(f, lineterminator='\n')
    writer.writerow(['language','level','slug_or_code','position','id','check'])
    writer.writerows(sorted(issues))
with (root/'levels.csv').open('w', newline='', encoding='utf8') as f:
    fields = ['exercise','grammar','examples','card'] + sorted(set(x[-1] for x in issues))
    writer = csv.writer(f, lineterminator='\n')
    writer.writerow(['language','level','lessons',*fields])
    for group, counts in levels.items():
        writer.writerow([*group, len(lessons[group]), *(counts[k] for k in fields)])
print(len(levels), 'levels', len(locations), 'exercises', Counter(x[-1] for x in issues))
