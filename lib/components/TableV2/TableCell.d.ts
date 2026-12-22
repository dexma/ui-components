import { ReactElement, ReactNode } from '../../../../node_modules/react';
import { DropdownContent } from '../index.ts';
/** Hover shows `title` in a Tooltip, but only while its child is cut short by an ellipsis (it's measured on mouse enter). */
export declare const FullText: ({ title, children }: {
    title: ReactNode;
    children: ReactElement;
}) => import("react/jsx-runtime").JSX.Element;
type TextProps = {
    children: ReactNode;
    secondLine?: ReactNode;
    leading?: ReactNode;
};
type Comparison = {
    value: ReactNode;
    direction?: 'up' | 'down';
    tone: 'good' | 'bad' | 'neutral';
};
type NumericProps = {
    value: ReactNode;
} & ({
    comparison?: Comparison;
    secondLine?: never;
} | {
    comparison?: never;
    secondLine?: ReactNode;
});
type MVRow = {
    /** Where the bar ends, 0–100. */
    percent: number;
    /** Where the target marker sits, 0–100. */
    target?: number;
    tone: 'neutral' | 'positive';
    /** The whole line of text. Format the value yourself and wrap it in <strong>, e.g. <><strong>618</strong> / 7 30 days</>. */
    label: ReactNode;
};
type FeedbackStatus = 'success' | 'warning' | 'error' | 'info';
type FeedbackProps = {
    status: FeedbackStatus;
    variant?: 'border' | 'solid';
    children: ReactNode;
};
type FavoriteProps = {
    isFavorite: boolean;
    onChange: (next: boolean) => void;
    ariaLabel: string;
};
/** Cell contents for the Dexma table, used inside a column's `render`. */
export declare const TableCell: {
    Text: ({ children, secondLine, leading }: TextProps) => import("react/jsx-runtime").JSX.Element;
    Tags: ({ tags }: {
        tags: ReactNode[];
    }) => import("react/jsx-runtime").JSX.Element;
    Numeric: ({ value, comparison, secondLine }: NumericProps) => import("react/jsx-runtime").JSX.Element;
    Badge: ({ color, ariaLabel }: {
        color: string;
        ariaLabel: string;
    }) => import("react/jsx-runtime").JSX.Element;
    MV: ({ rows: [first, second] }: {
        rows: [MVRow, MVRow];
    }) => import("react/jsx-runtime").JSX.Element;
    Feedback: ({ status, variant, children }: FeedbackProps) => import("react/jsx-runtime").JSX.Element;
    Boolean: ({ value, trueLabel, falseLabel }: {
        value: boolean;
        trueLabel: string;
        falseLabel: string;
    }) => import("react/jsx-runtime").JSX.Element;
    Code: ({ children }: {
        children: ReactNode;
    }) => import("react/jsx-runtime").JSX.Element;
    Action: ({ children, onClick }: {
        children: string;
        onClick: () => void;
    }) => import("react/jsx-runtime").JSX.Element;
    Actions: ({ items, ariaLabel }: {
        items: DropdownContent[];
        ariaLabel: string;
    }) => import("react/jsx-runtime").JSX.Element;
    Favorite: ({ isFavorite, onChange, ariaLabel }: FavoriteProps) => import("react/jsx-runtime").JSX.Element;
};
export {};
