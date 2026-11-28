import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'دیبا گالری | فروشگاه پوشاک بانوان',description:'فروشگاه آنلاین پوشاک بانوان دیبا گالری'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="fa" dir="rtl"><body>{children}</body></html>}
