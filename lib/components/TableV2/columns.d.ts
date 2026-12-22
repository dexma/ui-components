import { Key, ReactNode } from '../../../../node_modules/react';
import { ColumnGroupType, ColumnsType, ColumnType, FilterValue } from 'antd/es/table/interface';
type DexmaColumnFields = {
    /** A 12px info icon after the title. Hover or keyboard focus shows this text in a tooltip; it also names the icon. */
    info?: string;
    /** Adds the built-in search dropdown and icon. The typed text becomes the column's filter value. */
    search?: {
        placeholder?: string;
    };
    /** The filter chip's text for this column, for values that aren't readable as they are (dates, ids). */
    filterLabel?: (values: FilterValue) => string;
};
export type LeafColumn<T> = ColumnType<T> & DexmaColumnFields;
type GroupColumn<T> = Omit<ColumnGroupType<T>, 'children'> & {
    children: TableV2Column<T>[];
};
/** antd's column type plus `info`, `search` and `filterLabel`. Groups pass through; the fields apply to leaf columns. */
export type TableV2Column<T> = LeafColumn<T> | GroupColumn<T>;
export declare const columnKey: (column: {
    key?: Key;
    dataIndex?: unknown;
}, pos: string) => string;
/** Leaf columns in order, each with the key antd uses for its filter. */
export declare const getLeafColumns: <T>(columns?: TableV2Column<T>[], parentPos?: string) => {
    column: LeafColumn<T>;
    key: string;
}[];
/** antd's own test for a filterable column, plus `search`. */
export declare const isFilterable: <T>(column: LeafColumn<T>) => boolean;
/**
 * antd switches to fixed layout as soon as a column truncates, and unsized columns then split the space equally.
 * This gives the table a `scroll.x` that keeps each unsized column at least 60px wide, so it scrolls instead of
 * squeezing. Returns `undefined` (leave `scroll.x` alone) when nothing truncates, the app set `scroll.x`, a width
 * is a string such as '25%' (no reliable sum), or every column already has a width.
 */
export declare const ellipsisScrollX: <T>(columns: TableV2Column<T>[] | undefined, { scrollX, hasSelection, hasExpandColumn }: {
    scrollX?: unknown;
    hasSelection: boolean;
    hasExpandColumn: boolean;
}) => number | undefined;
/**
 * An ellipsis column's plain text (a string or number, from its dataIndex or its render) shows in full in a Tooltip
 * when cut short, as TableCell's text does, in place of antd's browser title. `ellipsis: { showTitle: false }` turns both off.
 */
export declare const withFullTextTooltip: <T>(column: ColumnType<T>) => ColumnType<T>;
/** Maps every leaf column, keeping groups and their order. */
export declare const mapLeafColumns: <T>(columns: TableV2Column<T>[], fn: (column: LeafColumn<T>, key: string) => ColumnType<T>, parentPos?: string) => ColumnsType<T>;
/** Puts nodes before or after a column title, centred on one line with it, whether the title is a node or a function. */
export declare const extendTitle: <T>(title: ColumnType<T>["title"], { before, after }: {
    before?: ReactNode;
    after?: ReactNode;
}) => ColumnType<T>["title"];
export {};
