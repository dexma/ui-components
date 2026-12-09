import { useState, type ReactNode } from 'react';
import type { TableProps as AntDTableProps } from 'antd';
import type { FilterValue, SorterResult, SortOrder } from 'antd/es/table/interface';
import type { AnyObject } from 'antd/lib/_util/type';

import { Icon } from '@components';
import { getLeafColumns, isFilterable, type TableV2Column, type LeafColumn } from './columns';

export type FilterChip = { key: string; text: string };
type Filters = Record<string, FilterValue | null>;

/** "Title: v1, v2", each value named by its `filters` text; only the values when the title isn't text; `filterLabel` wins. */
export const chipText = <T,>(column: LeafColumn<T>, values: FilterValue): string => {
    if (column.filterLabel) return column.filterLabel(values);
    const names = values
        .map((value) => {
            const text = column.filters?.find((item) => String(item.value) === String(value))?.text;
            return typeof text === 'string' ? text : String(value);
        })
        .join(', ');
    return typeof column.title === 'string' && column.title ? `${column.title}: ${names}` : names;
};

// The rows antd would show under these filters: each value goes through its column's onFilter, matched back to the
// original `filters` value as antd does. ponytail: not re-sorted, and tree children aren't filtered; antd does both.
const keptRows = <T,>(rows: readonly T[], leaves: { column: LeafColumn<T>; key: string }[], filters: Filters): T[] =>
    rows.filter((row) =>
        leaves.every(({ column: { onFilter, filters: options }, key }) => {
            const values = filters[key];
            if (!values?.length || !onFilter) return true;
            return values.some((value) => onFilter(options?.find((item) => String(item.value) === String(value))?.value ?? value, row));
        })
    );

type Sorter<T> = SorterResult<T> | SorterResult<T>[];
type SortOrders = Record<string, SortOrder>;

type UseColumnFiltersArgs<T> = { columns?: TableV2Column<T>[]; dataSource: readonly T[]; onChange?: AntDTableProps<T>['onChange'] };

/**
 * Tracks every filterable column's values, so a chip can clear one, and every sortable column's order, so hiding a
 * column can clear its sort. The app's `filteredValue` and `sortOrder` win; columns it leaves uncontrolled are kept
 * here, from `defaultFilteredValue` and `defaultSortOrder` until the user changes them, so a column that arrives late
 * still gets its default.
 */
export const useColumnFilters = <T extends AnyObject>({ columns, dataSource, onChange }: UseColumnFiltersArgs<T>) => {
    const all = getLeafColumns(columns);
    const leaves = all.filter(({ column }) => isFilterable(column));
    const sortable = all.filter(({ column }) => column.sorter);
    const [own, setOwn] = useState<Filters>({});
    const [ownSort, setOwnSort] = useState<SortOrders>({});

    const valueFor = (column: LeafColumn<T>, key: string): FilterValue | null => {
        if (column.filteredValue !== undefined) return column.filteredValue;
        return key in own ? own[key] : column.defaultFilteredValue ?? null;
    };
    const sortOrderFor = (column: LeafColumn<T>, key: string): SortOrder => {
        if (column.sortOrder !== undefined) return column.sortOrder;
        return key in ownSort ? ownSort[key] : column.defaultSortOrder ?? null;
    };

    // antd's sorter shape: one object, an array when several columns sort, or {} when none does. Apps that rebuild a
    // server query from `sorter` would otherwise lose their sort when a chip is removed.
    const sorterWithout = (cleared: string[]): Sorter<T> => {
        const infos = sortable.flatMap(({ column, key }) => {
            const order = cleared.includes(key) ? null : sortOrderFor(column, key);
            return order ? [{ column, columnKey: column.key, field: column.dataIndex, order }] : [];
        });
        return infos.length > 1 ? infos : infos[0] ?? {};
    };

    const chips: FilterChip[] = leaves.flatMap(({ column, key }) => {
        const values = valueFor(column, key);
        return values?.length ? [{ key, text: chipText(column, values) }] : [];
    });

    // Every update merges: antd only reports the columns it's given, and a hidden column's cleared value must stay
    // cleared (not fall back to its default) when it's shown again.
    const handleChange: NonNullable<AntDTableProps<T>['onChange']> = (pagination, filters, sorter, extra) => {
        setOwn((prev) => ({ ...prev, ...filters }));
        // antd reports a sorted column as the copy of the app's it was given, so the app's sorter, dataIndex and key find it.
        const sorted = ([] as SorterResult<T>[]).concat(sorter).filter(({ order }) => order);
        const orderOf = ({ sorter: by, dataIndex, key }: LeafColumn<T>) =>
            sorted.find(({ column }) => column?.sorter === by && column?.dataIndex === dataIndex && column?.key === key)?.order ?? null;
        setOwnSort((prev) => ({ ...prev, ...Object.fromEntries(sortable.map(({ column, key }) => [key, orderOf(column)])) }));
        onChange?.(pagination, filters, sorter, extra);
    };

    /** Clears these filters and sorts, with one onChange for all of them. */
    const clear = (filterKeys: string[], sortKeys: string[] = []) => {
        const next: Filters = Object.fromEntries(leaves.map(({ column, key }) => [key, filterKeys.includes(key) ? null : valueFor(column, key)]));
        setOwn((prev) => ({ ...prev, ...next }));
        setOwnSort((prev) => ({ ...prev, ...Object.fromEntries(sortKeys.map((key) => [key, null])) }));
        onChange?.({}, next, sorterWithout(sortKeys), { action: filterKeys.length > 0 ? 'filter' : 'sort', currentDataSource: keptRows(dataSource, leaves, next) });
    };

    return {
        valueFor,
        sortOrderFor,
        chips,
        handleChange,
        remove: (key: string) => clear([key]),
        /** A column the user hides takes its filters and sort with it, so no rows stay filtered or sorted by it. */
        hide: (keys: string[]) => {
            const filtered = keys.filter((key) => chips.some((chip) => chip.key === key));
            const sorted = sortable.filter(({ column, key }) => keys.includes(key) && sortOrderFor(column, key)).map(({ key }) => key);
            if (filtered.length > 0 || sorted.length > 0) clear(filtered, sorted);
        },
    };
};

export type ColumnFilters<T extends AnyObject> = ReturnType<typeof useColumnFilters<T>>;

type FilterBarProps = { summary?: ReactNode; chips: FilterChip[]; removeAriaLabel: (chipText: string) => string; onRemove: (key: string) => void };

/** The summary, then one removable chip per filtered column. Hidden while nothing is filtered. */
export const FilterBar = ({ summary, chips, removeAriaLabel, onRemove }: FilterBarProps) =>
    chips.length === 0 ? null : (
        <div className='table-filter-bar' data-testid='table-filter-bar'>
            {summary && <span className='table-filter-summary'>{summary}</span>}
            <div className='table-filter-chips'>
                {chips.map(({ key, text }) => (
                    // A long chip is cut short with an ellipsis; its title keeps the whole text on hover.
                    <span key={key} className='table-filter-chip' title={text}>
                        <span className='table-filter-chip-text'>{text}</span>
                        <button type='button' aria-label={removeAriaLabel(text)} onClick={() => onRemove(key)}>
                            <Icon name='close' size={14} ariaLabel='' aria-hidden />
                        </button>
                    </span>
                ))}
            </div>
        </div>
    );
