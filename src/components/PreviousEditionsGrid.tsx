import { Edition } from '../types';
import LatestEditionCard from './LatestEditionCard';
import EditionCard from './EditionCard';

interface PreviousEditionsGridProps {
  editions: Edition[];
  onOpenEditionModal: (edition: Edition) => void;
}

export default function PreviousEditionsGrid({
  editions,
  onOpenEditionModal,
}: PreviousEditionsGridProps) {
  if (editions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">
          Nenhuma edição disponível para este período.
        </p>
      </div>
    );
  }

  const latestEdition = editions[0];
  const remainingEditions = editions.slice(1);

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <LatestEditionCard
            edition={latestEdition}
            onOpenEditionModal={onOpenEditionModal}
          />
        </div>

        {remainingEditions.length > 0 && (
          <div className="lg:col-span-1">
            <EditionCard
              edition={remainingEditions[0]}
              onOpenEditionModal={onOpenEditionModal}
              imageCover="contain"
            />
          </div>
        )}
      </div>

      {remainingEditions.length > 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {remainingEditions.slice(1).map((edition) => (
            <div key={edition.id}>
              <EditionCard
                edition={edition}
                onOpenEditionModal={onOpenEditionModal}
                imageCover="contain"
                showDescription={false}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
