import { socials } from '../data/site';
import { socialIcons } from './Icons';

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`socials ${className}`}>
      {socials.map((s) => {
        const Icon = socialIcons[s.id];
        const external = s.url.startsWith('http');
        return (
          <li key={s.id}>
            <a
              href={s.url}
              aria-label={s.label}
              title={s.label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {Icon ? <Icon width={18} height={18} /> : s.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
