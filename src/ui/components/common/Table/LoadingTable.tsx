import { FC } from 'react';

import { cn } from 'utils/helpers';

interface PROPS {
  columns?: number;
  rows?: number;
  size?: 'sm' | 'md';
}

const LoadingTable: FC<PROPS> = ({ columns = 4, rows = 5, size = 'sm' }) => (
  <div className="overflow-hidden rounded-lg border border-separator-primary">
    <div className="w-full overflow-x-auto">
      <table className="w-full table-auto">
        <thead className="bg-fill-tertiary">
          <tr>
            {Array.from({ length: columns }).map((_, index) => (
              <th
                className={cn(
                  'px-4 text-left',
                  size === 'sm' ? 'py-3' : 'py-4',
                )}
                key={index}
              >
                <div className="h-3 w-24 animate-pulse rounded bg-card-tertiary" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-separator-primary bg-card-primary">
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={rowIndex}>
              {Array.from({ length: columns }).map((_, columnIndex) => (
                <td
                  className={cn('px-4', size === 'sm' ? 'py-4' : 'py-5')}
                  key={columnIndex}
                >
                  <div
                    className={cn(
                      'h-4 animate-pulse rounded bg-card-secondary',
                      columnIndex === 0 ? 'w-36' : 'w-24',
                    )}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default LoadingTable;
