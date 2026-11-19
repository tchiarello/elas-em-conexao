import { useNavigate } from 'react-router-dom';

import { Edition } from '../../types';

import EditionCard from '../edition/EditionCard';
import Button from '../inputs/Button';

import styles from '../../styles/General.module.scss';

interface PreviousEditionsSectionProps {
  editions: Edition[];
  // onOpenEditionModal: (edition: Edition) => void;
}

export default function PreviousEditionsSection({
  editions,
  // onOpenEditionModal,
}: PreviousEditionsSectionProps) {
  const navigate = useNavigate();
  return (
    <section className="w-full min-w-0">
      <div className="flex justify-between items-start md:items-end gap-8 mb-12 md:flex-row flex-col">
        <div>
          <h2 className="text-4xl font-serif font-medium text-blue-600 mb-2">
            Edições Anteriores
          </h2>
          <p className="text-gray-700">
            Explore as histórias que construímos juntas.
          </p>
        </div>

        <Button
          className="text-sm"
          variant="text"
          onClick={() => navigate('/previous-editions')}
          icon="→">
          Ver arquivo de edições
        </Button>
      </div>

      {/* <div className="hidden xl:grid grid-cols-3 gap-12">
        {editions.map((edition) => (
          <EditionCard key={edition.number} edition={edition} />
        ))}
      </div> */}

      <div
        className={`flex justify-between gap-12 overflow-x-auto scroll-smooth ${styles['custom-scrollbar']}`}>
        {editions.map((edition) => (
          <div key={edition.number} className="flex-shrink-0 w-80 pb-2">
            <EditionCard edition={edition} />
          </div>
        ))}
      </div>
    </section>
  );
}
