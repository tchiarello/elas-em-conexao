import { Edition } from '../types';
import Actions from './edition/Actions';
import Details from './edition/Details';

interface LatestEditionCardProps {
  edition: Edition;
  onOpenEditionModal: (edition: Edition) => void;
}

export default function LatestEditionCard({
  edition,
  onOpenEditionModal,
}: LatestEditionCardProps) {
  const info = `Destaque - Última Edição`;
  return (
    <div className="bg-gray-50 rounded-lg shadow-sm flex flex-col md:flex-row h-full hover:shadow-md transition-shadow">
      <div className="md:w-1/2 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200">
        <img
          src={edition.image}
          alt={edition.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 flex flex-col gap-4 p-6">
        <Details
          info={info.toUpperCase()}
          title={edition.title}
          description={edition.description}
          showDescription={true}
        />

        <Actions edition={edition} onOpenEditionModal={onOpenEditionModal} />
      </div>
    </div>
  );
}
