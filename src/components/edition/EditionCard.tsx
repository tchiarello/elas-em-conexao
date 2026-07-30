import { Edition } from '../../types';

import Actions from '../edition/Actions';
import Cover from '../edition/Cover';
import Details from '../edition/Details';

interface EditionCardProps {
  edition: Edition;
  onOpenEditionModal: (edition: Edition) => void;
  imageCover?: 'contain' | 'cover';
  showDescription?: boolean;
}

export default function EditionCard({
  edition,
  onOpenEditionModal,
  imageCover = 'cover',
  showDescription = true,
}: EditionCardProps) {
  return (
    <div
      className={`bg-gray-50 rounded-lg gap-4 shadow-sm flex flex-col justify-between h-full hover:shadow-md transition-shadow`}>
      <div className="flex flex-col gap-4">
        <Cover
          image={edition.image}
          title={edition.title}
          imageCover={imageCover}
        />

        <Details
          info={`Edição #${edition.number}`}
          title={edition.title}
          description={edition.description}
          showDescription={showDescription}
        />
      </div>

      <Actions edition={edition} onOpenEditionModal={onOpenEditionModal} />
    </div>
  );
}
