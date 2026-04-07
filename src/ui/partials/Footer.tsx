import { useNavigate } from 'react-router';

import { cn } from 'src/utils/helpers';

import { Container } from '../layouts';

const items = [
  {
    label: 'Main Site',
    href: 'https://abrillianttribe.com/',
  },
  {
    label: 'Contact',
    href: 'https://abrillianttribe.com/contact/',
  },
  {
    label: 'Privacy Policy',
    href: 'https://members.abrillianttribe.com/privacy-policy/',
  },
];

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-fill-secondary border-t border-t-primary-dark/20">
      <Container
        className={cn(
          'flex',
          'flex-col',
          'md:flex-row',
          'items-center',
          'justify-between',
          'py-6',
          'text-secondary-dark',
          'text-xs',
          'space-y-4 md:space-y-0',
        )}
      >
        <img
          src="/tristan-logo.png"
          className="w-[150px] cursor-pointer"
          onClick={() => navigate('/')}
        />
        <div>© 2026 A Brilliant Tribe. All rights reserved.</div>
        <div className="flex items-center gap-6">
          {items.map((item, key) => (
            <a
              key={key}
              className="text-secondary-dark font-light hover:text-primary-dark"
              href={item.href}
              target="_blank"
            >
              {item.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
