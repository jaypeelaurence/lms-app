import { ReactNode } from 'react';

interface ROUTE {
  index?: boolean;
  path: string;
  to?: string;
  element?: () => ReactNode;
}

export default ROUTE;
