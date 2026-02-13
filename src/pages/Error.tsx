import { FC } from 'react';

import { cn } from 'utils/helpers';

const Error: FC = () => (
  <div
    className={cn(
      'content-height-full',
      'rounded-md',
      'flex',
      'items-center',
      'justify-center',
    )}
  >
    Error
  </div>
);

export default Error;
