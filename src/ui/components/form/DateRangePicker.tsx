import { ComponentProps, FC } from 'react';

import ReactDatePicker from 'react-datepicker';
import type { DatePickerProps } from 'react-datepicker';
import { CgClose } from 'react-icons/cg';
import { FaRegCalendar } from 'react-icons/fa';
import { MdNavigateBefore, MdNavigateNext } from 'react-icons/md';
import 'react-datepicker/dist/react-datepicker.css';

import { SIZE } from 'utils/constants';
import { cn } from 'utils/helpers';

import Input from './Input';

type DateRangeValue = Date | [Date | null, Date | null] | null;
const DatePickerComponent = ReactDatePicker as unknown as FC<
  Record<string, unknown>
>;

export type DateRangePickerProps = Omit<
  DatePickerProps,
  | 'formatMultipleDates'
  | 'onChange'
  | 'selected'
  | 'selectsMultiple'
  | 'selectsRange'
  | 'size'
> & {
  className?: string | string[];
  size?: SIZE | 'default';
  textType?: 'default' | 'danger' | 'success' | 'warning';
  name?: string;
  label?: string;
  labelSubText?: string;
  subText?: string;
  required?: boolean;
  onChange: (dates: DateRangeValue) => void;
  placeholder?: string;
  disabled?: boolean;
  clearSelected?: () => void;
};

const DateRangePicker: FC<DateRangePickerProps> = ({
  className,
  size = SIZE.Small,
  textType = 'default',
  required,
  label,
  labelSubText,
  subText,
  name,
  value,
  onChange,
  placeholder,
  disabled,
  clearSelected,
  startDate,
  endDate,
  ...props
}) => {
  const hasSelectedDate = !!startDate || !!endDate;

  const addon: ComponentProps<typeof Input>['addon'] = {
    icon: hasSelectedDate ? CgClose : FaRegCalendar,
    ...(hasSelectedDate && { onClick: clearSelected }),
  };

  return (
    <div
      className={cn(
        'datefield range-picker relative w-full',
        disabled && 'disabled',
        className,
      )}
    >
      <DatePickerComponent
        {...props}
        customInput={
          <Input
            addon={addon}
            label={label}
            labelSubText={labelSubText}
            name={name}
            readOnly
            required={required}
            size={size}
            subText={subText}
            textType={textType}
            value={value}
          />
        }
        disabled={disabled}
        endDate={endDate}
        name={name}
        placeholderText={placeholder}
        popperProps={{ strategy: 'fixed' }}
        renderCustomHeader={({
          date,
          decreaseMonth,
          increaseMonth,
          nextMonthButtonDisabled,
          prevMonthButtonDisabled,
        }) => (
          <div
            className={cn(
              'mx-2 flex items-center justify-between pb-2',
              'border-b border-separator-primary',
            )}
          >
            <p className="text-sm font-semibold text-secondary-dark">
              {date.toLocaleString('default', { month: 'long' })}{' '}
              {date.getFullYear()}
            </p>
            <div className="flex items-center gap-x-5">
              <button
                className={cn(
                  'text-content transition',
                  'hover:text-primary-base',
                  'disabled:bg-transparent disabled:text-disabled',
                )}
                disabled={prevMonthButtonDisabled}
                type="button"
                onClick={decreaseMonth}
              >
                <MdNavigateBefore className="text-lg" />
              </button>
              <button
                className={cn(
                  'text-content transition',
                  'hover:text-primary-base',
                  'disabled:bg-transparent disabled:text-disabled',
                )}
                disabled={nextMonthButtonDisabled}
                type="button"
                onClick={increaseMonth}
              >
                <MdNavigateNext className="text-lg" />
              </button>
            </div>
          </div>
        )}
        selectsRange
        selectsMultiple={false}
        startDate={startDate}
        onChange={(dates: [Date | null, Date | null]) => onChange(dates)}
      />
    </div>
  );
};

export default DateRangePicker;
