import { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { distributorSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = distributorSchema.parse(body);

    const supabase = createAdminClient();
    const { error } = await supabase.from("distributor_applications").insert([
      {
        name: data.name,
        company: data.company,
        country: data.country,
        email: data.email,
        phone: data.phone,
        message: data.message,
      },
    ]);

    if (error) throw error;

    return Response.json({ success: true });
  } catch (error) {
    console.error("Distributor error:", error);
    return Response.json({ error: "Failed to submit application" }, { status: 500 });
  }
}
