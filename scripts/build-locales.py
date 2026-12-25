"""Compile local English/Dutch/Spanish copy without network translation.

New presentation messages must be reviewed in locale-overrides.json before release.
The checked-in dictionaries retain the reviewed exercise instructions.
"""
import json, subprocess
from pathlib import Path
languages=['nl','es']
messages=json.loads(Path('scripts/messages.en.json').read_text())
manual=json.loads(Path('scripts/locale-overrides.json').read_text())
raw=Path('dist/locales.js').read_text()
existing=json.loads(raw.split('globalThis.DAILY_REPS_TRANSLATIONS=',1)[1].strip().rstrip(';'))
terms=json.loads(Path('scripts/fitness-terms.en.json').read_text())
packs={}
for lang in languages:
 pack=existing[lang]
 for label in terms['names']+terms['equipment']:pack.setdefault(label,label)
 for label in terms.get('families',[]):pack[label]=label
 pack.update(manual[lang])
 missing=[key for key in messages if not pack.get(key)]
 if missing:raise SystemExit(f'Missing reviewed {lang} messages: {missing}')
 packs[lang]={key:value for key,value in pack.items() if key in messages or key in manual[lang] or key.startswith('__')}
Path('dist/locales.js').write_text('// Static translations. Reviewed overrides are applied at build time.\nglobalThis.DAILY_REPS_TRANSLATIONS='+json.dumps(packs,ensure_ascii=False,separators=(',',':'))+';\n')
subprocess.run(['node','scripts/split-locales.cjs'],check=True)
print('Compiled reviewed language packs:', ', '.join(languages))
