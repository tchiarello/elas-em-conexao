import {
  Header,
  HeroSection,
  PreviousEditionsSection,
  Footer,
} from '../components';
import { useEditions } from '../hooks/useEditions';

export default function Home() {
  const { latestEdition, previousEditions } = useEditions();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {latestEdition && (
          <HeroSection heroContent={latestEdition} />
        )}
        <div className="flex justify-center items-center gap-4 py-12 opacity-40">
          <div className="w-24 h-px bg-gray-400" />
          <span className="text-2xl">✿</span>
          <div className="w-24 h-px bg-gray-400" />
        </div>

        {previousEditions.length > 0 && (
          <PreviousEditionsSection editions={previousEditions} />
        )}
      </main>

      <Footer />
    </div>
  );
}
