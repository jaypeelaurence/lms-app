import { FC, Fragment, ReactElement, useMemo } from 'react';

import { Menu, Transition } from '@headlessui/react';
import { cva } from 'class-variance-authority';
import { TbDotsVertical } from 'react-icons/tb';

import { SIZE } from 'utils/constants';
import { cn } from 'utils/helpers';

interface TabItem {
  value: string;
  path?: string;
  label: string;
  iconLeft?: ReactElement;
  iconRight?: ReactElement;
  disabled?: boolean;
}

interface PROPS {
  items: TabItem[];
  type?: 'primary' | 'secondary' | 'tertiary';
  size?: SIZE;
  selectedTab: string;
  className?: string | string[];
  onChange: (selectedTab: TabItem) => void;
  isLoading?: boolean;
  maxItems?: number;
}

const tabClasses = cva(
  [
    'box-border',
    'text-content',
    'hover:text-primary-base',
    'cursor-pointer',
    'transition duration-300',
    'flex items-center gap-x-2.5',
    'disabled:cursor-default disabled:pointer-events-none',
  ],
  {
    variants: {
      type: {
        primary: [
          'bg-fill-tertiary',
          'border-b-2 border-transparent rounded-t-[6px]',
          'capitalize',
          'shadow-sm',
        ],
        secondary: [
          'bg-fill-tertiary',
          'border-b-2 border-transparent',
          'capitalize',
        ],
        tertiary: ['bg-transparent', 'rounded', 'uppercase !leading-none'],
      },
      disabled: {
        true: ['text-disabled'],
        false: [],
      },
    },
    defaultVariants: { type: 'primary' },
  },
);

const selectedClasses = cva(['z-10 font-semibold'], {
  variants: {
    type: {
      primary: ['border-primary-base', 'text-secondary-dark'],
      secondary: ['border-primary-base', 'text-secondary-dark'],
      tertiary: ['bg-fill-primary', 'text-secondary-dark', 'font-semibold'],
    },
  },
  defaultVariants: { type: 'primary' },
});

const tabSizeClasses = cva([], {
  variants: {
    type: {
      primary: [],
      secondary: [],
      tertiary: [],
    },
    size: {
      [SIZE.Small]: [],
      [SIZE.Medium]: [],
      [SIZE.Large]: [],
    },
  },
  compoundVariants: [
    {
      type: 'primary',
      size: SIZE.Small,
      className: 'py-2 px-[18px] text-sm leading-[20px]',
    },
    {
      type: 'primary',
      size: SIZE.Medium,
      className: 'py-3 px-5 text-[16px] leading-[22px]',
    },
    {
      type: 'primary',
      size: SIZE.Large,
      className: 'py-[18px] px-6 text-[18px] leading-[20px]',
    },
    {
      type: 'secondary',
      size: SIZE.Small,
      className: 'py-[14px] px-[18px] text-sm',
    },
    {
      type: 'secondary',
      size: SIZE.Medium,
      className: 'py-4 px-5 text-[16px] leading-[22px]',
    },
    {
      type: 'secondary',
      size: SIZE.Large,
      className: 'py-[18px] px-6 text-[18px] leading-[20px]',
    },
    {
      type: 'tertiary',
      size: SIZE.Small,
      className: 'py-3 px-[18px] text-xs',
    },
    {
      type: 'tertiary',
      size: SIZE.Medium,
      className: 'py-3 px-5 text-sm',
    },
    {
      type: 'tertiary',
      size: SIZE.Large,
      className: 'py-3 px-6 text-base',
    },
  ],
  defaultVariants: {
    type: 'primary',
    size: SIZE.Medium,
  },
});

const overflowOptionClasses = cva(
  [
    'w-full px-5 py-2',
    'flex items-center gap-x-2.5',
    'text-left text-sm text-content',
    'hover:bg-fill-primary hover:text-primary-base',
    'disabled:pointer-events-none disabled:text-disabled',
  ],
  {
    variants: {
      selected: {
        true: ['bg-fill-primary', 'font-semibold', 'text-primary-base'],
        false: [],
      },
    },
    defaultVariants: {
      selected: false,
    },
  },
);

const Tabs: FC<PROPS> = ({
  items,
  selectedTab,
  onChange,
  type = 'primary',
  size = SIZE.Medium,
  isLoading,
  className,
  maxItems,
}) => {
  const visibleCount = maxItems ?? items.length;

  const displayedTabs = useMemo(
    () => items.filter((_, index) => index < visibleCount),
    [items, visibleCount],
  );

  const hiddenItems = useMemo(
    () => items.filter((_, index) => index >= visibleCount),
    [items, visibleCount],
  );

  return (
    <div className={cn('flex items-center gap-x-3', className)}>
      {displayedTabs.map((item) => {
        const isDisabled = item.disabled || isLoading;

        return (
          <button
            className={cn(
              tabClasses({ type, disabled: isDisabled }),
              tabSizeClasses({ type, size }),
              selectedTab === item.value && selectedClasses({ type }),
            )}
            disabled={isDisabled}
            key={item.value}
            onClick={() => onChange(item)}
            type="button"
          >
            {item.iconLeft}
            <span>{item.label}</span>
            {item.iconRight}
          </button>
        );
      })}
      {!!hiddenItems.length && (
        <Menu as="div" className="relative">
          <Menu.Button
            className={cn(
              'border border-separator-primary',
              'rounded-[6px] px-2 py-[6px]',
              'flex items-center',
              'disabled:pointer-events-none disabled:text-disabled',
            )}
            disabled={isLoading}
            type="button"
          >
            <TbDotsVertical className="mr-0 h-5 w-5 text-content" />
          </Menu.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items
              className={cn(
                'absolute right-0 top-8 z-50',
                'w-[190px] space-y-[14px] py-5',
                'rounded-b-[6px] bg-fill-tertiary shadow-sm',
                'origin-top-right',
              )}
            >
              {hiddenItems.map((item) => (
                <Menu.Item disabled={item.disabled} key={item.value}>
                  {({ active, close }) => (
                    <button
                      className={cn(
                        overflowOptionClasses({
                          selected: selectedTab === item.value,
                        }),
                        active && 'bg-fill-primary text-primary-base',
                      )}
                      disabled={item.disabled}
                      onClick={() => {
                        onChange(item);
                        close();
                      }}
                      type="button"
                    >
                      {item.iconLeft}
                      <span className="truncate">{item.label}</span>
                      {item.iconRight}
                    </button>
                  )}
                </Menu.Item>
              ))}
            </Menu.Items>
          </Transition>
        </Menu>
      )}
    </div>
  );
};

export type { TabItem };
export default Tabs;
