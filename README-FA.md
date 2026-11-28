# فروشگاه دیبا گالری — فقط فرانت‌اند

Next.js / React / TypeScript / Tailwind CSS / Motion. بدون بک‌اند و دیتابیس. محصولات و تصاویر نمایشی هستند. ورود، خرید و عضویت فقط رابط نمایشی‌اند.

## اجرا
Node.js 22 و Git را نصب کنید. در پوشه‌ای که package.json قرار دارد:

```powershell
npm install
npm run dev
```

http://localhost:3000

## GitHub
فایل ZIP را در پوشه جدید استخراج کنید، نه داخل پروژه قدیمی diba-gallery-shop. همان پوشه حاوی package.json را در VS Code باز کنید. آدرس نمونه مخزن را با آدرس واقعی مخزن خود جایگزین کنید. اگر مخزن مقصد خالی است:

```powershell
git init -b main
git add .
git status
git commit -m "Initial Diba Gallery frontend"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

اگر origin وجود دارد: `git remote set-url origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git`.
اگر commit نام و ایمیل خواست، git config user.name و git config user.email را با اطلاعات خود تنظیم کنید و commit را تکرار کنید.
در صورت خطا ادامه ندهید. از force push استفاده نکنید.

## آپدیت
```powershell
git add .
git commit -m "Update storefront"
git push
```

## بررسی
```powershell
npm run lint
npm run build
```

## صفحات و امکانات نسخه بازسازی‌شده
- خانه، فروشگاه، ۹ دسته‌بندی، ۱۸ محصول نمایشی، جستجو، فیلتر و مرتب‌سازی
- جزئیات محصول، سایز و رنگ، علاقه‌مندی، سبد خرید و ثبت سفارش آزمایشی
- ورود با ایمیل معتبر از نظر قالب و کد ثابت 1234 (بدون ارسال ایمیل)
- پنل کاربری، اطلاعات شخصی، نشانی و تاریخچه سفارش
- تماس، درباره، راهنمای سایز، سوالات متداول، ارسال، مرجوعی، حریم خصوصی و شرایط استفاده
- نسخه واکنش‌گرا و راست‌چین، تصاویر اصلی و سه آیکون شبکه اجتماعی

اطلاعات در localStorage مرورگر ذخیره می‌شود؛ این سیستم امنیت واقعی، پرداخت یا ارسال ندارد. از داده حساس استفاده نکنید. قیمت‌ها، محصول‌ها و متن سیاست‌ها نمونه هستند. آدرس شبکه‌های اجتماعی هنوز ارائه نشده و دکمه‌ها تا تنظیم آدرس صرفاً پیام اطلاع‌رسانی می‌دهند. برای تغییر داده‌ها فایل src/app/store.tsx و برای استایل src/app/globals.css را ویرایش کنید.

بررسی ساخت و اجرای کامل در محیط محلی لازم است.
