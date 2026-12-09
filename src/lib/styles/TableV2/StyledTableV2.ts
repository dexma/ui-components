import styled, { css } from 'styled-components';

import { type Theme } from '@utils/theme';
import { fontWeightSemiBold, gray200, gray50, gray500, gray700, gray900, primaryColor, white } from '@utils/selectors';
import { getStyledPagination } from '@styles/Pagination/StyledPagination';

/** The table's own antd class prefix, so app rules written for the old Table (`.ant-table…`) can't restyle it. */
export const tablePrefixCls = 'dexma-table';
const t = `.${tablePrefixCls}`;

// Colours, padding per size, font size and selection width are antd Table tokens set in
// TableV2.tsx. Only what the tokens can't express lives here.
const utilityColumnWidth = '40px';

/** A bare button around one icon: no browser chrome, the icon centred, the Dexma 2px focus ring. */
export const iconButton = (theme: Theme) => css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-radius: 2px;
    background: none;
    cursor: pointer;
    vertical-align: middle;
    &:focus-visible {
        outline: 2px solid ${primaryColor(theme)};
        outline-offset: 2px;
    }
`;

type StyledTableV2Props = {
    theme: Theme;
};
const StyledTableV2 = styled.div<StyledTableV2Props>`
    ${t}-title {
        padding: 16px 0;
    }

    ${t}-expand-icon-col {
        width: ${utilityColumnWidth};
    }
    ${t}-thead > tr > th${t}-row-expand-icon-cell,
    ${t}-tbody > tr > td${t}-row-expand-icon-cell {
        padding-inline: 8px;
        text-align: center;
    }
    /* antd leaves out the divider after the arrow and checkbox headers; Dexma draws it after every header but the last. */
    ${t}-thead > tr > th${t}-row-expand-icon-cell:not(:last-child)::before,
    ${t}-thead > tr > th${t}-selection-column:not(:last-child)::before {
        position: absolute;
        top: 50%;
        inset-inline-end: 0;
        width: 1px;
        height: 1.6em;
        background-color: ${(props) => gray200(props.theme)};
        transform: translateY(-50%);
        content: '';
    }

    /* A sorted column is a shade darker than its row, whatever the row's colour: white, hovered or ticked (design, 1 Dec 2026).
       On a white row this is antd's own sorted grey, #FAFAFA. */
    ${t}-tbody > tr${t}-row > td${t}-cell${t}-column-sort {
        background-image: linear-gradient(rgba(0, 0, 0, 0.02), rgba(0, 0, 0, 0.02));
    }
    /* The ONE UI sort icon, 8px after the title like filter and search; the chevron for the current order turns primary. */
    .table-sort-icon {
        flex-shrink: 0;
        margin-inline-start: 8px;
    }
    .table-sort-icon[data-order='ascend'] path:first-child,
    .table-sort-icon[data-order='descend'] path:last-child {
        fill: ${(props) => primaryColor(props.theme)};
    }

    .table-expand-button,
    .table-expand-all {
        ${(props) => iconButton(props.theme)};
        width: 16px;
        height: 16px;
    }
    .table-expand-button {
        svg {
            transition: transform 0.2s;
        }
        &[data-open='false'] svg {
            transform: rotate(-90deg);
        }
    }
    /* 40px utility columns (TableCell.Actions, TableCell.Favorite) keep 8px padding so their 24px button fits. */
    ${t}-cell:has(.table-cell-utility) {
        padding-inline: 8px;
        text-align: center;
    }
    .table-expand-placeholder {
        display: inline-block;
        width: 16px;
        height: 16px;
    }

    .table-expand-all:disabled {
        cursor: default;
    }

    /* A title with icons beside it: the icons centre on the text line, and an ellipsis title truncates its text, not the icons. */
    .table-header-title {
        display: inline-flex;
        align-items: center;
        max-width: 100%;
        vertical-align: top;
    }
    .table-header-title-text {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* An ellipsis column's plain text (withFullTextTooltip): a block, so it ends in "…" and can be measured for its tooltip. */
    .table-cell-plain {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* Header controls (Figma 1450:29437): info 4px after the title; filter and search 8px after it, flush with the cell padding. */
    .table-header-info {
        ${(props) => iconButton(props.theme)};
        margin-inline-start: 4px;
    }
    ${t}-wrapper ${t}-filter-trigger {
        margin-inline: 4px -4px;
        padding: 0 4px;
        /* A tab stop now (TableV2 sets tabindex 0): the same focus ring as the other header controls. */
        &:focus-visible {
            outline: 2px solid ${(props) => primaryColor(props.theme)};
            outline-offset: -2px;
        }
    }

    /* While the app loads, antd's Spin dims the table to 0.5; the toolbar and footer dim with it. */
    [aria-busy='true'] > .table-toolbar,
    [aria-busy='true'] > .table-footer {
        opacity: 0.5;
    }

    /* The row above the table: the filter bar on the left, the View button (columnView) on the right. */
    .table-toolbar {
        display: flex;
        align-items: flex-start;
        .table-filter-bar {
            flex: 1;
            min-width: 0;
        }
        .table-column-view-button {
            flex: none;
            margin: 8px 12px 8px auto;
        }
    }

    /* Filter bar (Figma 6375:30553): the summary, then chips 8px apart, inside the card above the table. */
    .table-filter-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 16px;
        padding: 8px 12px;
    }
    .table-filter-summary {
        color: ${(props) => gray900(props.theme)};
        font-size: 14px;
        line-height: 22px;
    }
    .table-filter-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        min-width: 0;
        max-width: 100%;
    }
    .table-filter-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 20px;
        padding: 2px 4px 2px 8px;
        border-radius: 10px;
        background: ${(props) => gray50(props.theme)};
        color: ${(props) => gray700(props.theme)};
        font-size: 12px;
        line-height: 16px;
        max-width: 100%;
        white-space: nowrap;
        /* One line: a long chip ends in an ellipsis (its title has the whole text), never wraps out of its 20px. */
        .table-filter-chip-text {
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        button {
            ${(props) => iconButton(props.theme)};
            border-radius: 50%;
            &:focus-visible {
                outline-offset: 1px;
            }
        }
    }

    .expanded-first-column {
        position: relative;
        padding-left: 50px !important;
    }
    tr${t}-expanded-row td:first-child:not(.expanded-first-column) {
        padding: 0 !important;
    }

    .table-card {
        padding: 4px;
        background: ${(props) => white(props.theme)};
        border: 1px solid ${(props) => gray200(props.theme)};
        border-radius: 8px;
    }
    /* Without a footer the card border closes the table, so the last row shown needs no divider: the last row, or the
       one the table marks while the last detail row is closed (a closed detail row stays in the DOM, hidden). */
    .table-card > ${t}-wrapper:last-child ${t}-tbody > tr:last-child > td,
    .table-card > ${t}-wrapper:last-child ${t}-tbody > tr.table-row-last-shown > td {
        border-bottom: 0;
    }
    /* A table inside an expanded row already sits in the parent card. */
    ${t}-expanded-row .table-card {
        padding: 0;
        border: 0;
        border-radius: 0;
    }

    ${(props) => getStyledPagination(props.theme)};

    /* Footer: total on the left, pages centred, page-size select on the right. */
    .table-footer {
        padding: 8px;
        .ant-pagination {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            min-height: 32px;
        }
        .ant-pagination-total-text {
            position: absolute;
            left: 0;
            color: ${(props) => gray900(props.theme)};
            font-size: 14px;
            line-height: 22px;
            height: auto;
        }
        .ant-pagination-item {
            border-radius: 6px;
        }
        .ant-pagination-item-active {
            font-weight: 600;
        }
        .ant-pagination-options {
            position: absolute;
            right: 0;
            margin: 0;
        }
    }
`;

/** The search filter dropdown (Figma 6219:11466, lower half): the input, then confirm and reset side by side. */
const StyledSearchDropdown = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 248px;
    padding: 8px;
    .table-search-actions {
        display: flex;
        gap: 8px;
        > .ant-btn {
            flex: 1;
        }
    }
`;

/**
 * The table's popup layer, placed where the app keeps its popups (else body). antd renders filter dropdowns in a
 * portal, out of reach of StyledTableV2, and tokens can't set their width or footer (Figma 6219:11632: 248px, 40px rows, 50/50 footer).
 */
const StyledTablePopups = styled.div`
    .ant-dropdown ${t}-filter-dropdown {
        min-width: 248px;
    }
    ${t}-filter-dropdown .ant-dropdown-menu-item {
        padding-block: 9px;
    }
    ${t}-filter-dropdown ${t}-filter-dropdown-btns > .ant-btn {
        flex: 1;
    }
    /* The only tooltips here are sort tooltips; while an info icon is hovered its own tooltip replaces them. */
    &.table-popups-info-hover .ant-tooltip {
        display: none;
    }
`;

/** The View panel (Figma 7525:107472): 340px, header, 32px rows, Reset default footer. Styled on itself, so it looks
 * the same wherever the app places the View button. */
const StyledColumnView = styled.div`
    width: 340px;
    .table-column-view-header {
        padding: 8px 16px;
        border-bottom: 1px solid ${(props) => gray200(props.theme)};
    }
    .table-column-view-title {
        color: ${(props) => gray900(props.theme)};
        font-size: 14px;
        line-height: 22px;
        font-weight: ${(props) => fontWeightSemiBold(props.theme)};
    }
    .table-column-view-meta {
        display: flex;
        justify-content: space-between;
        gap: 8px;
        color: ${(props) => gray500(props.theme)};
        font-size: 12px;
        line-height: 16px;
    }
    .table-column-view-list {
        margin: 0;
        padding: 4px;
        list-style: none;
        max-height: 328px; /* 10 rows, then it scrolls */
        overflow-y: auto;
    }
    .table-column-view-item {
        display: flex;
        align-items: center;
        gap: 10px;
        height: 32px;
        padding: 0 12px;
        border-radius: 4px;
        &:hover {
            background: ${(props) => gray50(props.theme)};
        }
        &[data-dragging] {
            opacity: 0.5;
        }
        &[data-drop='before'] {
            box-shadow: inset 0 2px 0 ${(props) => primaryColor(props.theme)};
        }
        &[data-drop='after'] {
            box-shadow: inset 0 -2px 0 ${(props) => primaryColor(props.theme)};
        }
        .ant-checkbox-wrapper {
            flex: 1;
            min-width: 0;
            color: ${(props) => gray700(props.theme)};
            font-size: 14px;
            line-height: 22px;
        }
        /* A long title ends in an ellipsis instead of pushing the handle out. */
        .ant-checkbox-wrapper > span:last-child {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
    }
    .table-column-view-handle {
        ${(props) => iconButton(props.theme)};
        flex: none;
        cursor: grab;
    }
    .table-column-view-footer {
        display: flex;
        align-items: center;
        height: 40px;
        padding: 0 16px;
        border-top: 1px solid ${(props) => gray200(props.theme)};
    }
    .table-column-view-reset {
        ${(props) => iconButton(props.theme)};
        gap: 4px;
        height: 24px;
        color: ${(props) => primaryColor(props.theme)};
        font-size: 12px;
        line-height: 16px;
    }
`;

export { StyledTableV2, StyledSearchDropdown, StyledTablePopups, StyledColumnView };
