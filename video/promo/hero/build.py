#!/usr/bin/env python3
"""The tak.nz home page loop: the map screens from capture.mjs on the phone in sources/hero.jpeg.

Usage: python3 video/promo/hero/build.py
Writes hero.mp4 and hero.jpg (the still shown on phones) to video/out/hero/.
Needs numpy, Pillow and ffmpeg.
"""
import glob
import math
import os
import subprocess

import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '../../out/hero')
SIZE = (1280, 720)
# The part of the picture that is shown, in its own pixels: closer in, so the phone is large.
CROP = (476, 330, 1760, 990)  # left, top, width, height
FPS = 30
HOLD = 3  # video frames per map screen

picture = np.array(Image.open(os.path.join(HERE, 'sources/hero.jpeg')).convert('RGB')).astype(np.float32)

# The screen is painted magenta. How magenta a pixel is says how much of the map shows through it.
magenta = np.minimum(picture[..., 0], picture[..., 2]) - picture[..., 1]
alpha = np.clip((magenta - 60) / 150, 0, 1)
ys, xs = np.where(alpha > 0.5)
left, right, top, bottom = xs.min() - 1, xs.max() + 2, ys.min() - 1, ys.max() + 2

# Take the magenta cast off the pixels just outside the screen.
ring = np.array(Image.fromarray(((alpha > 0.05) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(11))) > 0
limit = picture[..., 1] + 8
for channel in (0, 2):
    picture[..., channel] = np.where(ring, np.minimum(picture[..., channel], limit), picture[..., channel])


def composite(screen_file):
    screen = Image.open(screen_file).convert('RGB').resize((right - left, bottom - top), Image.LANCZOS)
    result = picture.copy()
    region = result[top:bottom, left:right]
    mask = alpha[top:bottom, left:right, None]
    result[top:bottom, left:right] = region * (1 - mask) + np.array(screen, np.float32) * mask
    return Image.fromarray(np.clip(result, 0, 255).astype(np.uint8))


def frame(image, phase):
    """A slight hand-held drift that ends where it started."""
    x = CROP[0] + 5 * math.sin(2 * math.pi * phase)
    y = CROP[1] + 4 * math.sin(4 * math.pi * phase)
    return image.resize(SIZE, Image.LANCZOS, box=(x, y, x + CROP[2], y + CROP[3]))


screens = sorted(glob.glob(os.path.join(OUT, 'screens/*.png')))
if not screens:
    raise SystemExit('No screens. Take them with capture.mjs first.')
composites = [composite(f) for f in screens]
# There and back, so the loop has no jump.
order = list(range(len(composites))) + list(range(len(composites) - 2, 0, -1))
total = len(order) * HOLD

encoder = subprocess.Popen(
    ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{SIZE[0]}x{SIZE[1]}', '-r', str(FPS), '-i', '-',
     '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', os.path.join(OUT, 'hero.mp4')],
    stdin=subprocess.PIPE)
for n in range(total):
    encoder.stdin.write(frame(composites[order[n // HOLD]], n / total).tobytes())
encoder.stdin.close()
if encoder.wait():
    raise SystemExit('ffmpeg failed')
frame(composites[0], 0).save(os.path.join(OUT, 'hero.jpg'), quality=86)
print(f'{total / FPS:.1f} s, screen {100 * (right - left) / CROP[2]:.0f}% of the width')
