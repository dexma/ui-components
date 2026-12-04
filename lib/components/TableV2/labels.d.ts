import { ReactNode } from '../../../../node_modules/react';
import { TableLocale } from 'antd/es/table/interface';
declare const texts: {
    en: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    us: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    bg: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    br: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    be: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    ca: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    da: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    de: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    el: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    es: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    fi: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    fr: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    it: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    nl: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    pl: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    pt: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    sl: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    sv: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    tr: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
    zh: {
        expandRow: string;
        collapseRow: string;
        collapseAll: string;
        removeFilter: (chip: string) => string;
    };
};
/** The table's languages: the codes DatePicker's `lang` takes. */
export type TableLang = keyof typeof texts;
export type TableLabels = {
    filterTitle: string;
    filterConfirm: ReactNode;
    filterReset: ReactNode;
    expand: string;
    collapse: string;
    collapseAll: string;
    removeFilter: (chipText: string) => string;
};
/**
 * Labels from the table's `locale`, then antd's locale (the `lang` one, set by TableV2, or the app's), then the
 * table's own texts for `lang`, then English.
 */
export declare const useTableLabels: (locale?: TableLocale, lang?: TableLang) => TableLabels;
export {};
