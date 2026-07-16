import { useNavigate } from 'react-router-dom';
import { Edition } from '../types';
import EditionCard from './EditionCard';
import Button from './inputs/Button';
import styles from '../styles/General.module.scss';

interface PreviousEditionsSectionProps {
  editions: Edition[];
  onOpenEditionModal: (edition: Edition) => void;
}

export default function PreviousEditionsSection({
  editions,
  onOpenEditionModal,
}: PreviousEditionsSectionProps) {
  const navigate = useNavigate();
  return (
    <section className="pt-16 pb-20 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-start md:items-end gap-8 mb-12 md:flex-row flex-col">
          <div>
            <h2 className="text-4xl font-serif font-medium text-blue-600 mb-2">
              Edições Anteriores
            </h2>
            <p className="text-gray-700 text-base">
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

        <div className="hidden lg:grid grid-cols-3 gap-12">
          {editions.map((edition) => (
            <EditionCard
              key={edition.number}
              edition={edition}
              onOpenEditionModal={onOpenEditionModal}
            />
          ))}
        </div>

        <div
          className={`lg:hidden flex gap-12 overflow-x-auto scroll-smooth ${styles['custom-scrollbar']}`}>
          {editions.map((edition) => (
            <div key={edition.number} className="flex-shrink-0 w-80">
              <EditionCard
                edition={edition}
                onOpenEditionModal={onOpenEditionModal}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
