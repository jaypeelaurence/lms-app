import { ComponentProps, FC, useMemo } from 'react';

import ReactDatePicker from 'react-datepicker';
import type { DatePickerProps } from 'react-datepicker';
import { CgClose } from 'react-icons/cg';
import { FaRegCalendar } from 'react-icons/fa';
import { MdNavigateBefore, MdNavigateNext } from 'react-icons/md';
import 'react-datepicker/dist/react-datepicker.css';

import { SIZE } from 'utils/constants';
import { cn } from 'utils/helpers';

import Input from './Input';

type DateFieldValue = Date | [Date | null, Date | null] | null;
const DatePickerComponent = ReactDatePicker as unknown as FC<
  Record<string, unknown>
>;

export type DateFieldProps = Omit<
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
  required?: boolean;
  label?: string;
  labelSubText?: string;
  subText?: string;
  name: string;
  onChange: (name: string, date: DateFieldValue) => void;
  placeholder?: string;
  disabled?: boolean;
  selected?: Date | null;
  clearSelected?: () => void;
  showTimeSelect?: boolean;
  timeIntervals?: number;
  timeCaption?: string;
};

const DateField: FC<DateFieldProps> = ({
  className,
  size = SIZE.Small,
  textType,
  required,
  label,
  labelSubText = '(Optional)',
  subText,
  name,
  onChange,
  placeholder,
  disabled,
  selected,
  value,
  clearSelected,
  dateFormat = 'MMMM d, yyyy | h:mm aa',
  showTimeSelect = false,
  timeIntervals = 15,
  timeCaption = 'Time',
  ...props
}) => {
  const addon: ComponentProps<typeof Input>['addon'] = {
    icon: selected ? CgClose : FaRegCalendar,
    ...(selected && { onClick: clearSelected }),
  };

  const defaultDateFormat = useMemo(() => {
    if (dateFormat === 'MMMM d, yyyy | h:mm aa' && !showTimeSelect) {
      return 'MMMM d, yyyy';
    }

    return dateFormat;
  }, [dateFormat, showTimeSelect]);

  return (
    <div
      className={cn(
        'datefield relative w-full',
        disabled && 'disabled',
        className,
      )}
    >
      <DatePickerComponent
        {...props}
        className="w-full focus:border-separator-primary"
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
        dateFormat={defaultDateFormat}
        disabled={disabled}
        formatWeekDay={(nameOfWeek) => nameOfWeek[0]}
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
        required={required}
        selected={selected}
        selectsMultiple={false}
        selectsRange={false}
        showTimeSelect={showTimeSelect}
        showYearDropdown
        timeCaption={timeCaption}
        timeIntervals={timeIntervals}
        onChange={(date: Date | null) => onChange(name, date)}
      />
    </div>
  );
};

export default DateField;
