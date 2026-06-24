import { NextRequest } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    return Response.json({ user: data.user, session: data.session });
  } catch (error) {
    console.error("Auth error:", error);
    return Response.json({ error: "Invalid credentials" }, { status: 401 });
  }
}
