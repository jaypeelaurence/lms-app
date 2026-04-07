import { LuZap } from 'react-icons/lu';
import { useNavigate } from 'react-router';

import { cn } from 'src/utils/helpers';
import { toCurrency } from 'src/utils/hooks';

import { Container } from '../layouts';
import { Button } from '../components/common';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <header
      className={cn(
        'sticky',
        'top-0 z-50',
        'bg-fill-tertiary',
        'backdrop-blur-md',
        'border-b',
        'border-b-primary-dark/20',
      )}
    >
      <Container className="py-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <img
          src="/tristan-logo.png"
          className="w-[200px] cursor-pointer"
          onClick={() => navigate('/')}
        />
        <a
          href="https://link.fastpaydirect.com/payment-link/69cad8f8c6a0e600f4d06765"
          target="_blank"
        >
          <Button
            label={
              <div className="flex items-center gap-2 font-semibold text-sm">
                <LuZap />
                <div>
                  Join Now —{' '}
                  {toCurrency(
                    parseInt(import.meta.env.VITE_SUBSCRIPTION_PRICE),
                  )}
                  /mo
                </div>
              </div>
            }
          />
        </a>
      </Container>
    </header>
  );
}
