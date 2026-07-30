import { TeamMember } from '../../types';

export default function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <div
      key={member.id}
      className="rounded-[2rem] bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
      <img
        src={member.image}
        alt={member.name}
        className="h-[250px] md:h-72 w-full object-cover rounded-t-[2rem] border border-slate-200"
      />
      <div className="border-t border-slate-200 p-6 text-center">
        <p className="font-semibold text-slate-900">{member.name}</p>
        <p className="mt-2 text-sm uppercase tracking-[0.2em] text-pink-600">
          {member.role}
        </p>
      </div>
    </div>
  );
}
