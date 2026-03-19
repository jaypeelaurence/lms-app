import { PropsWithChildren, FC } from 'react';

import { create } from 'zustand';
import Cookie from 'js-cookie';

type ERROR = {
  status: 400 | 401 | 403 | 404 | 422 | 429 | 500;
  data?: {
    message?: string | string[];
  };
  [key: string]: any;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const useProvider = create((set) => ({
  isAuthenticated: Cookie.get('_token') !== undefined,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onError: (err: ERROR) => {},
}));

const CContext: FC<PropsWithChildren> = ({ children }) => {
  return children;
};

// eslint-disable-next-line react-refresh/only-export-components
export { useProvider };

export default CContext;
