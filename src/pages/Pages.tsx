import { FC, lazy, Suspense, useEffect } from 'react';

import AOS from 'aos';

import { useProvider } from 'utils/providers';

import Loading from './Loading';

const Public = lazy(() => import('./public'));
const Private = lazy(() => import('./private'));

const Page: FC = () => {
  const { isAuthenticated } = useProvider();

  useEffect(() => {
    AOS.init({
      disable: false,
      offset: 10,
      duration: 550,
    });
  }, []);

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loading />
        </div>
      }
    >
      {isAuthenticated ? <Private /> : <Public />}
    </Suspense>
  );
};

export default Page;
