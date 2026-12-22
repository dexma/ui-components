import { Key } from '../../../../node_modules/react';
import { TableProps as AntDTableProps } from 'antd';
import { ExpandableConfig } from 'antd/es/table/interface';
import { AnyObject } from 'antd/lib/_util/type';
type ExpandType = 'row' | 'nest' | false;
type RowKey<T> = AntDTableProps<T>['rowKey'];
export declare const getRowKey: <T extends AnyObject>(record: T, rowKey?: RowKey<T>) => Key;
type UseExpandAllArgs<T> = {
    dataSource: readonly T[];
    expandable?: ExpandableConfig<T>;
    rowKey?: RowKey<T>;
};
/** Which rows are open. The app's `expandedRowKeys` wins; otherwise the table keeps them, from `defaultExpandAllRows` or `defaultExpandedRowKeys`. */
export declare const useExpandAll: <T extends AnyObject>({ dataSource, expandable, rowKey }: UseExpandAllArgs<T>) => {
    type: ExpandType;
    expandableKeys: Key[];
    openKeys: readonly Key[];
    setOpenKeys: (keys: readonly Key[]) => void;
    anyOpen: boolean;
    collapseAll: () => void;
    canExpand: (record: T) => boolean;
    isOpen: (key: Key) => boolean;
    levelOf: (record: T) => number;
};
type CollapseAllButtonProps = {
    disabled: boolean;
    onCollapse: () => void;
    label: string;
};
/** Closes every open row (Figma 6956:46386); disabled while none is open. It sits in the arrow column's header, which never sorts. */
export declare const CollapseAllButton: ({ disabled, onCollapse, label }: CollapseAllButtonProps) => import("react/jsx-runtime").JSX.Element;
export {};
