import { useState, useEffect } from 'react';

import { usePreviousEditions } from '../hooks/usePreviousEditions';
import { getAvailableYears } from '../services/editionService';
import { Edition, HeroContent } from '../types';

import {
  Header,
  Footer,
  Modal,
  YearFilter,
  PreviousEditionsGrid,
  HeartIcon,
  FlowerIcon,
  Button,
  SubscriptionBanner,
} from '../components';

export default function PreviousEditions() {
  const [selectedYear, setSelectedYear] = useState<number | 'all' | null>(
    'all',
  );
  const [availableYears, setAvailableYears] = useState<(number | 'all')[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEdition, setSelectedEdition] = useState<Edition | null>(null);

  const { editions, hasMore, loading, loadMore } = usePreviousEditions(
    selectedYear,
    10,
  );

  useEffect(() => {
    const loadYears = async () => {
      try {
        const years = await getAvailableYears();
        setAvailableYears(years);
        setSelectedYear(years[0] || null);
      } catch (error) {
        console.error('Error loading available years:', error);
      }
    };

    loadYears();
  }, []);

  const handleOpenEditionModal = (edition: Edition | HeroContent) => {
    if ('number' in edition && typeof edition.number === 'number') {
      const editionObj: Edition = {
        id: String(edition.number),
        title: edition.title,
        number: edition.number,
        description: edition.description,
        image: edition.image,
        year: edition.year,
        period: edition.period,
        url: edition.url,
      };
      setSelectedEdition(editionObj);
    } else {
      setSelectedEdition(edition as Edition);
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedEdition(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-[160px] pb-16 px-8 max-w-6xl mx-auto flex flex-col items-center gap-16">
        <section className="mb-4 flex flex-col gap-4 items-center justify-center max-w-2xl m-auto">
          <span className="text-sm text-pink-600 font-bold uppercase">
            Nossas Vozes
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-blue-600 mb-2">
            Arquivo de Edições
          </h1>
          <p className="text-gray-600 text-center">
            Revisite nossas histórias, vivências e palavras de acolhimento que
            nasceram do desejo de aproximar quem está longe e fortalecer quem
            segue. Uma jornada através do olhar das mulheres brasileiras no
            exterior.
          </p>

          <div className="flex justify-center items-center gap-4 py-4 opacity-40">
            <HeartIcon width={15} height={15} />
            <div className="w-24 h-px bg-gray-400" />
            <FlowerIcon width={15} height={15} />
            <div className="w-24 h-px bg-gray-400" />
            <HeartIcon width={15} height={15} />
          </div>
        </section>

        {loading && editions.length === 0 && availableYears.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600">Carregando edições...</p>
          </div>
        ) : (
          <section>
            <div className="pb-[4px] border-b border-gray-200 mb-12">
              <YearFilter
                availableYears={availableYears}
                selectedYear={selectedYear}
                onYearChange={setSelectedYear}
              />
            </div>

            <PreviousEditionsGrid
              editions={editions}
              onOpenEditionModal={handleOpenEditionModal}
            />

            {hasMore && (
              <div className="flex justify-center mt-12">
                <Button variant="secondary" onClick={loadMore}>
                  Carregar mais edições
                </Button>
              </div>
            )}
          </section>
        )}

        <SubscriptionBanner />
      </main>

      <Footer />

      <Modal
        open={modalOpen}
        onClose={handleCloseModal}
        title={selectedEdition?.title || ''}>
        {selectedEdition && (
          <div className="p-6 w-full h-full">
            <iframe
              src={selectedEdition.url}
              title={selectedEdition.title}
              className="w-full h-full"
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
