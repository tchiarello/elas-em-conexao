import { useEffect, useState } from 'react';

import { fetchTeamMembers } from '../services/teamMemberService';
import { TeamMember } from '../types';

import PageLayout from '../layouts/PageLayout';
import {
  // SubscriptionBanner,
  TeamMemberCard,
  AboutUsHeroSection,
} from '../components';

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
    <PageLayout>
      <AboutUsHeroSection />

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
          <div className="flex flex-row gap-6 w-80 pb-2">
            {teamMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* <SubscriptionBanner /> */}
    </PageLayout>
  );
}
