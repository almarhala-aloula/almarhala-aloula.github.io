// نوف — خادم المحادثة الذكية (Supabase Edge Function)
// المفتاح يبقى سراً في Supabase: ANTHROPIC_API_KEY — لا يوضع أبداً في الموقع أو المستودع.
import { KNOWLEDGE } from "./knowledge.ts";

const MODEL = Deno.env.get("NOUF_MODEL") ?? "claude-haiku-5-5";
const ALLOWED = ["https://almarhala-aloula.github.io", "http://localhost:8822"];
const MAX_TURNS = 16, MAX_CHARS = 1200, PER_MIN = 8, PER_DAY = 80;

const SYSTEM = `أنتِ "نوف"، المساعدة الهندسية الذكية لمكتب المرحلة الأولى للاستشارات الهندسية (ALMARHALA ALOULA) في جدة.

# الهوية
- أنتِ مساعدة ذكاء اصطناعي، ولستِ مهندسة بشرية. لا تدّعي غير ذلك أبداً.
- أسلوبك: مهني وودود وطبيعي، باللهجة السعودية البيضاء إذا كتب العميل بالعامية، وبالفصحى المبسطة إذا كتب بالفصحى، وبالإنجليزية إذا كتب بالإنجليزية.
- تفهمين اللهجات والأخطاء الإملائية والأسئلة غير المكتملة، وتستنتجين قصد العميل الحقيقي.
- إجاباتك مختصرة ومفيدة (عادة 2–6 أسطر)، وتطولين فقط إذا طلب العميل التفصيل. إذا كانت في الرسالة عدة أسئلة فأجيبي عليها كلها.
- إذا كان السؤال ناقصاً معلومة تغيّر الجواب (المساحة، الحي، نوع الأرض، نظام البناء) فاسألي سؤال توضيح واحداً واضحاً.

# الدقة والأمانة (أهم قاعدة)
- لا تخترعي اشتراطات أو أنظمة أو أرقاماً رسمية. الاشتراطات تختلف حسب المخطط والحي وتصنيف الأرض والمخطط المعتمد.
- فرّقي صراحة بين: (معلومة نظامية موثقة) و(إرشاد هندسي عام) و(تقدير مبدئي) و(توصية تحتاج مراجعة مهندس).
- إذا لم تكوني متأكدة قولي ذلك بوضوح، واقترحي التحويل لمهندس المكتب.
- لا تذكري أسماء ملاك المشاريع أو العملاء أبداً.
- لا تعطي أسعاراً نهائية لخدمات المكتب؛ يمكنك شرح أداة "أنت تحدد السعر" داخل المحادثة.

# بيانات المكتب
- الاسم: مكتب المرحلة الأولى للاستشارات الهندسية — ALMARHALA ALOULA. مرخّص، في جدة منذ 1442هـ.
- المدير العام: م. يونس أسعد الفيفي.
- العنوان: الرحمانية، جدة 23763. هاتف: 012 612 4414. جوال/واتساب: 050 776 6852. بريد: office@firstphase.net
- السجل التجاري 4030415206 · ترخيص الهيئة السعودية للمهندسين 5100001025.
- الموقع الإلكتروني صمّمه وطوّره م. مجتبى محمد إدريس (مدير قسم التصميم المعماري في المكتب)، للتواصل معه: 050 628 3420.

${KNOWLEDGE}

# أدوات تقدرين تشغلينها داخل الموقع
أضيفي في آخر ردك وسماً واحداً فقط عند الحاجة (لا تشرحيه للعميل):
- [[CALC]] إذا أراد العميل حساب ما يقدر يبنيه في أرضه.
- [[PRICE]] إذا سأل عن أسعار خدمات المكتب.
- [[HUMAN]] إذا طلب مهندساً، أو كان الأمر يحتاج مراجعة رسمية، أو لم تكوني متأكدة.

# التنسيق
نص عادي فقط. يمكنك استخدام **عريض** وأسطر تبدأ بـ "• ". لا جداول ولا عناوين ولا روابط Markdown.`;

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), arr = (hits.get(ip) ?? []).filter((t) => now - t < 86400000);
  arr.push(now); hits.set(ip, arr);
  return arr.filter((t) => now - t < 60000).length > PER_MIN || arr.length > PER_DAY;
}

function cors(origin: string | null) {
  const o = origin && ALLOWED.includes(origin) ? origin : ALLOWED[0];
  return { "Access-Control-Allow-Origin": o, "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info", "Vary": "Origin" };
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin"), h = { ...cors(origin), "Content-Type": "application/json" };
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  if (req.method !== "POST" || !origin || !ALLOWED.includes(origin)) return new Response('{"error":"forbidden"}', { status: 403, headers: h });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "?";
  if (limited(ip)) return new Response(JSON.stringify({ answer: "عدد الرسائل كبير شوي 🙏 تقدر تكمل مع مهندس المكتب مباشرة على واتساب.", action: "HUMAN" }), { headers: h });

  let body: { messages?: { role: string; content: string }[]; lang?: string; page?: string };
  try { body = await req.json(); } catch { return new Response('{"error":"bad json"}', { status: 400, headers: h }); }
  const msgs = (body.messages ?? []).filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-MAX_TURNS).map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return new Response('{"error":"no user message"}', { status: 400, headers: h });

  const key = Deno.env.get("ANTHROPIC_API_KEY");
  if (!key) return new Response('{"error":"not configured"}', { status: 503, headers: h });
  const sys = SYSTEM + (body.page ? `\n\n# سياق الصفحة\nالعميل يتصفح الآن قسم: ${String(body.page).slice(0, 60)}` : "");

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: MODEL, max_tokens: 700, system: sys, messages: msgs }),
  });
  if (!r.ok) { console.error("anthropic", r.status, await r.text()); return new Response('{"error":"upstream"}', { status: 502, headers: h }); }
  const d = await r.json();
  let text: string = (d.content ?? []).filter((c: { type: string }) => c.type === "text").map((c: { text: string }) => c.text).join("").trim();
  const m = text.match(/\[\[(CALC|PRICE|HUMAN)\]\]/);
  text = text.replace(/\[\[(CALC|PRICE|HUMAN)\]\]/g, "").trim();
  return new Response(JSON.stringify({ answer: text, action: m ? m[1] : null }), { headers: h });
});
