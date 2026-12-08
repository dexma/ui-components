import { useContext, useEffect, useRef, useState, type DragEvent, type FocusEvent, type HTMLAttributes, type KeyboardEvent, type MutableRefObject, type ReactNode } from 'react';
import { ThemeContext } from 'styled-components';
import { Popover } from 'antd';

import defaultTheme from '@utils/theme';
import { Button, Checkbox, Icon } from '@components';
import { StyledColumnView } from '@styles/TableV2/StyledTableV2';
import { columnKey, type TableV2Column } from './columns';
import { useTableLabels, type ColumnViewTexts, type TableLang } from './labels';

/** The user's choice: column keys in their order (`null` follows `columns`), and the keys hidden. */
type ColumnViewState ={ order: string[] | null; hidden: string[] };

/** One row of the panel. `label` is shown; `name` is its text, for accessible names. */
export type ColumnViewItem<T> = { key: string; column: TableV2Column<T>; label: ReactNode; name: string; visible: boolean };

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

const DEFAULT_VIEW: ColumnViewState = { order: null, hidden: [] };
const ARROW_STEPS: Record<string, number> = { ArrowUp: -1, ArrowDown: 1 };

/** Whether the pointer is in the lower half of the row it's over. */
const isLowerHalf = (event: DragEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return event.clientY >= rect.top + rect.height / 2;
};

/**
 * The table's top-level columns as the user arranged them. Keys come from the app's own positions, as antd keys them.
 * TableV2 holds one itself; an app that places the View button outside the table calls it with the table's columns and
 * passes the result to both `<ColumnViewButton view>` and `<TableV2 columnView>`. Pass the table's `isLoading` so the
 * button and panel lock with it.
 */
export const useColumnView = <T,>(columns: TableV2Column<T>[] = [], { isLoading = false }: { isLoading?: boolean } = {}): ColumnView<T> => {
    const [state, setState] = useState<ColumnViewState>(DEFAULT_VIEW);
    const [open, setOpen] = useState(false);
    const onHide = useRef<((column: TableV2Column<T>) => void) | null>(null);
    const taken = new Set<string>();
    const entries = columns.map((column, index) => {
        // Columns sharing a dataIndex and no key get antd's same key; tell them apart by position, as rc-table does.
        let key = columnKey(column, String(index));
        if (taken.has(key)) key = `${key}-${index}`;
        taken.add(key);
        const { title } = column;
        const label = typeof title === 'function' || title == null || title === '' ? key : title;
        return { key, column, label, name: typeof title === 'string' && title ? title : key };
    });
    const { order } = state;
    // Keys the app no longer has are dropped; columns the user hasn't placed go last, in the app's order.
    const ordered = order
        ? [...order.flatMap((key) => entries.find((entry) => entry.key === key) ?? []), ...entries.filter((entry) => !order.includes(entry.key))]
        : entries;
    const items = ordered.map((entry) => ({ ...entry, visible: !state.hidden.includes(entry.key) }));
    const isDefault = order === null && state.hidden.length === 0;

    return {
        items,
        visibleColumns: isDefault ? columns : items.filter((item) => item.visible).map((item) => item.column),
        toggle: (key) => {
            const item = items.find((entry) => entry.key === key);
            if (item?.visible) onHide.current?.(item.column);
            setState((prev) => ({ ...prev, hidden: prev.hidden.includes(key) ? prev.hidden.filter((hidden) => hidden !== key) : [...prev.hidden, key] }));
        },
        move: (key, to) => {
            const keys = items.map((item) => item.key);
            const from = keys.indexOf(key);
            if (from < 0 || to < 0 || to >= keys.length || from === to) return;
            keys.splice(from, 1);
            keys.splice(to, 0, key);
            setState((prev) => ({ ...prev, order: keys }));
        },
        reset: () => setState(DEFAULT_VIEW),
        open,
        setOpen,
        onHide,
        loading: isLoading,
    };
};

/**
 * `inert` drops the focus to <body>. When the lock ends, this puts it back on the element the user was on (the header
 * they sorted, the box they ticked), if it's still there, so a keyboard user doesn't start again from the top.
 */
export const useFocusBack = (locked: boolean) => {
    const last = useRef<HTMLElement | null>(null);
    const wasLocked = useRef(locked);
    useEffect(() => {
        if (wasLocked.current && !locked && document.activeElement === document.body && last.current?.isConnected) last.current.focus();
        wasLocked.current = locked;
    }, [locked]);
    return (event: FocusEvent<HTMLElement>) => {
        last.current = event.target;
    };
};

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

const PANEL_INNER_STYLE = { padding: 0, borderRadius: 8, boxShadow: '0 4px 12px #00000026, 0 0 1px #0000002e' };

/** The View button and its panel (Figma 7525:107472): show, hide and reorder the table's columns. Place it anywhere. */
export const ColumnViewButton = <T,>({ view, title, lang, locale, popupHost }: ColumnViewButtonProps<T>) => {
    const th = useContext(ThemeContext) || defaultTheme;
    const labels = useTableLabels(locale, lang);
    const shown = view.items.filter((item) => item.visible).length;
    const keys = view.items.map((item) => item.key);
    const listRef = useRef<HTMLUListElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const rememberFocus = useFocusBack(view.loading);
    // The panel sits in the popup layer, far from the button in the page's tab order: take focus there when it opens.
    useEffect(() => {
        if (view.open) listRef.current?.querySelector<HTMLElement>('input:not(:disabled)')?.focus();
    }, [view.open]);
    const closeOnEscape = (event: KeyboardEvent) => {
        if (event.key !== 'Escape') return;
        view.setOpen(false);
        buttonRef.current?.focus();
    };
    const [dragKey, setDragKey] = useState<string | null>(null);
    const [dropAt, setDropAt] = useState<{ key: string; side: 'before' | 'after' } | null>(null);
    // React may re-insert a moved row, which drops focus: put it back on the moved row's handle.
    const [focusKey, setFocusKey] = useState<string | null>(null);
    useEffect(() => {
        if (focusKey === null) return;
        const row = Array.from(listRef.current?.children ?? []).find((li) => li.getAttribute('data-key') === focusKey);
        row?.querySelector<HTMLElement>('.table-column-view-handle')?.focus();
        setFocusKey(null);
    }, [focusKey]);

    // ponytail: no screen-reader announcement of the new position; add an aria-live line if accessibility review asks.
    const moveByKey = (event: KeyboardEvent, key: string) => {
        const step = ARROW_STEPS[event.key];
        if (!step) return;
        event.preventDefault();
        view.move(key, keys.indexOf(key) + step);
        setFocusKey(key);
    };
    const endDrag = () => {
        setDragKey(null);
        setDropAt(null);
    };
    const dropOn = (event: DragEvent<HTMLElement>, key: string) => {
        event.preventDefault();
        if (dragKey !== null) {
            const from = keys.indexOf(dragKey);
            const target = keys.indexOf(key) + (isLowerHalf(event) ? 1 : 0);
            view.move(dragKey, from < target ? target - 1 : target);
        }
        endDrag();
    };
    const panel = (
        // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- Escape closes the dialog from any control in it
        <StyledColumnView
            className='table-column-view'
            theme={th}
            role='dialog'
            aria-label={title}
            onKeyDown={closeOnEscape}
            onFocus={rememberFocus}
            // Locked while the table loads, as the table is: it stays open, so the user sees the result. React 18's types have no `inert`.
            {...((view.loading ? { inert: '' } : {}) as HTMLAttributes<HTMLDivElement>)}
        >
            <div className='table-column-view-header'>
                <div className='table-column-view-title'>{title}</div>
                <div className='table-column-view-meta'>
                    <span>{labels.displayed(shown, view.items.length)}</span>
                    <span>{labels.dragToReorder}</span>
                </div>
            </div>
            <ul className='table-column-view-list' ref={listRef}>
                {view.items.map((item) => (
                    <li
                        key={item.key}
                        className='table-column-view-item'
                        data-key={item.key}
                        data-dragging={dragKey === item.key || undefined}
                        data-drop={dropAt?.key === item.key ? dropAt.side : undefined}
                        onDragOver={(event) => {
                            if (dragKey === null) return; // only rows of this list
                            event.preventDefault();
                            const side = isLowerHalf(event) ? 'after' : 'before';
                            if (dropAt?.key !== item.key || dropAt.side !== side) setDropAt({ key: item.key, side });
                        }}
                        onDrop={(event) => dropOn(event, item.key)}
                    >
                        {/* The only visible column can't be hidden: the table never goes empty. */}
                        <Checkbox checked={item.visible} disabled={item.visible && shown === 1} onChange={() => view.toggle(item.key)}>
                            {item.label}
                        </Checkbox>
                        {/* A span, not a <button>: Firefox doesn't start a drag from a button. ↑ and ↓ move it from the keyboard. */}
                        <span
                            role='button'
                            tabIndex={0}
                            draggable
                            className='table-column-view-handle'
                            aria-label={`${item.name}, ${labels.dragToReorder}`}
                            onKeyDown={(event) => moveByKey(event, item.key)}
                            onDragStart={(event) => {
                                setDragKey(item.key);
                                // Firefox only drags with data set; the whole row is the drag image, held where it was grabbed.
                                event.dataTransfer?.setData('text/plain', item.key);
                                const row = event.currentTarget.closest('li');
                                const rect = row?.getBoundingClientRect();
                                if (row && rect) event.dataTransfer?.setDragImage?.(row, event.clientX - rect.left, event.clientY - rect.top);
                            }}
                            onDragEnd={endDrag}
                        >
                            <Icon name='dots_grid' size={16} color='gray300' ariaLabel='' aria-hidden />
                        </span>
                    </li>
                ))}
            </ul>
            <div className='table-column-view-footer'>
                <button type='button' className='table-column-view-reset' onClick={view.reset}>
                    <Icon name='refresh' size={14} color={th.primary} ariaLabel='' aria-hidden />
                    {labels.resetDefault}
                </button>
            </div>
        </StyledColumnView>
    );
    return (
        <Popover
            content={panel}
            trigger='click'
            open={view.open}
            onOpenChange={view.setOpen}
            placement='bottomRight'
            arrow={false}
            getPopupContainer={popupHost ? () => popupHost : undefined}
            overlayInnerStyle={PANEL_INNER_STYLE}
        >
            <Button
                ref={buttonRef}
                kind='iconTextButton'
                variant='secondary'
                size='small'
                iconBefore='columns'
                text={labels.view}
                className='table-column-view-button'
                isDisabled={view.loading}
                aria-haspopup='dialog'
                aria-expanded={view.open}
            />
        </Popover>
    );
};
