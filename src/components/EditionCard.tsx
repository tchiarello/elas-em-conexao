import { Edition } from '../types';
import Button from './Button';

interface EditionCardProps {
  edition: Edition;
  onOpenEditionModal: (edition: Edition) => void;
}

export default function EditionCard({
  edition,
  onOpenEditionModal,
}: EditionCardProps) {
  return (
    <div className="bg-gray-50 rounded-lg shadow-sm p-6 flex flex-col gap-4 h-full hover:shadow-md transition-shadow">
      <div className="rounded-lg overflow-hidden bg-gray-200">
        <img
          src={edition.image}
          alt={edition.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="text-pink-600 text-xs font-bold tracking-wide">
        Edição #{edition.number}
      </div>
      <h3 className="text-2xl font-serif font-medium text-blue-600">
        {edition.title}
      </h3>
      <p className="text-gray-700 text-base flex-grow">{edition.description}</p>
      <div className="border-t border-gray-200 pt-6 flex justify-between items-center">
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
