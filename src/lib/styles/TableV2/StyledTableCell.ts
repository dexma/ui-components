import styled from 'styled-components';

import { type Theme } from '@utils/theme';
import { iconButton } from './StyledTableV2';

type StyledTableCellProps = {
    theme: Theme;
};

// One wrapper for every TableCell, styled per cell class. A row is always its size's height, whatever its cells hold
// (design, 2 Dec 2026): cells take one 22px text line, and taller content (two lines, an avatar) centres on it and
// spreads into the cell padding, as in Figma 7384:64701.
const StyledTableCell = styled.span<StyledTableCellProps>`
    min-width: 0;

    &.table-cell-text {
        display: flex;
        align-items: center;
        gap: 8px;
        height: 22px;
    }
    .table-cell-leading {
        display: inline-flex;
        flex-shrink: 0;
    }
    .table-cell-lines {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }
    /* Text that ends in "…" in a column with ellipsis: true (its td sets white-space: nowrap).
       Every line, the second one included, keeps the cell's text style (Figma 7384:64701). */
    .table-cell-lines > *,
    &.table-cell-numeric > *,
    .table-cell-truncate,
    &.table-cell-code,
    &.table-cell-action > button {
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    /* overflow: hidden lets flex items shrink: keep Numeric's lines their full height and icons their size, so only text gives way. */
    &.table-cell-numeric > *,
    .table-cell-comparison > svg,
    &.table-cell-feedback > svg {
        flex-shrink: 0;
    }

    &.table-cell-tags {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 4px;
        vertical-align: middle;
    }
    /* 20px tall like Figma's tag: 2px 8px including the 1px border. */
    .table-cell-tag {
        display: inline-flex;
        padding: 1px 7px;
        border: 1px solid ${(props) => props.theme.color.gray200};
        border-radius: 4px;
        background: ${(props) => props.theme.color.gray50};
        color: ${(props) => props.theme.color.gray700};
        font-size: 12px;
        line-height: 16px;
    }

    &.table-cell-numeric {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        justify-content: center;
        height: 22px;
        text-align: right;
    }
    /* The 12px arrow sits right against the value (Figma 7384:64701); its glyph has its own padding. */
    .table-cell-comparison {
        display: inline-flex;
        align-items: center;
    }

    &.table-cell-badge {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        vertical-align: middle;
    }

    /* M&V (Figma 6292:26322): two rows, each a 105px bar on a baseline, then its label. */
    &.table-cell-mv {
        display: flex;
        flex-direction: column;
        gap: 8px;
        /* Figma gives the 36px block 9px vertical padding in a 54px row, so it takes no more room than a text line. */
        margin-block: -7px;
    }
    .table-cell-mv-row {
        display: flex;
        align-items: center;
        gap: 8px;
    }
    .table-cell-mv-track {
        position: relative;
        flex-shrink: 0;
        width: 105px;
        height: 8px;
        border-bottom: 1px solid ${(props) => props.theme.color.gray300};
    }
    .table-cell-mv-fill {
        position: absolute;
        bottom: 0;
        left: 0;
        height: 8px;
        background: ${(props) => props.theme.color.gray300};
    }
    .table-cell-mv-fill[data-tone='positive'] {
        background: ${(props) => props.theme.color.successLight};
    }
    .table-cell-mv-target {
        position: absolute;
        top: -3px;
        bottom: -3px;
        width: 1px;
        background: ${(props) => props.theme.color.gray900};
    }
    .table-cell-mv-label {
        min-width: 105px;
        color: ${(props) => props.theme.color.gray600};
        font-size: 12px;
        line-height: 14px;
        text-align: right;
        white-space: nowrap;
        strong,
        b {
            color: ${(props) => props.theme.color.gray900};
            font-weight: 600;
        }
    }

    /* Feedback (Figma 6297:38290): 20px tall; colours per status and variant are set by the component. */
    &.table-cell-feedback {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 1px 7px;
        border: 1px solid;
        border-radius: 4px;
        font-size: 12px;
        line-height: 16px;
        white-space: nowrap;
        vertical-align: middle;
        max-width: 100%;
    }

    /* A link button as tall as a text line; a block, not Button's flex, so its text can end in "…". No Button
       margin: its 5px would overflow the column and add the cell's own second "…". */
    &.table-cell-action > button {
        display: inline-block;
        height: auto;
        margin: 0;
        padding: 0;
        border: 0;
        line-height: 22px;
        vertical-align: top;
    }

    /* Utility cells (Actions, Favorite): a 24px button with a 16px icon, centred in a 40px column. */
    &.table-cell-utility {
        display: inline-flex;
        justify-content: center;
        margin-block: -1px;
        vertical-align: top;
    }
    &.table-cell-actions .dropdown-button {
        width: 24px;
        height: 24px;
        line-height: 24px;
        padding: 0;
        svg {
            width: 16px;
            height: 16px;
        }
    }
    &.table-cell-favorite button {
        ${(props) => iconButton(props.theme)};
        width: 24px;
        height: 24px;
    }

    &.table-cell-code {
        display: inline-block;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        line-height: 22px;
        vertical-align: top;
    }
`;

export { StyledTableCell };
