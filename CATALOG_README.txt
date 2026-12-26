CLIMATE HOUSE — brendlar bo‘yicha katalog

Ochish: index.html faylini Chrome yoki Edge orqali oching.

- Asl CLIMATE HOUSE logosi va unga mos qizil-ko‘k dizayn.
- 35 ta brend: brend tugmasini bossangiz, shu brend mahsulotlari ochiladi.
- Barcha brendlar tugmasi qolgan brendlarni ham chiqaradi.
- Mahsulotni bossangiz, rasmi, nomi, artikuli, tavsifi va shu brendning boshqa mahsulotlari ochiladi.
- Narxlar qo‘yilmagan.
- Namunaviy va seriya rasmlari tegishli izoh bilan ko‘rsatiladi.
- Nomi aniqlanmagan brendlar mavjud ma’lumotga ko‘ra umumiy katalogda saqlangan.

catalog_photo_report.csv — mahsulotlar brend bo‘yicha tartiblangan foto holati.
catalog_missing_photos.csv — hali offline rasmi bo‘lmagan mahsulotlar va qidirish havolalari.
catalog_brands.json — brend bo‘yicha mahsulotlar va rasm qamrovi.

descriptions.json dagi aniq tavsiflar saqlanadi. Qolgan tavsiflar mahsulot nomi va turiga asoslangan izohlardir. Nomda ko‘rsatilmagan texnik parametrlar qo‘shilmaydi.

Yangilash: python build.py
Rasm qo‘shish: images papkasiga mahsulot kodi bilan nomlangan faylni joylang, keyin build.py ni ishga tushiring.
Mavjud tashqi havolalardagi rasmlarni yuklash: python fetch_remaining_photos.py
Tekshirish: python -m unittest test_catalog_assets.py

Umumiy ombor ro‘yxati ham qo‘shilgan. Eski mahsulotlar saqlangan, mos nomlar eski kartochkalarga bog‘langan. Ombor kodi orqali ham qidirish mumkin. Bir ombor kodi bir nechta mahsulotda uchrashi mumkin.
warehouse_import_report.csv — har bir ombor yozuvining katalogdagi joyi.
warehouse_import_summary.json — qo‘shilgan va bog‘langan yozuvlar hisobi.
Yakuniy ma’lumot tekshiruvi: python verify_warehouse_data.py

Brendlar ro‘yxatida 42 ta tekshirilgan logo mavjud, jumladan foydalanuvchi yuborgan CLIMATE HOUSE logosi. 15 ta brendning mos belgisi tasdiqlanmagani uchun nomi matn sifatida ko‘rsatiladi. Logolar HTML ichiga saqlangan va internetsiz ochiladi.
brand_logo_sources.csv — har bir logo manbasi va qamrov holati.
brand_logos.json — tasdiqlangan logo fayllari va manbalari.
