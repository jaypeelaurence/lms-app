import {
  FocusEvent,
  KeyboardEventHandler,
  PropsWithChildren,
  Suspense,
  forwardRef,
  lazy,
  useState,
} from 'react';

import { cva } from 'class-variance-authority';
import type { MentionConfig } from 'ckeditor5';
import { BsInfoCircle } from 'react-icons/bs';

import { SIZE } from 'utils/constants';
import { cn } from 'utils/helpers';

const RichTextArea = lazy(() => import('./RichTextArea'));

export interface TextareaProps extends PropsWithChildren {
  className?: string | string[];
  size?: SIZE;
  textType?: 'default' | 'danger' | 'success' | 'warning';
  name?: string;
  label?: string;
  labelSubText?: string;
  subText?: string;
  required?: boolean;
  information?: string;
  richText?: boolean;
  value?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
  onBlur?: (event: FocusEvent<HTMLTextAreaElement>) => void;
  onKeyDown?: KeyboardEventHandler<HTMLTextAreaElement>;
  placeholder?: string;
  toolbar?: string[];
  id?: string;
  rows?: number;
  isEmail?: boolean;
  textAreaClassName?: string | string[];
  removeLink?: boolean;
  mention?: MentionConfig;
  hideToolbar?: boolean;
  markdown?: boolean;
}

const textareaClasses = cva(
  [
    'bg-fill-tertiary text-sm',
    'focus:outline-none focus:border-separator-secondary',
    'disabled:placeholder-disabled disabled:text-disabled disabled:border-disabled',
  ],
  {
    variants: {
      isEmail: {
        true: [],
        false: ['rounded border border-separator-secondary p-[14px]'],
      },
      size: {
        default: ['w-full py-2'],
        [SIZE.Small]: [],
        [SIZE.Medium]: [],
        [SIZE.Large]: [],
      },
      textType: {
        default: ['placeholder-content', 'focus:border-primary-base'],
        success: [
          'placeholder-primary-base text-primary-base',
          '!border-primary-base',
          '!focus:border-primary-base',
        ],
        danger: [
          'placeholder-danger-base text-danger-base',
          '!border-danger-base',
          '!focus:border-danger-base',
        ],
        warning: [
          'placeholder-warning-base text-warning-base',
          '!border-warning-base',
          '!focus:border-warning-base',
        ],
      },
      isFocused: {
        true: ['border-primary-base'],
      },
    },
    defaultVariants: { size: 'default', textType: 'default' },
  },
);

const subTextClasses = cva(['text-xs'], {
  variants: {
    textType: {
      default: [],
      success: ['text-primary-base'],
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

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      children,
      className,
      disabled,
      hideToolbar,
      id,
      information,
      isEmail = false,
      label,
      labelSubText = '(Optional)',
      markdown,
      mention,
      name,
      onBlur,
      onChange,
      onKeyDown,
      placeholder,
      removeLink = false,
      required = false,
      richText = false,
      rows,
      size = SIZE.Small,
      subText,
      textAreaClassName,
      textType,
      toolbar = [],
      value = '',
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    return (
      <div className="flex w-full flex-col gap-y-3">
        {(!!label || !!information) && (
          <div className="flex items-center gap-2 text-sm font-semibold">
            {label && (
              <label htmlFor={id ?? name}>
                <span className="mr-1">{label}</span>
                {required ? (
                  <span className="text-danger-base">*</span>
                ) : (
                  <span className="text-xs font-normal text-content">
                    {labelSubText}
                  </span>
                )}
              </label>
            )}
            {!!information && (
              <span title={information}>
                <BsInfoCircle className="text-content" />
              </span>
            )}
          </div>
        )}
        <div
          className={cn(
            textareaClasses({
              isEmail,
              isFocused: isFocused || isHovered,
              size,
              textType,
            }),
            className,
            'break-all',
          )}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {richText ? (
            <Suspense fallback={null}>
              <RichTextArea
                disabled={disabled}
                hideToolbar={hideToolbar}
                markdown={markdown}
                mention={mention}
                placeholder={placeholder}
                removeLink={removeLink}
                toolbar={toolbar}
                value={value}
                onBlur={() => setIsFocused(false)}
                onChange={onChange}
                onFocus={() => setIsFocused(true)}
              >
                {children}
              </RichTextArea>
            </Suspense>
          ) : (
            <textarea
              className={cn(
                'w-full bg-transparent focus:outline-none',
                textAreaClassName,
              )}
              disabled={disabled}
              id={id}
              name={name}
              placeholder={placeholder}
              ref={ref}
              rows={rows}
              value={value}
              onBlur={(event) => {
                onBlur?.(event);
                setIsFocused(false);
              }}
              onChange={(event) => onChange?.(event.target.value)}
              onFocus={() => setIsFocused(true)}
              onKeyDown={onKeyDown}
            />
          )}
        </div>
        {subText && (
          <div className={cn(subTextClasses({ size, textType }))}>
            {subText}
          </div>
        )}
      </div>
    );
  },
);

export default Textarea;
