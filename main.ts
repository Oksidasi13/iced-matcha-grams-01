const fs = require("fs");
const path = require("path");

const entry = `Iced Matcha Latte (1 glass)
4g ceremonial matcha, 50g water at 75°C, 140g cold milk, 10g honey, 90g ice.
1. Sift matcha into a bowl. Whisk with 15g water to a paste, add the rest, then whisk brisk M-strokes 25 seconds until foamy and lump-free.
2. Whisk in honey while warm.
3. Add ice and milk to a glass; pour matcha slowly over the ice to layer. Stir to drink.
Tip: Keep water at 75°C, never 85°C+: hotter turns it bitter. 4g matcha to 140g milk stays vivid as ice melts.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
