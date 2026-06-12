import { useState } from 'react';

import { useEditions } from '../hooks/useEditions';
import { Edition, HeroContent } from '../types';

import {
  Header,
  HeroSection,
  PreviousEditionsSection,
  Footer,
  Modal,
  FlowerIcon,
} from '../components';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEdition, setSelectedEdition] = useState<Edition | null>(null);
  const { latestEdition, previousEditions } = useEditions();

  const handleOpenEditionModal = (edition: Edition | HeroContent) => {
    if ('number' in edition && typeof edition.number === 'number') {
      const editionObj: Edition = {
        id: '',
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

      <main className="pt-20">
        {latestEdition && (
          <HeroSection
            heroContent={latestEdition}
            onOpenEditionModal={handleOpenEditionModal}
          />
        )}
        <div className="flex justify-center items-center gap-4 py-4 opacity-40">
          <div className="w-24 h-px bg-gray-400" />
          <FlowerIcon width={15} height={15} />
          <div className="w-24 h-px bg-gray-400" />
        </div>

        {previousEditions.length > 0 && (
          <PreviousEditionsSection
            editions={previousEditions}
            onOpenEditionModal={handleOpenEditionModal}
          />
        )}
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
