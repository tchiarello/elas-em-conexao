import { useState } from 'react';
import { HeroContent } from '../types';
import Button from './Button';
import Modal from './Modal';

interface HeroSectionProps {
  heroContent: HeroContent;
}

export default function HeroSection({ heroContent }: HeroSectionProps) {
  const [open, setOpen] = useState(false);

  return (
    <section className="pt-[80px] pb-16 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="flex flex-col gap-6 order-2 md:order-1">
          <div className="flex gap-4 items-center">
            <span className="bg-amber-200 text-amber-900 text-xs font-bold px-3 py-1 rounded-full tracking-wide">
              {heroContent.edition}
            </span>
            <span className="text-pink-600 text-xs font-bold tracking-wide">
              {heroContent.editionNumber}
            </span>
          </div>

          <h2 className="text-5xl font-serif font-semibold text-blue-600">
            {heroContent.title}
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed">
            {heroContent.description}
          </p>

          <div className="flex gap-2 items-center py-4">
            <div className="flex-1 h-px bg-amber-900/40" />
            <span className="text-2xl">♥</span>
            <div className="flex-1 h-px bg-amber-900/40" />
          </div>

          <div className="flex gap-6 pt-2 flex-col lg:flex-row">
            <Button variant="primary" onClick={() => setOpen(true)}>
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
            </Button>
          </div>
        </div>

        <div className="flex justify-center md:justify-end order-1 md:order-2">
          <div className="relative">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-amber-200 opacity-50 rounded-lg" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-pink-100 opacity-30 rounded-full" />
            <img
              src={heroContent.coverImage}
              alt="Magazine Cover"
              className="relative rounded-lg shadow-2xl w-full max-w-sm"
            />
          </div>
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={heroContent.title}>
        <div className="p-6 w-full h-full">
          <iframe
            src={heroContent.url}
            title={heroContent.title}
            className="w-full h-full"
          />
        </div>
      </Modal>
    </section>
  );
}
