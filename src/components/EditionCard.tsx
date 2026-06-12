import { Edition } from '../types';
import Button from './inputs/Button';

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
        <div
          className={`rounded-lg overflow-hidden  ${imageCover === 'cover' ? 'w-full h-full' : 'md:h-[200px]'}`}>
          <img
            src={edition.image}
            alt={edition.title}
            className={`w-full h-full ${imageCover === 'cover' ? 'object-cover' : 'object-contain'}`}
          />
        </div>

        <div className="text-pink-600 text-xs font-bold tracking-wide px-6">
          Edição #{edition.number}
        </div>

        <h3 className="text-2xl font-serif font-medium text-blue-600 px-6">
          {edition.title}
        </h3>

        {showDescription && (
          <p className="text-gray-700 text-sm md:text-base flex-grow px-6">
            {edition.description}
          </p>
        )}
      </div>

      <div className="border-t border-gray-200 p-6 flex justify-between items-center">
        <Button
          variant="text"
          size="sm"
          onClick={() => onOpenEditionModal(edition)}>
          LER
        </Button>
        <Button
          variant="text"
          size="sm"
          href={edition.url}
          download={edition.title.replace(/\s+/g, '_').toLowerCase() + '.pdf'}
          icon="⬇">
          BAIXAR
        </Button>
      </div>
    </div>
  );
}
