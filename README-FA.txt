راهنمای راه‌اندازی نسخه آنلاین منوی مانچی

این پوشه، سورس آماده سایت و پنل مدیریت است. تا وقتی تنظیمات پروژه Firebase جایگزین نشود و سایت Deploy نشود، عمومی/آنلاین نیست.

۱) در Firebase Console پروژه MANCHI-MENU را باز کنید.
۲) از Project settings > General > Your apps یک Web App بسازید (آیکون </>) و مقادیر firebaseConfig را در firebase-config.js جایگزین کنید.
۳) مقدار YOUR_ADMIN_EMAIL@gmail.com را در firebase-config.js و firestore.rules با ایمیل مدیر خودتان جایگزین کنید.
۴) در Authentication > Sign-in method، روش Email/Password را فعال کنید. سپس در Authentication > Users یک کاربر با همان ایمیل و رمز دلخواه بسازید. ثبت‌نام عمومی در خود سایت وجود ندارد.
۵) در Firestore > Rules محتوای firestore.rules را قرار دهید و Publish کنید. این قوانین خواندن منو را برای همه آزاد و نوشتن را فقط برای ایمیل مدیر مجاز می‌کند.
۶) برای میزبانی رایگان Firebase Hosting را فعال کنید. انتشار فایل‌ها از طریق Firebase CLI انجام می‌شود: npm install -g firebase-tools ; firebase login ; firebase init hosting ; firebase deploy
   هنگام firebase init hosting، همین پوشه را به عنوان public directory انتخاب کنید؛ اگر سوال clean URLs آمد، بله.
۷) پس از انتشار، آدرس رایگان *.web.app را دریافت می‌کنید. همان آدرس را به QR کد تبدیل کنید.
۸) آدرس را روی گوشی باز کنید، وارد «مدیریت» شوید و یک بار «بارگذاری منوی اولیه مانچی» را بزنید. بعد از آن می‌توانید قیمت‌ها را تغییر دهید.

توجه: برای امنیت، هرگز رمز Firebase یا کلیدهای خصوصی را در اختیار دیگران نگذارید. مقادیر firebaseConfig شامل کلید عمومی اپ وب است؛ امنیت نوشتن داده‌ها با Firestore Rules اعمال می‌شود. این نسخه عکس محصول و آپلود فایل عکس را هنوز پیاده‌سازی نکرده؛ فعلاً نام، توضیحات، دسته‌بندی، قیمت و فعال/غیرفعال‌سازی پشتیبانی می‌شود.
