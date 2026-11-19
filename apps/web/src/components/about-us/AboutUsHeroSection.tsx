import FlowerIcon from '../icons/Flower';
import HeartIcon from '../icons/Heart';
import WomenMeeting from '../../assets/women.png';

import styles from '../../styles/General.module.scss';

export default function AboutUsHeroSection() {
  return (
    <section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-6">
          <p className="text-sm font-bold uppercase text-[#563D00]">
            Nossa essência
          </p>

          <h1 className="font-medium font-serif text-4xl leading-tight text-blue-600 md:text-5xl">
            Conectando Mulheres Brasileiras em Berlim
          </h1>

          <p className="text-gray-700 leading-relaxed">
            <strong>Elas em Conexão</strong> é mais do que uma revista; é um
            abraço em forma de palavras para a comunidade de mulheres
            brasileiras que chamam Berlim de lar. Nossa missão é criar um espaço
            de acolhimento, troca e crescimento mútuo.
          </p>

          <div className="text-blue-900 flex items-center gap-3 text-xs font-bold uppercase">
            <HeartIcon color="#074375" />
            <span>CULTURA • UNIÃO • PERTENCIMENTO</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute inset-0 -translate-y-[0.5rem] translate-x-[-0.5rem] rounded-lg bg-amber-200 opacity-30" />
          <div className="relative overflow-hidden rounded-lg bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
            <img
              src={WomenMeeting}
              alt="Women meeting"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div
        className={`${styles['floral-divider']} my-xl mt-20 text-slate-300}`}>
        <FlowerIcon width={15} height={15} color="#563D00" />
      </div>
    </section>
  );
}
