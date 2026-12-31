# موقع مكتبة مهارات اطلس AI (مجاني بالكامل)

موقع ثابت (HTML + CSS + JS بدون أي سيرفر أو قاعدة بيانات أو خطوة بناء) مستوحى من تصميم ماڤن مع هوية **اطلس AI**، يدعم:
- تبديل **الثيم الداكن (أزرق غامق بألوان باردة) / الفاتح (Neumorphic بارد)**
- تبديل **العربية (RTL) / الإنجليزية (LTR)**
- فلترة تصنيفات + بحث فوري
- معاينة فيديو منبثقة لكل مهارة + تحميل `ZIP` مباشر
- تبويب تثبيت لـ **Antigravity** و **Claude Code** مع نسخ المسار والأمر بنقرة واحدة

---

## 1) تعديل روابط حساباتك أو إضافة مهارة جديدة

كل البيانات في ملف واحد فقط: **`skills-data.js`**

- عدّل روابط حساباتك داخل `site.links` (`youtube`, `instagram`, `telegram`).
- عند رفع فيديوهاتك على يوتيوب، ضع معرّف الفيديو في `youtubeId` داخل `tutorials` ليفتح مباشرة داخل النافذة المنبثقة.
- لإضافة مهارة جديدة:
  1. ضع ملف `ZIP` داخل مجلد `downloads/`.
  2. ضع صورة الغلاف (ومقطع فيديو معاينة إن وجد) داخل مجلد `media/`.
  3. انسخ أي عنصر داخل مصفوفة `skills` في `skills-data.js` وعدّل العنوان والوصف واسم الملف والحجم.

---

## 2) النشر المجاني على GitHub Pages (مثل `dagreatmeevo-svg.github.io/maven/`)

1. افتح حسابك في [GitHub](https://github.com) وأنشئ مستودعاً جديداً (Public) مثلاً باسم `atlas-ai`.
2. ارفع جميع محتويات هذا المجلد داخل المستودع (أو عبر Git):
   ```powershell
   git init
   git add .
   git commit -m "Launch Atlas AI free skills hub"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/atlas-ai.git
   git push -u origin main
   ```
3. اذهب إلى **Settings → Pages** داخل المستودع.
4. تحت **Source** اختر **Deploy from a branch** → الفرع `main` → المجلد `/ (root)` → ثم **Save**.
5. خلال دقيقة سيصبح موقعك مباشراً ومجانياً للأبد على الرابط:
   `https://<USERNAME>.github.io/atlas-ai/`

### بديل سريع بدون Git (سحب وإفلات):
- **Netlify Drop**: ارفع هذا المجلد مباشرة عبر `https://app.netlify.com/drop` للحصول على رابط فوري مجاني.
- **Cloudflare Pages**: أنشئ مشروعاً جديداً واختر Direct Upload ثم ارفع محتويات المجلد.
