import { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { contactSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = contactSchema.parse(body);

    const supabase = createAdminClient();
    const { error } = await supabase.from("contact_messages").insert([
      {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject,
        message: data.message,
      },
    ]);

    if (error) throw error;

    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact error:", error);
    return Response.json({ error: "Failed to send message" }, { status: 500 });
  }
}
