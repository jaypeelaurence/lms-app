import {
  CSSProperties,
  FC,
  Fragment,
  ReactNode,
  SelectHTMLAttributes,
  useMemo,
  useState,
} from 'react';

import { Menu, Transition } from '@headlessui/react';
import { cva } from 'class-variance-authority';
import { GoTriangleDown } from 'react-icons/go';

import { SIZE } from 'utils/constants';
import { cn } from 'utils/helpers';

export type Value = string | number | string[] | number[] | boolean;

type Placement =
  | 'bottom'
  | 'bottom-end'
  | 'bottom-start'
  | 'top'
  | 'top-end'
  | 'top-start';

export interface OPTIONS_PROPS {
  label: string | ReactNode;
  value: Value;
  isSelected?: boolean;
  disabled?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
  description?: string;
  onClick?: () => void;
  withCheckbox?: boolean;
  style?: CSSProperties;
  optionTextStyle?: CSSProperties;
}

interface PROPS extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'size' | 'onChange' | 'defaultValue' | 'value'
> {
  size?: SIZE;
  label?: string;
  placeholder?: string;
  options: OPTIONS_PROPS[];
  isFilter?: boolean;
  isDateField?: boolean;
  onClear?: () => void;
  optionsClassName?: string;
  selectedClassName?: string;
  withSearch?: boolean;
  onSearch?: (search: string) => void;
  customIcon?: ReactNode;
  leftIcon?: ReactNode;
  onChange?: (opt: OPTIONS_PROPS) => void;
  defaultValue?: Value;
  value?: Value;
  labelClassname?: string;
  placement?: Placement;
  selectedStyles?: CSSProperties;
}

const dropdownButtonClasses = cva(
  [
    'flex items-center justify-between',
    'bg-fill-primary rounded-[6px]',
    'border border-transparent',
    'disabled:bg-fill-secondary disabled:text-disabled',
  ],
  {
    variants: {
      size: {
        [SIZE.Small]: ['text-xs', 'px-2.5 py-2.5', 'w-[140px] h-9'],
        [SIZE.Medium]: ['text-sm', 'px-2.5 py-3', 'w-[180px] h-[44px]'],
        [SIZE.Large]: ['text-[16px]', 'px-3 py-4', 'w-[220px] h-[52px]'],
      },
      isOpen: {
        true: ['border-fill-overlay'],
        false: [],
      },
    },
    defaultVariants: {
      size: SIZE.Small,
      isOpen: false,
    },
  },
);

const optionsContainerClasses = cva(
  [
    'py-5 z-10 bg-fill-tertiary',
    'absolute origin-top-left z-50',
    'shadow-sm rounded-b-[6px]',
    'space-y-2.5',
    'overflow-y-auto',
    'max-h-72',
  ],
  {
    variants: {
      size: {
        [SIZE.Small]: ['w-[140px]'],
        [SIZE.Medium]: ['w-[180px]'],
        [SIZE.Large]: ['w-[220px]'],
      },
      placement: {
        bottom: ['top-full left-1/2 -translate-x-1/2 mt-0.5'],
        'bottom-end': ['top-full right-0 mt-0.5'],
        'bottom-start': ['top-full left-0 mt-0.5'],
        top: ['bottom-full left-1/2 -translate-x-1/2 mb-0.5'],
        'top-end': ['bottom-full right-0 mb-0.5'],
        'top-start': ['bottom-full left-0 mb-0.5'],
      },
    },
    defaultVariants: {
      size: SIZE.Small,
      placement: 'bottom-end',
    },
  },
);

const iconClasses = cva([''], {
  variants: {
    size: {
      [SIZE.Small]: ['h-4 w-5'],
      [SIZE.Medium]: ['h-5 w-6'],
      [SIZE.Large]: ['h-6 w-7'],
    },
  },
  defaultVariants: {
    size: SIZE.Small,
  },
});

const stringifyLabel = (label: ReactNode) =>
  typeof label === 'string' || typeof label === 'number' ? String(label) : '';

const isEqualValue = (left: Value, right: Value) => {
  if (Array.isArray(left) && Array.isArray(right)) {
    return (
      left.length === right.length &&
      left.every((item, index) => item === right[index])
    );
  }

  return left === right;
};

const Dropdown: FC<PROPS> = ({
  size,
  className,
  label: fieldLabel,
  options,
  disabled,
  optionsClassName,
  selectedClassName,
  customIcon,
  leftIcon,
  onChange,
  placeholder,
  defaultValue,
  value,
  labelClassname,
  placement = 'bottom-end',
  selectedStyles,
  withSearch,
  onSearch,
  onClear,
}) => {
  const [selected, setSelected] = useState<Value | undefined>(defaultValue);
  const [search, setSearch] = useState('');
  const selectedValue = value ?? selected;

  const selectedOption = useMemo(
    () =>
      selectedValue === undefined
        ? undefined
        : options.find((option) => isEqualValue(option.value, selectedValue)),
    [options, selectedValue],
  );

  const selectedLabel = selectedOption?.label ?? placeholder;

  const filteredOptions = useMemo(() => {
    if (!withSearch || onSearch || !search) return options;

    return options.filter((option) =>
      stringifyLabel(option.label).toLowerCase().includes(search.toLowerCase()),
    );
  }, [onSearch, options, search, withSearch]);

  const handleSearch = (nextSearch: string) => {
    setSearch(nextSearch);
    onSearch?.(nextSearch);
  };

  const handleClear = () => {
    setSelected(undefined);
    setSearch('');
    onClear?.();
  };

  return (
    <div className={cn('space-y-2.5', className)}>
      {fieldLabel && (
        <label className="text-sm font-semibold text-title">{fieldLabel}</label>
      )}
      <Menu as="div" className="relative inline-block w-full text-left">
        {({ open: isOpen, close }) => (
          <>
            <Menu.Button
              disabled={disabled}
              className={cn(
                dropdownButtonClasses({ size, isOpen }),
                selectedClassName,
              )}
              type="button"
              style={selectedStyles}
            >
              <div className="flex items-center space-x-3 min-w-0">
                {leftIcon}
                <span className={cn('truncate max-w-4/5', labelClassname)}>
                  {selectedLabel}
                </span>
              </div>
              {customIcon ? (
                customIcon
              ) : (
                <GoTriangleDown
                  className={cn(iconClasses({ size }))}
                  aria-hidden="true"
                />
              )}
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
                  optionsContainerClasses({ size, placement }),
                  optionsClassName,
                )}
              >
                {withSearch && (
                  <div className="px-3">
                    <input
                      className={cn(
                        'w-full rounded border border-separator-tertiary',
                        'bg-content px-2.5 py-2 text-sm',
                        'placeholder-placeholder focus:outline-none',
                        'focus:border-primary-base',
                      )}
                      value={search}
                      onChange={(event) => handleSearch(event.target.value)}
                      placeholder="Search"
                      type="search"
                    />
                  </div>
                )}
                {onClear && (
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        className={cn(
                          'py-2 px-5 w-full text-left text-sm text-content',
                          'hover:bg-fill-primary hover:text-primary-base',
                          active && 'bg-fill-primary text-primary-base',
                        )}
                        onClick={() => {
                          handleClear();
                          close();
                        }}
                        type="button"
                      >
                        Clear
                      </button>
                    )}
                  </Menu.Item>
                )}
                {filteredOptions.map((option, index) => (
                  <Menu.Item
                    disabled={option.disabled}
                    key={`${String(option.value)}-${index}`}
                  >
                    {({ active }) => (
                      <button
                        className={cn(
                          'flex gap-x-3',
                          'py-2 px-5 w-full text-left',
                          'disabled:text-disabled',
                          'hover:bg-fill-primary',
                          active && 'bg-fill-primary',
                          !option.disabled && 'hover:text-primary-base',
                          option.isSelected &&
                            '!text-primary-base font-semibold',
                          option.className,
                          option.description
                            ? 'pb-0 px-[10px]'
                            : 'text-content',
                        )}
                        disabled={option.disabled}
                        onClick={() => {
                          if (value === undefined) {
                            setSelected(option.value);
                          }

                          option.onClick?.();
                          onChange?.(option);
                          close();
                        }}
                        style={option.style}
                        type="button"
                      >
                        {option.withCheckbox && (
                          <span
                            aria-hidden="true"
                            className={cn(
                              'mt-1 size-4 shrink-0 rounded border',
                              'border-separator-tertiary',
                              option.isSelected && 'bg-primary-base',
                            )}
                          />
                        )}
                        <span>
                          <span
                            className={cn(
                              'flex items-center gap-x-2.5',
                              'text-sm',
                              !option.disabled && 'hover:font-semibold',
                            )}
                            style={option.optionTextStyle}
                          >
                            {option.iconLeft}
                            <span className="truncate max-w-4/5">
                              {option.label}
                            </span>
                            {option.iconRight}
                          </span>
                          {option.description && (
                            <span
                              className={cn(
                                'text-xs',
                                option.disabled
                                  ? 'text-disabled'
                                  : 'text-content',
                              )}
                            >
                              {option.description}
                            </span>
                          )}
                        </span>
                      </button>
                    )}
                  </Menu.Item>
                ))}
              </Menu.Items>
            </Transition>
          </>
        )}
      </Menu>
    </div>
  );
};

export default Dropdown;
