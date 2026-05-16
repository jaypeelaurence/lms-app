import {
  ChangeEventHandler,
  FC,
  InputHTMLAttributes,
  useId,
  useState,
} from 'react';

import { cn } from 'utils/helpers';

export interface PROPS extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onClick' | 'size'
> {
  label?: string;
  subText?: string;
  disabled?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md';
}

const Switch: FC<PROPS> = ({
  checked,
  className,
  defaultChecked,
  id,
  label,
  subText,
  disabled,
  onClick,
  onChange,
  size = 'sm',
  ...props
}) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [uncontrolledChecked, setUncontrolledChecked] = useState(
    Boolean(defaultChecked),
  );

  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : uncontrolledChecked;

  const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    if (!isControlled) {
      setUncontrolledChecked(event.target.checked);
    }

    onClick?.();
    onChange?.(event);
  };

  return (
    <label
      className={cn(
        'flex w-fit items-center gap-5 font-normal',
        disabled ? 'cursor-default' : 'cursor-pointer',
        className,
      )}
      htmlFor={inputId}
    >
      {(label || subText) && (
        <span
          className={cn(
            'flex flex-col gap-1',
            size === 'sm' && 'text-xs',
            size === 'md' && 'text-sm',
          )}
        >
          {label && <span className="leading-3 text-title">{label}</span>}
          {subText && <span className="leading-5 text-content">{subText}</span>}
        </span>
      )}
      <span className="relative inline-block h-2 w-[26px] shrink-0">
        <input
          {...props}
          checked={isChecked}
          className="peer absolute h-0 w-0 opacity-0"
          disabled={disabled}
          id={inputId}
          onChange={handleChange}
          type="checkbox"
        />
        <span
          className={cn(
            'absolute inset-0 rounded-full transition',
            isChecked ? 'bg-primary-light' : 'bg-secondary-light',
            disabled && '!bg-fill-primary',
          )}
        />
        <span
          className={cn(
            'absolute top-[-3px] h-[14px] w-[14px]',
            'rounded-full transition',
            isChecked
              ? 'translate-x-[14px] bg-primary-base'
              : 'bg-secondary-dark',
            disabled && '!bg-disabled',
          )}
        />
      </span>
    </label>
  );
};

export default Switch;
