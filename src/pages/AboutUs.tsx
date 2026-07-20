import { useEffect, useState } from 'react';
import {
  Header,
  HeartIcon,
  FlowerIcon,
  Footer,
  SubscriptionBanner,
  TeamMemberCard,
} from '../components';
import WomenMeeting from '../assets/women.png';
import { fetchTeamMembers } from '../services/teamMemberService';
import { TeamMember } from '../types';
import styles from '../styles/General.module.scss';

export default function AboutUs() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    const loadTeamMembers = async () => {
      const members = await fetchTeamMembers();
      if (members.length > 0) {
        const sortedMembers = [...members].sort((a, b) => a.id - b.id);
        setTeamMembers(sortedMembers);
      }
    };

    void loadTeamMembers();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-[160px] pb-16 px-8 max-w-6xl mx-auto flex flex-col items-center gap-16">
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-6">
              <p className="text-sm font-bold uppercase text-[#563D00]">
                Nossa essência
              </p>

              <h1 className="font-medium font-serif text-4xl leading-tight text-blue-600 md:text-5xl">
                Conectando Mulheres Brasileiras na Alemanha
              </h1>

              <p className="text-lg text-gray-700 leading-relaxed">
                O Elas em Conexão é mais do que uma revista; é um abraço em
                forma de palavras para a comunidade de mulheres brasileiras que
                chamam a Alemanha de lar. Nossa missão é criar um espaço de
                acolhimento, troca e crescimento mútuo.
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

        <section>
          <div className="text-center">
            <p className="font-serif text-4xl md:text-5xl leading-tight font-medium text-blue-600">
              Quem somos
            </p>
            <h2 className="mt-4 text-md text-gray-700">
              Conheça a equipe dedicada por trás do projeto Elas em Conexão
            </h2>
          </div>

          <div className="mt-12 hidden md:grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>

          <div
            className={`mt-12 md:hidden overflow-x-auto scroll-smooth ${styles['custom-scrollbar']}`}>
            <div className="flex flex-row gap-6 w-80">
              {teamMembers.map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </section>

        {/* <section className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
          <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm">
            <img
              src={galleryImages[0]}
              alt="Community event"
              className="h-full w-full min-h-[360px] object-cover"
            />
          </div>
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm">
              <img
                src={galleryImages[1]}
                alt="Hands together"
                className="h-full w-full min-h-[172px] object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm">
              <img
                src={galleryImages[2]}
                alt="Community meeting"
                className="h-full w-full min-h-[172px] object-cover"
              />
            </div>
          </div>
        </section> */}

        <SubscriptionBanner />
      </main>

      <Footer />
    </div>
  );
}
