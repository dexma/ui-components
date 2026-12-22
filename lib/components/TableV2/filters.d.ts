import { ReactNode } from '../../../../node_modules/react';
import { TableProps as AntDTableProps } from 'antd';
import { FilterValue, SorterResult, SortOrder } from 'antd/es/table/interface';
import { AnyObject } from 'antd/lib/_util/type';
import { TableV2Column, LeafColumn } from './columns';
export type FilterChip = {
    key: string;
    text: string;
};
/** "Title: v1, v2", each value named by its `filters` text; only the values when the title isn't text; `filterLabel` wins. */
export declare const chipText: <T>(column: LeafColumn<T>, values: FilterValue) => string;
type UseColumnFiltersArgs<T> = {
    columns?: TableV2Column<T>[];
    dataSource: readonly T[];
    onChange?: AntDTableProps<T>['onChange'];
};
/**
 * Tracks every filterable column's values, so a chip can clear one, and every sortable column's order, so hiding a
 * column can clear its sort. The app's `filteredValue` and `sortOrder` win; columns it leaves uncontrolled are kept
 * here, from `defaultFilteredValue` and `defaultSortOrder` until the user changes them, so a column that arrives late
 * still gets its default.
 */
export declare const useColumnFilters: <T extends AnyObject>({ columns, dataSource, onChange }: UseColumnFiltersArgs<T>) => {
    valueFor: (column: LeafColumn<T>, key: string) => FilterValue | null;
    sortOrderFor: (column: LeafColumn<T>, key: string) => SortOrder;
    chips: FilterChip[];
    handleChange: (pagination: import('antd').TablePaginationConfig, filters: Record<string, FilterValue | null>, sorter: SorterResult<T> | SorterResult<T>[], extra: import('antd/es/table/interface').TableCurrentDataSource<T>) => void;
    remove: (key: string) => void;
    /** A column the user hides takes its filters and sort with it, so no rows stay filtered or sorted by it. */
    hide: (keys: string[]) => void;
};
export type ColumnFilters<T extends AnyObject> = ReturnType<typeof useColumnFilters<T>>;
type FilterBarProps = {
    summary?: ReactNode;
    chips: FilterChip[];
    removeAriaLabel: (chipText: string) => string;
    onRemove: (key: string) => void;
};
/** The summary, then one removable chip per filtered column. Hidden while nothing is filtered. */
export declare const FilterBar: ({ summary, chips, removeAriaLabel, onRemove }: FilterBarProps) => import("react/jsx-runtime").JSX.Element | null;
export {};
