"""Cut each 4 x 4 sheet into rest/highlight pairs, check them, and draw previews on the stage navy."""
import glob, os, json
import numpy as np
from PIL import Image

SRC = '/Users/chris/Repos/mine/SuperCitizen/bettercitizen-content/docs/video-rollout/illustration-alternatives'
OUT = os.path.join(os.path.dirname(__file__), 'art')
NAVY = (16, 23, 34, 255)
report = []
for style in ('pictograms', 'block-print'):
    os.makedirs(os.path.join(OUT, style), exist_ok=True)
    previews = []
    for path in sorted(glob.glob(os.path.join(SRC, style, 'r1-s*.png'))):
        sheet = os.path.basename(path).split('-')[1]  # s1 .. s7
        im = Image.open(path).convert('RGBA')
        W = im.width // 4
        for r in range(4):
            for pair, (cr, ch) in (('a', (0, 1)), ('b', (2, 3))):
                cells = {}
                for state, c in (('rest', cr), ('hi', ch)):
                    cell = im.crop((c * W, r * W, (c + 1) * W, (r + 1) * W))
                    cells[state] = cell
                    cell.save(os.path.join(OUT, style, f'{sheet}-{r + 1}{pair}-{state}.webp'), 'WEBP', quality=88, method=6)
                name = f'{sheet}-{r + 1}{pair}'
                a_rest = np.array(cells['rest'])[..., 3]
                a_hi = np.array(cells['hi'])[..., 3]
                issues = []
                for state, al in (('rest', a_rest), ('hi', a_hi)):
                    ys, xs = np.where(al > 10)
                    if len(xs) == 0:
                        issues.append(f'{state} empty'); continue
                    margin = int(min(xs.min(), ys.min(), W - 1 - xs.max(), W - 1 - ys.max()))
                    if margin < 8:
                        issues.append(f'{state} touches its cell edge (margin {margin}px)')
                    # a box behind the subject: an opaque, near-flat dark rectangle along the bottom
                    rgb = np.array(cells[state])[..., :3]
                    dark = (al > 240) & (rgb.max(-1) < 75)
                    if dark.mean() > 0.04:
                        issues.append(f'{state} has a dark opaque panel ({dark.mean() * 100:.0f}% of cell)')
                solid_r, solid_h = a_rest > 200, a_hi > 200
                inter, union = (solid_r & solid_h).sum(), (solid_r | solid_h).sum()
                iou = inter / union if union else 0
                if iou < 0.85:
                    issues.append(f'pair lines up only {iou:.2f} (solid shapes overlap)')
                report.append({'style': style, 'name': name, 'iou': round(float(iou), 2), 'issues': issues})
        # preview on navy, half size
        bg = Image.new('RGBA', im.size, NAVY)
        bg.alpha_composite(im)
        previews.append(bg.convert('RGB').resize((512, 512)))
    sheet_img = Image.new('RGB', (512 * 4 + 30, 512 * 2 + 10), (0, 0, 0))
    for i, p in enumerate(previews):
        sheet_img.paste(p, ((i % 4) * 522, (i // 4) * 522))
    sheet_img.save(os.path.join(os.path.dirname(__file__), f'preview-{style}.png'))

json.dump(report, open(os.path.join(OUT, 'report.json'), 'w'), indent=1)
for style in ('pictograms', 'block-print'):
    rows = [x for x in report if x['style'] == style]
    bad = [x for x in rows if x['issues']]
    print(f'{style}: {len(rows)} pairs, {len(bad)} with issues, median line-up {sorted(x["iou"] for x in rows)[len(rows) // 2]}')
    for x in bad:
        print('  ', x['name'], '; '.join(x['issues']))
