# AUNTIE MK II

An interactive database of G1 Transformers, covering 1984 and 1985.

**[Open the site](https://csmtf.github.io/auntie/)**

Currently has 73 characters, each with their tech specs, bios, box art and, when available, TFU art. You can search by name, filter by faction, year, subgroup, function, alt mode and stats, and sort by any stat.

1986, 1987 and 1988 are planned.

## How it is organized

| | |
|---|---|
| `index.html` | The roster, with search and filters |
| `character.html` | One page that shows any character |
| `sounds.js` | The sound effects, made by the browser |
| `characters/` | A folder for each character, with a manifest and bios |
| `art/` | Web copies of the art |
| `index.json` | Every manifest in one file, made by `build_index.py` |

After changing a manifest, run `python3 build_index.py`.

`make_art.py` makes the pictures in `art/`. The full-size originals are not included here.

## Sources

- **Box art and card scans:** [Botch the Crab](https://botchthecrab.com/)
- **Long bios and first appearances:** [NTFA Who's Who in the Transformers Universe](https://www.ntfa.net/universe/english/index.php)
- **Tech specs and short bios:** [NTFA Toy Tech Specs](https://www.ntfa.net/ntfa/techspecs/index.php)
- **Comic art:** Marvel's *Transformers Universe*
- **Subgroups:** Hasbro catalogues, at [The Transformers Archive](https://tfarchive.com/toys/catalogues/generationone_catalogues.php)
- **Alt modes:** [Transformerland](https://www.transformerland.com/wiki/transformers/year/1985/)

## Credits

Made by CyberstormSM, with help from Claude AI on code.

An unofficial fan project, not affiliated with Hasbro or Marvel. Transformers and all related characters, art and text belong to Hasbro and their respective owners.