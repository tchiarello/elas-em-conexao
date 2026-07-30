import { useState } from 'react';

import { useEditions } from '../hooks/useEditions';
import { Edition, HeroContent } from '../types';

import { HomeHeroSection, PreviousEditionsSection, Modal } from '../components';
import PageLayout from '../layouts/PageLayout';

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
    <PageLayout>
      {latestEdition && (
        <HomeHeroSection
          heroContent={latestEdition}
          onOpenEditionModal={handleOpenEditionModal}
        />
      )}

      {previousEditions.length > 0 && (
        <PreviousEditionsSection
          editions={previousEditions}
          onOpenEditionModal={handleOpenEditionModal}
        />
      )}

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
    </PageLayout>
  );
}
