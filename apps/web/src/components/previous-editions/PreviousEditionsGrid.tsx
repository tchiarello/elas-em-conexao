import Flowers from '../../assets/flowers.png';
import Tree from '../../assets/tree.png';

import { email } from '../../constants';
import { Edition } from '../../types';

import LatestEditionCard from './LatestEditionCard';
import EditionCard from '../edition/EditionCard';
import CtaBanner from '../CtaBanner';
import Button from '../inputs/Button';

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
        <div className="lg:col-span-2 order-2 lg:order-1">
          <LatestEditionCard
            edition={latestEdition}
            onOpenEditionModal={onOpenEditionModal}
          />
        </div>

        <div className="relative lg:col-span-1 order-1 lg:order-2">
          <img
            className="absolute top-0 right-0 w-32 md:w-40 rounded-tr-lg"
            src={Flowers}
            alt="Flowers"
          />

          <CtaBanner color="secondary">
            <h4 className="text-xl font-medium">Quer contribuir conosco?</h4>

            <p>
              Venha fazer parte da nossa rede — compartilhe sua trajetória, seus
              sentimentos e suas vivências.
            </p>

            <Button
              className="mt-4 text-xs md:text-base"
              variant="pink"
              href={email}>
              Entre em contato
            </Button>
          </CtaBanner>

          <img
            className="absolute bottom-0 left-0 w-24 md:w-32 rounded-bl-lg"
            src={Tree}
            alt="Tree"
          />
        </div>
      </div>

      {remainingEditions.length > 1 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {remainingEditions.map((edition) => (
            <div key={edition.id}>
              <EditionCard
                edition={edition}
                onOpenEditionModal={onOpenEditionModal}
                imageCover="contain"
                showDescription={true}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
