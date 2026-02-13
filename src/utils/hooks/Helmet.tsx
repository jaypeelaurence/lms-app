import { FC, useMemo } from 'react';

import { Helmet as _Helmet } from 'react-helmet';
import { isEmpty } from 'lodash';

interface PROPS {
  title?: string;
}

const Helmet: FC<PROPS> = ({ title }) => {
  const headTitle = useMemo(() => {
    const appTitle = (import.meta as Record<string, any>).env.VITE_APP_TITLE;

    if (isEmpty(title) || !title) return appTitle;

    return `${title} | ${appTitle}`;
  }, [title]);

  return <_Helmet title={headTitle} />;
};

export default Helmet;
