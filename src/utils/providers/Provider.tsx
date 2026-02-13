/// <reference types="vite/client" />

/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext as _useContext,
  useReducer,
  useMemo,
  PropsWithChildren,
  FC,
} from 'react';

import Cookie from 'js-cookie';

type ERROR = {
  status: 400 | 401 | 403 | 404 | 422 | 429 | 500;
  data?: {
    message?: string | string[];
  };
  [key: string]: any;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const TYPE = ['toggleAuthenticated'] as const;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface DISPATCH_ERROR {
  [key: keyof ERROR]: any;
}

interface DISPATCH_REDUCER {
  type: (typeof TYPE)[number];
  payload?: any;
}

interface STATE {
  isAuthenticated: boolean;
  onError: (err: ERROR) => any;
}

interface CONTEXT {
  state: STATE;
  dispatch?: React.Dispatch<DISPATCH_REDUCER>;
}

const initialState: STATE = {
  isAuthenticated: Cookie.get('_token') !== undefined,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onError: (err: ERROR) => {
    // try {
    //   const dispatchError: DISPATCH_ERROR = {
    //     400: () => {
    //       const message = err?.data?.message;
    //       toastError(message as string);
    //     },
    //     401: () => {
    //       // const message = err?.data?.message;
    //       // toastError(message);
    //       // history.push({ pathname: '/logout' });
    //       // setInterval(() => history.go(0), 2000);
    //     },
    //     404: () => {
    //       const message = err?.data?.message;
    //       toastError(message as string);
    //     },
    //     403: () => {
    //       // display toast then redirect
    //       const modalRoot = document.getElementById('modal-root');
    //       const modal = document.querySelector('#modal-root > div');
    //       if (modalRoot && !modal && window.location.pathname !== '/logout') {
    //         const root = createRoot(modalRoot);
    //         root.render(
    //           createPortal(
    //             <div
    //               className="w-full backdrop-blur-[2px]  h-full flex items-center justify-center"
    //               style={{
    //                 position: 'absolute',
    //                 top: 0,
    //                 left: 0,
    //                 zIndex: 999,
    //               }}
    //             >
    //               <SessionExpiredModal />
    //             </div>,
    //             modalRoot,
    //           ),
    //         );
    //       }
    //     },
    //     422: () => {
    //       const messages = err?.data?.message;
    //       if (typeof messages === 'string') {
    //         toastError(messages);
    //         return;
    //       }
    //       toastError(getFirstMessage(messages as string[]));
    //     },
    //     429: () => {
    //       toastError('Too many attempts!');
    //     },
    //     500: () => toastError('Unable to communicate with server'),
    //   };
    //   return dispatchError[err.status]
    //     ? dispatchError[err.status]()
    //     : toastError('Unable to Communicate to server');
    // } catch (error) {
    //   return toastError('Unable to Communicate to server');
    // }
  },
};

const Reducer = (state: STATE, { type, payload }: DISPATCH_REDUCER): STATE => {
  if (type === 'toggleAuthenticated') {
    return { ...state, isAuthenticated: payload };
  }

  return state;
};

export const Context = createContext({});
export const useProvider = () => _useContext(Context) as CONTEXT;

const CContext: FC<PropsWithChildren> = ({ children }) => {
  const [state, dispatch] = useReducer(Reducer, initialState);

  const value = useMemo(() => ({ state, dispatch }), [state, dispatch]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export default CContext;
