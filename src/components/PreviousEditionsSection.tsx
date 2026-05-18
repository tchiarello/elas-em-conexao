import { Edition } from '../types';
import EditionCard from './EditionCard';

interface PreviousEditionsSectionProps {
  editions: Edition[];
}

export default function PreviousEditionsSection({
  editions,
}: PreviousEditionsSectionProps) {
  return (
    <section className="py-20 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif font-medium text-blue-900 mb-2">
              Edições Anteriores
            </h2>
            <p className="text-gray-700 text-base">
              Explore as histórias que construímos juntas.
            </p>
          </div>

          <a
            href="/editions"
            className="text-blue-900 font-bold text-sm uppercase tracking-wider hover:underline flex gap-1 items-center"
          >
            Ver arquivo completo
            <span>→</span>
          </a>
        </div>
        <div className="grid grid-cols-2 gap-12">
          {editions.map((edition) => (
            <EditionCard key={edition.id} edition={edition} />
          ))}
        </div>
      </div>
    </section>
  );
}
