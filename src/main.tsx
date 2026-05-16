import { StrictMode } from 'react';

import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';

import './assets/styles/index.css';
import 'aos/dist/aos.css';

import { Modal, Toast, dispatchErrorToast } from 'ui/partials';
import Provider from 'utils/providers/Provider';

import App from './App';

export const queryClient = new QueryClient({
  mutationCache: new MutationCache({
    onError: (error) => dispatchErrorToast(error),
  }),
  queryCache: new QueryCache({
    onError: (error) => dispatchErrorToast(error),
  }),
  defaultOptions: {
    queries: {
      networkMode: 'offlineFirst',
      staleTime: 60 * 1000,
      refetchInterval: 60 * 1000,
    },
    mutations: {
      networkMode: 'offlineFirst',
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Provider>
          <Modal>
            <Toast>
              <App />
            </Toast>
          </Modal>
        </Provider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
