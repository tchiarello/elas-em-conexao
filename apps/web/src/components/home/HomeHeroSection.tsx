import { HeroContent } from '../../types';

import Button from '../inputs/Button';
import styles from '../../styles/General.module.scss';
import FlowerIcon from '../icons/Flower';

interface HeroSectionProps {
  heroContent: HeroContent;
  // onOpenEditionModal: (edition: Edition | HeroContent) => void;
}

export default function HeroSection({
  heroContent,
  // onOpenEditionModal,
}: HeroSectionProps) {
  return (
    <section className="flex flex-col gap-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="flex flex-col gap-6 order-2 md:order-1">
          <div className="flex gap-4 items-center">
            <span className="bg-amber-200 text-amber-900 text-xs font-bold px-3 py-1 rounded-full tracking-wide">
              {heroContent.edition}
            </span>
            <span className="text-pink-600 text-xs font-bold tracking-wide min-w-fit">
              {heroContent.editionNumber}
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-blue-600">
            {heroContent.title}
          </h2>

          <p className="text-gray-700 leading-relaxed">
            {heroContent.description}
          </p>

          <div className="flex gap-6 pt-2 flex-col lg:flex-row">
            <Button variant="secondary" href={heroContent.url} target>
              Ver edição
            </Button>
            {/* <Button
              variant="primary"
              onClick={() => onOpenEditionModal(heroContent)}>
              {heroContent.primaryButtonText}
            </Button>
            <Button
              variant="secondary"
              icon="⬇"
              href={heroContent.url}
              download={
                heroContent.title.replace(/\s+/g, '_').toLowerCase() + '.pdf'
              }>
              {heroContent.secondaryButtonText}
            </Button> */}
          </div>
        </div>

        <div className="flex justify-center md:justify-end order-1 md:order-2">
          <div className="relative">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-amber-200 opacity-50 rounded-lg" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-pink-100 opacity-30 rounded-full" />
            <img
              src={heroContent.coverImage}
              alt="Magazine cover"
              className="relative rounded-lg shadow-2xl w-full max-w-sm"
            />
          </div>
        </div>
      </div>

      <div className={`${styles['floral-divider']} text-slate-300 px-8`}>
        <FlowerIcon width={15} height={15} color="#563D00" />
      </div>
    </section>
  );
}
