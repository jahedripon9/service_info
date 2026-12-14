# মাষ্টার ফটোস্ট্যাট এন্ড কম্পিউটার (Master Photostate & Telecom)

**Live site:** https://info-master-beta.vercel.app/

A fast, single-page, Bangla-first landing site for an online service center based in Sylhet, Bangladesh. It presents the shop's government/online services, builds trust, and drives calls and WhatsApp messages.

---

## 🚀 Overview

The site is a marketing landing page for **মাষ্টার ফটোস্ট্যাট এন্ড কম্পিউটার**, located at ১৫, সুরমা মার্কেট, সিলেট. It showcases the services offered, explains why customers should choose the shop, and provides one-tap contact via phone and WhatsApp.

Services featured:

- ই-নামজারি (E-Namjari)
- ই-পাসপোর্ট (E-Passport)
- জাতীয় পরিচয়পত্র / NID
- Online GD
- সিলেট শিক্ষা বোর্ড
- পুলিশ ক্লিয়ারেন্স (Police Clearance)
- ই-টিন রেজিস্ট্রেশন (E-TIN)

---

## 🧰 Tech Stack

| Frontend | Deployment |
|---|---|
| Single-file `index.html` — semantic HTML + hand-written inline CSS + vanilla JS (no build step) | Vercel (static) |

Other notes:

- Styling: custom CSS with `--mk-*` design tokens (no framework needed at runtime)
- Fonts: Google Fonts — Anek Bangla, Tiro Bangla, Inter
- Icons: inline SVG sprite (`<symbol>` defs), no icon library
- SEO: Open Graph, Twitter cards, and JSON-LD `LocalBusiness` structured data

---

## 📁 Project Structure

```
service_info/
├── index.html        # the site (single file, no build)
├── img/              # service images used by the cards
├── design.md         # design spec / reference notes
└── README.md
```

---

## 🖥️ Run Locally

No build or dependencies — just open the file:

```bash
open index.html          # macOS
# or serve it
python3 -m http.server 8000
```

Then visit http://localhost:8000/

---

## 📞 Contact

- **Phone / WhatsApp:** ০১৫৫ ৮৭৪৫২৪২
- **Address:** ১৫, সুরমা মার্কেট, সিলেট
