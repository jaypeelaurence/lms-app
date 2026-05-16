import {
  FC,
  KeyboardEventHandler,
  LazyExoticComponent,
  MouseEventHandler,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { VariantProps, cva } from 'class-variance-authority';
import type { IconType } from 'react-icons';
import { FaLock } from 'react-icons/fa';
import { FiChevronDown } from 'react-icons/fi';
import type { To } from 'react-router-dom';

import { cn } from 'utils/helpers';

type MenuIconProps = {
  className?: string;
};

type MenuIcon =
  | IconType
  | FC<MenuIconProps>
  | LazyExoticComponent<FC<MenuIconProps>>;

type SubMenuItem = {
  path?: string;
  label?: string;
  disabled?: boolean;
  className?: string | string[];
};

const menuItemClasses = cva(
  [
    'w-full',
    'flex items-center gap-[20px]',
    'py-[9px] px-[15px]',
    'text-left text-sm text-secondary-light',
    'transition-colors',
    'hover:text-primary-base',
    'disabled:pointer-events-none disabled:text-disabled',
  ],
  {
    variants: {
      collapse: {
        true: 'justify-center px-3',
      },
      menuType: {
        side: ['rounded-md text-title hover:bg-fill-primary', 'p-3'],
        default: [],
      },
    },
    defaultVariants: {
      menuType: 'default',
    },
  },
);

export type MenuItemProps = VariantProps<typeof menuItemClasses> & {
  label?: string;
  menuType?: 'default' | 'side';
  value: string;
  iconLeft?: MenuIcon;
  className?: string;
  onClick?: (value: string) => void;
  onSubClick?: (subValue?: string, value?: string) => void;
  onKeyUp?: KeyboardEventHandler<HTMLDivElement>;
  subMenu?: SubMenuItem[];
  isActive?: boolean;
  disabled?: boolean;
  subActive?: string;
  expandSubMenu?: boolean;
  subTriggerByClick?: boolean;
  collapse?: boolean;
  isLocked?: boolean;
};

const LOCKED_MESSAGE = 'Premium subscription required';

const getTourValue = (value?: string) =>
  value?.replace(/\W+/g, '_').replace(/^_|_$/g, '').toUpperCase();

const MenuItem: FC<MenuItemProps> = ({
  label,
  menuType = 'default',
  iconLeft: IconLeft,
  onClick,
  onKeyUp,
  subMenu,
  onSubClick,
  isActive,
  value,
  subActive,
  expandSubMenu = false,
  subTriggerByClick = false,
  collapse,
  isLocked,
  disabled,
  className,
}) => {
  const hasSubMenu = !!subMenu?.length;
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(expandSubMenu);
  const isSubMenuActive = useMemo(
    () => subMenu?.some((item) => item.path === subActive),
    [subActive, subMenu],
  );
  const isDisabled = disabled || isLocked;

  useEffect(() => {
    setIsSubMenuOpen(expandSubMenu);
  }, [expandSubMenu]);

  const handleTriggerClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.preventDefault();

    if (isDisabled) return;

    if (hasSubMenu) {
      setIsSubMenuOpen((currentValue) => !currentValue);
      return;
    }

    onClick?.(value);
  };

  const handleMouseEnter = () => {
    if (!subTriggerByClick && hasSubMenu) setIsSubMenuOpen(true);
  };

  const handleMouseLeave = () => {
    if (!subTriggerByClick && hasSubMenu && collapse) setIsSubMenuOpen(false);
  };

  return (
    <div
      className={cn(
        'group relative w-full transition-all',
        !collapse && 'overflow-hidden',
        className,
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      title={isLocked ? LOCKED_MESSAGE : undefined}
    >
      <button
        aria-expanded={hasSubMenu ? isSubMenuOpen : undefined}
        data-tut={`TOUR_${getTourValue(label)}_MENU`}
        disabled={isDisabled}
        type="button"
        className={cn(
          menuItemClasses({ collapse, menuType }),
          'relative group/trigger',
          (isActive || isSubMenuActive) &&
            menuType === 'side' &&
            'bg-fill-primary font-semibold',
          (isActive || isSubMenuActive) &&
            menuType !== 'side' &&
            'text-primary-base font-semibold',
          isLocked && 'text-disabled hover:text-disabled',
        )}
        onClick={handleTriggerClick}
      >
        {menuType !== 'side' && (isSubMenuActive || isActive) && (
          <div className="absolute inset-y-0 left-0 h-full w-[3px] bg-primary-base" />
        )}
        {menuType !== 'side' && IconLeft && (
          <IconLeft
            className={cn(
              'h-[18px] w-[18px] shrink-0 text-secondary-light',
              isActive && 'text-primary-base',
              'group-hover/trigger:text-primary-base',
              isLocked && 'text-disabled group-hover/trigger:text-disabled',
            )}
          />
        )}
        {!collapse && <span className="min-w-0 truncate">{label}</span>}
        {!collapse && (
          <div className="ml-auto flex shrink-0 justify-end">
            {isLocked ? (
              <FaLock className="m-1 text-xs text-disabled" />
            ) : (
              hasSubMenu && (
                <FiChevronDown
                  className={cn(
                    'h-5 w-5 transition-transform',
                    isSubMenuOpen && 'rotate-180',
                  )}
                />
              )
            )}
          </div>
        )}
      </button>
      {hasSubMenu && !collapse && (
        <div
          className={cn(
            'px-[15px] pb-2 transition-all',
            isSubMenuOpen ? 'max-h-[250px] overflow-y-auto' : 'max-h-0',
          )}
        >
          {subMenu.map((sub) => (
            <div
              aria-disabled={sub.disabled}
              className={cn(
                'group/listItem cursor-pointer text-secondary-light',
                'aria-disabled:pointer-events-none',
                menuType === 'side'
                  ? 'text-content aria-disabled:text-disabled'
                  : 'aria-disabled:text-disabled',
                sub.className,
              )}
              data-tut={`TOUR_${getTourValue(label)}_${getTourValue(
                sub.label,
              )}_SUBMENU`}
              key={sub.path ?? sub.label}
              role="button"
              tabIndex={sub.disabled ? -1 : 0}
              onClick={() => !sub.disabled && onSubClick?.(sub.path, value)}
              onKeyUp={onKeyUp}
            >
              <div
                className={cn(
                  'flex items-center rounded-md border border-transparent py-1.5',
                  menuType === 'default' && 'pl-[38px]',
                  menuType === 'side' && 'pl-2',
                  subActive === sub.path &&
                    menuType !== 'side' &&
                    'bg-primary-base text-white font-semibold',
                  subActive === sub.path &&
                    menuType === 'side' &&
                    'text-title font-semibold',
                  subActive !== sub.path &&
                    'group-hover/listItem:text-primary-base',
                )}
              >
                <span className="truncate text-sm leading-[22px]">
                  {sub.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
      {hasSubMenu && !isDisabled && collapse && (
        <div
          className={cn(
            'invisible absolute left-full top-0 z-20 ml-1 w-[190px]',
            'rounded-md bg-fill-quarternary py-2 opacity-0 shadow-lg',
            'transition-all group-hover:visible group-hover:opacity-100',
          )}
          role="menu"
        >
          {subMenu.map((sub) => (
            <div
              aria-disabled={sub.disabled}
              className={cn(
                'group/listItem cursor-pointer px-[15px] text-secondary-light',
                'aria-disabled:pointer-events-none aria-disabled:text-disabled',
                sub.className,
              )}
              data-tut={`TOUR_${getTourValue(label)}_${getTourValue(
                sub.label,
              )}_SUBMENU`}
              key={sub.path ?? sub.label}
              role="menuitem"
              tabIndex={sub.disabled ? -1 : 0}
              onClick={() => !sub.disabled && onSubClick?.(sub.path, value)}
              onKeyUp={onKeyUp}
            >
              <div
                className={cn(
                  'max-h-[36px] rounded-md px-3 py-[7px]',
                  subActive === sub.path &&
                    'bg-primary-base text-white font-semibold',
                  subActive !== sub.path &&
                    'group-hover/listItem:text-primary-base',
                )}
              >
                <span className="block truncate text-sm leading-[22px]">
                  {sub.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const menuClasses = cva(
  [
    'max-w-[230px] w-[230px]',
    'overflow-hidden bg-fill-quarternary',
    'transition-all',
  ],
  {
    variants: {
      collapse: {
        true: ['max-w-[58px] overflow-visible'],
      },
      menuType: {
        side: ['rounded-md bg-fill-tertiary'],
        default: [],
      },
    },
    defaultVariants: {
      menuType: 'default',
    },
  },
);

export type MenuProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> &
  VariantProps<typeof menuClasses> & {
    className?: React.HTMLAttributes<HTMLDivElement>['className'];
    menuType?: 'default' | 'side';
    collapse?: boolean;
    defaultActive?: string;
    defaultSubActive?: string;
    defaultPath?: string;
    isSideNav?: boolean;
    items: {
      path: string;
      label?: string;
      iconLeft?: MenuIcon;
      className?: MenuItemProps['className'];
      disabled?: boolean;
      atFooter?: boolean;
      subMenu?: SubMenuItem[];
      isLocked?: boolean;
    }[];
    onChange: (val: To) => void;
    subTriggerByClick?: boolean;
  };

const getDefaultPath = (defaultActive?: string, defaultPath?: string) => {
  if (defaultPath === '') return defaultActive;

  return defaultActive?.replace(defaultPath || '', '').split('/')[0];
};

const Menu: FC<MenuProps> = ({
  items,
  collapse,
  defaultActive,
  defaultSubActive,
  defaultPath,
  menuType = 'default',
  onChange,
  subTriggerByClick = false,
  className,
  ...props
}) => {
  const defaultPathUrl = useMemo(
    () => getDefaultPath(defaultActive, defaultPath),
    [defaultActive, defaultPath],
  );
  const [active, setActive] = useState(defaultPathUrl);
  const [subActive, setSubActive] = useState(defaultSubActive);

  useEffect(() => {
    setActive(defaultPathUrl);
  }, [defaultPathUrl]);

  useEffect(() => {
    setSubActive(defaultSubActive);
  }, [defaultSubActive]);

  const handleClick = (val: string) => {
    setActive(val);
    setSubActive(undefined);
    onChange(val);
  };

  const handleSubClick: MenuItemProps['onSubClick'] = (subVal, val) => {
    if (!subVal || !val) return;

    setActive(val);
    setSubActive(subVal);
    onChange(subVal);
  };

  const headerItems = items.filter(({ atFooter }) => !atFooter);
  const footerItems = items.filter(({ atFooter }) => atFooter);

  return (
    <div
      className={cn(menuClasses({ collapse, menuType }), className)}
      {...props}
    >
      <div className="flex h-full flex-col justify-between">
        <div className={cn(menuType === 'side' && 'space-y-[2px]')}>
          {headerItems.map((item) => (
            <MenuItem
              className={item.className}
              collapse={collapse}
              disabled={item.disabled}
              iconLeft={item.iconLeft}
              isActive={active === item.path}
              isLocked={item.isLocked}
              key={item.path}
              label={item.label}
              menuType={menuType}
              subActive={subActive}
              subMenu={item.subMenu}
              subTriggerByClick={subTriggerByClick}
              value={item.path}
              onClick={handleClick}
              onSubClick={handleSubClick}
            />
          ))}
        </div>
        {!!footerItems.length && (
          <div className="space-y-3 py-3">
            <div className="border-t border-separator-quarternary" />
            {footerItems.map((item) => (
              <MenuItem
                className={item.className}
                collapse={collapse}
                disabled={item.disabled}
                iconLeft={item.iconLeft}
                isActive={active === item.path}
                isLocked={item.isLocked}
                key={item.path}
                label={item.label}
                menuType={menuType}
                subActive={subActive}
                subMenu={item.subMenu}
                subTriggerByClick={subTriggerByClick}
                value={item.path}
                onClick={handleClick}
                onSubClick={handleSubClick}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
