
import { readFile } from "node:fs/promises";
import { getSupabase } from "../src/config/supabase.js";

async function seed() {
  const supabase = getSupabase();

  console.log("Starting Twiggy Genie dataset import...");

  const restaurants = JSON.parse(
    await readFile(
      new URL("../../dataset/restaurants.json", import.meta.url),
      "utf-8"
    )
  );

  const dishes = JSON.parse(
    await readFile(
      new URL("../../dataset/dishes.json", import.meta.url),
      "utf-8"
    )
  );

  if (
    !Array.isArray(restaurants) ||
    restaurants.length !== 120 ||
    !Array.isArray(dishes) ||
    dishes.length !== 3000
  ) {
    throw new Error("Unexpected dataset structure or record count");
  }

  console.log(`Restaurants found: ${restaurants.length}`);
  console.log(`Dishes found: ${dishes.length}`);

  const { error: restaurantError } = await supabase
    .from("restaurants")
    .upsert(restaurants, { onConflict: "id" });

  if (restaurantError) throw restaurantError;

  console.log("Restaurants imported successfully.");

  const batchSize = 250;

  for (let i = 0; i < dishes.length; i += batchSize) {
    const batch = dishes.slice(i, i + batchSize);

    const { error } = await supabase
      .from("dishes")
      .upsert(batch, { onConflict: "id" });

    if (error) throw error;

    console.log(
      `Imported ${Math.min(i + batchSize, dishes.length)}/${dishes.length} dishes`
    );
  }

  const { count: restaurantCount, error: rError } =
    await supabase
      .from("restaurants")
      .select("*", { count: "exact", head: true });

  const { count: dishCount, error: dError } =
    await supabase
      .from("dishes")
      .select("*", { count: "exact", head: true });

  if (rError) throw rError;
  if (dError) throw dError;

  console.log("\n=================================");
  console.log("     DATASET IMPORT SUMMARY");
  console.log("=================================");
  console.log(`Restaurants : ${restaurantCount}`);
  console.log(`Dishes      : ${dishCount}`);

  if (restaurantCount !== 120 || dishCount !== 3000) {
    throw new Error("Database record count mismatch");
  }

  console.log("Status      : Successfully imported");
  console.log("=================================");
}

seed().catch((error) => {
  console.error("Dataset import failed:", error);
  process.exitCode = 1;
});
