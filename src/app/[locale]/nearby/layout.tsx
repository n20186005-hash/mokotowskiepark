import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function NearbyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
