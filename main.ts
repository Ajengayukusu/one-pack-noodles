import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `CREAMY MISO-PEANUT NOODLES

Broth boost: 1 tbsp miso, 1 tbsp peanut butter, 1 tsp sesame oil, 1 tsp chili crisp, juice of half a lime, 1 tsp sugar. Protein: 100 g sliced chicken thigh. Vegetables: 1 spring onion, sliced; 1 carrot, matchsticks; 1 handful spinach. Egg: 1 egg. Topping: 1 tbsp toasted sesame seeds.

Boil 500 ml water on high. Add noodles and seasoning sachet; cook 2 min. Whisk miso and peanut butter into a ladle of hot broth, stir in sesame oil, chili crisp, sugar and chicken; simmer on medium 3 min. Add carrot and spinach; cook 1 min. Slide the egg in from a bowl, cover, cook on low 2 min for a runny yolk. Off heat, stir in lime juice, rest 1 min. Top with spring onion and sesame seeds.

Variations: swap chicken for 100 g sliced mushrooms; or swap peanut butter for 1 tbsp tahini and a pinch of smoked paprika.

Tips: 1) Cook noodles underdone; they finish in the broth. 2) Add lime off heat so it stays bright. 3) Serve at once; noodles soak up broth and go soggy.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
