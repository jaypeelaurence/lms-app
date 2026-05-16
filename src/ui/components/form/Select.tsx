import {
  ChangeEvent,
  ComponentRef,
  FC,
  SelectHTMLAttributes,
  forwardRef,
  useMemo,
} from 'react';

import { cva } from 'class-variance-authority';
import { BsInfoCircle } from 'react-icons/bs';

import { SIZE } from 'utils/constants';
import { cn } from 'utils/helpers';

import type { OPTIONS_PROPS, Value } from './Dropdown';

type TextType = 'default' | 'danger' | 'success' | 'warning';

export type SingleValue<T> = T | null;

export interface ActionMeta<T> {
  action: 'clear' | 'select-option';
  name?: string;
  option?: T;
}

const subTextClasses = cva(['text-xs'], {
  variants: {
    textType: {
      default: ['text-content'],
      success: ['text-success-base'],
      danger: ['text-danger-base'],
      warning: ['text-warning-base'],
    },
  },
  defaultVariants: {
    textType: 'default',
  },
});

const selectClasses = cva(
  [
    'text-content w-full',
    'bg-fill-secondary',
    'rounded-[6px]',
    'text-sm',
    'border-[0.5px] border-separator-secondary',
    'focus:outline-none focus:border-primary-base',
    'disabled:bg-fill-secondary disabled:text-disabled',
    'disabled:border-fill-secondary',
  ],
  {
    variants: {
      size: {
        [SIZE.Small]: ['text-sm', 'h-9', 'px-2.5'],
        [SIZE.Medium]: ['text-sm', 'h-[42px]', 'px-3'],
        [SIZE.Large]: ['text-base', 'h-[52px]', 'px-4'],
      },
      textType: {
        default: [],
        danger: ['!border-danger-base'],
        warning: ['!border-warning-base'],
        success: ['!border-success-base'],
      },
    },
    defaultVariants: {
      size: SIZE.Small,
      textType: 'default',
    },
  },
);

interface PROPS extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'size' | 'onChange' | 'defaultValue' | 'value'
> {
  label?: string;
  size?: SIZE;
  labelSubText?: string;
  information?: string;
  subText?: string;
  options: OPTIONS_PROPS[];
  selectClassName?: string;
  textType?: TextType;
  onChange?: (
    newValue: SingleValue<OPTIONS_PROPS>,
    actionMeta: ActionMeta<OPTIONS_PROPS>,
  ) => void;
  placeholder?: string;
  isSearchable?: boolean;
  defaultValue?: Value;
  value?: Value;
}

const serializeValue = (value: Value) => JSON.stringify(value);

const stringifyLabel = (label: OPTIONS_PROPS['label']) =>
  typeof label === 'string' || typeof label === 'number' ? String(label) : '';

const Select: FC<PROPS> = forwardRef<ComponentRef<'select'>, PROPS>(
  (
    {
      label,
      labelSubText = '(Optional)',
      information,
      subText,
      options,
      selectClassName,
      textType,
      className,
      name,
      required,
      disabled,
      placeholder = '',
      onChange,
      size,
      defaultValue,
      value,
      isSearchable,
      ...props
    },
    ref,
  ) => {
    const selectedValue = useMemo(
      () => (value === undefined ? undefined : serializeValue(value)),
      [value],
    );

    const defaultSelectedValue = useMemo(
      () =>
        defaultValue === undefined ? undefined : serializeValue(defaultValue),
      [defaultValue],
    );

    const serializedOptions = useMemo(
      () =>
        options.map((option) => ({
          ...option,
          serializedValue: serializeValue(option.value),
        })),
      [options],
    );

    const selectId = props.id ?? name;

    const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
      const option = serializedOptions.find(
        (item) => item.serializedValue === event.target.value,
      );

      onChange?.(option ?? null, {
        action: option ? 'select-option' : 'clear',
        name,
        option,
      });
    };

    return (
      <div className={cn('flex flex-col gap-y-2', className)}>
        {label && (
          <div className="flex items-center justify-between">
            <label htmlFor={selectId}>
              <span className="mr-1 text-sm font-semibold">{label}</span>
              {required ? (
                <span className="text-danger-base">*</span>
              ) : (
                <span className="text-xs text-content">{labelSubText}</span>
              )}
            </label>
            {information && (
              <span
                aria-label={information}
                className="text-content"
                role="img"
                title={information}
              >
                <BsInfoCircle />
              </span>
            )}
          </div>
        )}
        <div className="relative w-full">
          <select
            ref={ref}
            {...props}
            aria-autocomplete={isSearchable ? 'list' : undefined}
            className={cn(
              selectClasses({ size, textType }),
              placeholder &&
                !selectedValue &&
                !defaultSelectedValue &&
                'text-placeholder',
              selectClassName,
            )}
            defaultValue={
              selectedValue === undefined ? defaultSelectedValue : undefined
            }
            disabled={disabled}
            id={selectId}
            name={name}
            onChange={handleChange}
            required={required}
            value={selectedValue}
          >
            {placeholder && (
              <option disabled={required} value="">
                {placeholder}
              </option>
            )}
            {serializedOptions.map((option) => (
              <option
                disabled={option.disabled}
                key={option.serializedValue}
                title={option.description}
                value={option.serializedValue}
              >
                {stringifyLabel(option.label)}
              </option>
            ))}
          </select>
        </div>
        {subText && (
          <div className={cn(subTextClasses({ textType }))}>{subText}</div>
        )}
      </div>
    );
  },
);

Select.displayName = 'Select';

export default Select;
