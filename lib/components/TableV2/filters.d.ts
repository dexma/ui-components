import { ReactNode } from '../../../../node_modules/react';
import { TableProps as AntDTableProps } from 'antd';
import { FilterValue, SorterResult } from 'antd/es/table/interface';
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
 * Tracks every filterable column's values, so a chip can clear one. The app's `filteredValue` wins; columns it
 * leaves uncontrolled are kept here, starting from `defaultFilteredValue`.
 */
export declare const useColumnFilters: <T extends AnyObject>({ columns, dataSource, onChange }: UseColumnFiltersArgs<T>) => {
    valueFor: (column: LeafColumn<T>, key: string) => FilterValue | null;
    chips: FilterChip[];
    handleChange: (pagination: import('antd').TablePaginationConfig, filters: Record<string, FilterValue | null>, sorter: SorterResult<T> | SorterResult<T>[], extra: import('antd/es/table/interface').TableCurrentDataSource<T>) => void;
    remove: (key: string) => void;
};
type FilterBarProps = {
    summary?: ReactNode;
    chips: FilterChip[];
    removeAriaLabel: (chipText: string) => string;
    onRemove: (key: string) => void;
};
/** The summary, then one removable chip per filtered column. Hidden while nothing is filtered. */
export declare const FilterBar: ({ summary, chips, removeAriaLabel, onRemove }: FilterBarProps) => import("react/jsx-runtime").JSX.Element | null;
export {};
