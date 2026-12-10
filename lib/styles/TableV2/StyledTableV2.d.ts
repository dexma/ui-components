import { Theme } from '../../utils/theme';
/** The table's own antd class prefix, so app rules written for the old Table (`.ant-table…`) can't restyle it. */
export declare const tablePrefixCls = "dexma-table";
/** A bare button around one icon: no browser chrome, the icon centred, the Dexma 2px focus ring. */
export declare const iconButton: (theme: Theme) => import('styled-components').RuleSet<object>;
type StyledTableV2Props = {
    theme: Theme;
};
declare const StyledTableV2: import('styled-components/dist/types').IStyledComponentBase<"web", import('styled-components/dist/types').Substitute<import('../../../../node_modules/react').DetailedHTMLProps<import('../../../../node_modules/react').HTMLAttributes<HTMLDivElement>, HTMLDivElement>, StyledTableV2Props>> & string;
/** The search filter dropdown (Figma 6219:11466, lower half): the input, then confirm and reset side by side. */
declare const StyledSearchDropdown: import('styled-components/dist/types').IStyledComponentBase<"web", import('styled-components').FastOmit<import('../../../../node_modules/react').DetailedHTMLProps<import('../../../../node_modules/react').HTMLAttributes<HTMLDivElement>, HTMLDivElement>, never>> & string;
/**
 * The table's popup layer, placed where the app keeps its popups (else body). antd renders filter dropdowns in a
 * portal, out of reach of StyledTableV2, and tokens can't set their width or footer (Figma 6219:11632: 248px, 40px rows, 50/50 footer).
 */
declare const StyledTablePopups: import('styled-components/dist/types').IStyledComponentBase<"web", import('styled-components').FastOmit<import('../../../../node_modules/react').DetailedHTMLProps<import('../../../../node_modules/react').HTMLAttributes<HTMLDivElement>, HTMLDivElement>, never>> & string;
/** The View panel (Figma 7525:107472): 340px, header, 32px rows, Reset default footer. Styled on itself, so it looks
 * the same wherever the app places the View button. */
declare const StyledColumnView: import('styled-components/dist/types').IStyledComponentBase<"web", import('styled-components').FastOmit<import('../../../../node_modules/react').DetailedHTMLProps<import('../../../../node_modules/react').HTMLAttributes<HTMLDivElement>, HTMLDivElement>, never>> & string;
export { StyledTableV2, StyledSearchDropdown, StyledTablePopups, StyledColumnView };
