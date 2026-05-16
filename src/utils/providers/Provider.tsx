import { PropsWithChildren, FC } from 'react';

import { create } from 'zustand';
import Cookie from 'js-cookie';

import { ERROR } from 'utils/types';

interface ProviderState {
  isAuthenticated: boolean;
  emailAddress: string | null;
  onError: (err: ERROR) => void;
  setAuthenticated: (token: string, email: string) => void;
  logout: () => void;
}

const useProvider = create<ProviderState>((set) => ({
  isAuthenticated: Cookie.get('_token') !== undefined,
  emailAddress: Cookie.get('_email') ?? null,
  onError: () => {},
  setAuthenticated: (token: string, email: string) => {
    Cookie.set('_token', token, { expires: 7 });
    Cookie.set('_email', email, { expires: 7 });
    set({ isAuthenticated: true, emailAddress: email });
  },
  logout: () => {
    Cookie.remove('_token');
    Cookie.remove('_email');
    set({ isAuthenticated: false, emailAddress: null });
  },
}));

const CContext: FC<PropsWithChildren> = ({ children }) => {
  return children;
};

// eslint-disable-next-line react-refresh/only-export-components
export { useProvider };

export default CContext;
