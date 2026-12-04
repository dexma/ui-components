import { default as React } from '../../../../node_modules/react';
import { TableProps as AntDTableProps } from 'antd';
import { withDataId } from '../DataId/withDataId';
import { AnyObject } from 'antd/lib/_util/type';
import { TableV2Column } from './columns';
import { TableLang } from './labels';
export type { TableV2Column } from './columns';
export type { TableLang } from './labels';
type AppStylingProps = 'className' | 'style' | 'rootClassName' | 'prefixCls';
export type TableV2Props<RecordType> = {
    isLoading?: boolean;
    isExpanded?: boolean;
    isPaginated?: boolean;
    showError?: boolean;
    dataId?: string;
    errorContent?: React.ReactNode;
    rowsCanBeSelectAriaLabel?: string;
    selectAllRowsAriaLabel?: string;
    totalRegisters?: number;
    /** The page shown. The footer follows it whenever the app changes it, and the user's clicks in between. */
    currentPage?: number;
    /** Rows per page. Like `currentPage`, followed when the app changes it; a size picked in the footer stays meanwhile. */
    pageSize?: number;
    showSizeChanger?: boolean;
    /** Footer text left of the pages, e.g. `(total) => `Total ${total} items``. Hidden when omitted. */
    showTotal?: (total: number, range: [number, number]) => React.ReactNode;
    pageSizeOptions?: string[];
    onPageChange?: (page: number, pageSize: number) => void;
    prevPageAriaLabel?: string;
    nextPageAriaLabel?: string;
    prevDotsPageAriaLabel?: string;
    nextDotsPageAriaLabel?: string;
    /** `false` drops the card's border, radius and padding, for tables already in a box. The footer stays. */
    showCard?: boolean;
    columns?: TableV2Column<RecordType>[];
    /** Text at the start of the filter bar, such as "Showing 4 of 85 items". Translated by the app. */
    filterSummary?: React.ReactNode;
    /** The table's language, as DatePicker's `lang`: antd's strings (sorting, filters, pages) and the table's own labels. */
    lang?: TableLang;
    /** Accessible name of each chip's remove button. Defaults to the `lang` text. */
    removeFilterAriaLabel?: (chipText: string) => string;
    /** Accessible name of the collapse-all button. Defaults to the `lang` text. */
    collapseAllAriaLabel?: string;
} & Omit<AntDTableProps<RecordType>, 'columns' | 'pagination' | AppStylingProps>;
export declare const TableV2: <RecordType extends AnyObject>(props: TableV2Props<RecordType>) => import("react/jsx-runtime").JSX.Element;
export declare const buildTableV2WithDataId: <RecordType extends AnyObject>() => ReturnType<typeof withDataId<TableV2Props<RecordType>>>;
