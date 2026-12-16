// Kitchen candle: an original inspired-by recipe built only from the public notes
// (rich mahogany, black teakwood, dark oak, frosted lavender). Not a proprietary formula.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const lines = [
  'Mahogany Teakwood-Inspired Kitchen Candle',
  'Original blend from public notes only, not the proprietary formula.',
  'One 220 ml jar. Need: scale, heatproof jug, thermometer, saucepan.',
  '',
  'Weigh out (200 g pour):',
  '- 184 g soy-coconut container wax',
  '- 16 g fragrance (8% load): 6 g rich mahogany, 5 g black teakwood,',
  '  3 g dark oak, 2 g frosted lavender',
  '- 1 pre-tabbed cotton wick for a 70-75 mm jar (about CD-12)',
  '',
  '1. Stick the wick dead-centre in the clean, dry jar; clip it upright.',
  '2. Melt wax in jug over simmering water to 75 C, stirring now and then.',
  '3. Off heat, cool to 60 C; add all 16 g fragrance, stir slowly 2 min.',
  '   Adding cool keeps lavender a frosty top note over the deep woods.',
  '4. At 55 C pour slowly down the side; tap jar to release bubbles.',
  '5. Cool 24 h, trim wick to 5 mm, cure 7-14 days: woods deepen,',
  '   lavender softens. First burn: let wax melt to the edges.',
  '',
  'Safety: heatproof surface, never unattended, max 4 h, stop at 10 mm wax left;',
  'keep from children, pets and anything flammable.',
];

const text = lines.join('\n') + '\n';
if (text.length < 1 || text.length > 1000) throw new Error(`entry is ${text.length} chars`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
