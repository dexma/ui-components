import React,{ useContext, useEffect, useId, useLayoutEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import styled, { ThemeContext } from 'styled-components';
import omit from 'lodash/omit';
import classNames from 'classnames';
import { ConfigProvider as AntdConfigProvider, Empty, Table as TableAntDesign, type PaginationProps as AntDPaginationProps, type TableProps as AntDTableProps } from 'antd';
import { ConfigProvider } from '@components/ConfigProvider/ConfigProvider';
import { getLocale } from '@components/DatePicker/datePickerUtils';

import defaultTheme from '@utils/theme';
import { Icon, Pagination } from '@components';
import { withDataId } from '@components/DataId/withDataId';
import { StyledResult } from '@styles/Result/StyledResult';
import { StyledTableV2, StyledTablePopups, tablePrefixCls } from '@styles/TableV2/StyledTableV2';
import { AnyObject } from 'antd/lib/_util/type';
import type { ColumnsType, ColumnType } from 'antd/es/table/interface';
import { ellipsisScrollX, getLeafColumns, isFilterable, mapLeafColumns, withFullTextTooltip, type TableV2Column } from './columns';
import { FilterBar, useColumnFilters, type ColumnFilters } from './filters';
import { CollapseAllButton, getRowKey, useExpandAll } from './expandAll';
import { decorateHeader } from './header';
import { useTableLabels, type TableLabels, type TableLang, type TableV2Locale } from './labels';
import { ColumnViewButton, useColumnView, useFocusBack, type ColumnView } from './columnView';

export type { TableV2Column } from './columns';
export type { TableLang, TableV2Locale } from './labels';

const StyledTableLoading = styled.div`
    display: flex;
    margin: 0 auto;
    text-align: center;
    height: 400px;
    align-items: center;
    justify-content: center;
`;

const TableLoading = () => {
    // Its own ids, so two loading tables (or any other SVG on the page) don't share #fill and #clip-path.
    const id = useId().replace(/:/g, '');
    return (
        <StyledTableLoading data-testid='table-loading'>
            <svg width='210' height='210' aria-labelledby='loading-aria' preserveAspectRatio='none' viewBox='0 0 210 210'>
                <rect width='100%' height='100%' fill={`url("#${id}-fill")`} clipPath={`url(#${id}-clip)`} />
                <defs>
                    <clipPath id={`${id}-clip`}>
                        <rect width='9' height='158' x='10' y='26' rx='0' ry='0' />
                        <rect width='1' height='88' x='107' y='73' rx='0' ry='0' />
                        <rect width='190' height='9' x='10' y='26' rx='0' ry='0' />
                        <rect width='184' height='9' x='10' y='175' rx='0' ry='0' />
                        <rect width='9' height='158' x='191' y='26' rx='0' ry='0' />
                        <rect width='4' height='158' x='59' y='26' rx='0' ry='0' />
                        <rect width='4' height='158' x='103' y='26' rx='0' ry='0' />
                        <rect width='4' height='158' x='147' y='26' rx='0' ry='0' />
                        <rect width='184' height='4' x='10' y='68' rx='0' ry='0' />
                    </clipPath>
                    <linearGradient id={`${id}-fill`}>
                        <stop offset='0.6' stopColor='#f3f3f3'>
                            <animate attributeName='offset' dur='2s' keyTimes='0; 0.25; 1' repeatCount='indefinite' values='-2; -2; 1' />
                        </stop>
                        <stop offset='1.6' stopColor='#ecebeb'>
                            <animate attributeName='offset' dur='2s' keyTimes='0; 0.25; 1' repeatCount='indefinite' values='-1; -1; 2' />
                        </stop>
                        <stop offset='2.6' stopColor='#f3f3f3'>
                            <animate attributeName='offset' dur='2s' keyTimes='0; 0.25; 1' repeatCount='indefinite' values='0; 0; 3' />
                        </stop>
                    </linearGradient>
                </defs>
            </svg>
        </StyledTableLoading>
    );
};

const StyledTableError = styled.div`
    display: flex;
    margin: 0 auto;
    text-align: center;
    height: 400px;
    align-items: center;
    justify-content: center;
    ${StyledResult} {
        margin: 0;
    }
`;

type TableErrorProps = {
    children: React.ReactNode;
};
const TableError = (props: TableErrorProps) => <StyledTableError data-testid='table-error' {...props} />;

type ExpandedIconProps<T> = {
    expanded: boolean;
    onExpand: (record: T, event: React.MouseEvent<HTMLElement>) => void;
    record: T;
};

// The Dexma arrow, on exactly the rows that can open. Its name says what a click does ("Expand row" / "Collapse row").
const getExpandedIcon = <T,>({ expanded, onExpand, record }: ExpandedIconProps<T>, { labels, canExpand }: { labels: TableLabels; canExpand: (record: T) => boolean }) =>
    canExpand(record) ? (
        <button
            type='button'
            className='table-expand-button'
            data-open={expanded}
            aria-label={expanded ? labels.collapse : labels.expand}
            onClick={(e: React.MouseEvent<HTMLElement>) => {
                e.stopPropagation();
                onExpand(record, e);
            }}
        >
            <Icon name='chevron_down' size={16} ariaLabel='' aria-hidden />
        </button>
    ) : (
        <span className='table-expand-placeholder' />
    );

// The table's look is fixed: app class names and inline styles meant for the old Table are not applied.
type AppStylingProps = 'className' | 'style' | 'rootClassName' | 'prefixCls';
const appStylingProps: AppStylingProps[] = ['className', 'style', 'rootClassName', 'prefixCls'];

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
    columnView?: { title: string } | ColumnView<RecordType>;
} & Omit<AntDTableProps<RecordType>, 'columns' | 'pagination' | 'locale' | AppStylingProps>;

const NBSP = ' ';
// Left and right cell padding at every size (the cellPaddingInline tokens below).
const CELL_PADDING_INLINE = 16;
// antd's default step per tree level.
const DEFAULT_INDENT_SIZE = 15;

const normalizeColumnTitles = <RecordType extends AnyObject>(cols: ColumnsType<RecordType>) =>
    cols.map((col) => (col.title == null || col.title === '' ? { ...col, title: NBSP } : col));

/** State the user changes, which also follows the prop whenever the app changes it (React's "adjust state on prop change"). */
const useFollowedState = <T,>(prop: T) => {
    const [state, setState] = useState(prop);
    const [lastProp, setLastProp] = useState(prop);
    if (prop !== lastProp) {
        setLastProp(prop);
        setState(prop);
    }
    return [state, setState] as const;
};

type TableV2BodyProps<RecordType extends AnyObject> = TableV2Props<RecordType> & {
    popupHost: HTMLElement | null;
    view: ColumnView<RecordType>;
    filters: ColumnFilters<RecordType>;
};

// Mounted only while the table shows, as antd's own table is, so defaultExpandAllRows and defaultExpandedRowKeys apply
// to the rows that arrive once loading finishes. Filters and sort live in TableV2, so they outlive it.
const TableV2Body = <RecordType extends AnyObject>({ popupHost, view, filters, ...allProps }: TableV2BodyProps<RecordType>) => {
    const {
        isExpanded,
        expandable,
        rowSelection,
        columns,
        dataSource,
        locale,
        lang,
        scroll,
        filterSummary,
        removeFilterAriaLabel,
        collapseAllAriaLabel,
        rowKey,
        rowClassName,
        rowsCanBeSelectAriaLabel,
        showSorterTooltip = true,
        columnView,
    } = allProps;
    const labels = useTableLabels(locale, lang);
    const data = dataSource ?? [];
    const expandAll = useExpandAll({ dataSource: data, expandable, rowKey });

    const tableProps = omit(allProps, [
        'theme',
        'columns',
        'dataId',
        'expandable',
        'rowSelection',
        'dataSource',
        'showCard',
        'scroll',
        'onChange',
        'filterSummary',
        'lang',
        'locale',
        'paginationLocale',
        'removeFilterAriaLabel',
        'collapseAllAriaLabel',
        'columnView',
        'rowClassName',
        'showSorterTooltip',
        'getPopupContainer',
        'pagination',
        ...appStylingProps,
    ]);
    // antd keys a column's filter by its `key`, else its dataIndex or position, and the chips copy that private rule
    // (columnKey in columns.tsx). A `key` keeps a filterable column's chip independent of it, so ask for one, once.
    const unkeyedFilterColumns = getLeafColumns(columns)
        .filter(({ column }) => isFilterable(column) && column.key == null)
        .map(({ column, key }) => (typeof column.title === 'string' ? column.title : key))
        .join(', ');
    useEffect(() => {
        if (!unkeyedFilterColumns || process.env.NODE_ENV === 'production') return;
        // eslint-disable-next-line no-console
        console.warn(`TableV2: give these filterable columns a \`key\`: ${unkeyedFilterColumns}. Without one, their filter chips rely on antd's internal column keys.`);
    }, [unkeyedFilterColumns]);

    const minScrollX = ellipsisScrollX(columns, { scrollX: scroll?.x, hasSelection: !!rowSelection, hasExpandColumn: !!expandAll.type });
    const getColumnsExpanded = () => (columns ?? []).map((column, index) => (index === 0 ? { ...column, className: classNames('expanded-first-column', column.className) } : column));

    // antd 5.11 hangs the sort tooltip on the whole title, info icon included. While an info icon is hovered, a class on
    // the popup layer (where the sort tooltip renders) hides it, so only the info tooltip shows; no table re-render.
    const onInfoHover = (hovered: boolean) => popupHost?.classList.toggle('table-popups-info-hover', hovered);

    // A closed detail row stays in the DOM, hidden, so `tr:last-child` misses the last row shown: mark that row instead.
    const lastKey = expandAll.type === 'row' && data.length > 0 ? getRowKey(data[data.length - 1], rowKey) : undefined;
    const mergedRowClassName: AntDTableProps<RecordType>['rowClassName'] = (record, index, indent) =>
        classNames(typeof rowClassName === 'function' ? rowClassName(record, index, indent) : rowClassName, {
            'table-row-last-shown': lastKey !== undefined && !expandAll.isOpen(lastKey) && getRowKey(record, rowKey) === lastKey,
        });

    // The arrow column's header: collapse-all, unless the app put its own content there.
    const expandColumnTitle =
        expandable?.columnTitle ??
        (expandAll.expandableKeys.length > 0 ? <CollapseAllButton disabled={!expandAll.anyOpen} onCollapse={expandAll.collapseAll} label={collapseAllAriaLabel ?? labels.collapseAll} /> : NBSP);
    const firstLeafKey = getLeafColumns(columns)[0]?.key;
    const isTree = expandAll.type === 'nest';
    const indentSize = expandable?.indentSize ?? DEFAULT_INDENT_SIZE;
    // Only tables with expandable rows get the Dexma arrow and the open-row state: a custom expandIcon alone makes
    // antd draw an indent and an icon slot in every row of a flat table.
    const mergedExpandable = expandAll.type && {
        ...expandable,
        expandIcon: expandable?.expandIcon ?? ((iconProps: ExpandedIconProps<RecordType>) => getExpandedIcon(iconProps, { labels, canExpand: expandAll.canExpand })),
        columnTitle: expandColumnTitle,
        expandedRowKeys: expandAll.openKeys,
        onExpandedRowsChange: expandAll.setOpenKeys,
        // antd only gives detail rows an arrow column; a tree draws its arrows in a cell. Index 0 is treeArrowColumn
        // (antd leaves an explicit 0 alone), with no indent there: the first data column indents instead.
        ...(isTree && { expandIconColumnIndex: 0, indentSize: 0 }),
    };
    // A tree's arrows in their own column, before the checkboxes, as antd orders detail rows (design, 27 Nov 2026).
    const treeArrowColumn = { key: `${tablePrefixCls}-tree-arrow`, className: `${tablePrefixCls}-row-expand-icon-cell`, width: 40, title: expandColumnTitle };
    const utilityColumns = isTree ? [treeArrowColumn, ...(rowSelection ? [TableAntDesign.SELECTION_COLUMN] : [])] : [];
    const indentByLevel = (column: ColumnType<RecordType>): ColumnType<RecordType> => ({
        ...column,
        onCell: (record, index) => {
            const cell = column.onCell?.(record, index);
            return { ...cell, style: { ...cell?.style, paddingInlineStart: CELL_PADDING_INLINE + expandAll.levelOf(record) * indentSize } };
        },
    });
    // Each row checkbox is named through antd's own prop, so a table never renames another's (one nested in an expanded row).
    const mergedRowSelection = rowSelection && {
        ...rowSelection,
        ...(rowSelection.hideSelectAll && !rowSelection.columnTitle ? { columnTitle: NBSP } : {}),
        getCheckboxProps: (record: RecordType) => ({ 'aria-label': rowsCanBeSelectAriaLabel, ...rowSelection.getCheckboxProps?.(record) }),
    };
    const viewTitle = columnView && 'title' in columnView ? columnView.title : undefined;
    const emptyText = typeof locale?.emptyText === 'string' ? <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={locale.emptyText} /> : locale?.emptyText;
    return (
        <>
            {(filters.chips.length > 0 || viewTitle) && (
                <div className='table-toolbar'>
                    <FilterBar summary={filterSummary} chips={filters.chips} removeAriaLabel={removeFilterAriaLabel ?? labels.removeFilter} onRemove={filters.remove} />
                    {viewTitle && <ColumnViewButton view={view} title={viewTitle} lang={lang} locale={locale} popupHost={popupHost} />}
                </div>
            )}
            <TableAntDesign
                // ponytail: once no column it's given is sortable, antd 5.11 falls back to its own last sort, so a hidden
                // column would keep sorting the rows. A new antd table resets that, and an uncontrolled row selection with
                // it. Keep hidden columns in antd's columns instead if an antd upgrade brings a column `hidden` prop.
                key={getLeafColumns(columns).some(({ column }) => column.sorter) ? 'sortable' : 'unsortable'}
                prefixCls={tablePrefixCls}
                expandable={mergedExpandable || expandable}
                rowSelection={mergedRowSelection}
                rowClassName={mergedRowClassName}
                pagination={false}
                columns={[
                    ...utilityColumns,
                    ...normalizeColumnTitles(
                        mapLeafColumns(isExpanded ? getColumnsExpanded() : columns ?? [], (column, key) => {
                            let next = withFullTextTooltip(decorateHeader(column, labels, onInfoHover));
                            if (isFilterable(column)) next = { ...next, filteredValue: filters.valueFor(column, key) };
                            if (column.sorter) next = { ...next, sortOrder: filters.sortOrderFor(column, key) };
                            if (isTree && key === firstLeafKey) next = indentByLevel(next);
                            return next;
                        })
                    ),
                ]}
                getPopupContainer={() => popupHost ?? document.body}
                showSorterTooltip={showSorterTooltip && { getPopupContainer: () => popupHost ?? document.body, ...(typeof showSorterTooltip === 'object' ? showSorterTooltip : {}) }}
                scroll={minScrollX === undefined ? scroll : { ...scroll, x: minScrollX }}
                onChange={filters.handleChange}
                dataSource={data}
                locale={locale && { ...locale, emptyText }}
                {...tableProps}
            />
        </>
    );
};

export const TableV2 = <RecordType extends AnyObject>(props: TableV2Props<RecordType>) => {
    const {
        isPaginated = true,
        columns,
        dataSource,
        isLoading,
        showError,
        errorContent,
        dataId,
        selectAllRowsAriaLabel,
        totalRegisters,
        currentPage = 1,
        pageSize = 10,
        showSizeChanger,
        showTotal,
        pageSizeOptions = ['5', '10', '20'],
        onPageChange,
        prevPageAriaLabel,
        nextPageAriaLabel,
        prevDotsPageAriaLabel,
        nextDotsPageAriaLabel,
        showCard = true,
        lang,
        paginationLocale,
        getPopupContainer,
        columnView,
        onChange,
        loading: appLoading,
    } = props;
    const rootRef = useRef<HTMLDivElement>(null);
    const loading = isLoading && !showError;
    const error = !isLoading && showError && errorContent;
    const showTable = !loading && !error && columns && dataSource;
    // Once the table has shown rows (or a load came back empty), a later load keeps it on screen with what it showed (its
    // rows and page count), dimmed and locked, instead of the skeleton: the user still sees what the app's API call is
    // based on, and can't start another. Only while the columns stay the same: the old rows may not fit other columns.
    const columnKeys = getLeafColumns(columns).map(({ key }) => key).join('\n');
    const [sawLoad, setSawLoad] = useState(false);
    if (loading && !sawLoad) setSawLoad(true);
    const [shown, setShown] = useState<{ rows: readonly RecordType[]; total?: number; columnKeys: string } | null>(null);
    if (showTable && (showTable.length > 0 || sawLoad) && (shown?.rows !== showTable || shown.total !== totalRegisters || shown.columnKeys !== columnKeys)) {
        setShown({ rows: showTable, total: totalRegisters, columnKeys });
    }
    const locked = !!loading && shown?.columnKeys === columnKeys;
    const focusBack = useFocusBack(locked);
    // Here, not in TableV2Body: the body unmounts while loading, and the user's choice must outlive that. The app's own
    // view (useColumnView, for a View button placed outside the table) wins over the table's.
    const ownView = useColumnView(columns, { isLoading: locked });
    const view = columnView && 'items' in columnView ? columnView : ownView;
    // Here too, so the filters and sort the app's API call used outlive loading and the error view.
    const filters = useColumnFilters({ columns: view.visibleColumns, dataSource: dataSource ?? [], onChange });
    // A column the user hides takes its filters and sort with it, so no rows stay filtered or sorted by a column nobody
    // can see. Hooked on the view, so it runs from a View button the app placed outside the table too, even while the
    // table shows its error. Its leaves are keyed where the table renders them, so a column keyed only by its position
    // is cleared too.
    const { onHide } = view;
    useEffect(() => {
        onHide.current = (column) => {
            const hidden = getLeafColumns([column]).map((leaf) => leaf.column);
            filters.hide(getLeafColumns(view.visibleColumns).flatMap((leaf) => (hidden.includes(leaf.column) ? [leaf.key] : [])));
        };
        return () => {
            onHide.current = null;
        };
    });
    const { getPopupContainer: appPopupContainer } = useContext(AntdConfigProvider.ConfigContext);
    const popupContainer = getPopupContainer ?? appPopupContainer;
    // The popup layer (filter dropdowns, sort tooltips) goes where the app keeps its popups: this table's
    // getPopupContainer, else its ConfigProvider's, else body. Found after mount, as antd does, since the app's
    // function may look up from a node in the table.
    const [popupParent, setPopupParent] = useState<HTMLElement | null>(null);
    const [popupHost, setPopupHost] = useState<HTMLDivElement | null>(null);
    useLayoutEffect(() => {
        setPopupParent(popupContainer ? popupContainer(rootRef.current as HTMLElement) : document.body);
    }, [popupContainer]);

    // Runs after every render, so a header that renders again keeps its label, and new filter triggers become a tab stop:
    // antd 5.11 renders the trigger with tabIndex -1, out of keyboard reach. antd names the select-all checkbox "Select
    // all" itself, with no prop to change it; the first header in the table is its own, before any nested table's.
    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const checkSelectAll = root.querySelector(`.${tablePrefixCls}-thead .ant-checkbox-input`);
        if (checkSelectAll && selectAllRowsAriaLabel) checkSelectAll.setAttribute('aria-label', selectAllRowsAriaLabel);
        root.querySelectorAll(`.${tablePrefixCls}-filter-trigger`).forEach((trigger) => trigger.setAttribute('tabindex', '0'));
    });
    // Enter or Space on a filter trigger opens it like a button. Caught on the way down, so the header doesn't also sort.
    const openFilterFromKeyboard = (event: KeyboardEvent<HTMLDivElement>) => {
        const target = event.target as HTMLElement;
        if ((event.key !== 'Enter' && event.key !== ' ') || !target.classList.contains(`${tablePrefixCls}-filter-trigger`)) return;
        event.preventDefault();
        event.stopPropagation();
        target.click();
    };

    const [actualPage, setActualPage] = useFollowedState(currentPage);
    const [actualPageSize, setActualPageSize] = useFollowedState(pageSize);
    const th = useContext(ThemeContext) || defaultTheme;
    return (
        <ConfigProvider
            locale={lang ? getLocale(lang) : undefined}
            theme={{
                token: {
                    colorPrimary: th.primary,
                },
                components: {
                    Table: {
                        colorText: th.color.gray900,
                        headerColor: th.color.gray900,
                        headerBg: th.color.gray50,
                        headerSplitColor: th.color.gray200,
                        headerBorderRadius: 4,
                        borderColor: th.color.gray200,
                        fontWeightStrong: th.fontWeightSemiBold,
                        // ponytail: #E6F6F6 from design, not in the colour library yet; move it there if it gets a name.
                        rowSelectedBg: '#E6F6F6',
                        rowSelectedHoverBg: '#D5E9E9',
                        // Sorted cells get their shade from a tint over the row colour (StyledTableV2), so ticked and hovered rows darken too.
                        bodySortBg: 'transparent',
                        footerBg: th.color.white,
                        cellFontSize: 14,
                        cellFontSizeMD: 14,
                        cellFontSizeSM: 14,
                        cellPaddingBlock: 16,
                        cellPaddingInline: 16,
                        cellPaddingBlockMD: 12,
                        cellPaddingInlineMD: 16,
                        cellPaddingBlockSM: 8,
                        cellPaddingInlineSM: 16,
                        selectionColumnWidth: 40,
                    },
                },
            }}
        >
            <StyledTableV2 ref={rootRef} data-testid='table' theme={th} data-id={dataId} onKeyDownCapture={openFilterFromKeyboard}>
                {popupParent && createPortal(<StyledTablePopups className='table-popups' theme={th} ref={setPopupHost} />, popupParent)}
                <div
                    className={showCard ? 'table-card' : undefined}
                    aria-busy={locked || undefined}
                    onFocus={focusBack}
                    // React 18's types have no `inert`; the browser blocks clicks, focus and keys inside while it's set.
                    {...((locked ? { inert: '' } : {}) as HTMLAttributes<HTMLDivElement>)}
                >
                    {loading && !locked && <TableLoading />}
                    {error && <TableError> {errorContent} </TableError>}
                    {(showTable || locked) && (
                        <>
                            <TableV2Body
                                {...props}
                                dataSource={locked ? shown?.rows : dataSource}
                                loading={locked || appLoading}
                                columns={view.visibleColumns}
                                view={view}
                                filters={filters}
                                popupHost={popupHost}
                            />
                            {isPaginated && (
                                <div className='table-footer'>
                                    <Pagination
                                        total={locked ? shown?.total : totalRegisters}
                                        pageSize={actualPageSize}
                                        current={actualPage}
                                        previousPageAriaLabel={prevPageAriaLabel || ''}
                                        nextPageAriaLabel={nextPageAriaLabel || ''}
                                        prevDotsPageAriaLabel={prevDotsPageAriaLabel || ''}
                                        nextDotsPageAriaLabel={nextDotsPageAriaLabel || ''}
                                        showSizeChanger={showSizeChanger}
                                        showTotal={showTotal}
                                        pageSizeOptions={pageSizeOptions}
                                        locale={paginationLocale}
                                        totalBoundaryShowSizeChanger={!showSizeChanger ? Infinity : 50}
                                        onChange={(page, size) => {
                                            const nextPage = size !== actualPageSize ? 1 : page;
                                            setActualPage(nextPage);
                                            setActualPageSize(size);
                                            onPageChange?.(nextPage, size);
                                        }}
                                    />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </StyledTableV2>
        </ConfigProvider>
    );
};

// One component for every call, so a parent that builds it while rendering keeps the same component type: React then
// updates it instead of remounting it, which would drop its filters, chips, open rows and page on every parent render.
const TableV2WithDataId = withDataId(TableV2<AnyObject>, 'table');

export const buildTableV2WithDataId = <RecordType extends AnyObject>() =>
    TableV2WithDataId as unknown as ReturnType<typeof withDataId<TableV2Props<RecordType>>>;
