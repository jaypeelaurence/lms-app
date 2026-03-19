import { FC } from 'react';

// eslint-disable-next-line import/no-unresolved
import 'assets/styles/PhoneNumber.css';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { cva } from 'class-variance-authority';
import { lowerCase } from 'lodash';
// eslint-disable-next-line import/no-unresolved
import { SIZE } from 'utils/constants';

import { cn } from 'utils/helpers';

export interface PROPS {
  className?: string | string[];
  size?: SIZE;
  textType?: 'default' | 'danger' | 'success' | 'warning';
  name: string;
  label?: string;
  labelSubText?: string;
  subText?: string;
  required?: boolean;
  defaultCountry?: string;
  disabled?: boolean;
  onChange: (name: string, value: string) => void;
  value?: string;
  placeholder?: string;
  onError?: (name: string, error: string) => void;
  onBlur?: (name: string, value: string) => void;
}

const containerClasses = cva(
  [
    'bg-content',
    'px-2.5 pl-0 w-full',
    'border text-sm',
    'focus:outline-none focus:border-separator-secondary',
    'disabled:placeholder-disabled disabled:text-disabled',
  ],
  {
    variants: {
      size: {
        default: ['h-9', 'rounded'],
        [SIZE.Small]: ['h-9', 'rounded'],
        [SIZE.Medium]: ['h-[44px]', 'rounded-[6px]'],
        [SIZE.Large]: ['h-[52px]', 'rounded-lg', 'text-base'],
      },
      textType: {
        default: ['border-separator-tertiary'],
        success: ['border-success-base'],
        danger: ['border-danger-base'],
        warning: ['border-warning-base'],
      },
    },
    defaultVariants: { size: SIZE.Small, textType: 'default' },
  },
);

const inputClasses = cva(
  [
    '!bg-transparent',
    '!border-none',
    '!shadow-none',
    '!outline-none',
    'placeholder-placeholder',
    'border-separator-tertiary',
    'disabled:border-none',
    'focus:border-primary-base',
    'font-serif',
  ],
  {
    variants: {
      size: {
        [SIZE.Small]: ['!h-9', 'px-3'],
        [SIZE.Medium]: ['!h-[44px]', 'px-3'],
        [SIZE.Large]: ['!h-[52px]', 'px-4'],
      },
    },
    defaultVariants: {
      size: SIZE.Small,
    },
  },
);

const subTextClasses = cva(['text-xs'], {
  variants: {
    textType: {
      default: [],
      success: ['text-success-base'],
      danger: ['text-danger-base'],
      warning: ['text-warning-base'],
    },
    size: {
      default: 'text-xs',
      [SIZE.Small]: 'text-xs',
      [SIZE.Medium]: 'text-xs',
      [SIZE.Large]: 'text-sm',
    },
  },
  defaultVariants: {
    textType: 'default',
  },
});

const PhoneNumber: FC<PROPS> = ({
  className,
  value,
  placeholder,
  size = SIZE.Small,
  textType,
  name,
  label,
  labelSubText = '(Optional)',
  subText,
  required = false,
  defaultCountry = lowerCase(import.meta.env.VITE_DEFAULT_COUNTRY),
  onChange,
  disabled,
}) => {
  return (
    <div className={cn('space-y-2.5', className)}>
      {label && (
        <div className="flex items-center justify-between h-5">
          <label htmlFor={name}>
            <span className="mr-1 text-sm font-semibold">{label}</span>
            {required ? (
              <span className="text-danger-base">*</span>
            ) : (
              <span className="text-xs text-content font-normal">
                {labelSubText}
              </span>
            )}
          </label>
        </div>
      )}
      <PhoneInput
        value={value}
        placeholder={placeholder}
        country={defaultCountry}
        containerClass={cn(containerClasses({ size, textType }))}
        inputClass={cn(inputClasses({ size }))}
        disabled={disabled}
        onChange={(val) => onChange(name, val ? `+${val}` : '')}
        dropdownStyle={{ backgroundColor: 'bg-content' }}
        dropdownClass="!bg-content"
      />
      {subText && (
        <div className={cn(subTextClasses({ textType, size }))}>{subText}</div>
      )}
    </div>
  );
};

export default PhoneNumber;
