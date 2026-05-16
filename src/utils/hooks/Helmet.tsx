import { FC, useEffect, useMemo } from 'react';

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

  useEffect(() => {
    document.title = headTitle;
  }, [headTitle]);

  return null;
};

export default Helmet;
