import { currencies } from "@/lib/currency";

export async function GET() {
  return Response.json(currencies);
}
