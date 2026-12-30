from pathlib import Path
from PIL import Image

HERE = Path(__file__).parent


# Trims the empty space around a picture, shrinks it, and saves it as a new file.
def make_copy(path, out, size):
    im = Image.open(path).convert('RGBA')
    box = im.getchannel('A').getbbox()
    im = im.crop(box)
    im.thumbnail((size, size))
    im.save(out, quality=82)

characters = HERE / 'characters'
paths = [*characters.glob('*/*/box_art_cutout.webp'), *characters.glob('*/*/comic_*.png')]

for path in paths:
    slug = path.parent.name          
    year = path.parent.parent.name   

    folder = HERE / 'art' / year / slug
    folder.mkdir(parents=True, exist_ok=True)

    make_copy(path, folder / f'{path.stem}.webp', 1100)          # for the character page
    make_copy(path, folder / f'{path.stem}-small.webp', 360)     # for the roster cards

print(len(paths), 'pictures done')