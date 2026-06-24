import { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("orders")
      .select("*, order_items(*), customers(*)")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) throw error;
    return Response.json(data);
  } catch (error) {
    console.error("Orders error:", error);
    return Response.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}
