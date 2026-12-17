# Xolid AI — boshlang‘ich prototip

Bu oddiy PWA/web prototip. Hali OpenUltron kodi bilan bog‘lanmagan va to‘liq AI emas.

## Fayllar
- `index.html` — Xolid interfeysi, oddiy buyruqlar, brauzer ovoz API'lari.
- `manifest.webmanifest` — telefonga bosh ekranga qo‘shish metama'lumotlari.
- `sw.js` — sahifani keshlash uchun service worker.

## Ishlatish
Fayllarni HTTPS orqali joylashtiring (masalan, o‘zingiz boshqaradigan statik hosting). Sahifani Android Chrome'da ochib, menyudan **Add to Home screen / Bosh ekranga qo‘shish** ni tanlang.

Mikrofon ishlashi uchun HTTPS va brauzer ruxsati kerak. `SpeechRecognition` barcha brauzer va tillarda ishlamasligi mumkin; o‘zbekcha nutq tanish onlayn xizmatga bog‘liq bo‘lishi mumkin. Ovozli javob telefonning o‘rnatilgan TTS ovozlariga bog‘liq; erkak ovozi kafolatlanmaydi.

## Muhim xavfsizlik
AI API kalitlarini HTML/JavaScript ichiga joylamang. Haqiqiy AI ulanishi uchun kalitni server tomonida saqlaydigan backend kerak.
