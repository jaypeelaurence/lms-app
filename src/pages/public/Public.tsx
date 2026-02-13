import { useEffect } from 'react';

import { Route, Routes, useNavigate } from 'react-router-dom';

import { Helmet, ScrollToTop } from 'utils/hooks';

import ROUTES from './Routes';

function RouteToIndex() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/');
  }, [navigate]);

  return null;
}

const Public = () => (
  <>
    Hello,
    <Helmet />
    <ScrollToTop />
    <Routes>
      {ROUTES.map(({ path, to, element, index }, _index) => (
        <Route
          key={_index}
          path={to ?? path}
          index={Boolean(index)}
          element={element?.()}
        />
      ))}
      <Route path="*" element={<RouteToIndex />} />
    </Routes>
  </>
);

export default Public;
