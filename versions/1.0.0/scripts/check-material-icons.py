#!/usr/bin/env python3
"""Reject text ligatures and missing glyph classes in migrated application sources."""
import argparse
import re
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--opac', type=Path, help='Optional OPAC checkout to inspect')
args = parser.parse_args()
version = Path(__file__).resolve().parents[1]
scss = (version / 'src/common/scss/_components/_material-icons.scss').read_text()
classes = {'scielo-icon-' + name for name in re.findall(r'^    "([a-z0-9-]+)":', scss, re.M)}
classes.update({'scielo-icon-status-active', 'scielo-icon-status-inactive'})
pattern = re.compile(r'<(?P<tag>[a-z]+)\b(?P<attrs>[^>]*\bclass=["\'][^"\']*\bmaterial-icons(?:-outlined)?\b[^"\']*["\'][^>]*)>(?P<body>.*?)</(?P=tag)>', re.S)
roots = [version / 'src', version / 'examples', version / 'stories']
if args.opac:
    roots.append(args.opac / 'opac/webapp/templates')
errors = []
count = 0
for root in roots:
    for path in root.rglob('*'):
        if path.suffix not in {'.html', '.js'}:
            continue
        for match in pattern.finditer(path.read_text()):
            count += 1
            location = '{}:{}'.format(path, path.read_text().count('\n', 0, match.start()) + 1)
            used = set(re.findall(r'\bscielo-icon-[a-z0-9-]+', match['attrs']))
            if match['body'].strip():
                errors.append(location + ': text ligature remains')
            if not used or used - classes:
                errors.append(location + ': missing or unknown icon class ' + str(used - classes))
if errors:
    raise SystemExit('\n'.join(errors))
print('PASS: {} icon elements have empty content and known classes ({} glyph classes).'.format(count, len(classes) - 2))
