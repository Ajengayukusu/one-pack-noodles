import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `MISO-PEANUT NOODLE UPGRADE

Broth boost: 1 tbsp miso, 1 tbsp peanut butter, 1 tsp sesame oil, 1 tsp chili crisp, juice of half a lime, 1 tsp sugar. Protein: 100 g sliced chicken thigh. Vegetables: 1 spring onion, sliced; 1 small carrot, matchsticks; 1 handful spinach. Egg: 1 egg. Toppings: 1 tbsp sesame seeds.

Cook: boil 500 ml water over high heat. Add noodles and seasoning sachet; cook 2 min. Stir in miso, peanut butter, sesame oil, chili crisp, sugar and chicken; simmer on medium 3 min until cooked. Add carrot and spinach; cook 1 min. Crack the egg in, cover, cook on low 2 min for a runny yolk. Turn off heat, add lime juice, rest 1 min. Serve with egg, spring onion and sesame seeds.

Variations: swap chicken for 100 g mushrooms plus 1 tsp soy sauce; or swap peanut butter for 1 tbsp tahini and a pinch of smoked paprika.

Tips: 1) Cook noodles underdone; they finish in the broth. 2) Add lime off heat so it stays bright. 3) Eat at once; noodles go soggy if left.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
