import {
  ChangeEventHandler,
  Children,
  ElementRef,
  FC,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  cloneElement,
  forwardRef,
  isValidElement,
  useId,
  useState,
} from 'react';

import { cva } from 'class-variance-authority';
import { BsCheck, BsDash } from 'react-icons/bs';

import { cn } from 'utils/helpers';

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size'
> {
  iconType?: 'check' | 'minus';
  fill?: string;
  label?: string;
  checkboxClassname?: string;
  disabled?: boolean;
  size?: 'sm' | 'md';
  subText?: string;
}

const checkboxGroupSubTextClasses = cva(['text-xs'], {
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

const Checkbox = forwardRef<ElementRef<'input'>, CheckboxProps>(
  (
    {
      checkboxClassname,
      checked,
      className,
      defaultChecked,
      disabled,
      fill,
      iconType = 'check',
      id,
      label,
      name,
      onChange,
      size = 'md',
      subText,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const checkboxId = id ?? `${name ?? 'checkbox'}-${generatedId}`;
    const [uncontrolledChecked, setUncontrolledChecked] = useState(
      Boolean(defaultChecked),
    );

    const isControlled = checked !== undefined;
    const isChecked = isControlled ? checked : uncontrolledChecked;

    const Icon = iconType === 'minus' ? BsDash : BsCheck;

    const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
      if (!isControlled) {
        setUncontrolledChecked(event.target.checked);
      }

      onChange?.(event);
    };

    return (
      <label
        htmlFor={checkboxId}
        className={cn(
          'group relative inline-flex items-start gap-[10px]',
          'text-secondary-dark',
          disabled ? 'cursor-not-allowed' : 'cursor-pointer',
          size === 'sm' && 'text-xs leading-5',
          size === 'md' && 'text-sm leading-5',
          className,
        )}
      >
        <input
          {...props}
          ref={ref}
          checked={isChecked}
          className={cn(
            'peer relative z-10 mt-[2px] h-4 w-4',
            'cursor-pointer opacity-0',
            'disabled:cursor-not-allowed',
          )}
          disabled={disabled}
          id={checkboxId}
          name={name}
          type="checkbox"
          onChange={handleChange}
        />
        <span
          className={cn(
            'absolute left-0 top-[2px]',
            'flex h-4 w-4 items-center justify-center rounded border',
            isChecked
              ? 'border-primary-base bg-fill-tertiary'
              : 'bg-fill-primary',
            fill
              ? 'group-hover:border-disabled'
              : 'group-hover:border-primary-base',
            'border-disabled',
            disabled && 'pointer-events-none border-disabled bg-fill-secondary',
            checkboxClassname,
          )}
        >
          <Icon
            className={cn(
              'text-sm',
              fill ?? 'text-primary-base',
              isChecked ? 'block' : 'hidden',
              disabled && 'text-disabled',
            )}
          />
        </span>
        {(label || subText) && (
          <span className={cn('select-none', disabled && 'text-disabled')}>
            {label}
            {subText && (
              <span className="block text-xs leading-4 text-content">
                {subText}
              </span>
            )}
          </span>
        )}
      </label>
    );
  },
);

interface CheckboxGroupProps extends Omit<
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

export const CheckboxGroup: FC<CheckboxGroupProps> = ({
  children,
  className,
  groupClassName,
  groupLabel,
  labelSubText = '(Optional)',
  required,
  subText,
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
    <div className={cn('flex gap-4', groupClassName)} role="group">
      {Children.map(children, (child) =>
        isValidElement<CheckboxProps>(child)
          ? cloneElement(child, { ...child.props })
          : null,
      )}
    </div>
    {subText && (
      <div className={cn(checkboxGroupSubTextClasses({ textType }))}>
        {subText}
      </div>
    )}
  </div>
);

export default Checkbox;
