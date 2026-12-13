import { getClient } from "@/lib/leads";
import { kaufVerarbeiten } from "@/lib/kurse";
import { leseKursWebhook, WebhookFehler } from "@/lib/kurs-webhook";
export const runtime="nodejs";
export const maxDuration=30;
export async function HEAD(){return new Response(null,{status:204});}
export async function POST(req:Request){
  try {
    const kauf=await leseKursWebhook(req,process.env.THRIVECART_WEBHOOK_SECRET,process.env.THRIVECART_ACCOUNT||"sabala-mentoring");
    if(!kauf)return Response.json({ok:true});
    const db=getClient();if(!db)return Response.json({ok:false},{status:503});
    return Response.json({ok:true,...await kaufVerarbeiten(db,kauf)});
  } catch(e) {
    // Weder Kaufdaten noch Secret in Logs oder Antworten ausgeben.
    const status=e instanceof WebhookFehler?e.status:503;
    console.error("[kurs-webhook] Verarbeitung fehlgeschlagen",status);
    return Response.json({ok:false},{status});
  }
}
