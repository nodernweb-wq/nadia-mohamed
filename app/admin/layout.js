export const metadata = { title: 'لوحة التحكم', robots: { index: false, follow: false } };
export default function AdminLayout({ children }) {
  return (
    <div dir="rtl" lang="ar" className="min-h-svh bg-cream text-navy">
      {children}
    </div>
  );
}
