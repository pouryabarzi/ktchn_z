from pathlib import Path
import re
root = Path('.')
html_files = list(root.glob('*.html'))
errors = []
pattern = re.compile(r'href=["\']([^"\']+)["\']')
for f in html_files:
    text = f.read_text(encoding='utf-8')
    for m in pattern.finditer(text):
        href = m.group(1)
        if href.startswith(('http://', 'https://', '#', 'mailto:', 'javascript:')):
            continue
        target = Path(href.split('#', 1)[0].split('?', 1)[0])
        if not (f.parent / target).exists():
            errors.append((str(f), href))
print('checked', len(html_files), 'html files')
if errors:
    print('BROKEN LINKS:')
    for f, href in errors:
        print(f, '->', href)
else:
    print('No broken relative href targets found.')
