import { ReactNode } from '../../../../node_modules/react';
import { TableLocale } from 'antd/es/table/interface';
type TableTexts = {
    expandRow: string;
    collapseRow: string;
    collapseAll: string;
    removeFilter: (chipText: string) => string;
    view: string;
    displayed: (shown: number, total: number) => string;
    dragToReorder: string;
    resetDefault: string;
};
declare const texts: {
    en: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    us: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    bg: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    br: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    be: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    ca: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    da: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    de: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    el: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    es: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    fi: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    fr: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    it: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    nl: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    pl: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    pt: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    sl: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    sv: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    tr: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
    zh: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
        view: string;
        displayed: (shown: number, total: number) => string;
        dragToReorder: string;
        resetDefault: string;
    };
};
/** The table's languages: the codes DatePicker's `lang` takes. */
export type TableLang = keyof typeof texts;
export type TableLabels = Omit<TableTexts, 'expandRow' | 'collapseRow'> & {
    filterTitle: string;
    filterConfirm: ReactNode;
    filterReset: ReactNode;
    expand: string;
    collapse: string;
};
/** The View button and panel texts, which antd has no string for. */
export type ColumnViewTexts = Pick<TableTexts, 'view' | 'displayed' | 'dragToReorder' | 'resetDefault'>;
/** TableV2's `locale`: antd's table strings, plus the View button and panel texts, so an app can translate them all. */
export type TableV2Locale = TableLocale & Partial<ColumnViewTexts>;
/**
 * Labels from the table's `locale`, then antd's locale (the `lang` one, set by TableV2, or the app's), then the
 * table's own texts for `lang`, then English.
 */
export declare const useTableLabels: (locale?: TableV2Locale, lang?: TableLang) => TableLabels;
export {};
