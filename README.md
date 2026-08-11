# Young Adults — Admin Panel

Backend API bilan ishlaydigan alohida React admin dashboard. Kurslar, o'qituvchilar,
filiallar, tadbirlar, xorijiy davlatlarni to'liq boshqarish, shuningdek ro'yxatdan
o'tish arizalari va aloqa xabarlarini ko'rish imkonini beradi.

## O'rnatish

```bash
cd admin
npm install
cp .env.example .env
```

`.env` faylida backend manzilini ko'rsating (default holatda to'g'ri):

```
VITE_API_URL=http://localhost:5000/api
```

## Ishga tushirish (development)

```bash
npm run dev
```

Admin panel `http://localhost:5174` da ochiladi. Backend'dagi `.env`da (`SEED_ADMIN_USERNAME`
va `SEED_ADMIN_PASSWORD`) ko'rsatilgan login/parol bilan kiring.

## Production uchun build qilish

```bash
npm run build
```

Natija `dist/` papkasida bo'ladi — uni istalgan statik hosting (Nginx, Vercel, Netlify va h.k.)
orqali joylashtirishingiz mumkin. Build qilishdan oldin `.env` faylida `VITE_API_URL`ni
production backend manzilingizga o'zgartirishni unutmang.

## Imkoniyatlar

- 🔐 JWT orqali xavfsiz kirish, parolni o'zgartirish
- 📚 Kurslar — to'liq CRUD, modullar/FAQ JSON ko'rinishida tahrirlanadi
- 🧑‍🏫 O'qituvchilar — filialga biriktirish bilan
- 🏢 Filiallar — manzil, ish vaqti, reyting va h.k.
- 🎉 Tadbirlar — sana, video, galereya
- 🌍 Xorijiy davlatlar — IELTS talabi, kerakli hujjatlar
- 📝 Ro'yxatdan o'tish arizalari — status bilan boshqarish (yangi/bog'lanildi/tasdiqlandi/rad etildi)
- ✉️ Aloqa xabarlari — status bilan boshqarish
- 🖼️ Har bir bo'limda rasm yuklash imkoniyati (to'g'ridan-to'g'ri backend'ga saqlanadi)
- 🔍 Qidiruv va sahifalash (pagination) barcha jadvallarda
