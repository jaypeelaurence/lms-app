import { FC, ReactNode } from 'react';

import { cn } from 'src/utils/helpers';
import { Container } from 'ui/layouts';

interface PROPS {
  title: string;
  description: string | ReactNode;
  button: ReactNode;
}

const Cta: FC<PROPS> = ({ title, description, button }) => {
  return (
    <div className="bg-linear-to-br from-fill-tertiary to-fill-secondary">
      <Container
        className={cn(
          'flex',
          'flex-col',
          'justify-content',
          'text-center',
          'gap-8',
          'py-30',
          'max-w-[720px]',
        )}
      >
        <h1 className="text-title tracking-wider text-3xl md:text-5xl font-bold">
          {title}
        </h1>
        <h2 className="text-secondary-dark font-light text-lg leading-relaxed">
          {description}
        </h2>
        <div className="m-auto">{button}</div>
      </Container>
    </div>
  );
};

export default Cta;
