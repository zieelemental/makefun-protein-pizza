import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One kilo of pizza, 150 grams of protein — no powder, no compromise. " +
  "The crust is 250 g of Greek yoghurt kneaded with 250 g of flour, rolled thin and blistered in the oven. " +
  "On it: rich tomato sauce, 200 g of melting mozzarella, 150 g of smoky grilled chicken, a snowfall of parmesan. " +
  "That's 150 g of protein in a whole kilo of proper pizza — a full pie you can finish, slice after slice, no food coma. " +
  "Shop-bought ingredients, one tray, 25 minutes in a home oven. " +
  "Bake it tonight: it eats like a cheat meal and works like a gym meal.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), PITCH, "utf8");
