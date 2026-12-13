# تفعيل نوف الذكية (Claude) — مرة واحدة

المفتاح السري يبقى داخل Supabase فقط. لا يوضع في الموقع ولا في GitHub.

1. **مفتاح Claude:** من console.anthropic.com ← API Keys ← Create Key. حط حد صرف شهري من Billing ← Limits (مثلاً 20$).
2. **إضافة المفتاح كسر في Supabase:** مشروعك ← Edge Functions ← Secrets ← Add:
   - `ANTHROPIC_API_KEY` = المفتاح (تكتبه بنفسك هنا فقط)
3. **نشر الدالة:** Edge Functions ← Deploy a new function ← الاسم `nouf-chat` ← الصق محتوى `functions/nouf-chat/index.ts` و `functions/nouf-chat/knowledge.ts`.
   أو من الطرفية: `supabase functions deploy nouf-chat`
4. **ربط الموقع:** في `assets/data.js` داخل `window.NOUF`:
   - `aiEndpoint: "https://<PROJECT>.supabase.co/functions/v1/nouf-chat"`
   - `aiKey: "<anon public key>"`  ← المفتاح العام فقط، **ليس service_role**

الحماية المدمجة: يقبل الطلبات من رابط الموقع فقط، 8 رسائل بالدقيقة و80 باليوم لكل زائر، ورد أقصاه 700 توكن.
إذا تعطل الخادم ترجع نوف تلقائياً للإجابات المدمجة بدون ما يلاحظ الزائر.

تحديث معلومات نوف: عدّل `assets/data.js` ثم أعد توليد `knowledge.ts` وأعد نشر الدالة.
