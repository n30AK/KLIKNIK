import type { Metadata } from 'next';
import { getServerClient } from '@/lib/supabase';
import '@/i18n';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'KLIKNIK - Platform Marketing & WhatsApp Closing Automation',
  description: 'Dari Iklan ke Order, Semua dalam Satu Tempat. Platform marketing dan WhatsApp automation untuk penjual online.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = getServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <html lang={user?.user_metadata?.language || 'id'}>
      <body className="min-h-screen bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
