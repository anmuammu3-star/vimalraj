
import type { TeamMember } from '../types';

interface TeamMemberCardProps {
  member: TeamMember;
}

export default function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <div className="card p-4 flex items-start gap-4 transition-shadow hover:shadow-card-hover">
      <img
        src={member.image}
        alt={member.name}
        className="w-14 h-14 rounded-lg object-cover shrink-0"
        loading="lazy"
      />
      <div className="min-w-0">
        <h3 className="font-semibold text-surface-900 text-sm">
          {member.name}
        </h3>
        <p className="text-xs text-brand-600 font-medium">{member.role}</p>
        <p className="mt-1 text-xs text-surface-600 leading-relaxed line-clamp-2">
          {member.bio}
        </p>
        {member.socials && (
          <div className="mt-2 flex items-center gap-3">
            {member.socials.linkedin && (
              <a
                href={member.socials.linkedin}
                className="text-2xs text-surface-400 hover:text-brand-600 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            )}
            {member.socials.twitter && (
              <a
                href={member.socials.twitter}
                className="text-2xs text-surface-400 hover:text-brand-600 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Twitter
              </a>
            )}
            {member.socials.instagram && (
              <a
                href={member.socials.instagram}
                className="text-2xs text-surface-400 hover:text-brand-600 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
