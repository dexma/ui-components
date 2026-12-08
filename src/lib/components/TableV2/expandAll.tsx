import { useState, type Key } from 'react';
import type { TableProps as AntDTableProps } from 'antd';
import type { ExpandableConfig } from 'antd/es/table/interface';
import type { AnyObject } from 'antd/lib/_util/type';

import { Icon } from '@components';

type ExpandType = 'row' | 'nest' | false;
type RowKey<T> = AntDTableProps<T>['rowKey'];

export const getRowKey = <T extends AnyObject>(record: T, rowKey: RowKey<T> = 'key'): Key => (typeof rowKey === 'function' ? rowKey(record) : record[rowKey]);

// antd's own rule: a detail panel when expandedRowRender is set, else a tree when any row has children.
const expandTypeOf = <T extends AnyObject>(data: readonly T[], expandable?: ExpandableConfig<T>): ExpandType => {
    if (expandable?.expandedRowRender) return 'row';
    const childrenColumnName = expandable?.childrenColumnName ?? 'children';
    return data.some((record) => record?.[childrenColumnName]) ? 'nest' : false;
};

type RowOptions<T> = { type: ExpandType; childrenColumnName?: string; rowExpandable?: (record: T) => boolean };

/** One rule for the row arrow and for collapse-all: detail rows that pass `rowExpandable` (or have `expandable: true`), or tree rows with children. */
const canExpandRow = <T extends AnyObject>(record: T, { type, childrenColumnName = 'children', rowExpandable }: RowOptions<T>): boolean => {
    if (type === 'row') return rowExpandable ? rowExpandable(record) : record.expandable === true;
    const children = record[childrenColumnName];
    return type === 'nest' && Array.isArray(children) && children.length > 0;
};

/** Rows that can open, parents first, with their keys. */
const collectExpandableRows = <T extends AnyObject>(data: readonly T[], options: RowOptions<T> & { rowKey?: RowKey<T> }): { key: Key; record: T }[] =>
    data.flatMap((record) => {
        if (!canExpandRow(record, options)) return [];
        const row = { key: getRowKey(record, options.rowKey), record };
        return options.type === 'nest' ? [row, ...collectExpandableRows(record[options.childrenColumnName ?? 'children'], options)] : [row];
    });

/** Each tree row's depth (0 at the top), for the first column's indent: the arrows sit in their own column. */
const collectLevels = <T extends AnyObject>(data: readonly T[], { childrenColumnName = 'children', rowKey }: { childrenColumnName?: string; rowKey?: RowKey<T> }, level = 0, levels = new Map<Key, number>()) => {
    data.forEach((record) => {
        levels.set(getRowKey(record, rowKey), level);
        const children = record[childrenColumnName];
        if (Array.isArray(children)) collectLevels(children, { childrenColumnName, rowKey }, level + 1, levels);
    });
    return levels;
};

type UseExpandAllArgs<T> = { dataSource: readonly T[]; expandable?: ExpandableConfig<T>; rowKey?: RowKey<T> };

/** Which rows are open. The app's `expandedRowKeys` wins; otherwise the table keeps them, from `defaultExpandAllRows` or `defaultExpandedRowKeys`. */
export const useExpandAll = <T extends AnyObject>({ dataSource, expandable, rowKey }: UseExpandAllArgs<T>) => {
    const rowOptions: RowOptions<T> = { type: expandTypeOf(dataSource, expandable), childrenColumnName: expandable?.childrenColumnName, rowExpandable: expandable?.rowExpandable };
    const expandableRows = collectExpandableRows(dataSource, { ...rowOptions, rowKey });
    const expandableKeys = expandableRows.map(({ key }) => key);
    const [ownKeys, setOwnKeys] = useState<readonly Key[]>(() => (expandable?.defaultExpandAllRows ? expandableKeys : expandable?.defaultExpandedRowKeys ?? []));
    // The table stays mounted through the app's loads, so defaultExpandAllRows also opens rows that arrive later (the
    // next page). Rows it has already seen are left alone: one the user closed stays closed.
    const [seenKeys, setSeenKeys] = useState<ReadonlySet<Key>>(() => new Set(expandableKeys));
    const unseen = expandableKeys.filter((key) => !seenKeys.has(key));
    if (unseen.length > 0) {
        setSeenKeys(new Set([...seenKeys, ...unseen]));
        if (expandable?.defaultExpandAllRows) setOwnKeys((keys) => [...keys, ...unseen]);
    }
    const openKeys = expandable?.expandedRowKeys ?? ownKeys;
    const open = new Set(openKeys);
    const levels = rowOptions.type === 'nest' ? collectLevels(dataSource, { childrenColumnName: expandable?.childrenColumnName, rowKey }) : undefined;

    const setOpenKeys = (keys: readonly Key[]) => {
        if (expandable?.expandedRowKeys === undefined) setOwnKeys(keys);
        expandable?.onExpandedRowsChange?.(keys);
    };
    const openRows = expandableRows.filter(({ key }) => open.has(key));
    // As a click on each open arrow would: onExpand for every row that closes, then the new keys. Collapse only (design,
    // 1 Dec 2026): opening every row at once could be slow on big trees.
    const collapseAll = () => {
        openRows.forEach(({ record }) => expandable?.onExpand?.(false, record));
        setOpenKeys([]);
    };
    const canExpand = (record: T) => canExpandRow(record, rowOptions);
    const isOpen = (key: Key) => open.has(key);
    const levelOf = (record: T) => levels?.get(getRowKey(record, rowKey)) ?? 0;

    return { type: rowOptions.type, expandableKeys, openKeys, setOpenKeys, anyOpen: openRows.length > 0, collapseAll, canExpand, isOpen, levelOf };
};

type CollapseAllButtonProps = { disabled: boolean; onCollapse: () => void; label: string };

/** Closes every open row (Figma 6956:46386); disabled while none is open. It sits in the arrow column's header, which never sorts. */
export const CollapseAllButton = ({ disabled, onCollapse, label }: CollapseAllButtonProps) => (
    <button type='button' className='table-expand-all' aria-label={label} disabled={disabled} onClick={onCollapse}>
        <Icon name='chevron_collapse_rows' size={12} color='gray400' ariaLabel='' aria-hidden />
    </button>
);
