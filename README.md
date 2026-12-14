# Creative VIP Marketing — الموقع الرسمي

> **من فكرتك... للمبيعات!**
> أهلاً بك في Creative VIP Marketing — نساعدك في نمو مشروعك عبر التسويق الرقمي، تصميم المواقع، إدارة الإعلانات، وصناعة محتوى احترافي.

موقع تعريفي (Landing Page) عربي بالكامل `dir="rtl"`، متجاوب 100% مع الموبايل (Mobile-First)، مبني بـ HTML5 و CSS و JavaScript خفيف بدون أي مكتبات خارجية غير خط Cairo.

## 🎨 الهوية البصرية (مستخرجة من اللوجو)

| اللون | الكود | الاستخدام |
|---|---|---|
| أزرق ملكي | `#00059F` | اللون الأساسي، الهيدر، الخلفيات الداكنة |
| أزرق سماوي | `#3EA1FC` | لمسات وتأكيدات، حالات التركيز |
| ذهبي | `#EDC214` | أزرار الدعوة لاتخاذ إجراء (CTA) |
| أبيض | `#FFFFFF` | النصوص على الخلفيات الداكنة |

**الخط:** [Cairo](https://fonts.google.com/specimen/Cairo) بكل الأوزان من 200 لـ 900.

## 🧭 أقسام الموقع

1. **الرئيسية (Hero):** الرسالة الترحيبية والشعار + زر استشارة مجانية على الواتساب.
2. **الأرقام:** توصية 100% من 201 تقييم.
3. **الخدمات:** إدارة الإعلانات، تصميم المواقع والمتاجر، صناعة المحتوى والريلز، UGC، فويس أوفر، الديزاين والهوية. كل خدمة ليها زرار واتساب برسالة جاهزة.
4. **معرض الأعمال:** Behance، الريلز، موديل UGC، الفويس أوفر.
5. **ليه إحنا؟** و **خطوات الشغل**.
6. **آراء العملاء:** رابط مجلد آراء العملاء على Google Drive.
7. **تواصل معانا:** بيانات التواصل الكاملة + نموذج يحوّل البيانات لرسالة واتساب جاهزة + خريطة.
8. **زر واتساب عائم** ظاهر في كل الصفحة.

## 📞 بيانات التواصل الرسمية

- **العنوان:** حسن الشريف بجوار معرض أثاث أبو شامة، مدينة نصر، القاهرة، مصر
  (المقر المسجل: وحدة E39، الدور الأول، 57 حسن الشريف، المنطقة الثامنة، مدينة نصر)
- **الهاتف:** [+20 10 11669700](tel:+201011669700)
- **الواتساب:** [+20 12 76674634](https://wa.me/201276674634)
- **البريد الإلكتروني:** [mohamed@creativeyb.com](mailto:mohamed@creativeyb.com)
- **التقييم:** توصية 100% (201 تقييم)

## 🔗 معارض الأعمال

- آراء العملاء: https://drive.google.com/drive/folders/1RlYFZYHeg7ZhXm_Sl_270nKY35-Vp2ku?usp=sharing
- أعمال الديزاين (Behance): https://www.behance.net/creativevipmarketing
- أعمال موديل UGC: https://drive.google.com/drive/folders/1S5W3gzU6_80qBfA-oNMYSZLW1rkuG9IU?usp=sharing
- أعمال الفيديوهات الفويس أوفر: https://drive.google.com/drive/folders/1f0BI0kxQt2V6wGqIpYBvYHiRHSiyEOtx?usp=sharing
- أعمال الريلز: https://drive.google.com/drive/folders/1sY7pDOzH15cUrwt43xzJwbbvHMHsuiQ6?usp=sharing

## 📁 هيكل الملفات

```
creative-vip-marketing-website/
├── index.html          # الصفحة الرئيسية (SEO + Open Graph + Schema.org)
├── styles.css          # التصميم والهوية (Mobile-First)
├── script.js           # القائمة، الأنيميشن، ونموذج الواتساب
├── robots.txt
├── sitemap.xml
├── assets/
│   └── logo/
│       ├── creative-vip-logo.jpg   # اللوجو الأصلي
│       ├── logo.webp / logo.png    # نسخ مضغوطة للموقع
│       ├── og-image.jpg            # صورة المشاركة على السوشيال 1200×630
│       └── favicon-*.png / apple-touch-icon.png
└── README.md
```

## 🚀 خطوات النشر

### GitHub Pages (مجاني)
> المستودع اتعمل **خاص (Private)**. GitHub Pages مجاني للمستودعات العامة بس، فلو حسابك مجاني حوّل المستودع لـ Public الأول من **Settings ← General ← Danger Zone ← Change visibility**.

1. افتح المستودع على GitHub ← **Settings** ← **Pages**.
2. في **Build and deployment** اختار **Deploy from a branch**.
3. اختار الفرع `main` والمجلد `/ (root)` واضغط **Save**.
4. بعد دقيقة أو اتنين الموقع هيبقى شغال على:
   `https://creativevip97-spec.github.io/creative-vip-marketing-website/`

### Netlify أو Vercel
اسحب مجلد المشروع على [app.netlify.com/drop](https://app.netlify.com/drop) أو اعمل Import للمستودع من Vercel. مفيش أي Build Command، المجلد الرئيسي هو مجلد النشر.

### دومين خاص
لو هتربط دومين (مثلاً `creativeyb.com`)، غيّر الرابط `https://creativevip97-spec.github.io/creative-vip-marketing-website/` في `index.html` و `sitemap.xml` و `robots.txt` للدومين الجديد علشان السيو وصورة المشاركة.

## 🧪 التشغيل محلياً

افتح `index.html` في المتصفح مباشرة، أو:

```bash
python3 -m http.server 8080
# ثم افتح http://localhost:8080
```

---
© Creative VIP Marketing
