import { ColumnType } from 'antd/es/table/interface';
import { LeafColumn } from './columns';
import { TableLabels } from './labels';
/** Told when the pointer enters or leaves an info icon, so the table can hide the sort tooltip meanwhile. */
export type InfoHoverHandler = (hovered: boolean) => void;
/** Turns `info`, `search`, `filters` and `sorter` into the Dexma header controls. App-set `filterIcon`s and `sortIcon`s win. */
export declare const decorateHeader: <T>(column: LeafColumn<T>, labels: TableLabels, onInfoHover: InfoHoverHandler) => ColumnType<T>;
