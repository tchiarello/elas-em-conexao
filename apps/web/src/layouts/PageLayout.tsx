import { Header, Footer } from '../components';

interface PageLayoutProps {
  children: React.ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <Header />

      <main className="pt-[160px] pb-16 px-8 ">
        <div className="w-full max-w-6xl md:mx-auto flex flex-col gap-16 items-center">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
