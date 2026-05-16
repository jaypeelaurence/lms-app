import {
  ChangeEvent,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from 'react';

import { Menu as HeadlessMenu } from '@headlessui/react';
import {
  ColumnDef,
  OnChangeFn,
  RowSelectionState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { BsFillPencilFill } from 'react-icons/bs';
import { LuChevronDown, LuChevronUp, LuChevronsUpDown } from 'react-icons/lu';
import { HiMiniTrash } from 'react-icons/hi2';
import { TbDotsVertical } from 'react-icons/tb';

import { cn } from 'utils/helpers';

import LoadingTable from './LoadingTable';

type SortingProps =
  | {
      clientSideSorting: true;
      serverSideSorting?: false;
      sorting?: SortingState;
      setSorting?: OnChangeFn<SortingState>;
    }
  | {
      clientSideSorting?: false;
      serverSideSorting?: true;
      sorting?: SortingState;
      setSorting?: OnChangeFn<SortingState>;
    }
  | {
      clientSideSorting?: false;
      serverSideSorting?: false;
      sorting?: SortingState;
      setSorting?: OnChangeFn<SortingState>;
    };

export interface TableAction {
  className?: string;
  disabled?: boolean;
  iconLeft?: ReactNode;
  label: ReactNode;
  onClick?: () => void;
  value?: string;
}

export type TableProps<TData> = SortingProps & {
  actions?: (row: TData) => TableAction[];
  bodyClasses?: string;
  canDelete?: boolean;
  canEdit?: boolean;
  columns: ColumnDef<TData>[];
  data: TData[];
  emptyMessage?: ReactNode;
  headerClasses?: string;
  isLoading?: boolean;
  onClickDelete?: () => void;
  onClickEdit?: () => void;
  onSelectRow?: (id: string) => void;
  selected?: RowSelectionState;
  setSelected?: OnChangeFn<RowSelectionState>;
  size?: 'sm' | 'md';
  withCheckbox?: boolean;
  ['data-tut']?: string;
};

type CheckboxProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type'
> & {
  indeterminate?: boolean;
};

const IndeterminateCheckbox = ({
  indeterminate,
  className,
  ...props
}: CheckboxProps) => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.indeterminate = !props.checked && !!indeterminate;
    }
  }, [indeterminate, props.checked]);

  return (
    <input
      ref={ref}
      className={cn(
        'size-4 cursor-pointer rounded border-separator-secondary',
        'accent-primary-base disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      type="checkbox"
      {...props}
    />
  );
};

const SortIcon = ({ sort }: { sort: false | 'asc' | 'desc' }) => {
  if (sort === 'asc') return <LuChevronUp className="ml-2 h-4 w-4" />;
  if (sort === 'desc') return <LuChevronDown className="ml-2 h-4 w-4" />;

  return <LuChevronsUpDown className="ml-2 h-4 w-4 text-secondary-light" />;
};

const stopPropagation = (event: ChangeEvent<HTMLInputElement>) => {
  event.stopPropagation();
};

const RowActions = ({ options }: { options: TableAction[] }) => {
  if (!options.length) return null;

  return (
    <HeadlessMenu
      as="div"
      className="absolute inset-y-0 right-2 flex items-center"
    >
      <HeadlessMenu.Button
        aria-label="Open row actions"
        className={cn(
          'flex size-8 items-center justify-center rounded',
          'text-content transition hover:bg-fill-primary hover:text-title',
        )}
        type="button"
        onClick={(event) => event.stopPropagation()}
      >
        <TbDotsVertical className="h-5 w-5" />
      </HeadlessMenu.Button>
      <HeadlessMenu.Items
        className={cn(
          'absolute right-0 top-full z-20 mt-1 min-w-36 overflow-hidden',
          'rounded-md border border-separator-primary bg-card-primary shadow-lg',
        )}
      >
        {options.map((option, index) => (
          <HeadlessMenu.Item
            as="button"
            className={cn(
              'flex w-full items-center gap-2 px-3 py-2 text-left text-sm',
              'text-content transition hover:bg-fill-primary hover:text-title',
              'disabled:pointer-events-none disabled:text-disabled',
              option.className,
            )}
            disabled={option.disabled}
            key={option.value ?? index}
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              option.onClick?.();
            }}
          >
            {option.iconLeft}
            <span className="min-w-0 truncate">{option.label}</span>
          </HeadlessMenu.Item>
        ))}
      </HeadlessMenu.Items>
    </HeadlessMenu>
  );
};

const Table = <
  TData extends {
    [key: string]: unknown;
  },
>({
  actions,
  bodyClasses,
  canDelete = true,
  canEdit = true,
  clientSideSorting,
  columns: baseColumns,
  data,
  emptyMessage = 'No records found.',
  headerClasses,
  isLoading = false,
  onClickDelete,
  onClickEdit,
  onSelectRow,
  selected,
  serverSideSorting,
  setSelected,
  setSorting,
  size = 'sm',
  sorting,
  withCheckbox = false,
  ...rest
}: TableProps<TData>) => {
  const columns = useMemo<ColumnDef<TData>[]>(() => {
    if (!withCheckbox) return baseColumns;

    return [
      {
        id: 'select',
        header: ({ table }) => (
          <div className="flex items-center justify-center">
            <IndeterminateCheckbox
              checked={table.getIsAllRowsSelected()}
              indeterminate={table.getIsSomeRowsSelected()}
              onChange={(event) => {
                stopPropagation(event);
                table.getToggleAllRowsSelectedHandler()(event);
              }}
            />
          </div>
        ),
        cell: ({ row }) => (
          <div className="flex items-center justify-center">
            <IndeterminateCheckbox
              checked={row.getIsSelected()}
              disabled={!row.getCanSelect()}
              indeterminate={row.getIsSomeSelected()}
              onChange={(event) => {
                stopPropagation(event);
                row.getToggleSelectedHandler()(event);
              }}
            />
          </div>
        ),
        enableSorting: false,
      },
      ...baseColumns,
    ];
  }, [baseColumns, withCheckbox]);

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    columns,
    data,
    enableRowSelection: true,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row, index) => String(row.id ?? row._id ?? index),
    onRowSelectionChange: setSelected,
    onSortingChange: setSorting,
    state: {
      rowSelection: selected ?? {},
      sorting,
    },
    ...(clientSideSorting && { getSortedRowModel: getSortedRowModel() }),
    ...(serverSideSorting && { manualSorting: true }),
  });

  const selectedRowsCount = table.getFilteredSelectedRowModel().rows.length;

  const handleSelectRow = useCallback(
    (id: string) => {
      onSelectRow?.(id);
    },
    [onSelectRow],
  );

  if (isLoading) {
    return <LoadingTable columns={columns.length || 4} size={size} />;
  }

  return (
    <div
      className={cn(
        'overflow-hidden rounded-lg border border-separator-primary',
      )}
    >
      {!!selectedRowsCount && (!!onClickDelete || !!onClickEdit) && (
        <div className="flex items-center gap-4 border-b border-separator-primary px-4 py-3">
          {onClickDelete && (
            <button
              className={cn(
                'flex items-center gap-1.5 text-xs font-semibold text-content',
                'transition hover:text-danger-base disabled:text-disabled',
              )}
              disabled={!canDelete}
              type="button"
              onClick={onClickDelete}
            >
              <HiMiniTrash className="text-base" />
              DELETE
            </button>
          )}
          {onClickEdit && (
            <button
              className={cn(
                'flex items-center gap-1.5 text-xs font-semibold text-content',
                'transition hover:text-primary-base disabled:text-disabled',
              )}
              disabled={!canEdit}
              type="button"
              onClick={onClickEdit}
            >
              <BsFillPencilFill className="text-base" />
              EDIT
            </button>
          )}
        </div>
      )}
      <div
        className={cn('overflow-x-auto', data.length > 0 && 'min-h-[200px]')}
      >
        <table
          data-tut={rest['data-tut']}
          className="w-full table-auto text-left"
        >
          <thead className="bg-fill-tertiary">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                className="divide-x divide-separator-primary"
                key={headerGroup.id}
              >
                {headerGroup.headers.map((header, index) => (
                  <th
                    className={cn(
                      'font-normal uppercase text-secondary-light',
                      size === 'sm' ? 'py-3' : 'py-4',
                      index === 0 && withCheckbox ? 'w-10 px-4' : 'px-4',
                      headerClasses,
                    )}
                    key={header.id}
                  >
                    {header.isPlaceholder ? null : header.column.getCanSort() ? (
                      <button
                        className={cn(
                          'flex w-full items-center text-left text-xs',
                          'cursor-pointer select-none',
                        )}
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <span className="min-w-0 flex-1 truncate">
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                        </span>
                        <SortIcon sort={header.column.getIsSorted()} />
                      </button>
                    ) : (
                      <div
                        className={cn(
                          'flex w-full items-center text-left text-xs',
                          index === 0 && withCheckbox && 'justify-center',
                        )}
                      >
                        <span className="min-w-0 flex-1 truncate">
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                        </span>
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody
            className={cn('divide-y divide-separator-primary', bodyClasses)}
          >
            {table.getRowModel().rows.map((row) => {
              const rowActions = actions?.(row.original) ?? [];

              return (
                <tr
                  className={cn(
                    'cursor-pointer bg-card-primary transition hover:bg-card-secondary',
                  )}
                  key={row.id}
                  onClick={() => handleSelectRow(row.id)}
                >
                  {row.getVisibleCells().map((cell, index, array) => (
                    <td className="relative" key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                      {index === array.length - 1 && (
                        <RowActions options={rowActions} />
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
            {!table.getRowModel().rows.length && (
              <tr>
                <td
                  className="px-4 py-8 text-center text-sm text-content"
                  colSpan={columns.length}
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
          <tfoot>
            {table.getFooterGroups().map((footerGroup) => (
              <tr key={footerGroup.id}>
                {footerGroup.headers.map((header) => (
                  <th className="px-4 py-3 text-left" key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.footer,
                          header.getContext(),
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default Table;
