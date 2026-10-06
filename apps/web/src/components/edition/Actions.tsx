import { Edition } from '../../types';
import Button from '../inputs/Button';

export default function Actions({
  edition,
  // onOpenEditionModal,
}: {
  edition: Edition;
  // onOpenEditionModal: (edition: Edition) => void;
}) {
  return (
    <div className="border-t border-gray-200 p-6 flex justify-between items-center">
      {/* <Button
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
        target
        icon="⬇">
        BAIXAR
      </Button> */}
      <Button variant="text" size="sm" href={edition.url} target>
        VER EDIÇÃO
      </Button>
    </div>
  );
}
