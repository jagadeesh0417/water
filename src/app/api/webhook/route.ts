import { NextRequest } from "next/server";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { generateOrderId } from "@/lib/utils";

export async function POST(request: NextRequest) {
  const sig = request.headers.get("stripe-signature")!;
  const body = await request.text();

  try {
    const stripe = getStripe();
    const event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const supabase = createAdminClient();

      const customerEmail = session.customer_email || session.customer_details?.email;
      const customerName = session.customer_details?.name || "Guest";

      const { data: customerRecord } = await supabase
        .from("customers")
        .upsert(
          {
            email: customerEmail,
            name: customerName,
            stripe_customer_id: typeof session.customer === "string" ? session.customer : session.customer?.toString(),
          },
          { onConflict: "email" }
        )
        .select()
        .single();

      await supabase.from("orders").insert({
        order_id: generateOrderId(),
        customer_id: customerRecord?.id || null,
        total: (session.amount_total || 0) / 100,
        currency: session.currency?.toUpperCase() || "USD",
        status: "processing",
        payment_intent: typeof session.payment_intent === "string" ? session.payment_intent : null,
        shipping_address: session.shipping_cost
          ? {
              line1: session.shipping_cost as unknown as string,
            }
          : null,
      });
    }

    return Response.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return Response.json({ error: "Webhook error" }, { status: 400 });
  }
}
