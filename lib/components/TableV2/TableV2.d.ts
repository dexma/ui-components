import { default as React } from '../../../../node_modules/react';
import { PaginationProps as AntDPaginationProps, TableProps as AntDTableProps } from 'antd';
import { withDataId } from '../DataId/withDataId';
import { AnyObject } from 'antd/lib/_util/type';
import { TableV2Column } from './columns';
import { TableLang, TableV2Locale } from './labels';
import { ColumnView } from './columnView';
export type { TableV2Column } from './columns';
export type { TableLang, TableV2Locale } from './labels';
type AppStylingProps = 'className' | 'style' | 'rootClassName' | 'prefixCls';
export type TableV2Props<RecordType> = {
    /**
     * Before the first rows: a skeleton. After: the table stays, dimmed, with its last rows and page count, and can't be
     * used until loading ends. A load that brings other columns (or none) gets the skeleton again. For a different data
     * set, give `<TableV2>` a new `key`, so its filters, sort and open rows start afresh.
     */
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
    /**
     * The table's texts, each one winning over `lang`: antd's (`emptyText` as text keeps antd's empty picture) and the
     * View button and panel's.
     */
    locale?: TableV2Locale;
    /** The footer's texts ("/ page", page tooltips), each one winning over `lang`. */
    paginationLocale?: AntDPaginationProps['locale'];
    /** Accessible name of each chip's remove button. Defaults to the `lang` text. */
    removeFilterAriaLabel?: (chipText: string) => string;
    /** Accessible name of the collapse-all button. Defaults to the `lang` text. */
    collapseAllAriaLabel?: string;
    /**
     * Lets users hide, show and reorder the columns. `{ title }` adds a View button at the table's top right, `title`
     * heading its panel. To place the button anywhere else, pass `useColumnView(columns, { isLoading })` here and to a
     * `<ColumnViewButton>`.
     */
    columnView?: {
        title: string;
    } | ColumnView<RecordType>;
} & Omit<AntDTableProps<RecordType>, 'columns' | 'pagination' | 'locale' | AppStylingProps>;
export declare const TableV2: <RecordType extends AnyObject>(props: TableV2Props<RecordType>) => import("react/jsx-runtime").JSX.Element;
export declare const buildTableV2WithDataId: <RecordType extends AnyObject>() => ReturnType<typeof withDataId<TableV2Props<RecordType>>>;
