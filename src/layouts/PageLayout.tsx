import { Header, Footer } from '../components';

interface PageLayoutProps {
  children: React.ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-[160px] pb-16 px-8 max-w-6xl mx-auto flex flex-col items-center gap-16">
        {children}
      </main>

      <Footer />
    </div>
  );
}
