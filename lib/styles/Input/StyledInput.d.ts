import { Theme } from '../../utils/theme';
type BoxProps = {
    theme: Theme;
    $focused: boolean;
    $isLoading?: boolean;
    $prefix?: boolean;
    $suffix?: boolean;
};
export declare const getBoxed: ({ theme, $focused }: BoxProps) => import('styled-components').RuleSet<object>;
export declare const getLoading: () => import('styled-components').RuleSet<object>;
export declare const getIcon: ({ theme }: BoxProps) => import('styled-components').RuleSet<object>;
export declare const getAffix: ({ theme, $isLoading, $prefix, $suffix }: BoxProps) => import('styled-components').RuleSet<object>;
declare const StyledInput: import('styled-components/dist/types').IStyledComponentBase<"web", import('styled-components/dist/types').Substitute<import('../../../../node_modules/react').DetailedHTMLProps<import('../../../../node_modules/react').HTMLAttributes<HTMLDivElement>, HTMLDivElement>, {
    $focused: boolean;
    $icon?: string;
    $isLoading?: boolean;
    $prefix?: boolean;
    $suffix?: boolean;
    theme: Theme;
}>> & string;
declare const StyledInputLabel: import('styled-components/dist/types').IStyledComponentBase<"web", import('styled-components').FastOmit<import('../../../../node_modules/react').DetailedHTMLProps<import('../../../../node_modules/react').LabelHTMLAttributes<HTMLLabelElement>, HTMLLabelElement>, never>> & string;
export { StyledInput, StyledInputLabel };
