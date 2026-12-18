import { FocusEvent, MutableRefObject, ReactNode } from '../../../../node_modules/react';
import { TableV2Column } from './columns';
import { ColumnViewTexts, TableLang } from './labels';
/** One row of the panel. `label` is shown; `name` is its text, for accessible names. */
export type ColumnViewItem<T> = {
    key: string;
    column: TableV2Column<T>;
    label: ReactNode;
    name: string;
    visible: boolean;
};
export type ColumnView<T> = {
    items: ColumnViewItem<T>[];
    visibleColumns: TableV2Column<T>[];
    toggle: (key: string) => void;
    move: (key: string, to: number) => void;
    reset: () => void;
    /** Whether the panel is open. Kept here with the choice, so the panel survives the table reloading. */
    open: boolean;
    setOpen: (open: boolean) => void;
    /** Set by the TableV2 showing this view: runs as the user hides a column, so the table can clear its filters. */
    onHide: MutableRefObject<((column: TableV2Column<T>) => void) | null>;
    /** From `useColumnView`'s `isLoading`: the button and its panel are locked meanwhile, as the table is. */
    loading: boolean;
};
/**
 * The table's top-level columns as the user arranged them. Keys come from the app's own positions, as antd keys them.
 * TableV2 holds one itself; an app that places the View button outside the table calls it with the table's columns and
 * passes the result to both `<ColumnViewButton view>` and `<TableV2 columnView>`. Pass the table's `isLoading` so the
 * button and panel lock with it.
 */
export declare const useColumnView: <T>(columns?: TableV2Column<T>[], { isLoading }?: {
    isLoading?: boolean;
}) => ColumnView<T>;
/**
 * `inert` drops the focus to <body>. When the lock ends, this puts it back on the element the user was on (the header
 * they sorted, the box they ticked), if it's still there, so a keyboard user doesn't start again from the top.
 */
export declare const useFocusBack: (locked: boolean) => (event: FocusEvent<HTMLElement>) => void;
export type ColumnViewButtonProps<T> = {
    /** From `useColumnView`, the same one passed to the table's `columnView`. */
    view: ColumnView<T>;
    /** Heads the panel and names it. */
    title: string;
    /** The language of the button and panel texts, as TableV2's `lang`. */
    lang?: TableLang;
    /** The button and panel texts, as TableV2's `locale`: each one given wins over `lang`. */
    locale?: Partial<ColumnViewTexts>;
    /** TableV2's popup layer. Without it, the panel opens where antd's ConfigProvider puts popups (body by default). */
    popupHost?: HTMLElement | null;
};
/** The View button and its panel (Figma 7525:107472): show, hide and reorder the table's columns. Place it anywhere. */
export declare const ColumnViewButton: <T>({ view, title, lang, locale, popupHost }: ColumnViewButtonProps<T>) => import("react/jsx-runtime").JSX.Element;
