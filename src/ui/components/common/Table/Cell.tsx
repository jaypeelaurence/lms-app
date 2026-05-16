import { HTMLAttributes, ReactNode, useMemo } from 'react';

import { VariantProps, cva } from 'class-variance-authority';
import type { IconType } from 'react-icons';

import { cn } from 'utils/helpers';

const cellClasses = cva(['truncate break-all text-sm text-title'], {
  variants: {
    type: {
      icon: ['flex items-center gap-3 font-semibold'],
      label: [],
      status: ['flex flex-col justify-center gap-1'],
    },
    size: {
      sm: [],
      md: [],
    },
  },
  compoundVariants: [
    {
      type: 'icon',
      size: 'sm',
      className: ['px-4 py-5'],
    },
    {
      type: 'icon',
      size: 'md',
      className: ['px-4 py-6'],
    },
    {
      type: 'label',
      size: 'sm',
      className: ['px-4 py-[18px]'],
    },
    {
      type: 'label',
      size: 'md',
      className: ['px-4 py-[26px]'],
    },
    {
      type: 'status',
      size: 'sm',
      className: ['px-4 py-5'],
    },
    {
      type: 'status',
      size: 'md',
      className: ['px-4 py-6'],
    },
  ],
  defaultVariants: {
    size: 'sm',
    type: 'label',
  },
});

const statusClasses = cva(
  ['inline-flex w-fit rounded-full px-2 py-0.5 text-xs font-semibold'],
  {
    variants: {
      intent: {
        danger: ['bg-danger-light/20 text-danger-dark'],
        neutral: ['bg-card-tertiary text-content'],
        primary: ['bg-primary-light/20 text-primary-dark'],
        success: ['bg-success-light/20 text-success-dark'],
        warning: ['bg-warning-light/20 text-warning-dark'],
      },
    },
    defaultVariants: {
      intent: 'neutral',
    },
  },
);

export type TableCellStatusIntent =
  | 'danger'
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning';

export type TableCellProps = VariantProps<typeof cellClasses> &
  HTMLAttributes<HTMLDivElement> & {
    data: {
      icon?: IconType;
      label?: ReactNode;
      status?: ReactNode;
      statusIntent?: TableCellStatusIntent;
    };
  };

const Cell = ({ type, data, className, size, ...props }: TableCellProps) => {
  const { icon: Icon, label, status, statusIntent } = data;

  const content = useMemo(() => {
    switch (type) {
      case 'icon':
        return (
          <>
            {Icon && <Icon className="h-5 w-5 shrink-0" />}
            <span className="min-w-0 truncate">{label}</span>
          </>
        );
      case 'status':
        return (
          <>
            <div className="truncate text-sm leading-[22px]">{label}</div>
            {status && (
              <span className={cn(statusClasses({ intent: statusIntent }))}>
                {status}
              </span>
            )}
          </>
        );
      case 'label':
      default:
        return <span className="truncate">{label}</span>;
    }
  }, [Icon, label, status, statusIntent, type]);

  return (
    <div className={cn(cellClasses({ type, className, size }))} {...props}>
      {content}
    </div>
  );
};

export default Cell;
