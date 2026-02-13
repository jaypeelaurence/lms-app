import { FC, lazy, Suspense, useEffect } from 'react';

import AOS from 'aos';

import Loading from './Loading';

const Public = lazy(() => import('./public'));

const Routes = () => <Public />;

const Page: FC = () => {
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
      <Routes />
    </Suspense>
  );
};

export default Page;
