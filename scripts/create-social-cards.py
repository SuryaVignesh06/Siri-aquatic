"""Create 1200 × 630 sharing images from the existing Siri Aqua media library."""

import argparse
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
BACKGROUND = '#06191e'
ACCENT = '#f29437'


def wrap_title(title, draw, font, width):
    lines = []
    line = ''
    for word in title.split():
        candidate = f'{line} {word}'.strip()
        if line and draw.textlength(candidate, font=font) > width:
            lines.append(line)
            line = word
        else:
            line = candidate
    return [*lines, line]


def make_card(entry, font_path, logo):
    card = Image.new('RGB', (1200, 630), BACKGROUND)
    draw = ImageDraw.Draw(card)
    draw.rounded_rectangle((652, 70, 1134, 560), radius=38, fill='#123c43')
    source = Image.open(PUBLIC / entry['image'].lstrip('/')).convert('RGBA')
    picture = ImageOps.contain(source, (440, 438), Image.Resampling.LANCZOS)
    card.paste(picture, (893 - picture.width // 2, 315 - picture.height // 2), picture)
    card.paste(logo, (74, 82), logo)
    brand_font = ImageFont.truetype(font_path, 30)
    draw.text((132, 101), 'SIRI AQUA', fill=ACCENT, font=brand_font)
    for size in (66, 60, 54, 48):
        font = ImageFont.truetype(font_path, size)
        lines = wrap_title(entry['title'], draw, font, 540)
        if len(lines) <= 4:
            break
    draw.multiline_text((74, 319), '\n'.join(lines), font=font, fill='white', spacing=13, anchor='lm')
    draw.rounded_rectangle((74, 515, 139, 522), radius=3, fill=ACCENT)
    destination = PUBLIC / entry['path'].lstrip('/')
    destination.parent.mkdir(parents=True, exist_ok=True)
    card.save(destination, quality=85, optimize=True, progressive=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('font', help='Path to a bold TrueType or OpenType font')
    args = parser.parse_args()
    manifest = json.loads((ROOT / 'dist/seo-image-manifest.json').read_text(encoding='utf-8'))
    source = Image.open(PUBLIC / 'siri-logo-transparent.webp').convert('RGBA')
    logo = ImageOps.contain(source.crop((30, 8, 610, 448)), (48, 48), Image.Resampling.LANCZOS)
    for entry in manifest:
        make_card(entry, args.font, logo)
    print(f'Created {len(manifest)} sharing images.')


if __name__ == '__main__':
    main()
