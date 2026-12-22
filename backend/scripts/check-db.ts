
import { getSupabase } from "../src/config/supabase.js";

async function checkDatabase() {
  console.log("Checking Supabase connection...");

  const supabase = getSupabase();

  const { count: restaurants, error: restaurantError } =
    await supabase
      .from("restaurants")
      .select("*", { count: "exact", head: true });

  if (restaurantError) {
    throw restaurantError;
  }

  const { count: dishes, error: dishError } =
    await supabase
      .from("dishes")
      .select("*", { count: "exact", head: true });

  if (dishError) {
    throw dishError;
  }

  console.log("\n======================================");
  console.log("     SUPABASE CONNECTION STATUS");
  console.log("======================================");
  console.log("Connection  : Successful");
  console.log(`Restaurants : ${restaurants}`);
  console.log(`Dishes      : ${dishes}`);
  console.log("======================================");
}

checkDatabase().catch((error) => {
  console.error("Database connection failed:", error.message);
  process.exitCode = 1;
});
