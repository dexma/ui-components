import { useContext, type ReactNode } from 'react';
import { ConfigProvider as AntdConfigProvider } from 'antd';
import type { TableLocale } from 'antd/es/table/interface';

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

// The labels antd has no string for, in the languages DatePicker's `lang` supports. Row labels follow antd's own wording
// where antd has one, and fill the languages it lacks (bg, el, fi, sl). Machine-written: check with the translators.
const texts = {
    en: { expandRow: 'Expand row', collapseRow: 'Collapse row', collapseAll: 'Collapse all rows', removeFilter: (chip) => `Remove ${chip}`, view: 'View', displayed: (shown, total) => `${shown}/${total} displayed`, dragToReorder: 'Drag to reorder', resetDefault: 'Reset default' },
    us: { expandRow: 'Expand row', collapseRow: 'Collapse row', collapseAll: 'Collapse all rows', removeFilter: (chip) => `Remove ${chip}`, view: 'View', displayed: (shown, total) => `${shown}/${total} displayed`, dragToReorder: 'Drag to reorder', resetDefault: 'Reset default' },
    bg: { expandRow: 'Разгъване на реда', collapseRow: 'Свиване на реда', collapseAll: 'Свиване на всички редове', removeFilter: (chip) => `Премахване на ${chip}`, view: 'Изглед', displayed: (shown, total) => `${shown}/${total} показани`, dragToReorder: 'Плъзнете за пренареждане', resetDefault: 'Възстановяване по подразбиране' },
    br: { expandRow: 'Expandir linha', collapseRow: 'Colapsar linha', collapseAll: 'Colapsar todas as linhas', removeFilter: (chip) => `Remover ${chip}`, view: 'Exibir', displayed: (shown, total) => `${shown}/${total} exibidas`, dragToReorder: 'Arraste para reordenar', resetDefault: 'Restaurar padrão' },
    be: { expandRow: 'Rij uitklappen', collapseRow: 'Rij inklappen', collapseAll: 'Alle rijen inklappen', removeFilter: (chip) => `${chip} verwijderen`, view: 'Weergave', displayed: (shown, total) => `${shown}/${total} weergegeven`, dragToReorder: 'Sleep om te herschikken', resetDefault: 'Standaard herstellen' },
    ca: { expandRow: 'Ampliar la fila', collapseRow: 'Plegar la fila', collapseAll: 'Plegar totes les files', removeFilter: (chip) => `Treure ${chip}`, view: 'Vista', displayed: (shown, total) => `${shown}/${total} mostrades`, dragToReorder: 'Arrossega per reordenar', resetDefault: 'Restablir per defecte' },
    da: { expandRow: 'Udvid række', collapseRow: 'Skjul række', collapseAll: 'Skjul alle rækker', removeFilter: (chip) => `Fjern ${chip}`, view: 'Visning', displayed: (shown, total) => `${shown}/${total} vist`, dragToReorder: 'Træk for at omarrangere', resetDefault: 'Nulstil til standard' },
    de: { expandRow: 'Zeile erweitern', collapseRow: 'Zeile reduzieren', collapseAll: 'Alle Zeilen reduzieren', removeFilter: (chip) => `${chip} entfernen`, view: 'Ansicht', displayed: (shown, total) => `${shown}/${total} angezeigt`, dragToReorder: 'Zum Neuordnen ziehen', resetDefault: 'Standard wiederherstellen' },
    el: { expandRow: 'Ανάπτυξη γραμμής', collapseRow: 'Σύμπτυξη γραμμής', collapseAll: 'Σύμπτυξη όλων των γραμμών', removeFilter: (chip) => `Αφαίρεση ${chip}`, view: 'Προβολή', displayed: (shown, total) => `${shown}/${total} εμφανίζονται`, dragToReorder: 'Σύρετε για αναδιάταξη', resetDefault: 'Επαναφορά προεπιλογής' },
    es: { expandRow: 'Expandir fila', collapseRow: 'Colapsar fila', collapseAll: 'Colapsar todas las filas', removeFilter: (chip) => `Quitar ${chip}`, view: 'Vista', displayed: (shown, total) => `${shown}/${total} mostradas`, dragToReorder: 'Arrastra para reordenar', resetDefault: 'Restablecer por defecto' },
    fi: { expandRow: 'Laajenna rivi', collapseRow: 'Kutista rivi', collapseAll: 'Kutista kaikki rivit', removeFilter: (chip) => `Poista ${chip}`, view: 'Näkymä', displayed: (shown, total) => `${shown}/${total} näytetään`, dragToReorder: 'Järjestä vetämällä', resetDefault: 'Palauta oletus' },
    fr: { expandRow: 'Développer la ligne', collapseRow: 'Réduire la ligne', collapseAll: 'Réduire toutes les lignes', removeFilter: (chip) => `Retirer ${chip}`, view: 'Affichage', displayed: (shown, total) => `${shown}/${total} affichées`, dragToReorder: 'Glisser pour réorganiser', resetDefault: 'Rétablir par défaut' },
    it: { expandRow: 'Espandi riga', collapseRow: 'Comprimi riga', collapseAll: 'Comprimi tutte le righe', removeFilter: (chip) => `Rimuovi ${chip}`, view: 'Vista', displayed: (shown, total) => `${shown}/${total} visualizzate`, dragToReorder: 'Trascina per riordinare', resetDefault: 'Ripristina predefinito' },
    nl: { expandRow: 'Rij uitklappen', collapseRow: 'Rij inklappen', collapseAll: 'Alle rijen inklappen', removeFilter: (chip) => `${chip} verwijderen`, view: 'Weergave', displayed: (shown, total) => `${shown}/${total} weergegeven`, dragToReorder: 'Sleep om te herschikken', resetDefault: 'Standaard herstellen' },
    pl: { expandRow: 'Rozwiń wiersz', collapseRow: 'Zwiń wiersz', collapseAll: 'Zwiń wszystkie wiersze', removeFilter: (chip) => `Usuń ${chip}`, view: 'Widok', displayed: (shown, total) => `${shown}/${total} wyświetlane`, dragToReorder: 'Przeciągnij, aby zmienić kolejność', resetDefault: 'Przywróć domyślne' },
    pt: { expandRow: 'Expandir linha', collapseRow: 'Colapsar linha', collapseAll: 'Colapsar todas as linhas', removeFilter: (chip) => `Remover ${chip}`, view: 'Vista', displayed: (shown, total) => `${shown}/${total} apresentadas`, dragToReorder: 'Arraste para reordenar', resetDefault: 'Repor predefinição' },
    sl: { expandRow: 'Razširi vrstico', collapseRow: 'Strni vrstico', collapseAll: 'Strni vse vrstice', removeFilter: (chip) => `Odstrani ${chip}`, view: 'Pogled', displayed: (shown, total) => `${shown}/${total} prikazano`, dragToReorder: 'Povlecite za preureditev', resetDefault: 'Ponastavi privzeto' },
    sv: { expandRow: 'Expandera rad', collapseRow: 'Komprimera rad', collapseAll: 'Komprimera alla rader', removeFilter: (chip) => `Ta bort ${chip}`, view: 'Vy', displayed: (shown, total) => `${shown}/${total} visas`, dragToReorder: 'Dra för att ändra ordning', resetDefault: 'Återställ standard' },
    tr: { expandRow: 'Satırı genişlet', collapseRow: 'Satırı daralt', collapseAll: 'Tüm satırları daralt', removeFilter: (chip) => `${chip} kaldır`, view: 'Görünüm', displayed: (shown, total) => `${shown}/${total} görüntüleniyor`, dragToReorder: 'Yeniden sıralamak için sürükleyin', resetDefault: 'Varsayılana sıfırla' },
    zh: { expandRow: '展开行', collapseRow: '收起行', collapseAll: '收起全部行', removeFilter: (chip) => `移除 ${chip}`, view: '视图', displayed: (shown, total) => `${shown}/${total} 已显示`, dragToReorder: '拖动以重新排序', resetDefault: '恢复默认' },
} satisfies Record<string, TableTexts>;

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
export const useTableLabels = (locale?: TableV2Locale, lang?: TableLang): TableLabels => {
    const { locale: antdLocale } = useContext(AntdConfigProvider.ConfigContext);
    const { expandRow, collapseRow, ...own } = texts[lang ?? 'en'];
    const antd = { ...antdLocale?.Table, ...locale };
    return {
        ...own,
        filterTitle: antd.filterTitle ?? 'Filter menu',
        filterConfirm: antd.filterConfirm ?? 'OK',
        filterReset: antd.filterReset ?? 'Reset',
        expand: antd.expand ?? expandRow,
        collapse: antd.collapse ?? collapseRow,
        view: locale?.view ?? own.view,
        displayed: locale?.displayed ?? own.displayed,
        dragToReorder: locale?.dragToReorder ?? own.dragToReorder,
        resetDefault: locale?.resetDefault ?? own.resetDefault,
    };
};
