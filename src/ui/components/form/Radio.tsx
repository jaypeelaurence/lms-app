import {
  Children,
  FC,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  cloneElement,
  isValidElement,
  useId,
} from 'react';

import { cva } from 'class-variance-authority';

import { cn } from 'utils/helpers';

interface PROPS extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Radio: FC<PROPS> = ({
  className,
  id,
  name,
  value,
  label,
  disabled,
  ...props
}) => {
  const generatedId = useId();
  const radioId = id ?? `${name ?? 'radio'}-${value ?? generatedId}`;

  return (
    <label
      htmlFor={radioId}
      className={cn(
        'group relative inline-flex items-start text-sm leading-[20px]',
        'text-secondary-dark',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        className,
      )}
    >
      <input
        {...props}
        id={radioId}
        type="radio"
        value={value}
        name={name}
        className={cn(
          'peer relative z-10 mr-[10px] mt-[2px] h-[14px] w-[14px]',
          'cursor-pointer opacity-0',
          'disabled:cursor-not-allowed',
        )}
        disabled={disabled}
      />
      <div
        className={cn(
          'absolute left-0 top-[2px]',
          'flex h-[14px] w-[14px] items-center justify-center rounded-full',
          'border border-disabled',
          'group-hover:border-primary-base',
          'peer-checked:border-primary-base',
          'peer-disabled:border-disabled peer-disabled:bg-fill-secondary',
        )}
      >
        <div
          className={cn(
            'h-[6px] w-[6px] rounded-full bg-primary-base opacity-0',
            'peer-checked:opacity-100 peer-disabled:bg-disabled',
          )}
        />
      </div>
      {label && (
        <span className={cn('select-none', disabled && 'text-disabled')}>
          {label}
        </span>
      )}
    </label>
  );
};

const radioGroupSubTextClasses = cva(['text-xs'], {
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

interface RadioGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'className'
> {
  className?: string | string[];
  groupClassName?: string | string[];
  children: ReactNode;
  groupLabel?: string;
  labelSubText?: string;
  subText?: string;
  required?: boolean;
  textType?: 'default' | 'danger' | 'success' | 'warning';
}

export const RadioGroup: FC<RadioGroupProps> = ({
  className,
  children,
  groupLabel,
  required,
  labelSubText = '(Optional)',
  subText,
  groupClassName,
  textType = 'default',
  ...props
}) => (
  <div className={cn('space-y-2.5', className)} {...props}>
    {groupLabel && (
      <div className="flex h-5 items-center justify-between">
        <div className="block flex-1 text-sm font-semibold leading-5">
          {groupLabel}
          {required ? (
            <span className="ml-1 inline-block text-danger-base">*</span>
          ) : (
            <span className="ml-1 inline-block text-xs font-normal leading-[18px] text-content">
              {labelSubText}
            </span>
          )}
        </div>
      </div>
    )}
    <div className={cn('flex gap-4', groupClassName)} role="radiogroup">
      {Children.map(children, (child) =>
        isValidElement<PROPS>(child)
          ? cloneElement(child, { ...child.props })
          : null,
      )}
    </div>
    {subText && (
      <div className={cn(radioGroupSubTextClasses({ textType }))}>
        {subText}
      </div>
    )}
  </div>
);

export default Radio;
