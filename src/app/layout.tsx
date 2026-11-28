import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'دیبا روژ | فروشگاه پوشاک بانوان',description:'فروشگاه آنلاین پوشاک بانوان دیبا روژ',icons:{icon:'/images/diba-rozh.png'}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="fa" dir="rtl"><body>{children}</body></html>}
