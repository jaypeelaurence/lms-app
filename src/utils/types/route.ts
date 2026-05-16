import { ReactNode } from 'react';

interface ROUTE {
  index?: boolean;
  path: string;
  to?: string;
  element?: () => ReactNode;
  children?: Omit<ROUTE, 'children'>[];
}

export default ROUTE;
