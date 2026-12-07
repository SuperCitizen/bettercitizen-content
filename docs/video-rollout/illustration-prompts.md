# Illustration library for the videos: prompts for ChatGPT

The video stage shows quiet illustrations beside the facts: a homesteader's quarter section, a tenement room, a 1920s loan. Today they are line drawings. This library replaces them with real illustrations drawn in one style, every image in two states: **rest**, and **highlight**, for the moment the narrator turns to it. The highlight is the same drawing lit up, so nothing has to be outlined or boxed.

Round 1 covers what The American Home needs, chosen so most of it is reused across other packs. Rounds 2 and 3, at the end, are listed so the set can grow in the same style.

## How to run it

1. Open a new ChatGPT conversation and paste the **style message** first. It sets the rules for every sheet that follows.
2. Paste each **sheet message**, one per reply. Each one asks for a single square image holding 8 subjects, each drawn twice (rest, then highlight).
3. Look at each sheet before moving on. Ask for it again if any of these happen:
   - the background is a checkerboard pattern instead of transparent;
   - letters, numbers or words appear in the drawings;
   - a highlight version differs from its rest version in anything but the lighting;
   - the subjects don't sit in the 4 × 4 grid.
4. Save each image as a PNG named as the sheet says (for example `r1-s1-people.png`), all in one folder, and tell Claude where the folder is. Claude cuts the sheets into single images, checks each pair, and swaps them in for the line drawings.

## Style message (paste first)

```text
You are drawing a reusable illustration library for short educational videos about American history and civic life. I will ask for several sheets. Every sheet follows these rules exactly.

STYLE
- Flat editorial illustration with soft shading: each color in 2 to 3 tones, gentle gradients for light, light coming from the upper left. Rounded, simple geometric shapes. Calm and factual, never cartoonish or comic.
- Thin outlines only where they help, in a darker tone of the same color, never black.
- The images will sit on a dark navy video background (#101722), so use clear, light-to-mid tones that read well on dark.
- Palette, used across the whole library: off-white #F4F6FA, slate #9AA8BD, warm gold #E8B23A (the highlight color, used sparingly at rest), Union blue #5F7FC8, sky blue #9DB4E0, water blue #6FA3D6, muted brick red #C8574B, soft green #6EAA78, warm wood brown #A57A52, plus darker tones of these for shading. No neon, no purple.
- People are simple and dignified: no detailed faces (at most a hint of features), no caricature, a mix of people where the subject allows, period-accurate clothing.
- NEVER include text, letters, numbers, signatures, logos, brand names, or readable writing of any kind. Signs, papers and screens stay blank or carry only abstract lines.
- No real, identifiable people, no real company logos, no political party symbols. Flags only when a sheet asks for one.

LAYOUT OF EVERY SHEET
- One square image, 1024 x 1024 pixels, PNG with a truly transparent background (real alpha transparency, NOT a checkerboard pattern and NOT a painted background).
- An invisible grid of 4 columns x 4 rows, each cell 256 x 256. Draw no grid lines, borders, frames or labels.
- Each row holds two subjects. Cell 1 is subject A at REST, cell 2 is subject A HIGHLIGHTED, cell 3 is subject B at REST, cell 4 is subject B HIGHLIGHTED.
- Each subject is centered in its cell with at least 28 pixels of empty margin on every side, never touching or crossing into another cell.
- Keep a consistent scale: buildings fill about 70% of the cell height, people about 75%, small objects about 55%.
- Objects that stand on the ground share a ground line about 80% of the way down the cell, with a very soft shadow beneath.

REST AND HIGHLIGHT
- REST: the subject in its normal colors, slightly subdued, as if in calm evening light.
- HIGHLIGHTED: the IDENTICAL drawing, same pose, same position, same size, same details, but lit up. Colors are warmer and slightly brighter, the key part of the subject picks up warm gold #E8B23A accents, and a soft gold glow (#E8B23A at about 30% opacity) fades out behind the subject. No outline, ring or box around it.
- The two versions must line up exactly, so one can cross-fade into the other.

Reply "Ready" and wait for the first sheet.
```

## Round 1 sheets

Each message below is one sheet. The file name to save it under is in its first line.

### Sheet 1: people across eras

```text
Sheet r1-s1-people. Follow the library rules exactly. Eight subjects, in this order (rows 1 to 4, A then B):
1A. A Union soldier of the 1860s, standing at ease: dark blue frock coat with brass buttons, sky-blue trousers, blue kepi cap, holding a rifle upright at his side. Clearly a Union uniform.
1B. A homesteading family of the 1860s, standing together: a man, a woman in a long dress and bonnet, and two children, plain working clothes.
2A. A lodger asleep on a narrow bunk in a crowded 1890s city room, a thin blanket, a coat hung on a nail.
2B. A census taker of about 1900 in a suit and hat, holding an open ledger and a pencil.
3A. A Second World War veteran in about 1946, in a plain army uniform with an overseas cap, holding a folded paper.
3B. A young couple in about 1950, standing side by side, him in a jacket, her in a full-skirted dress, looking toward something hopefully.
4A. A woman of about 1975 heading to work, with a briefcase and a coat, ordinary office clothes.
4B. A family of today, two adults and a child, casual clothes, standing together.
```

### Sheet 2: homes through the eras

```text
Sheet r1-s2-homes. Follow the library rules exactly. Eight subjects:
1A. A frontier sod house or small log cabin on open prairie, 1860s.
1B. A farmhouse with a small barn and windmill, about 1880.
2A. An 1890s city tenement: a narrow five-story brick building with fire escapes and many small windows, built right to the sidewalk.
2B. A newer tenement of about 1905: a wider six-story brick building with a central light court open to the sky.
3A. A small 1920s bungalow with a front porch.
3B. A modest 1949 mass-built suburban house: a small Cape Cod house with a steep roof, a central door and a young tree in front.
4A. A 1970s single-story ranch house with an attached garage.
4B. A modern mid-rise apartment building of today, five or six stories.
```

### Sheet 3: housing today and its rules

```text
Sheet r1-s3-housing-now. Follow the library rules exactly. Eight subjects:
1A. A house with a small separate cottage in its backyard (a backyard rental unit).
1B. A house with a blank "for sale" style sign on a post in the front yard (the sign carries no writing).
2A. A tower crane building a new apartment building, partly framed.
2B. A row of four attached townhouses.
3A. A public housing building: a plain, sturdy brick apartment block with a small courtyard.
3B. A hand holding a single house key on a ring.
4A. A top-down zoning map: a neat patchwork of land parcels in soft different colors, with streets between them, no writing.
4B. A rubber stamp and a stamped approval mark on a blank permit sheet (the mark is an abstract shape, no letters).
```

### Sheet 4: land and the frontier

```text
Sheet r1-s4-land. Follow the library rules exactly. Eight subjects:
1A. A top-down view of surveyed farmland: a large square plot divided into four equal square fields, with a creek winding across it.
1B. Open prairie with tall grass, a winding creek, and low hills on the horizon.
2A. A wooden farm wagon with two large spoked wheels, empty.
2B. A stone-ringed water well with a small peaked wooden roof and a bucket on a rope.
3A. A section of split-rail wooden fence on grass.
3B. A burlap sack of seed, tied at the top, a few seeds spilled in front.
4A. A draft horse pulling a simple plow through a field.
4B. A steam locomotive of the 1870s on a short stretch of track.
```

### Sheet 5: documents, law and government

```text
Sheet r1-s5-documents. Follow the library rules exactly. Eight subjects:
1A. A treaty: an unrolled parchment scroll with a red wax seal and a ribbon, abstract lines for writing.
1B. A land deed: a formal certificate on heavy paper with an ornate border and a gold seal, abstract lines for writing.
2A. A mortgage contract: a stack of stapled pages with a pen lying on top.
2B. A thick official handbook or manual with a plain cloth cover and no title.
3A. An open census ledger: two pages of ruled columns with abstract handwriting marks.
3B. A government building with columns, broad steps and a triangular pediment, generic, not any real building.
4A. A wooden judge's gavel resting on its sound block.
4B. An open book lying flat, pages slightly lifted.
```

### Sheet 6: money and lending

```text
Sheet r1-s6-money. Follow the library rules exactly. Eight subjects:
1A. A small stack of gold coins with one coin standing on its edge.
1B. A paper pay envelope, slightly opened, with banknotes peeking out (no writing).
2A. A 1920s bank building: a solid stone front with two columns and a big door.
2B. A shield with a check-mark shape on it, standing for a guarantee or insurance.
3A. A leather wallet, half open.
3B. A dial gauge with a needle pointing high into a warm red zone, standing for a high interest rate (no numbers on the dial).
4A. An hourglass with sand running.
4B. A house shape made of stacked banknotes and coins.
```

### Sheet 7: economy and family life

```text
Sheet r1-s7-life. Follow the library rules exactly. Eight subjects:
1A. A 1940s factory with a saw-tooth roof and a tall chimney.
1B. A highway interchange seen from above at an angle, with cars as small simple shapes.
2A. A laptop open on a kitchen table beside a coffee mug (working from home).
2B. A 1950s baby carriage (pram).
3A. Two wedding rings resting together.
3B. A schoolhouse: a modest brick school building with a flagpole (the flag is a plain stripe pattern, not any real flag).
4A. A balance scale with two equal pans, perfectly level.
4B. A wooden signpost at a fork in a road, with three blank arrow-shaped signs pointing different ways.
```

## Rounds 2 and 3 (later, same style message)

Run these after round 1 is in and looks right, so every later sheet matches it. Each list is one sheet of 8.

- **r2-s1 elections:** a ballot box, a voting booth with a curtain, a hand dropping a folded ballot, an "I voted" style sticker (blank), a polling place line of people, a mail ballot envelope, a ranked ballot with numbered bubbles drawn as dots only, a campaign yard sign (blank).
- **r2-s2 government:** a domed capitol building (generic), a courthouse, a city hall, a school board meeting table, a flag on a pole (plain stripes), a signed bill on a desk with a pen, an executive desk with a phone, a meeting of seated legislators seen from behind.
- **r2-s3 media and speech:** a folded newspaper, a vintage radio, a television, a smartphone showing an abstract feed, a microphone at a podium, a printing press, a megaphone, a speech bubble.
- **r2-s4 money in politics:** a donation jar, a check (blank), a briefcase, a handshake, a stack of reports, a magnifying glass over a document, a ledger with columns, a balance sheet chart (abstract bars).
- **r3-s1 people and work:** a nurse, a teacher, a construction worker, a farmer today, a small-business owner at a shop counter, a retiree, a student with a backpack, a crowd silhouette.
- **r3-s2 public services:** a hospital, a stethoscope, a fire truck, a city bus, a light-rail train, a public library, a park with trees, a bridge.
- **r3-s3 climate and energy:** a wind turbine, a solar panel array, a smokestack with gray smoke, a power line tower, an electric car charging, a flooded street, a wildfire on a hillside, a thermometer (no numbers).
- **r3-s4 the wider world:** a cargo ship, a passport (blank), a globe, an airplane, a border fence with a gate, a shipping container, a world map shape without borders or labels, two hands shaking across a table.

## How the images are used

- **Cutting and naming:** Claude cuts each sheet into 256 × 256 images named by sheet, row and subject, with a rest and a highlight version (for example `r1-s4-1a-rest.webp` and `r1-s4-1a-hi.webp`). Each pair is checked for alignment, transparency, stray text, and how it reads on the stage at desktop and phone sizes.
- **Facts stay in the page:** labels, numbers and dates are never in the images. They stay as live text on the stage, so they can be checked against the lesson, translated, and read by screen readers.
- **Highlighting:** the stage highlights a subject by cross-fading to its highlight version as the narrator reaches it. Nothing is drawn around it.
