from pathlib import Path
import json

STATS = ['strength', 'intelligence', 'speed', 'endurance',
         'rank', 'courage', 'firepower', 'skill']

paths = sorted(Path('characters').glob('*/*/manifest.json'))
print(len(paths))

characters = []

for path in paths:
    with open(path, encoding='utf-8') as f:
        character = json.load(f)
        characters.append(character)
    for stat in STATS:
        value = character['specs'].get(stat)
        if not (type(value) is int and 1 <= value <= 10):
            raise ValueError(f"{character['character']}: {stat} is {value}")

print(len(characters))

for character in characters:
    if character['specs']['rank'] == 9:
        print(character['character'])

with open('index.json', 'w', encoding='utf-8') as f:
    json.dump(characters, f, indent=2, ensure_ascii=False)