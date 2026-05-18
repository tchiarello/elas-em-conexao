import { HeroContent } from '../types';

interface HeroSectionProps {
  heroContent: HeroContent;
}

export default function HeroSection({ heroContent }: HeroSectionProps) {
  return (
    <section className="pt-32 pb-16 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-2 gap-20 items-center">
        <div className="flex flex-col gap-6">
          <div className="flex gap-2 items-center">
            <span className="bg-amber-200 text-amber-900 text-xs font-bold px-3 py-1 rounded-full tracking-wide">
              {heroContent.edition}
            </span>
            <span className="text-pink-600 text-xs font-bold tracking-wide">
              {heroContent.editionNumber}
            </span>
          </div>
          <h2 className="text-5xl font-serif font-semibold text-blue-900">
            {heroContent.title}
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed max-w-md">
            {heroContent.description}
          </p>
          <div className="flex gap-2 items-center py-4">
            <div className="flex-1 h-px bg-amber-900/40" />
            <span className="text-2xl">♥</span>
            <div className="flex-1 h-px bg-amber-900/40" />
          </div>
          <div className="flex gap-6 pt-2">
            <button className="bg-blue-900 text-white px-12 py-3 rounded-full font-bold hover:bg-blue-800 transition-colors flex gap-2 items-center">
              <span>📖</span>
              {heroContent.primaryButtonText}
            </button>
            <button className="border-2 border-pink-600 text-pink-600 px-12 py-3 rounded-full font-bold hover:bg-pink-50 transition-colors flex gap-2 items-center">
              <span>⬇</span>
              {heroContent.secondaryButtonText}
            </button>
          </div>
        </div>
        <div className="flex justify-end">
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
    </section>
  );
}
