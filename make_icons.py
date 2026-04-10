from PIL import Image, ImageDraw, ImageFont
import os

def make_icon(size, path):
    img = Image.new('RGB', (size, size), '#0a0a0f')
    draw = ImageDraw.Draw(img)
    # Draw a lightning bolt shape
    cx, cy = size // 2, size // 2
    scale = size / 192
    pts = [
        (cx + int(10*scale), cy - int(50*scale)),
        (cx - int(10*scale), cy - int(5*scale)),
        (cx + int(20*scale), cy - int(5*scale)),
        (cx - int(10*scale), cy + int(50*scale)),
        (cx + int(15*scale), cy + int(5*scale)),
        (cx - int(20*scale), cy + int(5*scale)),
    ]
    draw.polygon(pts, fill='#c8ff00')
    img.save(path)
    print(f'Created {path}')

make_icon(192, '/home/claude/fitness-tracker/icon-192.png')
make_icon(512, '/home/claude/fitness-tracker/icon-512.png')
