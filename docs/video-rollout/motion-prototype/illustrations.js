  /* ---------- Illustrations ----------
     One drawing per scene, keyed "<video>:<scene>". A group with data-at="n" appears when the
     scene's n-th spoken line begins (0 is the first); data-dim="n" clears it once line n begins,
     so the drawing moves on with the story. Every label is a fact the script or its lesson states.
     In contested scenes each view gets the same size, the same style, and its turn in order. */
  const SVG = (inner) => '<svg viewBox="0 0 360 250" role="presentation" aria-hidden="true">' + inner + '</svg>';
  const T = (x, y, s, o) => { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '"' + (o.c ? ' class="' + o.c + '"' : '') + (o.st ? ' style="' + o.st + '"' : '') + '>' + s + '</text>'; };
  const CAP = (s, y) => T(180, y == null ? 236 : y, s, { c: 'cap' });
  const G = (at, dim, inner) => '<g data-at="' + at + '"' + (dim != null ? ' data-dim="' + dim + '"' : '') + '>' + inner + '</g>';
  const POP = (d, inner) => '<g class="pop" style="--d:' + d + 's">' + inner + '</g>';
  const AT = (x, y, inner, s) => '<g transform="translate(' + x + ' ' + y + ')' + (s ? ' scale(' + s + ')' : '') + '">' + inner + '</g>';

  // icons, each drawn in its own small box from 0,0
  const HOUSE = '<path class="ln" d="M0 18 L16 4 L32 18 M4 15 L4 34 L28 34 L28 15 M13 34 L13 24 L19 24 L19 34"/>';
  const house = (x, y, s) => AT(x, y, HOUSE, s || 1);
  const person = (x, y, cls) => AT(x, y, '<circle cx="6" cy="4" r="3.6" class="' + cls + '"/><path d="M0 18 Q6 7 12 18 Z" class="' + cls + '"/>');
  const DOC = (w, h, seal) => '<rect class="ln" x="0" y="0" width="' + w + '" height="' + h + '" rx="2" fill="#1b2535"/>' +
    '<path class="lt" d="M' + (w * 0.16) + ' ' + (h * 0.3) + ' H' + (w * 0.84) + ' M' + (w * 0.16) + ' ' + (h * 0.45) + ' H' + (w * 0.84) + ' M' + (w * 0.16) + ' ' + (h * 0.6) + ' H' + (w * 0.66) + '"/>' +
    (seal ? '<circle class="au" cx="' + (w * 0.76) + '" cy="' + (h * 0.8) + '" r="' + Math.max(3, w * 0.09) + '"/>' : '');
  const BANK = '<path class="ln" d="M0 16 L24 4 L48 16 Z M4 20 H44 M9 20 V42 M19 20 V42 M29 20 V42 M39 20 V42 M2 45 H46"/>';
  const ENV = '<rect class="ln wash" x="0" y="0" width="44" height="28" rx="2"/><path class="ln" d="M0 2 L22 16 L44 2"/>';
  const SHIELD = '<path class="ln wash" d="M22 0 L42 7 V22 Q42 38 22 46 Q2 38 2 22 V7 Z"/><path class="aus" d="M13 22 L20 29 L32 15"/>';
  const BOOK = '<path class="ln wash" d="M90 20 Q50 0 0 8 V128 Q50 120 90 140 Z"/><path class="ln wash" d="M90 20 Q130 0 180 8 V128 Q130 120 90 140 Z"/>' +
    '<path class="lt" d="M18 36 Q48 30 74 40 M18 54 Q48 48 74 58 M18 72 Q48 66 74 76 M106 40 Q132 30 162 36 M106 58 Q132 48 162 54 M106 76 Q132 66 162 72"/>';
  const book = (caption) => AT(90, 54, BOOK) + CAP(caption, 226);
  const PARCELS = '<rect class="ln wash" x="0" y="0" width="48" height="40"/><path class="lt" d="M18 0 V40 M0 16 H48 M34 16 V40"/><rect x="18" y="16" width="16" height="24" fill="rgba(232,178,58,.3)"/>';
  const ROAD = '<path class="ln" d="M6 44 L20 2 M42 44 L28 2"/><path class="aus" d="M24 40 V32 M24 24 V17 M24 10 V5" style="stroke-width:2"/>';
  const KEY = '<circle class="ln" cx="12" cy="22" r="10"/><path class="ln" d="M22 22 H46 M38 22 V30 M44 22 V28"/>';
  const WALLET = '<rect class="ln wash" x="0" y="8" width="44" height="32" rx="4"/><path class="ln" d="M4 8 L32 0 L36 8"/><rect class="ln" x="28" y="18" width="16" height="12" rx="2"/><circle class="au" cx="35" cy="24" r="2"/>';
  const CRANE = '<path class="ln" d="M10 44 V0 M2 6 H48 M10 0 L48 6 M40 6 V20"/><rect class="ln wash" x="34" y="20" width="12" height="9"/><path class="lt" d="M10 10 L4 6 M10 18 L4 6"/><rect class="ln" x="2" y="40" width="16" height="4"/>';
  const FAMILY = AT(0, 14, '<circle cx="6" cy="4" r="4" class="ln"/><path d="M0 26 Q6 10 12 26" class="ln"/>') + AT(30, 14, '<circle cx="6" cy="4" r="4" class="ln"/><path d="M0 26 Q6 10 12 26" class="ln"/>') + AT(17, 24, '<circle cx="5" cy="3" r="3" class="ln"/><path d="M0 16 Q5 7 10 16" class="ln"/>');
  const FACTORY = '<path class="ln" d="M0 40 V18 L12 10 V18 L24 10 V18 L36 10 V40 Z M38 40 V0 H46 V40"/><path class="ln" d="M0 40 H48"/>';
  const PRAM = '<path class="ln" d="M4 16 H40 Q40 34 22 34 Q4 34 4 16 Z"/><path class="ln" d="M4 16 Q4 2 22 2 V16"/><circle class="ln" cx="12" cy="40" r="5"/><circle class="ln" cx="34" cy="40" r="5"/>';
  const LAND = '<path class="ln" d="M0 34 H48"/><path class="lt" d="M0 34 L14 20 L28 34 M20 34 L34 22 L48 34"/><circle class="au" cx="38" cy="10" r="5"/>';
  const STAMP = '<path class="ln" d="M16 0 H32 V14 L38 22 H10 L16 14 Z"/><rect class="ln wash" x="6" y="22" width="36" height="8"/><path class="aus" d="M4 40 H44"/>';
  const COIN = '<circle class="ln wash" cx="22" cy="22" r="20"/><text x="22" y="28" text-anchor="middle" style="font-size:16px;font-weight:700;fill:var(--gold)" class="nh">$</text>';
  const LAPTOP = '<rect class="ln wash" x="6" y="4" width="36" height="24" rx="2"/><path class="ln" d="M0 34 H48 L42 28 H6 Z"/>';
  const CHECKLIST = '<rect class="ln" x="4" y="0" width="40" height="46" rx="2" fill="#1b2535"/><path class="aus" d="M10 12 l3 3 6-6 M10 24 l3 3 6-6 M10 36 l3 3 6-6"/><path class="lt" d="M24 12 H38 M24 24 H38 M24 36 H38"/>';
  const SALE = '<path class="ln" d="M8 46 V4 H44"/><rect class="ln wash" x="16" y="10" width="28" height="18"/><path class="lt" d="M20 16 H40 M20 22 H34"/>';
  const PACE = '<path class="ln" d="M0 44 H48 M0 44 V0"/><path class="lt" d="M2 30 L46 8" style="stroke-dasharray:4 3"/><path class="aus" d="M2 32 L20 26 L46 34"/>';
  const TENEMENT = '<rect class="ln wash" x="0" y="0" width="40" height="48"/>' + [0, 1, 2, 3].map((r) => '<path class="lt" d="M7 ' + (7 + r * 11) + ' h7 M26 ' + (7 + r * 11) + ' h7"/>').join('');
  const SECTION = '<rect class="ln wash" x="0" y="0" width="44" height="44"/><path class="lt" d="M22 0 V44 M0 22 H44"/><rect x="0" y="0" width="22" height="22" fill="rgba(232,178,58,.3)" class="aus"/>';
  const soldier = (x, y, s) => AT(x, y,
    '<path d="M50 20 L54 4 Q66 -1 78 4 L80 20 Z" fill="var(--ub)" class="ln"/><path class="ln" d="M46 20 L80 22"/>' +
    '<circle class="ln" cx="64" cy="34" r="12"/>' +
    '<path d="M44 52 Q64 46 84 52 L90 118 L38 118 Z" fill="var(--ub)" class="ln"/>' +
    '<circle class="au" cx="64" cy="62" r="1.8"/><circle class="au" cx="64" cy="74" r="1.8"/><circle class="au" cx="64" cy="86" r="1.8"/><circle class="au" cx="64" cy="98" r="1.8"/>' +
    '<rect x="40" y="104" width="48" height="6" fill="rgba(0,0,0,.45)"/><rect x="58" y="102" width="12" height="10" rx="1.5" class="au"/>' +
    '<text x="64" y="110" text-anchor="middle" class="nh" style="font-size:6.5px;font-weight:700;fill:#17130a">US</text>' +
    '<rect x="44" y="118" width="17" height="50" fill="var(--sky)"/><rect x="67" y="118" width="17" height="50" fill="var(--sky)"/>' +
    '<rect x="41" y="168" width="22" height="7" rx="2" fill="rgba(0,0,0,.6)"/><rect x="65" y="168" width="22" height="7" rx="2" fill="rgba(0,0,0,.6)"/>' +
    '<path class="ln" d="M100 2 L100 160"/><path class="ln" d="M100 2 L100 -10" style="stroke-width:1.2"/><path class="ln" d="M84 58 L100 84"/>', s);
  const icon = (x, y, art, label, d, s) => POP(d || 0, AT(x, y, art, s) + (label ? T(x + 24 * (s || 1), y + 64 * (s || 1) - (s && s < 1 ? 0 : 0), label) : ''));
  const bar = (x, y, w, h, fill, d) => '<rect class="grow" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + fill + '" style="--d:' + (d || 0.2) + 's"/>';
  const track = (x, y, w, h) => '<rect class="wash" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3"/>';

  // A shape with both a class and a fill keeps its fill: the line classes set fill:none, and style outranks a class.
  const keepFill = (svg) => svg.replace(/<(rect|path|circle|ellipse)\b([^>]*?)(\/?)>/g, (m, tag, attrs, close) => {
    const f = attrs.match(/\sfill="([^"]+)"/);
    if (!f || !/\sclass="/.test(attrs)) return m;
    let a = attrs.replace(f[0], '');
    a = /\sstyle="/.test(a) ? a.replace(/\sstyle="/, ' style="fill:' + f[1] + ';') : a + ' style="fill:' + f[1] + '"';
    return '<' + tag + a + close + '>';
  });
  const ILL = {
    /* ---- Lesson 1: Was the frontier's free land really free? ---- */
    '01:0': SVG(
      G(0, 1, soldier(8, 50) +
        AT(150, 28, '<rect class="lt" x="-24" y="-12" width="216" height="210"/>' +
          '<rect class="wash" x="0" y="0" width="180" height="180"/><path class="lt" d="M90 0 V180 M0 90 H180"/><rect class="ln" x="0" y="0" width="180" height="180"/>' +
          '<rect x="0" y="0" width="90" height="90" fill="rgba(232,178,58,.22)" class="aus"/>' +
          T(45, 48, '160', { c: 'big', st: 'font-size:21px' }) + T(45, 64, 'acres', { st: 'fill:var(--gold)' }) +
          '<path class="trace" d="M-20 128 C 30 104, 60 150, 110 120 S 170 100, 200 112" style="fill:none;stroke:var(--water);stroke-width:3;stroke-linecap:round"/>' +
          T(138, 162, 'Cub Creek', { st: 'font-style:italic;fill:var(--water)' })) +
        CAP('A quarter section, Nebraska, 1863')) +
      G(1, null, AT(110, 46,
          '<rect x="0" y="10" width="140" height="132" rx="2" fill="#1b2535" class="ln"/><rect x="-8" y="2" width="156" height="12" rx="6" fill="#222e40" class="ln"/><rect x="-8" y="138" width="156" height="12" rx="6" fill="#222e40" class="ln"/>' +
          T(70, 44, '1854', { c: 'big', st: 'font-size:18px' }) +
          '<path class="lt" d="M18 62 H122 M18 76 H122 M18 90 H104 M18 104 H116"/><circle cx="108" cy="122" r="10" class="au"/>') +
        CAP('The Otoe and Missouria treaty', 226))),
    '01:1': SVG(
      G(0, 1, CAP('Five years on the claim', 40) +
        [0, 1, 2, 3, 4].map((i) => POP(0.25 + i * 0.18, '<rect x="' + (34 + i * 60) + '" y="72" width="50" height="50" rx="6" class="ln wash"/>' + T(59 + i * 60, 103, String(i + 1), { st: 'font-size:15px;font-weight:600' }))).join('') +
        '<path class="ln grow" d="M34 140 H334" style="stroke:var(--gold)"/>' + house(300, 152, 1.1) +
        T(34, 210, 'Living on it, building a dwelling, cultivating the land', { a: 'start' })) +
      G(1, null, CAP('Making a farm', 40) +
        POP(0.15, AT(22, 84, '<rect class="ln" x="0" y="12" width="64" height="30" rx="2"/><circle class="ln" cx="14" cy="50" r="11"/><circle class="ln" cx="52" cy="50" r="11"/><path class="lt" d="M14 39 V61 M3 50 H25 M52 39 V61 M41 50 H63"/>' + T(32, 86, 'wagons'))) +
        POP(0.35, AT(110, 76, '<path class="ln" d="M4 22 L32 6 L60 22"/><path class="ln" d="M12 20 V40 M52 20 V40"/><ellipse class="ln" cx="32" cy="44" rx="24" ry="6"/><path class="ln" d="M8 44 V66 Q32 76 56 66 V44"/>' + T(32, 94, 'wells'))) +
        POP(0.55, AT(196, 90, '<path class="ln" d="M4 0 V52 M28 0 V52 M52 0 V52 M76 0 V52 M0 14 H80 M0 34 H80"/>' + T(40, 80, 'fencing'))) +
        POP(0.75, AT(296, 82, '<path class="ln wash" d="M8 14 Q4 60 12 62 H44 Q52 60 48 14 Q28 4 8 14 Z"/><path class="ln" d="M14 10 Q28 -4 42 10"/><circle class="au" cx="24" cy="40" r="2"/><circle class="au" cx="32" cy="34" r="2"/><circle class="au" cx="30" cy="46" r="2"/>' + T(28, 88, 'seed'))) +
        T(180, 222, 'and horses and livestock', { st: 'fill:var(--lt)' }))),
    '01:2': SVG(
      G(0, 3, CAP('Three ways sovereignty was ended', 34) +
        POP(0.15, AT(26, 70, '<rect x="8" y="10" width="64" height="76" rx="2" class="ln wash"/><rect x="2" y="4" width="76" height="9" rx="4.5" class="ln"/><rect x="2" y="82" width="76" height="9" rx="4.5" class="ln"/><path class="lt" d="M18 32 H62 M18 44 H62 M18 56 H50"/><circle class="au" cx="56" cy="72" r="6"/>' + T(40, 118, 'treaty'))) +
        POP(0.4, AT(140, 70, '<path class="ln" d="M6 4 V90 M6 6 H40 L34 18 L40 30 H6"/><path class="ln" d="M74 4 V90 M74 6 H40 L46 18 L40 30 H74"/><path class="aus" d="M22 54 H58 M50 46 L58 54 L50 62"/>' + T(40, 118, 'purchase') + T(40, 132, 'between empires'))) +
        POP(0.65, AT(262, 70, '<path class="ln" d="M4 48 H76" style="stroke-dasharray:6 6"/><path class="ln" d="M12 30 L40 48 L12 66 M34 30 L62 48 L34 66"/>' + T(40, 118, 'force')))) +
      G(1, 3, '<ellipse cx="180" cy="114" rx="66" ry="54" style="fill:rgba(232,178,58,.13)"/>' + AT(140, 70, '<path class="aus" d="M6 4 V90 M6 6 H40 L34 18 L40 30 H6"/><path class="aus" d="M74 4 V90 M74 6 H40 L46 18 L40 30 H74"/><path class="aus" d="M22 54 H58 M50 46 L58 54 L50 62"/>') + T(180, 224, '1803: Louisiana, bought from France', { c: 'cap', st: 'fill:var(--gold)' })) +
      G(3, null, CAP('Shut out by the rules', 40) +
        '<path class="ln" d="M70 190 V90 M290 190 V90 M70 104 H290 M70 176 H290"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => '<path class="ln" d="M' + (92 + i * 22) + ' 96 V184"/>').join('') +
        T(180, 214, 'Chinese immigrants after 1882') + T(180, 230, 'married women, unless heads of household'))),
    '01:3': SVG(
      G(0, null, AT(110, 34,
          [2, 1, 0].map((i) => POP(0.2 + (2 - i) * 0.2, '<rect x="' + (i * 14) + '" y="' + (i * 12) + '" width="112" height="140" rx="3" fill="#1b2535" class="ln"/>')).join('') +
          '<path class="lt" d="M14 44 H98 M14 58 H98 M14 72 H86 M14 86 H98"/>' + T(56, 26, 'LAND PATENT', { st: 'font-size:10px;letter-spacing:.06em' }) + '<circle class="au" cx="84" cy="118" r="11"/>') +
        CAP('Titles to the land, from the government', 226))),
    '01:4': SVG(
      G(0, 1, CAP('Nearly half of Americans lived on farms', 30) +
        Array.from({ length: 25 }, (_, i) => POP(0.1 + i * 0.04, person(83 + (i % 5) * 42, 48 + Math.floor(i / 5) * 34, i < 11 ? 'au' : 'lt'))).join('') +
        T(180, 236, 'Each figure: 4 in 100, as of 1880', { st: 'fill:var(--lt)' })) +
      G(1, null, CAP('Land policy remains', 30) + AT(70, 46,
          '<rect class="ln wash" x="0" y="0" width="220" height="150"/><path class="lt" d="M70 0 V150 M150 0 V150 M0 56 H220 M0 104 H150 M110 56 V150"/>' +
          '<rect x="70" y="56" width="80" height="48" fill="rgba(232,178,58,.2)" class="aus" style="stroke-dasharray:8 5"/>' + house(94, 62, 0.9)) +
        T(180, 222, 'Who owns land, what may be built,') + T(180, 238, 'and what is subsidized'))),
    '01:5': SVG(G(0, null, book('Why families were large, who lost land, and the evidence'))),

    /* ---- Lesson 2: the industrial city ---- */
    '02:0': SVG(
      G(0, null, AT(96, 40, '<rect class="ln wash" x="0" y="0" width="168" height="168"/>' +
          Array.from({ length: 12 }, (_, i) => '<rect class="pop" style="--d:' + (0.3 + i * 0.1) + 's" x="' + (10 + (i % 4) * 39) + '" y="' + (12 + Math.floor(i / 4) * 52) + '" width="32" height="42" rx="5" fill="rgba(244,246,250,.12)" stroke="var(--ln)" stroke-width="1.2"/>').join('') +
          '<path class="aus" d="M0 -12 H168 M0 -17 V-7 M168 -17 V-7"/>' + T(84, -22, 'not 13 feet either way', { st: 'fill:var(--gold)' })) +
        CAP('Twelve sleepers, five cents a spot', 232))),
    '02:1': SVG(
      G(0, 1, CAP('A home’s price in years of income', 36) +
        '<path class="ln" d="M30 170 H330"/>' + [1880, 1900, 1920, 1940, 1960].map((y) => '<path class="lt" d="M' + (30 + (y - 1880) * 3.75) + ' 165 V175"/>' + T(30 + (y - 1880) * 3.75, 192, String(y), { st: 'fill:var(--lt)' })).join('') +
        '<path class="lt" d="M30 150 H250" style="stroke-dasharray:3 5"/>' + T(140, 140, 'no national figure', { st: 'fill:var(--lt)' }) +
        '<path class="aus trace" d="M255 150 L290 140 L330 132"/><circle class="au" cx="255" cy="150" r="4"/>' + T(255, 104, 'census home values', { a: 'middle' }) + T(255, 120, 'begin in 1940', { a: 'middle' })) +
      G(1, 2, CAP('Several paychecks, one household', 32) + house(148, 84, 2) +
        [[40, 58, 'husband'], [40, 146, 'children'], [276, 58, 'boarders'], [276, 146, 'wife']].map(([x, y, l], i) => POP(0.2 + i * 0.15, AT(x, y, ENV) + T(x + 22, y + 44, l))).join('') +
        '<path class="lt" d="M88 76 L140 106 M88 160 L140 140 M272 76 L220 106 M272 160 L220 140"/>' +
        T(180, 230, 'Families in a 1901 federal survey', { st: 'fill:var(--lt)' })) +
      G(2, null, CAP('Rent, $9.50 a month', 70) + track(50, 96, 260, 40) +
        bar(50, 96, 173, 40, 'rgba(244,246,250,.28)', 0.2) + bar(226, 96, 84, 40, 'var(--gold)', 0.6) +
        '<path class="lt" d="M136 96 V136 M223 96 V136" style="stroke:var(--stage);stroke-width:3"/>' +
        T(268, 162, 'a boarder: about a third', { st: 'fill:var(--gold)' }) + T(136, 162, 'the family', { st: 'fill:var(--lt)' }))),
    '02:2': SVG(
      G(0, 1, AT(30, 30, '<rect class="ln" x="0" y="0" width="300" height="186" rx="3" fill="#1b2535"/><path class="lt" d="M0 34 H300 M0 104 H300 M180 0 V186"/>' +
          T(90, 22, 'household') + T(240, 22, 'occupation reported') +
          person(26, 56, 'ln') + T(52, 72, 'husband', { a: 'start' }) + '<rect class="ln" x="196" y="54" width="88" height="28" rx="3"/>' + '<path class="aus" d="M226 68 l6 6 12-12"/>' +
          person(26, 128, 'ln') + T(52, 140, 'wife', { a: 'start' }) + T(52, 156, 'cooked for boarders', { a: 'start', st: 'fill:var(--lt)' }) +
          '<rect class="lt" x="196" y="124" width="88" height="28" rx="3" style="stroke-dasharray:4 4"/>' + T(240, 143, 'none', { st: 'fill:var(--lt)' })) +
        CAP('Gainful workers: a usual occupation, reported', 236)) +
      G(1, null, CAP('Married white women in cities, 1890', 40) +
        T(40, 86, 'the census figure', { a: 'start' }) + track(40, 94, 290, 26) + bar(40, 94, 60, 26, 'var(--lt)', 0.2) +
        T(40, 152, 'counting the women who kept boarders', { a: 'start' }) + track(40, 160, 290, 26) + bar(40, 160, 160, 26, 'var(--gold)', 0.5) +
        T(208, 178, 'more than double', { a: 'start', st: 'fill:var(--gold);font-weight:600' }))),
    '02:3': SVG(
      G(0, 1, AT(130, 44, '<rect class="ln wash" x="0" y="0" width="100" height="160"/>' + [0, 1, 2, 3, 4, 5].map((r) => '<path class="lt" d="M14 ' + (16 + r * 24) + ' h16 M42 ' + (16 + r * 24) + ' h16 M70 ' + (16 + r * 24) + ' h16"/>').join('')) +
        '<circle class="au" cx="300" cy="64" r="16"/><path class="aus" d="M282 76 L236 100 M286 88 L236 130 M296 92 L236 160" style="stroke-width:1.4;stroke-dasharray:4 5"/>' +
        T(300, 38, 'light and air', { st: 'fill:var(--gold)' }) + CAP('New York’s Tenement House Act, 1901', 232)) +
      G(1, null, AT(56, 96, HOUSE, 2) + '<rect class="aus" x="40" y="166" width="96" height="12" fill="rgba(232,178,58,.25)"/>' + T(88, 204, 'a floor under every home')) +
      G(2, null, AT(244, 76, '<path class="ln" d="M0 0 V104 M52 0 V104"/>' + [0, 1, 2, 3, 4].map((r) => '<path class="' + (r === 4 ? 'aus' : 'ln') + '" d="M0 ' + (12 + r * 22) + ' H52"/>').join('')) + T(270, 204, 'the bottom rung of a ladder'))),
    '02:4': SVG(
      G(0, 1, CAP('Renting a room, or a backyard unit', 34) +
        AT(26, 56, '<rect class="ln wash" x="0" y="0" width="140" height="130"/>' + house(18, 30, 1.6) + house(92, 74, 0.9) + '<path class="aus" d="M112 18 l7 7 14-14"/>') +
        AT(194, 56, '<rect class="ln wash" x="0" y="0" width="140" height="130"/>' + house(18, 30, 1.6) + '<g style="opacity:.45">' + house(92, 74, 0.9) + '</g><path d="M112 12 l16 16 M128 12 l-16 16" style="stroke:var(--red);stroke-width:2.2;stroke-linecap:round"/>') +
        T(96, 208, 'legal in some places') + T(264, 208, 'banned in others')) +
      G(1, null, book('Death rates, the Detroit and Milwaukee studies, and more'))),

    /* ---- Lesson 3: the New Deal mortgage ---- */
    '03:0': SVG(
      G(0, null, CAP('Foreclosures in one day, 1933', 26) +
        Array.from({ length: 1000 }, (_, i) => '<circle class="pop" style="--d:' + (0.2 + (i % 40) * 0.012 + Math.floor(i / 40) * 0.05).toFixed(3) + 's" cx="' + (49 + (i % 40) * 6.6) + '" cy="' + (44 + Math.floor(i / 40) * 6.6) + '" r="2.1" fill="rgba(244,246,250,.55)"/>').join('') +
        T(180, 232, 'Each dot: one home loan', { st: 'fill:var(--lt)' }))),
    '03:1': SVG(
      G(0, null, CAP('A 1920s home loan', 34) + '<path class="ln" d="M40 196 H320"/>' +
        [0, 1, 2, 3].map((i) => bar(52 + i * 56, 182, 32, 14, 'var(--lt)', 0.2 + i * 0.12)).join('') +
        '<rect class="grow" x="276" y="70" width="32" height="126" rx="3" fill="var(--gold)" style="--d:.8s;transform-origin:bottom;transform-box:fill-box"/>' +
        [1, 2, 3, 4, 5].map((y) => T(68 + (y - 1) * 56, 214, 'year ' + y, { st: 'fill:var(--lt)' })).join('') +
        T(140, 170, 'interest, year by year') + T(292, 58, 'the rest, in one lump', { a: 'middle', st: 'fill:var(--gold)' })) +
      G(1, null, AT(56, 52, BANK) + '<path d="M60 52 L108 100" style="stroke:var(--red);stroke-width:2.2;stroke-linecap:round"/>' + T(80, 120, 'lenders failed'))),
    '03:2': SVG(
      G(0, null, CAP('A loan paid down in monthly installments', 34) +
        '<path class="ln" d="M40 196 H320 M40 196 V58"/>' +
        '<path class="aus trace" d="M40 66 C 150 72, 260 112, 316 196"/><circle class="au" cx="316" cy="196" r="4"/>' +
        T(48, 60, 'the balance', { a: 'start' }) + T(40, 214, 'start', { a: 'start', st: 'fill:var(--lt)' }) + T(320, 214, 'year 15: zero', { a: 'end', st: 'fill:var(--gold)' }))),
    '03:3': SVG(
      G(0, 1, '<rect class="ln" x="96" y="34" width="168" height="170" rx="2" style="fill:#1b2535"/>' + T(180, 64, 'UNDERWRITING MANUAL', { st: 'font-size:10px;letter-spacing:.06em' }) + T(180, 98, '1938', { c: 'big', st: 'font-size:22px' }) +
        '<path class="lt" d="M120 128 H240 M120 144 H240 M120 160 H210"/><circle class="au" cx="232" cy="182" r="10"/>' +
        CAP('Federal Housing Administration', 230)) +
      G(1, null, CAP('City maps, neighborhoods graded A to D', 30) + AT(40, 44,
          Array.from({ length: 24 }, (_, i) => { const g = 'ABCDBCCDABCDCBDCBACDDCBA'[i]; const f = { A: 'rgba(110,170,120,.55)', B: 'rgba(110,150,210,.55)', C: 'rgba(220,190,90,.55)', D: 'rgba(200,87,75,.62)' }[g]; return POP(0.1 + i * 0.04, '<rect x="' + ((i % 6) * 47) + '" y="' + (Math.floor(i / 6) * 40) + '" width="44" height="37" rx="2" fill="' + f + '"/>'); }).join('')) +
        [['A', 'rgba(110,170,120,.75)'], ['B', 'rgba(110,150,210,.75)'], ['C', 'rgba(220,190,90,.75)'], ['D', 'rgba(200,87,75,.8)']].map(([g, f], i) => '<rect x="' + (104 + i * 40) + '" y="216" width="12" height="12" rx="2" fill="' + f + '"/>' + T(124 + i * 40, 226, g, { a: 'start' })).join(''))),
    '03:4': SVG(
      G(0, 1, CAP('Levers that remain', 36) +
        icon(20, 76, SHIELD, 'insurance', 0.1) +
        POP(0.25, AT(108, 84, '<path class="ln" d="M0 22 H56"/>' + [0, 1, 2, 3, 4, 5, 6].map((k) => '<path class="lt" d="M' + (k * 9 + 1) + ' 16 V28"/>').join('') + '<circle class="au" cx="56" cy="22" r="4"/>') + T(136, 140, 'the long loan')) +
        POP(0.4, AT(196, 76, '<rect class="ln wash" x="12" y="0" width="24" height="30" rx="2"/><path class="aus" d="M0 40 H48 M40 34 L48 40 L40 46"/>') + T(220, 140, 'loans resold')) +
        POP(0.55, AT(282, 76, DOC(34, 44) + '<path class="aus" d="M30 46 L48 26"/>') + T(306, 140, 'rescuing loans'))) +
      G(1, null, book('Two loans side by side, the map of Tacoma, and more'))),

    /* ---- Lesson 4: the postwar boom ---- */
    '04:0': SVG(
      G(0, null, CAP('Long Island, 1949', 28) +
        Array.from({ length: 6 }, (_, i) => POP(0.15 + i * 0.12, house(28 + i * 52, 52, 1.25))).join('') +
        '<path class="lt" d="M14 100 H346"/>' +
        Array.from({ length: 22 }, (_, i) => POP(0.9 + i * 0.05, person(22 + i * 14.6, 150, 'lt'))).join('') +
        T(180, 204, 'About 3,000 former GIs and their families') + T(180, 222, 'waiting for houses not yet built', { st: 'fill:var(--lt)' }))),
    '04:1': SVG(
      G(0, 1, CAP('A guaranty: a promise to the lender', 36) +
        POP(0.1, AT(24, 76, BANK) + T(48, 144, 'Veterans')) + T(48, 160, 'Administration') +
        POP(0.35, AT(156, 76, BANK) + T(180, 144, 'lender')) +
        POP(0.6, house(272, 74, 1.4) + person(284, 128, 'ln') + T(296, 160, 'veteran')) +
        '<path class="aus" d="M80 98 H146 M138 92 L146 98 L138 104"/>' + T(113, 88, 'up to half') +
        '<path class="ln" d="M212 98 H262 M254 92 L262 98 L254 104"/>' + T(237, 88, 'a loan') +
        T(180, 214, 'little or no down payment', { st: 'fill:var(--lt)' })) +
      G(1, null, CAP('Houses made like cars', 36) +
        POP(0.1, AT(40, 100, '<path class="lt" d="M4 15 V34 H28 V15 M0 18 L16 4 L32 18"/>', 1.4)) +
        POP(0.3, AT(116, 100, '<path class="ln" d="M4 15 V34 H28 V15"/><path class="lt" d="M0 18 L16 4 L32 18"/>', 1.4)) +
        POP(0.5, AT(192, 100, '<path class="ln" d="M0 18 L16 4 L32 18 M4 15 V34 H28 V15"/>', 1.4)) +
        POP(0.7, house(268, 100, 1.4)) +
        '<path class="aus grow" d="M40 172 H316 M306 166 L316 172 L306 178"/>' +
        T(180, 204, 'Levittown, 1949: $7,990') + T(180, 222, 'about two and a half years of median family income', { st: 'fill:var(--lt)' }))),
    '04:2': SVG(
      G(0, null, CAP('Men’s median age at first marriage', 34) +
        '<path class="ln" d="M40 200 H320"/>' +
        '<path class="lt" d="M40 82 L225 184 L320 82" style="stroke-dasharray:5 5"/>' +
        POP(0.2, '<circle class="ln" cx="40" cy="82" r="5" style="fill:var(--stage)"/>' + T(40, 66, '26.1', { a: 'start', st: 'font-weight:700' }) + T(40, 218, '1890', { a: 'start', st: 'fill:var(--lt)' })) +
        POP(0.6, '<circle class="au" cx="225" cy="184" r="6"/>' + T(225, 168, '22.5', { st: 'font-weight:700;fill:var(--gold)' }) + T(225, 218, '1956', { st: 'fill:var(--lt)' })) +
        POP(1, '<circle class="ln" cx="320" cy="82" r="5" style="fill:var(--stage)"/>' + T(320, 66, '26.1', { a: 'end', st: 'font-weight:700' }) + T(320, 218, '1990', { a: 'end', st: 'fill:var(--lt)' })) +
        T(180, 240, 'Only the years named are marked', { st: 'fill:var(--lt);font-size:10px' }))),
    '04:3': SVG(
      G(0, 1, [['the neighbors', 30, 22, 300, 204], ['the builder’s own rule', 62, 48, 236, 152], ['federal practice', 94, 74, 172, 100], ['the deed', 126, 100, 108, 64]].map(([l, x, y, w, h], i) =>
          POP(0.15 + (3 - i) * 0.2, '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" class="' + (i === 3 ? 'ln wash' : 'lt') + '"/>' + T(180, y + 17, l, { st: i === 3 ? '' : 'fill:var(--lt)' }))).join('') +
        house(167, 124, 0.8) + T(180, 244, 'Four layers', { st: 'fill:var(--lt);font-size:10px' })) +
      G(1, null, CAP('1956', 40) +
        T(40, 86, 'veterans of World War II and Korea who were nonwhite', { a: 'start', st: 'font-size:10.5px' }) + track(40, 94, 280, 26) + bar(40, 94, 210, 26, 'var(--lt)', 0.2) + T(256, 112, 'about 7.5%', { a: 'start' }) +
        T(40, 152, 'homes with VA loans, nonwhite head of household', { a: 'start', st: 'font-size:10.5px' }) + track(40, 160, 280, 26) + bar(40, 160, 81, 26, 'var(--gold)', 0.5) + T(128, 178, '2.9%', { a: 'start', st: 'fill:var(--gold);font-weight:600' }))),
    '04:4': SVG(
      G(0, null, '<path class="ln" d="M180 150 L150 200 H210 Z"/><path class="ln" d="M40 150 H320" style="stroke-width:3"/>' + T(180, 236, 'The fight is over weights', { c: 'cap' })) +
      G(1, null, AT(54, 112, '<path class="ln wash" d="M6 0 H38 L44 38 H0 Z"/>') + T(76, 100, 'policy')) +
      G(2, null, AT(158, 112, '<path class="ln wash" d="M6 0 H38 L44 38 H0 Z"/>') + T(180, 100, 'circumstance')) +
      G(3, null, AT(262, 112, '<path class="ln wash" d="M6 0 H38 L44 38 H0 Z"/>') + T(284, 100, 'exclusion'))),
    '04:5': SVG(
      G(0, 1, CAP('Levers that still exist', 30) +
        icon(26, 46, SHIELD, 'guarantees', 0.1) + icon(156, 46, ROAD, 'roads and transit', 0.25) + icon(286, 46, PARCELS, 'land-use rules', 0.4) +
        icon(91, 140, '<path class="ln" d="M4 30 Q24 2 44 30 Z"/><path class="ln" d="M0 30 H48"/><path class="lt" d="M24 8 V30"/>', 'labor law', 0.55) +
        icon(221, 140, HOUSE.replace('<path', '<path transform="translate(8 0)"') + '<path class="aus" d="M10 42 H38 M10 47 H38"/>', 'fair housing law', 0.7)) +
      G(1, null, book('The Shelley case, the Myers family, and more'))),

    /* ---- Lesson 5: 1970 to 2008 ---- */
    '05:0': SVG(
      G(0, null, CAP('The same $40,000 loan, each month', 34) +
        T(30, 92, '1971 · 7.33%', { a: 'start' }) + track(30, 100, 300, 26) + bar(30, 100, 132, 26, 'var(--lt)', 0.3) + T(170, 118, '$275', { a: 'start', st: 'font-weight:600' }) +
        T(30, 164, '1981 · 18.63%', { a: 'start' }) + track(30, 172, 300, 26) + bar(30, 172, 300, 26, 'var(--gold)', 0.7) + T(318, 190, '$623', { a: 'end', c: 'nh', st: 'font-weight:700;fill:#17130a' }))),
    '05:1': SVG(
      G(0, null, CAP('A second paycheck', 34) + house(148, 62, 2) +
        POP(0.2, AT(46, 160, ENV) + T(68, 206, 'first paycheck')) + POP(0.6, AT(270, 160, '<rect class="aus" x="0" y="0" width="44" height="28" rx="2" fill="rgba(232,178,58,.2)"/><path class="aus" d="M0 2 L22 16 L44 2"/>') + T(292, 206, 'second paycheck', { st: 'fill:var(--gold)' })) +
        '<path class="lt" d="M92 166 L140 132 M268 166 L220 132"/>' +
        T(180, 236, 'Married women in the labor force: 40.5% in 1970', { st: 'fill:var(--lt);font-size:10.5px' }))),
    '05:2': SVG(
      G(0, null, CAP('Petaluma, California, 1972', 24) +
        Array.from({ length: 7 }, (_, i) => POP(0.1 + i * 0.08, house(22 + i * 32, 38, 0.85))).join('') +
        '<path class="aus" d="M258 32 V76" style="stroke-width:3"/>' + T(272, 60, 'no more than', { a: 'start', st: 'fill:var(--gold)' }) + T(272, 74, '500 a year', { a: 'start', st: 'fill:var(--gold)' }) +
        T(30, 120, 'what a home sells for', { a: 'start' }) + track(30, 128, 300, 24) + bar(30, 128, 290, 24, 'var(--lt)', 0.4) +
        T(30, 176, 'what it costs to build', { a: 'start' }) + track(30, 184, 300, 24) + bar(30, 184, 130, 24, 'var(--gold)', 0.7) +
        '<path class="aus" d="M166 196 H318" style="stroke-dasharray:4 4"/>' + T(242, 226, 'the gap: something stops builders', { st: 'fill:var(--gold)' }))),
    '05:3': SVG(
      G(0, null, CAP('A national home price index', 32) +
        '<path class="ln" d="M40 200 H330"/>' +
        '<path class="aus trace" d="M40 190 L244 60 L278 128"/>' + '<circle class="au" cx="244" cy="60" r="4"/>' +
        T(132, 108, 'up about 85%', { a: 'end' }) + T(286, 106, 'then down', { a: 'start' }) + T(286, 120, 'about 27%', { a: 'start' }) +
        T(40, 218, '2000', { st: 'fill:var(--lt)' }) + T(244, 218, '2006', { st: 'fill:var(--lt)' }))),
    '05:4': SVG(
      G(0, 1, CAP('Levers that remain', 36) +
        icon(46, 82, PARCELS, 'land-use rules', 0.1) + icon(156, 82, CHECKLIST, 'lending standards', 0.3) +
        POP(0.5, AT(266, 82, BANK, 0.95)) + T(290, 146, 'rules for Fannie Mae') + T(290, 162, 'and Freddie Mac')) +
      G(1, null, book('The savings and loans, five measures, five explanations'))),

    /* ---- Lesson 6: the shortage today ---- */
    '06:0': SVG(
      G(0, null, CAP('How many homes is the country short?', 34) +
        '<path class="ln" d="M30 150 H330"/>' + [0, 2, 4, 6, 8, 10].map((m) => '<path class="lt" d="M' + (30 + m * 30) + ' 144 V156"/>' + T(30 + m * 30, 176, m + 'M', { st: 'fill:var(--lt)' })).join('') +
        POP(0.3, '<circle cx="90" cy="150" r="7" fill="var(--sky)"/>' + T(90, 124, '2M') + T(90, 108, 'Moody’s', { st: 'fill:var(--lt)' })) +
        POP(0.6, '<rect x="141" y="143" width="54" height="14" rx="7" fill="rgba(244,246,250,.35)"/>' + '<path class="lt" d="M168 136 V102"/>' + T(168, 94, '3.7M to 5.5M') + T(168, 78, 'memo to Congress', { st: 'fill:var(--lt)' })) +
        POP(0.9, '<circle cx="330" cy="150" r="7" class="au"/>' + T(330, 124, '10M or more', { a: 'end' }) + T(330, 108, 'White House', { a: 'end', st: 'fill:var(--lt)' })))),
    '06:1': SVG(
      G(0, 1, CAP('A town: 10,000 homes, 9,000 households', 34) +
        T(40, 68, 'homes it has', { a: 'start' }) + T(307, 68, '10,000', { a: 'end' }) + track(40, 76, 280, 22) + bar(40, 76, 250, 22, 'var(--lt)', 0.2) +
        T(40, 124, 'needed at 8% empty', { a: 'start' }) + T(307, 124, 'short about 200', { a: 'end', st: 'fill:var(--gold)' }) + track(40, 132, 280, 22) + bar(40, 132, 250, 22, 'var(--lt)', 0.4) + bar(290, 132, 5, 22, 'var(--gold)', 0.8) +
        T(40, 180, 'needed at 12% empty', { a: 'start' }) + T(307, 180, 'short about 700', { a: 'end', st: 'fill:var(--gold)' }) + track(40, 188, 280, 22) + bar(40, 188, 250, 22, 'var(--lt)', 0.6) + bar(290, 188, 17.5, 22, 'var(--gold)', 1) +
        T(180, 238, 'Nothing was built or torn down', { st: 'fill:var(--lt)' })) +
      G(1, null, CAP('Different questions', 40) +
        icon(76, 84, SALE, '', 0.1) + T(100, 164, 'only homes') + T(100, 180, 'on the market') +
        icon(236, 84, PACE, '', 0.35) + T(260, 164, 'building below') + T(260, 180, 'an earlier pace'))),
    '06:2': SVG(
      G(0, null, CAP('A home, in years of median family income', 34) +
        '<path class="ln" d="M40 200 H330"/>' +
        '<path class="lt" d="M60 114 L129 135 L320 74" style="stroke-dasharray:5 5"/>' +
        POP(0.2, '<circle class="ln" cx="60" cy="114" r="5" style="fill:var(--stage)"/>' + T(60, 98, '2.4', { st: 'font-weight:700' }) + T(60, 218, '1950', { st: 'fill:var(--lt)' })) +
        POP(0.5, '<circle class="ln" cx="129" cy="135" r="5" style="fill:var(--stage)"/>' + T(129, 157, '1.8', { st: 'font-weight:700' }) + T(129, 218, '1970', { st: 'fill:var(--lt)' })) +
        POP(0.8, '<circle class="au" cx="320" cy="74" r="6"/>' + T(312, 62, 'about 3.5', { a: 'end', st: 'font-weight:700;fill:var(--gold)' }) + T(320, 218, '2025', { a: 'end', st: 'fill:var(--lt)' })) +
        T(180, 240, 'An approximate comparison', { st: 'fill:var(--lt);font-size:10px' }))),
    '06:3': SVG(
      G(0, null, '<path class="ln" d="M30 125 H130"/>' + T(80, 112, 'the same figures') +
        '<path class="lt" d="M130 125 C 190 125, 220 64, 290 64 M130 125 H290 M130 125 C 190 125, 220 186, 290 186"/>' +
        '<circle class="ln" cx="290" cy="64" r="5" style="fill:var(--stage)"/><circle class="ln" cx="290" cy="125" r="5" style="fill:var(--stage)"/><circle class="ln" cx="290" cy="186" r="5" style="fill:var(--stage)"/>' +
        CAP('One set of facts, three causes', 236)) +
      G(1, null, T(300, 50, 'land-use rules', { a: 'end' })) +
      G(2, null, T(278, 113, 'money and timing', { a: 'end' })) +
      G(3, null, T(300, 208, 'income at the bottom', { a: 'end' }))),
    '06:4': SVG(
      G(0, 1, CAP('Not undone by policy', 36) +
        icon(46, 82, '<path class="ln" d="M0 44 H48 M0 44 V0"/><path class="aus" d="M2 8 C 14 10, 18 38, 26 38 S 40 20, 46 18"/>', '2020–21 rates', 0.1) +
        icon(156, 82, LAPTOP, 'remote work', 0.3) +
        icon(266, 82, '<rect class="ln wash" x="0" y="0" width="48" height="44"/><path class="lt" d="M12 0 V44 M24 0 V44 M36 0 V44 M0 11 H48 M0 22 H48 M0 33 H48"/>', 'land near jobs, used', 0.5)) +
      G(1, null, CAP('Levers that still exist', 36) +
        icon(28, 82, PARCELS, 'zoning', 0.1) + icon(112, 82, STAMP, 'permitting', 0.25) +
        icon(196, 82, '<rect class="ln wash" x="6" y="0" width="36" height="46" rx="2"/><path class="lt" d="M14 12 H34 M14 22 H34 M14 32 H28"/>', 'building codes', 0.4) +
        icon(280, 82, COIN, 'subsidies', 0.55))),
    '06:5': SVG(G(0, null, book('Seven counts of the shortage, side by side'))),

    /* ---- Lesson 7: what policy could do ---- */
    '07:0': SVG(
      G(0, null, CAP('A home, in years of family income', 30) +
        [[1950, 2.4, 80], [2025, 3.5, 200]].map(([yr, n, x], r) => {
          let s = T(x + 30, 222, String(yr), { st: 'font-weight:600' }) + T(x + 30, 196 - n * 34 - 10, (r ? 'about ' : '') + n, { c: 'big', st: 'font-size:16px' });
          for (let k = 0; k < Math.ceil(n); k++) {
            const part = Math.min(1, n - k);
            s += '<rect class="pop" style="--d:' + (0.3 + r * 0.5 + k * 0.15) + 's" x="' + x + '" y="' + (196 - (k + 1) * 34 + (1 - part) * 30) + '" width="60" height="' + (30 * part) + '" rx="3" fill="' + (r ? 'var(--gold)' : 'var(--lt)') + '"/>';
          }
          return s;
        }).join('') + T(180, 240, 'One block: one year of income', { st: 'fill:var(--lt);font-size:10px' }))),
    '07:1': SVG(
      '<path class="lt" d="M180 30 V226" style="stroke-dasharray:3 5"/>' +
      G(0, null, T(96, 30, 'conditions: not again', { c: 'cap' }) +
        [[LAND, 'open land at the edge'], [FACTORY, 'factories intact'], [HOUSE, 'postponed households'], [PRAM, 'the baby boom']].map(([art, l], i) =>
          POP(0.15 + i * 0.15, AT(12, 50 + i * 44, art, 0.56) + T(54, 70 + i * 44, l, { a: 'start' }))).join('')) +
      G(1, null, T(272, 30, 'levers: still here', { c: 'cap', st: 'fill:var(--gold)' }) +
        [[DOC(40, 46, true), 'the long mortgage'], ['<rect class="ln wash" x="4" y="0" width="40" height="46" rx="2"/>' + T(24, 30, '%', { st: 'font-size:18px;font-weight:700' }), 'the tax code'], [ROAD, 'highways'], [PARCELS, 'local building rules']].map(([art, l], i) =>
          POP(0.15 + i * 0.15, AT(192, 50 + i * 44, art, 0.56) + T(232, 70 + i * 44, l, { a: 'start' }))).join(''))),
    '07:2': SVG(
      G(0, null, T(95, 40, '100 houses') +
        AT(40, 52, Array.from({ length: 100 }, (_, i) => POP(0.1 + i * 0.008, '<rect x="' + ((i % 10) * 11) + '" y="' + (Math.floor(i / 10) * 11) + '" width="8" height="8" rx="1.5" fill="rgba(244,246,250,.5)"/>')).join('')) +
        '<path class="aus" d="M166 48 V170" style="stroke-width:3"/>' + T(166, 190, 'no 101st house', { st: 'fill:var(--gold)' }) +
        T(262, 40, '20 more families') +
        AT(212, 66, Array.from({ length: 20 }, (_, i) => POP(1 + i * 0.03, '<circle cx="' + ((i % 5) * 22 + 6) + '" cy="' + (Math.floor(i / 5) * 22 + 6) + '" r="5" fill="var(--sky)"/>')).join('')) +
        T(180, 228, 'A grant for every family: the same houses, higher prices', { st: 'fill:var(--lt);font-size:10.5px' }))),
    '07:3': SVG(
      G(0, null, CAP('Whose needs come first?', 36) + [52, 136, 222, 308].map((x) => '<circle class="lt" cx="' + x + '" cy="104" r="34" style="stroke-dasharray:3 5"/>').join('')) +
      G(1, null, AT(28, 80, CRANE) + T(52, 166, 'homes allowed')) +
      G(2, null, AT(114, 82, WALLET) + T(136, 166, 'who can pay')) +
      G(3, null, AT(198, 86, KEY) + T(222, 166, 'renters housed')) +
      G(4, null, AT(284, 76, FAMILY) + T(308, 166, 'young families'))),
    '07:4': SVG(
      G(0, 1, CAP('Which lever comes first?', 40) +
        [0, 1, 2, 3].map((i) => POP(0.1 + i * 0.15, '<rect class="ln wash" x="' + (36 + i * 76) + '" y="78" width="60" height="70" rx="6"/>' + T(66 + i * 76, 126, '?', { st: 'font-size:28px;font-weight:700;fill:var(--lt)' }))).join('') +
        T(180, 190, 'Partly a question of whose years count most', { st: 'fill:var(--lt)' })) +
      G(1, null, book('Eight levers, four positions, what the series settled'))),

    /* ---- The pack introduction ---- */
    'intro:0': SVG(
      G(0, null, CAP('Seven eras of the American home', 40) + '<path class="ln grow" d="M30 140 H330" style="--d:.1s"/>' +
        Array.from({ length: 7 }, (_, i) => POP(0.3 + i * 0.15, house(16 + i * 50, 84, 0.85) + '<circle cx="' + (30 + i * 50) + '" cy="140" r="5" class="' + (i === 0 ? 'au' : 'ln') + '" style="fill:' + (i === 0 ? 'var(--gold)' : 'var(--stage)') + '"/>' + T(30 + i * 50, 166, String(i + 1)))).join('') +
        T(30, 200, 'frontier', { a: 'start', st: 'fill:var(--lt)' }) + T(330, 200, 'today', { a: 'end', st: 'fill:var(--lt)' }))),
    'intro:1': SVG(
      G(0, null, [[SECTION, '1'], [TENEMENT, '2'], [DOC(40, 48, true), '3'], [HOUSE + '<path class="ln" transform="translate(36 0)" d="M0 18 L16 4 L32 18 M4 15 L4 34 L28 34 L28 15"/>', '4']].map(([art, n], i) =>
        POP(0.15 + i * 0.3, AT(70 + (i % 2) * 140, 36 + Math.floor(i / 2) * 104, art, 1.3) + T(48 + (i % 2) * 140, 70 + Math.floor(i / 2) * 104, n, { c: 'big', st: 'font-size:18px' }))).join(''))),
    'intro:2': SVG(
      G(0, 1, [[ENV + AT(14, 10, ENV), '5'], [house(0, 4, 1) + '<path class="lt" transform="translate(36 4)" d="M0 18 L16 4 L32 18 M4 15 L4 34 L28 34 L28 15" style="stroke-dasharray:3 4"/>', '6'], ['<rect class="ln wash" x="0" y="6" width="16" height="30" rx="3"/><rect class="ln wash" x="22" y="6" width="16" height="30" rx="3"/><rect class="ln wash" x="44" y="6" width="16" height="30" rx="3"/>', '7']].map(([art, n], i) =>
        POP(0.15 + i * 0.3, AT(40 + i * 108, 90, art, 1.2) + T(26 + i * 108, 82, n, { c: 'big', st: 'font-size:18px' }))).join('')) +
      G(1, null, CAP('The same five measures in every lesson', 40) +
        [['$', 'price'], ['⌂', 'household'], ['⚒', 'work'], ['○○', 'marriage'], ['•', 'births']].map(([g, l], i) =>
          POP(0.1 + i * 0.12, '<circle class="ln wash" cx="' + (44 + i * 68) + '" cy="112" r="24"/>' + T(44 + i * 68, 119, g, { st: 'font-size:18px;font-weight:700;fill:var(--gold)' }) + T(44 + i * 68, 158, l))).join(''))),
    'intro:3': SVG(
      G(0, null, soldier(30, 40, 0.95) + AT(186, 50, SECTION, 3) + CAP('January 1, 1863', 232))),
  };
  Object.keys(ILL).forEach((k) => { ILL[k] = keepFill(ILL[k]); });

  /* ---------- Lesson 1 drawn with generated art ----------
     The same scenes, with the illustration library in place of line drawings. "__STYLE__" becomes the chosen
     set's folder. A picture lights up (cross-fades to its highlight) on the line given in data-lit, or else on the
     line its group appears; data-lit="none" keeps it at rest. Facts stay as live text, never in the pictures. */
  const PIC = (name, x, y, s, lit) => '<g class="pic"' + (lit != null ? ' data-lit="' + lit + '"' : '') + '>' +
    '<image class="rest" href="art/__STYLE__/' + name + '-rest.webp" x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '"/>' +
    '<image class="hi" href="art/__STYLE__/' + name + '-hi.webp" x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '"/></g>';
  const ILLP = {
    '01:0': SVG(
      G(0, 1, PIC('s1-1a', 6, 34, 160, 'none') + PIC('s4-1a', 178, 30, 166, 0) +
        T(261, 204, 'one quarter section: 160 acres', { st: 'fill:var(--gold)' }) + CAP('Along Cub Creek, Nebraska, 1863', 232)) +
      G(1, null, PIC('s5-1a', 100, 20, 160, 1) + CAP('The Otoe and Missouria treaty, 1854', 222))),
    '01:1': SVG(
      G(0, 1, PIC('s1-1b', 0, 36, 168, 'none') +
        T(264, 64, 'Five years on the claim', { c: 'cap' }) +
        [0, 1, 2, 3, 4].map((i) => POP(0.25 + i * 0.18, '<rect x="' + (186 + i * 32) + '" y="84" width="26" height="26" rx="5" class="ln wash"/>' + T(199 + i * 32, 102, String(i + 1), { st: 'font-weight:600' }))).join('') +
        '<path class="ln grow" d="M186 124 H342" style="stroke:var(--gold)"/>' +
        T(264, 150, 'living on it, building a dwelling,') + T(264, 166, 'cultivating the land')) +
      G(1, null, CAP('Making a farm', 40) +
        [['s4-2a', 'wagons'], ['s4-2b', 'wells'], ['s4-3a', 'fencing'], ['s4-3b', 'seed'], ['s4-4a', 'horses']].map(([n, l], i) =>
          POP(0.15 + i * 0.15, PIC(n, i * 72 - 2, 66, 76, 'none') + T(i * 72 + 36, 160, l))).join(''))),
    '01:2': SVG(
      G(0, 3, CAP('Three ways sovereignty was ended', 34) +
        POP(0.15, PIC('s5-1a', 12, 56, 104, 'none') + T(64, 178, 'treaty')) +
        POP(0.4, PIC('s6-1a', 128, 56, 104, 1) + T(180, 178, 'purchase') + T(180, 192, 'between empires')) +
        POP(0.65, AT(262, 82, '<path class="ln" d="M4 48 H76" style="stroke-dasharray:6 6"/><path class="ln" d="M12 30 L40 48 L12 66 M34 30 L62 48 L34 66"/>') + T(296, 178, 'force'))) +
      G(1, 3, T(180, 226, '1803: Louisiana, bought from France', { c: 'cap', st: 'fill:var(--gold)' })) +
      G(3, null, PIC('s4-3a', 100, 20, 160, 3) + CAP('Shut out by the rules', 186) +
        T(180, 212, 'Chinese immigrants after 1882') + T(180, 228, 'married women, unless heads of household'))),
    '01:3': SVG(
      G(0, null, PIC('s5-1b', 132, 6, 96, 0) + T(180, 116, 'titles to the land', { st: 'fill:var(--lt)' })) +
      G(1, null, PIC('s1-1b', 28, 126, 104, 1)) +
      G(2, null, PIC('s4-4b', 128, 126, 104, 2)) +
      G(3, null, PIC('s5-1a', 228, 126, 104, 3))),
    '01:4': ILL['01:4'].replace(/<g data-at="1">[\s\S]*$/, '') .replace(/<\/svg>$/, '') +
      G(1, null, CAP('Land policy remains', 30) + PIC('s3-4a', 104, 34, 152, 1) +
        T(180, 210, 'Who owns land, what may be built,') + T(180, 226, 'and what is subsidized')) + '</svg>',
    '01:5': SVG(G(0, null, PIC('s5-4b', 100, 16, 160, 0) + CAP('Why families were large, who lost land, and the evidence', 214))),
  };
  Object.keys(ILLP).forEach((k) => { ILLP[k] = keepFill(ILLP[k]); });
