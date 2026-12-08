import { useState } from 'react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { ConfigProvider as AntdConfigProvider } from 'antd';
import type { ColumnType } from 'antd/es/table';

import { TableV2, Result, ResultVariants, buildTableV2WithDataId, ColumnViewButton, useColumnView, type TableV2Column } from '@components';
import { ellipsisScrollX, getLeafColumns } from '@components/TableV2/columns';
import { tablePrefixCls as p } from '@styles/TableV2/StyledTableV2';

type User = {
    key: string;
    name: string;
    age: number;
    address: string;
};
const dataSource: User[] = [
    {
        key: '1',
        name: 'Mike',
        age: 32,
        address: '10 Downing Street',
    },
    {
        key: '2',
        name: 'John',
        age: 42,
        address: '10 Downing Street',
    },
];

const columns = [
    {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        sorter: (a: User, b: User) => a.name.length - b.name.length,
    },
    {
        title: 'Age',
        dataIndex: 'age',
        key: 'age',
    },
    {
        title: 'Address',
        dataIndex: 'address',
        key: 'address',
    },
];

describe('<TableV2>', () => {
    beforeAll(() => {
        const { getComputedStyle } = window;
        window.getComputedStyle = (elt) => getComputedStyle(elt);
    });

    it('Should render table component', () => {
        render(<TableV2 dataSource={dataSource} columns={columns} />);
        expect(screen.getByTestId('table')).toBeTruthy();
    });
    it('Should render loading component', () => {
        render(<TableV2 dataSource={dataSource} columns={columns} isLoading />);
        expect(screen.getByTestId('table-loading')).toBeTruthy();
    });
    it('Should render loading component', () => {
        render(
            <TableV2 dataSource={dataSource} columns={columns} showError errorContent={<Result variant={ResultVariants.ERROR} title='Error table' info='Test info table error' />} />
        );
        expect(screen.getByTestId('table-error')).toBeTruthy();
        expect(screen.getByText('Error table')).toBeTruthy();
        expect(screen.getByText('Test info table error')).toBeTruthy();
    });
    // Apps restyle the old Table through `styled(Table)` and `.ant-table…` rules; none of that may reach this one.
    it('keeps app styles out: no antd table classes, and className and style are not applied', () => {
        const appStyling = { className: 'app-override', style: { color: 'red' } } as object;
        const { container } = render(<TableV2 dataSource={dataSource} columns={columns} {...appStyling} />);
        expect(container.querySelector('[class*="ant-table"]')).toBeNull();
        expect(container.querySelector('.app-override')).toBeNull();
        expect(container.querySelector('[style*="red"]')).toBeNull();
    });

    it('Should toggle the expand chevron', () => {
        render(
            <TableV2
                dataSource={dataSource.map((row) => ({ ...row, expandable: true }))}
                columns={columns}
                expandable={{ expandedRowRender: (row) => <p>Details of {row.name}</p> }}
                isPaginated={false}
            />
        );
        const [button] = within(screen.getByTestId('table').querySelector('tbody') as HTMLElement).getAllByRole('button', { name: 'Expand row' });
        fireEvent.click(button);
        expect(button.getAttribute('aria-label')).toBe('Collapse row');
        expect(screen.getByText('Details of Mike')).toBeTruthy();
    });

    const rowLabels = (root: HTMLElement) =>
        Array.from(root.querySelectorAll(`.${p}-tbody .ant-checkbox-input`), (box) => box.getAttribute('aria-label'));

    it('drops the card but keeps the footer with showCard={false}', () => {
        const { rerender } = render(<TableV2 dataSource={dataSource} columns={columns} />);
        expect(screen.getByTestId('table').querySelector('.table-card')).not.toBeNull();
        rerender(<TableV2 dataSource={dataSource} columns={columns} showCard={false} />);
        expect(screen.getByTestId('table').querySelector('.table-card')).toBeNull();
        expect(screen.getByTestId('table').querySelector('.table-footer')).not.toBeNull();
    });

    it("leaves the caller's expandable and rowSelection objects untouched", () => {
        const expandable = { expandedRowRender: (row: User) => <p>{row.name}</p> };
        const rowSelection = { hideSelectAll: true };
        render(<TableV2 dataSource={dataSource} columns={columns} expandable={expandable} rowSelection={rowSelection} />);
        expect(Object.keys(expandable)).toEqual(['expandedRowRender']);
        expect(Object.keys(rowSelection)).toEqual(['hideSelectAll']);
    });

    it('labels only its own checkboxes when two tables share a page', () => {
        render(
            <>
                <TableV2 dataSource={dataSource} columns={columns} rowSelection={{}} rowsCanBeSelectAriaLabel='Select user' isPaginated={false} />
                <TableV2 dataSource={dataSource} columns={columns} rowSelection={{}} rowsCanBeSelectAriaLabel='Select address' isPaginated={false} />
            </>
        );
        const [first, second] = screen.getAllByTestId('table');
        expect(rowLabels(first)).toEqual(['Select user', 'Select user']);
        expect(rowLabels(second)).toEqual(['Select address', 'Select address']);
    });

    it('labels the checkboxes of rows that arrive after the first render', () => {
        const props = { columns, rowSelection: {}, rowsCanBeSelectAriaLabel: 'Select user', isPaginated: false };
        const { rerender } = render(<TableV2 dataSource={dataSource.slice(0, 1)} {...props} />);
        rerender(<TableV2 dataSource={dataSource} {...props} />);
        expect(rowLabels(screen.getByTestId('table'))).toEqual(['Select user', 'Select user']);
    });

    it('keys leaf columns the way antd keys filters: key, then dataIndex, then position', () => {
        const keys = getLeafColumns<User>([
            { title: 'A', key: 'a', dataIndex: 'name' },
            { title: 'B', dataIndex: ['address', 'city'] },
            { title: 'Group', children: [{ title: 'C' }, { title: 'D', dataIndex: 'age' }] },
        ]).map(({ key }) => key);
        expect(keys).toEqual(['a', 'address.city', '2-0', 'age']);
    });

    it('takes info as plain text only', () => {
        // @ts-expect-error A tooltip can't hold links or buttons, and the text also names the info button.
        const column: TableV2Column<User> = { title: 'Age', dataIndex: 'age', info: <a href='/help'>Help</a> };
        expect(column.title).toBe('Age');
    });

    it('shows the info content in a tooltip when its icon gets focus', async () => {
        render(<TableV2 dataSource={dataSource} columns={[{ title: 'Age', dataIndex: 'age', info: 'Age in years' }]} isPaginated={false} />);
        fireEvent.focus(screen.getByRole('button', { name: 'Age in years' }));
        expect((await screen.findByRole('tooltip')).textContent).toBe('Age in years');
    });

    // The table's popup layer hides the sort tooltip while an info icon is hovered, so it must render there.
    it('renders the sort tooltip in the table popup layer, where the info hover can hide it', async () => {
        render(<TableV2 dataSource={dataSource} columns={[{ title: 'Age', dataIndex: 'age', info: 'Age in years', sorter: (a: User, b: User) => a.age - b.age }]} isPaginated={false} />);
        fireEvent.mouseEnter(document.querySelector(`.${p}-column-sorters`)!);
        // hidden: jsdom can keep an earlier test's :hover, which trips the hide rule.
        const sortTip = await screen.findByRole('tooltip', { hidden: true });
        expect(sortTip.textContent).toBe('Click to sort ascending');
        expect(sortTip.closest('.table-popups')).not.toBeNull();
    });

    it('shows the ONE UI sort icon, marked with the current order, unless the app sets sortIcon', () => {
        const { container } = render(
            <TableV2
                dataSource={dataSource}
                columns={[
                    { title: 'Age', dataIndex: 'age', key: 'age', sorter: (a: User, b: User) => a.age - b.age },
                    { title: 'Name', dataIndex: 'name', key: 'name', sorter: true, sortIcon: () => <i data-testid='own-sort' /> },
                ]}
                isPaginated={false}
            />
        );
        const icon = () => container.querySelector('.table-sort-icon')!;
        expect(container.querySelectorAll('.table-sort-icon')).toHaveLength(1);
        expect(container.querySelector(`.${p}-column-sorter`)).toBeNull();
        expect(icon().getAttribute('data-order')).toBeNull();
        fireEvent.click(screen.getByText('Age'));
        expect(icon().getAttribute('data-order')).toBe('ascend');
        fireEvent.click(screen.getByText('Age'));
        expect(icon().getAttribute('data-order')).toBe('descend');
        expect(screen.getByTestId('own-sort')).toBeTruthy();
    });

    it('does not sort when the info icon is clicked', () => {
        const onChange = vi.fn();
        render(
            <TableV2
                dataSource={dataSource}
                columns={[{ title: 'Age', dataIndex: 'age', info: 'Age in years', sorter: (a: User, b: User) => a.age - b.age }]}
                onChange={onChange}
                isPaginated={false}
            />
        );
        fireEvent.click(screen.getByRole('button', { name: 'Age in years' }));
        expect(onChange).not.toHaveBeenCalled();
    });

    it('does not sort when Enter is pressed on the info icon', () => {
        const onChange = vi.fn();
        render(
            <TableV2
                dataSource={dataSource}
                columns={[{ title: 'Age', dataIndex: 'age', info: 'Age in years', sorter: (a: User, b: User) => a.age - b.age }]}
                onChange={onChange}
                isPaginated={false}
            />
        );
        fireEvent.keyDown(screen.getByRole('button', { name: 'Age in years' }), { key: 'Enter', keyCode: 13 });
        expect(onChange).not.toHaveBeenCalled();
    });

    const searchColumns: TableV2Column<User>[] = [{ title: 'Name', dataIndex: 'name', key: 'name', search: { placeholder: 'Search name' } }];
    const openFilter = () => fireEvent.click(screen.getByRole('button', { name: 'Filter menu' }));
    const typeSearch = (text: string) => fireEvent.change(screen.getByPlaceholderText('Search name'), { target: { value: text } });
    const filterCall = (filters: object) => [{}, filters, expect.anything(), expect.objectContaining({ action: 'filter' })];

    it('filters by the typed search text and reports it through onChange', () => {
        const onChange = vi.fn();
        render(<TableV2 dataSource={dataSource} columns={searchColumns} onChange={onChange} isPaginated={false} />);
        openFilter();
        typeSearch('Mik');
        fireEvent.click(screen.getByRole('button', { name: 'OK' }));
        expect(onChange).toHaveBeenLastCalledWith(...filterCall({ name: ['Mik'] }));
    });

    it('clears the search with Reset or with an empty confirm', () => {
        const onChange = vi.fn();
        render(<TableV2 dataSource={dataSource} columns={searchColumns} onChange={onChange} isPaginated={false} />);
        openFilter();
        typeSearch('Mik');
        fireEvent.click(screen.getByRole('button', { name: 'OK' }));
        openFilter();
        fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
        expect(onChange).toHaveBeenLastCalledWith(...filterCall({ name: null }));
        openFilter();
        typeSearch('Jo');
        fireEvent.click(screen.getByRole('button', { name: 'OK' }));
        openFilter();
        typeSearch('');
        fireEvent.click(screen.getByRole('button', { name: 'OK' }));
        expect(onChange).toHaveBeenLastCalledWith(...filterCall({ name: null }));
    });

    it('gives filter columns the Dexma icon unless the app sets filterIcon', () => {
        render(
            <TableV2
                dataSource={dataSource}
                isPaginated={false}
                columns={[
                    { title: 'Age', dataIndex: 'age', key: 'age', filters: [{ text: '32', value: 32 }] },
                    { title: 'Address', dataIndex: 'address', key: 'address', filters: [{ text: 'Downing', value: '10 Downing Street' }], filterIcon: <span data-testid='app-filter-icon' /> },
                ]}
            />
        );
        const [age, address] = Array.from(screen.getByTestId('table').querySelectorAll(`.${p}-filter-trigger`));
        expect(age.querySelector('svg[aria-label="Filter menu"]')).not.toBeNull();
        expect(age.querySelector('.anticon-filter')).toBeNull();
        expect(address.querySelector('[data-testid="app-filter-icon"]')).not.toBeNull();
    });

    describe('ellipsisScrollX', () => {
        const name = { title: 'Name', dataIndex: 'name', ellipsis: true };
        const age = { title: 'Age', dataIndex: 'age', width: 80 };
        const address = { title: 'Address', dataIndex: 'address' };
        const none = { hasSelection: false, hasExpandColumn: false };

        it('adds 60px per unsized column and 40px per selection or expand column', () => {
            expect(ellipsisScrollX([name, age, address], none)).toBe(200);
            expect(ellipsisScrollX([name, age, address], { hasSelection: true, hasExpandColumn: true })).toBe(280);
            expect(ellipsisScrollX([{ title: 'Person', children: [name, address] }, age], none)).toBe(200);
        });

        it("leaves scroll.x alone without truncation, with the app's scroll.x, a string width, or every width set", () => {
            expect(ellipsisScrollX([age, address], none)).toBeUndefined();
            expect(ellipsisScrollX([name, age, address], { ...none, scrollX: 900 })).toBeUndefined();
            expect(ellipsisScrollX([name, { ...address, width: '25%' }], none)).toBeUndefined();
            expect(ellipsisScrollX([{ ...name, width: 120 }, age], none)).toBeUndefined();
        });
    });

    it('truncates only the columns that set ellipsis', () => {
        render(<TableV2 dataSource={dataSource} columns={[{ title: 'Name', dataIndex: 'name', ellipsis: true }, { title: 'Address', dataIndex: 'address' }]} isPaginated={false} />);
        const [nameCell, addressCell] = Array.from(screen.getByTestId('table').querySelectorAll('tr[data-row-key="1"] > td'));
        expect(nameCell.classList.contains(`${p}-cell-ellipsis`)).toBe(true);
        expect(addressCell.classList.contains(`${p}-cell-ellipsis`)).toBe(false);
        // Cut-short text shows in a Tooltip, as TableCell's does, not in the browser's title.
        expect(nameCell.getAttribute('title')).toBeNull();
        expect(nameCell.querySelector('.table-cell-plain')?.textContent).toBe(nameCell.textContent);
    });

    it('sizes a truncating table to the 60px floor', () => {
        render(
            <TableV2
                dataSource={dataSource}
                rowSelection={{}}
                columns={[{ title: 'Name', dataIndex: 'name', ellipsis: true }, { title: 'Age', dataIndex: 'age', width: 80 }, { title: 'Address', dataIndex: 'address' }]}
                isPaginated={false}
            />
        );
        expect(screen.getByTestId('table').querySelector('table')?.style.width).toBe('240px');
    });

    describe('filter bar', () => {
        // These columns leave out `key` on purpose: they pin antd's own column keys (dataIndex, then position), which the
        // chips copy. The warning that asks apps for a `key` is expected here.
        const muteWarn = () => vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        let warn: ReturnType<typeof muteWarn>;
        beforeEach(() => {
            warn = muteWarn();
        });
        afterEach(() => warn.mockRestore());

        type Person = { key: string; name: string; city: string; age: number };
        const people: Person[] = [
            { key: '1', name: 'Ann', city: 'London', age: 32 },
            { key: '2', name: 'Bob', city: 'Madrid', age: 41 },
        ];
        const withCity = (extra: Partial<ColumnType<Person>> = {}): TableV2Column<Person>[] => [
            { title: 'Name', dataIndex: 'name' },
            {
                title: 'City',
                dataIndex: 'city',
                filters: [
                    { text: 'London town', value: 'London' },
                    { text: 'Madrid', value: 'Madrid' },
                ],
                onFilter: (value, row) => row.city === value,
                ...extra,
            },
        ];
        const bar = () => within(screen.getByTestId('table-filter-bar'));
        const removeLondon = () => fireEvent.click(screen.getByRole('button', { name: 'Remove City: London town' }));

        it('shows the summary and one chip per filtered column', () => {
            render(<TableV2 dataSource={people} columns={withCity({ filteredValue: ['London'] })} filterSummary='Showing 1 of 2 items' isPaginated={false} />);
            expect(bar().getByText('Showing 1 of 2 items')).toBeTruthy();
            expect(bar().getByText('City: London town')).toBeTruthy();
        });

        it('shows no bar while nothing is filtered', () => {
            render(<TableV2 dataSource={people} columns={withCity()} filterSummary='Showing 2 of 2 items' isPaginated={false} />);
            expect(screen.queryByTestId('table-filter-bar')).toBeNull();
        });

        it('asks the app to clear a controlled filter when its chip is removed', () => {
            const onChange = vi.fn();
            render(<TableV2 dataSource={people} columns={withCity({ filteredValue: ['London'] })} onChange={onChange} isPaginated={false} />);
            removeLondon();
            expect(onChange).toHaveBeenCalledWith({}, { city: null }, {}, { action: 'filter', currentDataSource: people });
        });

        it('clears an uncontrolled filter when its chip is removed', () => {
            const onChange = vi.fn();
            render(<TableV2 dataSource={people} columns={withCity({ defaultFilteredValue: ['London'] })} onChange={onChange} isPaginated={false} />);
            expect(screen.queryByText('Bob')).toBeNull();
            removeLondon();
            expect(screen.getByText('Bob')).toBeTruthy();
            expect(screen.queryByTestId('table-filter-bar')).toBeNull();
            expect(onChange).toHaveBeenCalledWith({}, { city: null }, {}, { action: 'filter', currentDataSource: people });
        });

        it('reports the rows the remaining filters keep as currentDataSource', () => {
            const onChange = vi.fn();
            render(
                <TableV2
                    dataSource={people}
                    onChange={onChange}
                    isPaginated={false}
                    columns={[
                        ...withCity({ defaultFilteredValue: ['London'] }),
                        { title: 'Age', dataIndex: 'age', filters: [{ text: 'Forty-one', value: 41 }], onFilter: (value, row) => row.age === value, defaultFilteredValue: [41] },
                    ]}
                />
            );
            removeLondon();
            expect(onChange).toHaveBeenLastCalledWith({}, { city: null, age: [41] }, {}, { action: 'filter', currentDataSource: [people[1]] });
        });

        it('reports the current sort when a chip is removed', () => {
            const onChange = vi.fn();
            render(
                <TableV2
                    dataSource={people}
                    onChange={onChange}
                    isPaginated={false}
                    columns={[{ title: 'Name', dataIndex: 'name', key: 'name', sorter: true, sortOrder: 'descend' }, ...withCity({ filteredValue: ['London'] }).slice(1)]}
                />
            );
            removeLondon();
            expect(onChange).toHaveBeenCalledWith({}, { city: null }, expect.objectContaining({ columnKey: 'name', field: 'name', order: 'descend' }), expect.objectContaining({ action: 'filter' }));
        });

        it('keeps filters and sort through the error view', () => {
            const sortable: TableV2Column<Person>[] = [{ title: 'Name', dataIndex: 'name', key: 'name', sorter: (a, b) => a.name.localeCompare(b.name) }, withCity()[1]];
            const props = { dataSource: people, columns: sortable, isPaginated: false };
            const { rerender } = render(<TableV2 {...props} />);
            fireEvent.click(screen.getByRole('columnheader', { name: /Name/ }));
            fireEvent.click(screen.getByRole('button', { name: 'Filter menu' }));
            fireEvent.click(screen.getByText('London town'));
            fireEvent.click(screen.getByRole('button', { name: 'OK' }));
            rerender(<TableV2 {...props} showError errorContent='Oops' />);
            rerender(<TableV2 {...props} />);
            expect(screen.getByRole('columnheader', { name: /Name/ }).getAttribute('aria-sort')).toBe('ascending');
            expect(bar().getByText('City: London town')).toBeTruthy();
        });

        it('keeps the sort arrow and filter chip through a load without the app passing them back', () => {
            const sortable: TableV2Column<Person>[] = [{ title: 'Name', dataIndex: 'name', key: 'name', sorter: (a, b) => a.name.localeCompare(b.name) }, withCity()[1]];
            const props = { dataSource: people, columns: sortable, isPaginated: false };
            const { rerender } = render(<TableV2 {...props} />);
            fireEvent.click(screen.getByRole('columnheader', { name: /Name/ }));
            fireEvent.click(screen.getByRole('button', { name: 'Filter menu' }));
            fireEvent.click(screen.getByText('London town'));
            fireEvent.click(screen.getByRole('button', { name: 'OK' }));
            rerender(<TableV2 {...props} isLoading />);
            rerender(<TableV2 {...props} />);
            expect(screen.getByRole('columnheader', { name: /Name/ }).getAttribute('aria-sort')).toBe('ascending');
            expect(bar().getByText('City: London town')).toBeTruthy();
        });

        it('applies a default filter to a column that arrives after the first render', () => {
            const { rerender } = render(<TableV2 dataSource={people} columns={withCity().slice(0, 1)} isPaginated={false} />);
            rerender(<TableV2 dataSource={people} columns={withCity({ defaultFilteredValue: ['London'] })} isPaginated={false} />);
            expect(bar().getByText('City: London town')).toBeTruthy();
            expect(screen.queryByText('Bob')).toBeNull();
        });

        it('turns a confirmed search into a chip', () => {
            render(<TableV2 dataSource={people} columns={[{ title: 'Name', dataIndex: 'name', search: { placeholder: 'Search name' } }]} isPaginated={false} />);
            fireEvent.click(screen.getByRole('button', { name: 'Filter menu' }));
            fireEvent.change(screen.getByPlaceholderText('Search name'), { target: { value: 'An' } });
            fireEvent.click(screen.getByRole('button', { name: 'OK' }));
            expect(bar().getByText('Name: An')).toBeTruthy();
        });

        it('names a numeric value picked in the dropdown by its filters text', () => {
            render(<TableV2 dataSource={people} columns={[{ title: 'Age', dataIndex: 'age', filters: [{ text: 'Thirty-two', value: 32 }] }]} isPaginated={false} />);
            fireEvent.click(screen.getByRole('button', { name: 'Filter menu' }));
            fireEvent.click(screen.getByText('Thirty-two'));
            fireEvent.click(screen.getByRole('button', { name: 'OK' }));
            expect(bar().getByText('Age: Thirty-two')).toBeTruthy();
        });

        it('finds a filtered column inside a group and clears it by its antd key', () => {
            const onChange = vi.fn();
            render(<TableV2 dataSource={people} columns={[{ title: 'Person', children: withCity({ filteredValue: ['London'] }) }]} onChange={onChange} isPaginated={false} />);
            removeLondon();
            expect(onChange).toHaveBeenCalledWith({}, { city: null }, {}, expect.objectContaining({ action: 'filter' }));
        });

        it('shows only the values when the title is not text, and filterLabel when given', () => {
            render(
                <TableV2
                    dataSource={people}
                    isPaginated={false}
                    columns={[
                        { title: <b>City</b>, dataIndex: 'city', filters: [{ text: 'London town', value: 'London' }], filteredValue: ['London'] },
                        { title: 'Age', dataIndex: 'age', onFilter: () => true, filteredValue: [30, 40], filterLabel: (values) => `Age ${values.join('–')}` },
                    ]}
                />
            );
            expect(bar().getByText('London town')).toBeTruthy();
            expect(bar().getByText('Age 30–40')).toBeTruthy();
        });
    });

    describe('collapse-all and the arrow column', () => {
        type Category = { key: string; name: string; children?: Category[] };
        const tree: Category[] = [
            { key: '1', name: 'Electricity', children: [{ key: '1-1', name: 'Consumption', children: [{ key: '1-1-1', name: 'HVAC' }] }] },
            { key: '2', name: 'Gas' },
        ];
        const categoryColumn = { title: 'Category', dataIndex: 'name' };
        const collapseAll = () => screen.getByRole('button', { name: 'Collapse all rows' }) as HTMLButtonElement;
        const rowByKey = (key: string) => screen.getByTestId('table').querySelector(`tr[data-row-key="${key}"]`) as HTMLElement;

        it('closes every level of a tree, and is disabled while no row is open', () => {
            render(<TableV2 dataSource={tree} columns={[categoryColumn]} expandable={{ defaultExpandAllRows: true }} isPaginated={false} />);
            expect(screen.getByText('HVAC')).toBeTruthy();
            fireEvent.click(collapseAll());
            expect(screen.queryByText('Consumption')).toBeNull();
            expect(collapseAll().disabled).toBe(true);
            expect(screen.queryByRole('button', { name: 'Expand all rows' })).toBeNull();
        });

        it('sits in the arrow column header with detail rows and closes the open ones', () => {
            const rows = [{ ...dataSource[0], expandable: true }, dataSource[1]];
            render(<TableV2 dataSource={rows} columns={columns} expandable={{ expandedRowRender: (record) => <p>Details of {record.name}</p> }} isPaginated={false} />);
            expect(collapseAll().closest('th')?.classList.contains(`${p}-row-expand-icon-cell`)).toBe(true);
            fireEvent.click(within(rowByKey('1')).getByRole('button', { name: 'Expand row' }));
            expect(screen.getByText('Details of Mike')).toBeTruthy();
            fireEvent.click(collapseAll());
            // antd keeps a closed detail row in the DOM, hidden.
            expect((screen.getByText('Details of Mike').closest('tr') as HTMLElement).style.display).toBe('none');
        });

        it('gives a tree its own arrow column before the checkboxes, and indents the first column by level', () => {
            render(<TableV2 dataSource={tree} columns={[categoryColumn]} rowSelection={{}} expandable={{ defaultExpandAllRows: true }} isPaginated={false} />);
            const headers = Array.from(screen.getByTestId('table').querySelectorAll(`.${p}-thead th`));
            expect(headers[0].classList.contains(`${p}-row-expand-icon-cell`)).toBe(true);
            expect(headers[0].contains(collapseAll())).toBe(true);
            expect(headers[1].classList.contains(`${p}-selection-column`)).toBe(true);
            expect(headers[2].textContent).toBe('Category');
            const cells = (key: string) => rowByKey(key).querySelectorAll('td');
            expect(within(cells('1-1')[0] as HTMLElement).getByRole('button', { name: 'Collapse row' })).toBeTruthy();
            expect([cells('1')[2], cells('1-1')[2], cells('1-1-1')[2]].map((cell) => (cell as HTMLElement).style.paddingInlineStart)).toEqual(['16px', '31px', '46px']);
        });

        it('hands the keys to the app when it controls expandedRowKeys', () => {
            const onExpandedRowsChange = vi.fn();
            render(<TableV2 dataSource={tree} columns={[categoryColumn]} expandable={{ expandedRowKeys: ['1', '1-1'], onExpandedRowsChange }} isPaginated={false} />);
            fireEvent.click(collapseAll());
            expect(onExpandedRowsChange).toHaveBeenCalledWith([]);
            expect(screen.getByText('Consumption')).toBeTruthy();
        });

        it('adds no expand placeholder or indent to tables without expandable rows', () => {
            render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} />);
            const firstCell = screen.getByTestId('table').querySelector('tr[data-row-key="1"] > td');
            expect(firstCell?.querySelector(`.table-expand-placeholder, .${p}-row-indent`)).toBeNull();
        });

        it('gives rows that pass rowExpandable their own arrow', () => {
            render(
                <TableV2
                    dataSource={dataSource}
                    columns={columns}
                    expandable={{ expandedRowRender: (row) => <p>Details of {row.name}</p>, rowExpandable: (row) => row.name === 'John' }}
                    isPaginated={false}
                />
            );
            const johnRow = screen.getByTestId('table').querySelector('tr[data-row-key="2"]') as HTMLElement;
            fireEvent.click(within(johnRow).getByRole('button', { name: 'Expand row' }));
            expect(screen.getByText('Details of John')).toBeTruthy();
            expect(within(screen.getByTestId('table').querySelector('tr[data-row-key="1"]') as HTMLElement).queryByRole('button')).toBeNull();
        });

        it('stays out when the app sets expandable.columnTitle', () => {
            render(<TableV2 dataSource={tree} columns={[categoryColumn]} expandable={{ columnTitle: 'Open' }} isPaginated={false} />);
            expect(screen.queryByRole('button', { name: 'Collapse all rows' })).toBeNull();
            expect(screen.getByText('Open')).toBeTruthy();
        });

        it('names the row arrows', () => {
            render(
                <TableV2
                    dataSource={dataSource.map((row) => ({ ...row, expandable: true }))}
                    columns={columns}
                    expandable={{ expandedRowRender: (row) => <p>Details of {row.name}</p> }}
                    isPaginated={false}
                />
            );
            fireEvent.click(screen.getAllByRole('button', { name: 'Expand row' })[0]);
            expect(screen.getByRole('button', { name: 'Collapse row' })).toBeTruthy();
        });

        it('applies defaultExpandAllRows once loading finishes', () => {
            const expandable = { defaultExpandAllRows: true };
            const { rerender } = render(<TableV2 dataSource={[] as Category[]} columns={[categoryColumn]} expandable={expandable} isLoading isPaginated={false} />);
            rerender(<TableV2 dataSource={tree} columns={[categoryColumn]} expandable={expandable} isPaginated={false} />);
            expect(screen.getByText('HVAC')).toBeTruthy();
        });

        const nextPage: Category[] = [{ key: '2', name: 'Gas', children: [{ key: '2-1', name: 'Boilers' }] }];

        it('opens the rows of a later load when defaultExpandAllRows is set', () => {
            const props = { columns: [categoryColumn], expandable: { defaultExpandAllRows: true }, isPaginated: false };
            const { rerender } = render(<TableV2 {...props} dataSource={tree} />);
            rerender(<TableV2 {...props} dataSource={tree} isLoading />);
            rerender(<TableV2 {...props} dataSource={nextPage} />);
            expect(screen.getByText('Boilers')).toBeTruthy();
        });

        it('keeps a row the user closed closed when it comes back in a later load', () => {
            const props = { columns: [categoryColumn], expandable: { defaultExpandAllRows: true }, isPaginated: false };
            const { rerender } = render(<TableV2 {...props} dataSource={tree} />);
            fireEvent.click(within(rowByKey('1')).getByRole('button', { name: 'Collapse row' }));
            rerender(<TableV2 {...props} dataSource={tree} isLoading />);
            rerender(<TableV2 {...props} dataSource={tree.map((row) => ({ ...row }))} />);
            expect(screen.queryByText('Consumption')).toBeNull();
        });
    });

    describe('state, keyboard and popups', () => {
        type Category = { key: string; name: string; children?: Category[]; subRows?: Category[] };
        const tree: Category[] = [{ key: '1', name: 'Electricity', children: [{ key: '1-1', name: 'Consumption' }] }];
        const categoryColumn = { title: 'Category', dataIndex: 'name', key: 'name' };
        const pager = { dataSource, columns, totalRegisters: 50, pageSize: 10 };
        const activePage = () => document.querySelector('.ant-pagination-item-active')?.getAttribute('title');
        const searchColumn = { title: 'Name', dataIndex: 'name', key: 'name', search: { placeholder: 'Search name' } };

        it('moves the footer to the page the app sets after the first render', () => {
            const { rerender } = render(<TableV2 {...pager} currentPage={3} />);
            rerender(<TableV2 {...pager} currentPage={1} />);
            expect(activePage()).toBe('1');
        });

        it('keeps a page size picked in the footer when the app does not update pageSize', () => {
            const { container } = render(<TableV2 {...pager} showSizeChanger pageSizeOptions={['10', '25']} />);
            fireEvent.mouseDown(container.querySelector('.ant-select-selector')!);
            fireEvent.click(screen.getByTitle('25 / page'));
            expect(container.querySelectorAll('.ant-pagination-item')).toHaveLength(2);
        });

        it('stays on screen, dimmed and locked, while a later load runs', async () => {
            const { rerender } = render(<TableV2 {...pager} />);
            rerender(<TableV2 {...pager} isLoading />);
            expect(screen.queryByTestId('table-loading')).toBeNull();
            expect(screen.getAllByRole('columnheader').length).toBeGreaterThan(0);
            const card = screen.getByTestId('table').querySelector('.table-card')!;
            expect(card.hasAttribute('inert')).toBe(true);
            expect(card.getAttribute('aria-busy')).toBe('true');
            // antd's Spin turns on through a debounced timer.
            await waitFor(() => expect(document.querySelector('.ant-spin-spinning')).toBeTruthy());
        });

        it('unlocks when the load finishes', () => {
            const { rerender } = render(<TableV2 {...pager} />);
            rerender(<TableV2 {...pager} isLoading />);
            rerender(<TableV2 {...pager} />);
            const card = screen.getByTestId('table').querySelector('.table-card')!;
            expect(card.hasAttribute('inert')).toBe(false);
            expect(card.hasAttribute('aria-busy')).toBe(false);
        });

        it('keeps the last rows while the app clears dataSource during a load', () => {
            const { rerender } = render(<TableV2 {...pager} />);
            rerender(<TableV2 {...pager} dataSource={undefined} isLoading />);
            expect(screen.getByText(dataSource[0].name)).toBeTruthy();
            rerender(<TableV2 {...pager} dataSource={[]} isLoading />);
            expect(screen.getByText(dataSource[0].name)).toBeTruthy();
        });

        it('shows the skeleton when a later load comes without columns', () => {
            const { rerender } = render(<TableV2 {...pager} />);
            rerender(<TableV2 {...pager} columns={undefined} isLoading />);
            expect(screen.getByTestId('table-loading')).toBeTruthy();
        });

        it('shows the skeleton, not the old rows, when a load brings other columns', () => {
            type Reading = { key: string; meter: { name: string } };
            const readingColumns: TableV2Column<Reading>[] = [{ title: 'Meter', key: 'meter', render: (_, row) => row.meter.name }];
            const { rerender } = render(<TableV2 {...pager} />);
            rerender(<TableV2 columns={readingColumns} dataSource={undefined} totalRegisters={50} isLoading />);
            expect(screen.getByTestId('table-loading')).toBeTruthy();
        });

        it('shows the skeleton for a first load that starts after an empty render', () => {
            const { rerender } = render(<TableV2 {...pager} dataSource={[]} />);
            rerender(<TableV2 {...pager} dataSource={[]} isLoading />);
            expect(screen.getByTestId('table-loading')).toBeTruthy();
        });

        it('stays on screen through a load after a first load that found no rows', () => {
            const { rerender } = render(<TableV2 {...pager} dataSource={undefined} isLoading />);
            rerender(<TableV2 {...pager} dataSource={[]} />);
            rerender(<TableV2 {...pager} dataSource={[]} isLoading />);
            expect(screen.queryByTestId('table-loading')).toBeNull();
        });

        it('keeps the page count while the app clears totalRegisters during a load', () => {
            const { rerender } = render(<TableV2 {...pager} />);
            rerender(<TableV2 {...pager} dataSource={undefined} totalRegisters={undefined} isLoading />);
            expect(screen.getByTitle('5')).toBeTruthy();
        });

        it("keeps the app's own antd loading prop", async () => {
            render(<TableV2 {...pager} loading />);
            // antd's Spin turns on through a debounced timer.
            await waitFor(() => expect(document.querySelector('.ant-spin-spinning')).toBeTruthy());
        });

        it('puts the focus back where the user was when a load ends', () => {
            const { rerender } = render(<TableV2 {...pager} />);
            const header = screen.getByRole('columnheader', { name: /Name/ });
            header.focus();
            rerender(<TableV2 {...pager} isLoading />);
            header.blur(); // a browser drops the focus to <body> as `inert` lands; jsdom has no `inert`
            rerender(<TableV2 {...pager} />);
            expect(document.activeElement).toBe(header);
        });

        it('shows the footer total from showTotal', () => {
            render(<TableV2 {...pager} showTotal={(total) => `Total ${total} items`} />);
            expect(screen.getByText('Total 50 items')).toBeTruthy();
        });

        it('opens a filter from the keyboard without sorting the column', () => {
            const onChange = vi.fn();
            render(<TableV2 dataSource={dataSource} columns={[{ ...searchColumn, sorter: (a: User, b: User) => a.age - b.age }]} onChange={onChange} isPaginated={false} />);
            const trigger = screen.getByRole('button', { name: 'Filter menu' });
            expect(trigger.tabIndex).toBe(0);
            fireEvent.keyDown(trigger, { key: 'Enter', keyCode: 13 });
            expect(screen.getByPlaceholderText('Search name')).toBeTruthy();
            expect(onChange).not.toHaveBeenCalled();
        });

        it('focuses the search box when its dropdown opens', async () => {
            render(<TableV2 dataSource={dataSource} columns={[searchColumn]} isPaginated={false} />);
            fireEvent.click(screen.getByRole('button', { name: 'Filter menu' }));
            await waitFor(() => expect(document.activeElement).toBe(screen.getByPlaceholderText('Search name')));
        });

        it('treats a search of only spaces as no search', () => {
            render(<TableV2 dataSource={dataSource} columns={[searchColumn]} isPaginated={false} />);
            fireEvent.click(screen.getByRole('button', { name: 'Filter menu' }));
            fireEvent.change(screen.getByPlaceholderText('Search name'), { target: { value: '   ' } });
            fireEvent.click(screen.getByRole('button', { name: 'OK' }));
            expect(screen.queryByTestId('table-filter-bar')).toBeNull();
        });

        it('keeps its state when a parent calls buildTableV2WithDataId while rendering', () => {
            const Parent = () => {
                const [renders, setRenders] = useState(0);
                const TableWithDataId = buildTableV2WithDataId<Category>();
                return (
                    <>
                        <button type='button' onClick={() => setRenders(renders + 1)}>
                            Re-render
                        </button>
                        <TableWithDataId dataSource={tree} columns={[categoryColumn]} isPaginated={false} />
                    </>
                );
            };
            render(<Parent />);
            fireEvent.click(screen.getByRole('button', { name: 'Expand row' }));
            fireEvent.click(screen.getByRole('button', { name: 'Re-render' }));
            expect(screen.getByText('Consumption')).toBeTruthy();
        });

        const popupSlot = () => document.body.appendChild(document.createElement('div'));
        const inTableLayerOf = (slot: HTMLElement) => screen.getByPlaceholderText('Search name').closest('.table-popups')?.parentElement === slot;

        it("renders filter dropdowns in the app's ConfigProvider popup container", () => {
            const slot = popupSlot();
            render(
                <AntdConfigProvider getPopupContainer={() => slot}>
                    <TableV2 dataSource={dataSource} columns={[searchColumn]} isPaginated={false} />
                </AntdConfigProvider>
            );
            fireEvent.click(screen.getByRole('button', { name: 'Filter menu' }));
            expect(inTableLayerOf(slot)).toBe(true);
        });

        it('renders filter dropdowns in the getPopupContainer the table is given', () => {
            const slot = popupSlot();
            render(<TableV2 dataSource={dataSource} columns={[searchColumn]} getPopupContainer={() => slot} isPaginated={false} />);
            fireEvent.click(screen.getByRole('button', { name: 'Filter menu' }));
            expect(inTableLayerOf(slot)).toBe(true);
        });

        it('hides the sort tooltip while the info icon is hovered', async () => {
            render(<TableV2 dataSource={dataSource} columns={[{ title: 'Age', dataIndex: 'age', info: 'Age in years', sorter: (a: User, b: User) => a.age - b.age }]} isPaginated={false} />);
            fireEvent.mouseEnter(document.querySelector(`.${p}-column-sorters`)!);
            await screen.findByRole('tooltip', { name: 'Click to sort ascending' });
            fireEvent.mouseEnter(screen.getByRole('button', { name: 'Age in years' }));
            expect(screen.queryByRole('tooltip', { name: 'Click to sort ascending' })).toBeNull();
        });

        it('gives the full chip text as its title, for chips cut short', () => {
            render(<TableV2 dataSource={dataSource} columns={[{ title: 'Name', dataIndex: 'name', key: 'name', filters: [{ text: 'Mike', value: 'Mike' }], filteredValue: ['Mike'] }]} isPaginated={false} />);
            expect(within(screen.getByTestId('table-filter-bar')).getByTitle('Name: Mike')).toBeTruthy();
        });

        it('translates its own labels and antd strings with lang', () => {
            render(<TableV2 lang='es' dataSource={tree} columns={[categoryColumn]} isPaginated={false} />);
            expect(screen.getByRole('button', { name: 'Colapsar todas las filas' })).toBeTruthy();
            expect(screen.getByRole('button', { name: 'Expandir fila' })).toBeTruthy();
        });

        it('translates the chip remove label with lang', () => {
            render(<TableV2 lang='de' dataSource={dataSource} columns={[{ title: 'Name', dataIndex: 'name', key: 'name', filters: [{ text: 'Mike', value: 'Mike' }], filteredValue: ['Mike'] }]} isPaginated={false} />);
            expect(screen.getByRole('button', { name: 'Name: Mike entfernen' })).toBeTruthy();
        });

        it('lets the aria-label props override the lang labels', () => {
            render(<TableV2 lang='es' collapseAllAriaLabel='Close everything' dataSource={tree} columns={[categoryColumn]} isPaginated={false} />);
            expect(screen.getByRole('button', { name: 'Close everything' })).toBeTruthy();
        });

        it('lets locale override the lang texts of the search dropdown, the View button and its panel', async () => {
            const locale = { filterConfirm: 'Buscar', view: 'Vista app', displayed: (shown: number, total: number) => `${shown} de ${total}`, dragToReorder: 'Arrastrar', resetDefault: 'Restablecer' };
            render(
                <TableV2
                    lang='es'
                    locale={locale}
                    dataSource={dataSource}
                    columns={[{ title: 'Name', dataIndex: 'name', key: 'name', search: { placeholder: 'Search' } }]}
                    isPaginated={false}
                    columnView={{ title: 'Users' }}
                />
            );
            fireEvent.click(screen.getByRole('button', { name: 'Vista app' }));
            const panel = within(await screen.findByRole('dialog', { name: 'Users' }));
            expect(panel.getByText('1 de 1')).toBeTruthy();
            expect(panel.getByText('Arrastrar')).toBeTruthy();
            expect(panel.getByRole('button', { name: 'Restablecer' })).toBeTruthy();
            fireEvent.click(document.querySelector(`.${p}-filter-trigger`)!);
            expect(await screen.findByRole('button', { name: 'Buscar' })).toBeTruthy();
        });

        it("keeps antd's empty picture under a text emptyText", () => {
            render(<TableV2 locale={{ emptyText: 'Nothing here' }} dataSource={[]} columns={columns} isPaginated={false} />);
            expect(screen.getByText('Nothing here').closest('.ant-empty')?.querySelector('svg')).toBeTruthy();
        });

        it('lets paginationLocale override the footer texts', () => {
            render(<TableV2 lang='es' paginationLocale={{ items_per_page: '/ página app' }} dataSource={dataSource} columns={columns} totalRegisters={100} showSizeChanger />);
            expect(screen.getByTitle('10 / página app')).toBeTruthy();
        });

        it('names the row arrows by their action, without a separate expanded state', () => {
            render(<TableV2 dataSource={tree} columns={[categoryColumn]} isPaginated={false} />);
            const arrow = screen.getByRole('button', { name: 'Expand row' });
            expect(arrow.hasAttribute('aria-expanded')).toBe(false);
            expect(screen.getByRole('button', { name: 'Collapse all rows' }).hasAttribute('aria-expanded')).toBe(false);
            fireEvent.click(arrow);
            expect(screen.getByRole('button', { name: 'Collapse row' })).toBeTruthy();
        });

        it('gives rows under a custom childrenColumnName their arrow', () => {
            render(<TableV2 dataSource={[{ key: '1', name: 'Gas', subRows: [{ key: '1-1', name: 'Boiler' }] }]} columns={[categoryColumn]} expandable={{ childrenColumnName: 'subRows' }} isPaginated={false} />);
            fireEvent.click(screen.getByRole('button', { name: 'Expand row' }));
            expect(screen.getByText('Boiler')).toBeTruthy();
        });

        it('gives no arrow to a row whose children list is empty', () => {
            render(<TableV2 dataSource={[{ key: '2', name: 'Gas', children: [] }, ...tree]} columns={[categoryColumn]} isPaginated={false} />);
            expect(screen.getAllByRole('button', { name: 'Expand row' })).toHaveLength(1);
        });

        it('closes rows keyed by a rowKey function with collapse-all', () => {
            const rows = [{ id: 'a', name: 'Electricity', children: [{ id: 'a-1', name: 'Consumption' }] }];
            render(<TableV2 rowKey={(row) => row.id} dataSource={rows} columns={[categoryColumn]} isPaginated={false} />);
            fireEvent.click(screen.getByRole('button', { name: 'Expand row' }));
            expect(screen.getByText('Consumption')).toBeTruthy();
            fireEvent.click(screen.getByRole('button', { name: 'Collapse all rows' }));
            expect(screen.queryByText('Consumption')).toBeNull();
        });

        it('marks the last detail row as the last one shown once it closes again', () => {
            const rows = dataSource.map((row) => ({ ...row, expandable: true }));
            render(<TableV2 dataSource={rows} columns={columns} expandable={{ expandedRowRender: (row) => <p>Details of {row.name}</p> }} isPaginated={false} />);
            const lastRow = () => screen.getByTestId('table').querySelector('tr[data-row-key="2"]')!;
            fireEvent.click(within(lastRow() as HTMLElement).getByRole('button', { name: 'Expand row' }));
            expect(lastRow().classList.contains('table-row-last-shown')).toBe(false);
            fireEvent.click(within(lastRow() as HTMLElement).getByRole('button', { name: 'Collapse row' }));
            expect(lastRow().classList.contains('table-row-last-shown')).toBe(true);
        });

        it("keeps the app's className on the first column of an isExpanded table", () => {
            render(<TableV2 isExpanded dataSource={dataSource} columns={[{ ...columns[0], className: 'app-first' }, ...columns.slice(1)]} isPaginated={false} />);
            const firstCell = screen.getByTestId('table').querySelector('tr[data-row-key="1"] > td')!;
            expect(firstCell.classList.contains('app-first')).toBe(true);
            expect(firstCell.classList.contains('expanded-first-column')).toBe(true);
        });

        it('gives each loading placeholder its own SVG ids', () => {
            render(
                <>
                    <TableV2 dataSource={dataSource} columns={columns} isLoading />
                    <TableV2 dataSource={dataSource} columns={columns} isLoading />
                </>
            );
            const ids = Array.from(document.querySelectorAll('[data-testid="table-loading"] [id]'), (node) => node.id);
            expect(new Set(ids).size).toBe(ids.length);
        });
    });

    describe('row selection, expand callbacks, pager and column keys', () => {
        const nestedTable = () => <TableV2 dataSource={dataSource} columns={columns} rowSelection={{}} rowsCanBeSelectAriaLabel='Select address' isPaginated={false} />;

        it("doesn't relabel the checkboxes of a table nested in an expanded row", () => {
            render(
                <TableV2
                    dataSource={[{ ...dataSource[0], expandable: true }]}
                    columns={columns}
                    rowSelection={{}}
                    rowsCanBeSelectAriaLabel='Select user'
                    expandable={{ defaultExpandAllRows: true, expandedRowRender: nestedTable }}
                    isPaginated={false}
                />
            );
            expect(screen.getAllByRole('checkbox', { name: 'Select address' })).toHaveLength(2);
            expect(screen.getAllByRole('checkbox', { name: 'Select user' })).toHaveLength(1);
        });

        it("keeps the app's getCheckboxProps while naming the row checkboxes", () => {
            render(
                <TableV2
                    dataSource={dataSource}
                    columns={columns}
                    rowSelection={{ getCheckboxProps: (row) => ({ disabled: row.name === 'John' }) }}
                    rowsCanBeSelectAriaLabel='Select user'
                    isPaginated={false}
                />
            );
            const [mike, john] = screen.getAllByRole('checkbox', { name: 'Select user' });
            expect([(mike as HTMLInputElement).disabled, (john as HTMLInputElement).disabled]).toEqual([false, true]);
        });

        it('names the select-all checkbox with selectAllRowsAriaLabel', () => {
            render(<TableV2 dataSource={dataSource} columns={columns} rowSelection={{}} selectAllRowsAriaLabel='Select every user' isPaginated={false} />);
            expect(screen.getByRole('checkbox', { name: 'Select every user' })).toBeTruthy();
        });

        it('tells onExpand about each row collapse-all closes, as a click on its arrow does', () => {
            const onExpand = vi.fn();
            const rows = dataSource.map((row) => ({ ...row, expandable: true }));
            render(<TableV2 dataSource={rows} columns={columns} expandable={{ expandedRowRender: (row) => <p>Details of {row.name}</p>, onExpand }} isPaginated={false} />);
            fireEvent.click(screen.getAllByRole('button', { name: 'Expand row' })[0]);
            onExpand.mockClear();
            fireEvent.click(screen.getByRole('button', { name: 'Collapse all rows' }));
            expect(onExpand.mock.calls).toEqual([[false, rows[0]]]);
        });

        it('keeps the footer as its only pager', () => {
            // @ts-expect-error The footer is the table's pager: use currentPage, pageSize and onPageChange.
            render(<TableV2 dataSource={dataSource} columns={columns} totalRegisters={20} pagination={{ pageSize: 1 }} />);
            expect(document.querySelectorAll('.ant-pagination')).toHaveLength(1);
        });

        it('warns once when a filterable column has no key, naming it', () => {
            const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
            const { rerender } = render(<TableV2 dataSource={dataSource} columns={[{ title: 'Name', dataIndex: 'name', search: {} }, { title: 'Age', dataIndex: 'age', key: 'age', filters: [] }]} isPaginated={false} />);
            rerender(<TableV2 dataSource={dataSource} columns={[{ title: 'Name', dataIndex: 'name', search: {} }, { title: 'Age', dataIndex: 'age', key: 'age', filters: [] }]} isPaginated={false} />);
            expect(warn).toHaveBeenCalledTimes(1);
            expect(warn.mock.calls[0][0]).toContain('Name');
            expect(warn.mock.calls[0][0]).not.toContain('Age');
            warn.mockRestore();
        });
    });

    describe('column view', () => {
        const openView = async () => {
            fireEvent.click(screen.getByRole('button', { name: 'View' }));
            return within(await screen.findByRole('dialog', { name: 'Users' }));
        };
        const headers = () => screen.getAllByRole('columnheader').map((th) => th.textContent);

        it('shows the View button only when columnView is set', () => {
            const { rerender } = render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} />);
            expect(screen.queryByRole('button', { name: 'View' })).toBeNull();
            rerender(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
            expect(screen.getByRole('button', { name: 'View' })).toBeTruthy();
        });

        it('lists the columns in table order, all ticked, with the count', async () => {
            render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
            const panel = await openView();
            expect(panel.getAllByRole('checkbox').map((box) => box.closest('label')?.textContent)).toEqual(['Name', 'Age', 'Address']);
            panel.getAllByRole('checkbox').forEach((box) => expect((box as HTMLInputElement).checked).toBe(true));
            expect(panel.getByText('3/3 displayed')).toBeTruthy();
            expect(panel.getByText('Drag to reorder')).toBeTruthy();
        });

        it('hides a column when unticked and shows it again when ticked', async () => {
            render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
            const panel = await openView();
            fireEvent.click(panel.getByRole('checkbox', { name: 'Age' }));
            expect(headers()).toEqual(['Name', 'Address']);
            expect(panel.getByText('2/3 displayed')).toBeTruthy();
            fireEvent.click(panel.getByRole('checkbox', { name: 'Age' }));
            expect(headers()).toEqual(['Name', 'Age', 'Address']);
        });

        it('disables the checkbox of the last visible column', async () => {
            render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
            const panel = await openView();
            fireEvent.click(panel.getByRole('checkbox', { name: 'Name' }));
            fireEvent.click(panel.getByRole('checkbox', { name: 'Age' }));
            expect((panel.getByRole('checkbox', { name: 'Address' }) as HTMLInputElement).disabled).toBe(true);
        });

        it('restores order and visibility with Reset default', async () => {
            render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
            const panel = await openView();
            fireEvent.click(panel.getByRole('checkbox', { name: 'Age' }));
            fireEvent.click(panel.getByRole('button', { name: 'Reset default' }));
            expect(headers()).toEqual(['Name', 'Age', 'Address']);
        });

        it('keeps the choice while the table reloads', async () => {
            const view = { title: 'Users' };
            const { rerender } = render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={view} />);
            fireEvent.click((await openView()).getByRole('checkbox', { name: 'Age' }));
            rerender(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={view} isLoading />);
            rerender(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={view} />);
            expect(headers()).toEqual(['Name', 'Address']);
        });

        it('keeps the choice when the app passes a new columns array', async () => {
            const { rerender } = render(<TableV2 dataSource={dataSource} columns={[...columns]} isPaginated={false} columnView={{ title: 'Users' }} />);
            fireEvent.click((await openView()).getByRole('checkbox', { name: 'Age' }));
            rerender(<TableV2 dataSource={dataSource} columns={[...columns]} isPaginated={false} columnView={{ title: 'Users' }} />);
            expect(headers()).toEqual(['Name', 'Address']);
        });

        it('forgets columns the app removes, and adds new ones at the end, shown', async () => {
            const { rerender } = render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
            const panel = await openView();
            fireEvent.click(panel.getByRole('checkbox', { name: 'Age' }));
            const email = { title: 'Email', dataIndex: 'email', key: 'email' };
            rerender(<TableV2 dataSource={dataSource} columns={[columns[0], columns[2], email]} isPaginated={false} columnView={{ title: 'Users' }} />);
            expect(headers()).toEqual(['Name', 'Address', 'Email']);
            expect(panel.getByText('3/3 displayed')).toBeTruthy();
        });

        it('lists a group column once and hides it as a whole', async () => {
            const grouped = [columns[0], { title: 'Details', key: 'details', children: [columns[1], columns[2]] }];
            render(<TableV2 dataSource={dataSource} columns={grouped} isPaginated={false} columnView={{ title: 'Users' }} />);
            const panel = await openView();
            expect(panel.getAllByRole('checkbox')).toHaveLength(2);
            fireEvent.click(panel.getByRole('checkbox', { name: 'Details' }));
            expect(headers()).toEqual(['Name']);
        });

        describe('and filters', () => {
            type Person = { key: string; name: string; city: string; age: number };
            const people: Person[] = [
                { key: '1', name: 'Ann', city: 'London', age: 32 },
                { key: '2', name: 'Bob', city: 'Madrid', age: 41 },
            ];
            const withCity = (extra: Partial<ColumnType<Person>> = {}): TableV2Column<Person>[] => [
                { title: 'Name', dataIndex: 'name' },
                {
                    title: 'City',
                    dataIndex: 'city',
                    key: 'city',
                    filters: [
                        { text: 'London town', value: 'London' },
                        { text: 'Madrid', value: 'Madrid' },
                    ],
                    onFilter: (value, row) => row.city === value,
                    ...extra,
                },
            ];

            it('clears the filter of a column it hides, and tells the app once', async () => {
                const onChange = vi.fn();
                render(<TableV2 dataSource={people} columns={withCity({ defaultFilteredValue: ['London'] })} onChange={onChange} isPaginated={false} columnView={{ title: 'Users' }} />);
                expect(screen.queryByText('Bob')).toBeNull();
                fireEvent.click((await openView()).getByRole('checkbox', { name: 'City' }));
                expect(screen.getByText('Bob')).toBeTruthy();
                expect(screen.queryByTestId('table-filter-bar')).toBeNull();
                expect(onChange).toHaveBeenCalledTimes(1);
                expect(onChange).toHaveBeenCalledWith({}, { city: null }, {}, { action: 'filter', currentDataSource: people });
            });

            it('keeps a hidden column cleared when shown again after another change', async () => {
                const sortable: TableV2Column<Person>[] = [{ title: 'Name', dataIndex: 'name', key: 'name', sorter: (a, b) => a.name.localeCompare(b.name) }, withCity({ defaultFilteredValue: ['London'] })[1]];
                render(<TableV2 dataSource={people} columns={sortable} isPaginated={false} columnView={{ title: 'Users' }} />);
                fireEvent.click((await openView()).getByRole('checkbox', { name: 'City' }));
                fireEvent.click(screen.getByRole('columnheader', { name: /Name/ })); // closes the panel: a click outside it
                fireEvent.click((await openView()).getByRole('checkbox', { name: 'City' }));
                expect(screen.queryByTestId('table-filter-bar')).toBeNull();
                expect(screen.getByText('Bob')).toBeTruthy();
            });

            it('clears a hidden filter from an app-placed View button while the table shows its error', async () => {
                const onChange = vi.fn();
                const cityColumns = withCity({ defaultFilteredValue: ['London'] });
                const Page = () => {
                    const view = useColumnView(cityColumns);
                    return (
                        <>
                            <ColumnViewButton view={view} title='Users' />
                            <TableV2 dataSource={people} columns={cityColumns} onChange={onChange} isPaginated={false} columnView={view} showError errorContent='Oops' />
                        </>
                    );
                };
                render(<Page />);
                fireEvent.click((await openView()).getByRole('checkbox', { name: 'City' }));
                expect(onChange).toHaveBeenCalledWith({}, { city: null }, {}, expect.objectContaining({ action: 'filter' }));
            });

            it('clears the sort of a column it hides, which stays cleared when shown again', async () => {
                const onChange = vi.fn();
                const byAge: TableV2Column<Person>[] = [
                    { title: 'Name', dataIndex: 'name', key: 'name' },
                    { title: 'Age', dataIndex: 'age', key: 'age', sorter: (a, b) => a.age - b.age, defaultSortOrder: 'descend' },
                ];
                const names = () => screen.getAllByText(/^(Ann|Bob)$/).map((cell) => cell.textContent);
                render(<TableV2 dataSource={people} columns={byAge} onChange={onChange} isPaginated={false} columnView={{ title: 'Users' }} />);
                expect(names()).toEqual(['Bob', 'Ann']);
                const panel = await openView();
                fireEvent.click(panel.getByRole('checkbox', { name: 'Age' }));
                expect(names()).toEqual(['Ann', 'Bob']);
                expect(onChange).toHaveBeenCalledTimes(1);
                expect(onChange).toHaveBeenCalledWith({}, {}, {}, { action: 'sort', currentDataSource: people });
                fireEvent.click(panel.getByRole('checkbox', { name: 'Age' }));
                expect(names()).toEqual(['Ann', 'Bob']);
                // Clicking the header still sorts: ascending, then descending.
                fireEvent.click(screen.getByRole('columnheader', { name: /Age/ }));
                fireEvent.click(screen.getByRole('columnheader', { name: /Age/ }));
                expect(names()).toEqual(['Bob', 'Ann']);
                expect(onChange).toHaveBeenLastCalledWith(expect.anything(), expect.anything(), expect.objectContaining({ columnKey: 'age', order: 'descend' }), expect.objectContaining({ action: 'sort' }));
            });

            it('clears the filter of a column keyed only by its position', async () => {
                const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
                const onChange = vi.fn();
                const byPosition = withCity({ key: undefined, dataIndex: undefined, render: (_, row) => row.city, defaultFilteredValue: ['London'] });
                render(<TableV2 dataSource={people} columns={byPosition} onChange={onChange} isPaginated={false} columnView={{ title: 'Users' }} />);
                const panel = await openView();
                fireEvent.click(panel.getByRole('checkbox', { name: 'City' }));
                fireEvent.click(panel.getByRole('checkbox', { name: 'City' }));
                expect(screen.getByText('Bob')).toBeTruthy();
                expect(onChange).toHaveBeenCalledWith({}, { 1: null }, {}, { action: 'filter', currentDataSource: people });
                warn.mockRestore();
            });

            it('shows a hidden column again unfiltered', async () => {
                render(<TableV2 dataSource={people} columns={withCity({ defaultFilteredValue: ['London'] })} isPaginated={false} columnView={{ title: 'Users' }} />);
                const panel = await openView();
                fireEvent.click(panel.getByRole('checkbox', { name: 'City' }));
                fireEvent.click(panel.getByRole('checkbox', { name: 'City' }));
                expect(screen.getByText('Bob')).toBeTruthy();
                expect(screen.queryByTestId('table-filter-bar')).toBeNull();
            });

            it('works from a View button the app places outside the table', async () => {
                const onChange = vi.fn();
                const cityColumns = withCity({ defaultFilteredValue: ['London'] });
                const Page = () => {
                    const view = useColumnView(cityColumns);
                    return (
                        <>
                            <ColumnViewButton view={view} title='Users' />
                            <TableV2 dataSource={people} columns={cityColumns} onChange={onChange} isPaginated={false} columnView={view} />
                        </>
                    );
                };
                render(<Page />);
                // One View button, the app's: the table adds none of its own.
                expect(screen.getByTestId('table').contains(screen.getByRole('button', { name: 'View' }))).toBe(false);
                fireEvent.click((await openView()).getByRole('checkbox', { name: 'City' }));
                expect(headers()).toEqual(['Name']);
                expect(screen.getByText('Bob')).toBeTruthy();
                expect(onChange).toHaveBeenCalledTimes(1);
            });

            it('does not call onChange when the hidden column has no filter', async () => {
                const onChange = vi.fn();
                render(<TableV2 dataSource={people} columns={withCity()} onChange={onChange} isPaginated={false} columnView={{ title: 'Users' }} />);
                fireEvent.click((await openView()).getByRole('checkbox', { name: 'City' }));
                expect(onChange).not.toHaveBeenCalled();
            });
        });

        describe('reordering', () => {
            type Panel = ReturnType<typeof within>;
            const row = (panel: Panel, name: string) => panel.getByRole('checkbox', { name }).closest('li') as HTMLElement;
            const handle = (panel: Panel, name: string) => panel.getByRole('button', { name: `${name}, Drag to reorder` });
            // jsdom has no DragEvent, and fireEvent.drop drops clientY: a MouseEvent of the same type keeps it.
            const dragAt = (type: 'dragover' | 'drop', target: HTMLElement, clientY: number) => fireEvent(target, new MouseEvent(type, { bubbles: true, cancelable: true, clientY }));

            it('moves a column with the arrow keys and keeps focus on its handle', async () => {
                render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
                const panel = await openView();
                handle(panel, 'Name').focus();
                fireEvent.keyDown(handle(panel, 'Name'), { key: 'ArrowDown' });
                expect(headers()).toEqual(['Age', 'Name', 'Address']);
                await waitFor(() => expect(document.activeElement).toBe(handle(panel, 'Name')));
                fireEvent.keyDown(handle(panel, 'Name'), { key: 'ArrowUp' });
                expect(headers()).toEqual(['Name', 'Age', 'Address']);
            });

            it('does not move past either end, and keeps the arrow keys from scrolling', async () => {
                render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
                const panel = await openView();
                expect(fireEvent.keyDown(handle(panel, 'Name'), { key: 'ArrowUp' })).toBe(false); // false: default prevented
                fireEvent.keyDown(handle(panel, 'Address'), { key: 'ArrowDown' });
                expect(headers()).toEqual(['Name', 'Age', 'Address']);
            });

            it('moves a column by dragging its handle onto another row', async () => {
                render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
                const panel = await openView();
                fireEvent.dragStart(handle(panel, 'Name'));
                dragAt('dragover', row(panel, 'Address'), 1); // jsdom rects are 0 high: below the middle = after
                dragAt('drop', row(panel, 'Address'), 1);
                expect(headers()).toEqual(['Age', 'Address', 'Name']);
            });

            it('leaves the order alone when a row is dropped on itself', async () => {
                render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
                const panel = await openView();
                fireEvent.dragStart(handle(panel, 'Age'));
                dragAt('drop', row(panel, 'Age'), 1);
                fireEvent.dragEnd(handle(panel, 'Age'));
                expect(headers()).toEqual(['Name', 'Age', 'Address']);
            });

            it('indents the new first column of a tree when the first is hidden', async () => {
                const tree = [{ key: '1', name: 'Parent', age: 1, address: 'A', children: [{ key: '1-1', name: 'Child', age: 2, address: 'B' }] }];
                render(<TableV2 dataSource={tree} columns={columns} isPaginated={false} expandable={{ defaultExpandAllRows: true }} columnView={{ title: 'Users' }} />);
                fireEvent.click((await openView()).getByRole('checkbox', { name: 'Name' }));
                const childAge = screen.getByText('2').closest('td') as HTMLElement;
                expect(childAge.style.paddingInlineStart).toBe('31px'); // 16 + 1 level x 15
            });
        });

        describe('keyboard and shared keys', () => {
            it('locks an app-placed View button while its hook is loading', () => {
                const Page = () => {
                    const view = useColumnView(columns, { isLoading: true });
                    return <ColumnViewButton view={view} title='Users' />;
                };
                render(<Page />);
                expect((screen.getByRole('button', { name: 'View' }) as HTMLButtonElement).disabled).toBe(true);
            });

            it("names an app-placed View button from its locale, over lang", () => {
                const Page = () => <ColumnViewButton view={useColumnView(columns)} title='Users' lang='de' locale={{ view: 'Columns' }} />;
                render(<Page />);
                expect(screen.getByRole('button', { name: 'Columns' })).toBeTruthy();
            });

            it('keeps an open panel open but locked while the table loads', async () => {
                const props = { dataSource, columns, isPaginated: false, columnView: { title: 'Users' } };
                const { rerender } = render(<TableV2 {...props} />);
                await openView();
                rerender(<TableV2 {...props} isLoading />);
                expect((await screen.findByRole('dialog', { name: 'Users' })).hasAttribute('inert')).toBe(true);
            });

            it('puts the focus back in the View panel when a load ends', async () => {
                const props = { dataSource, columns, isPaginated: false, columnView: { title: 'Users' } };
                const { rerender } = render(<TableV2 {...props} />);
                const box = (await openView()).getByRole('checkbox', { name: 'Age' });
                box.focus();
                rerender(<TableV2 {...props} isLoading />);
                box.blur(); // a browser drops the focus to <body> as `inert` lands; jsdom has no `inert`
                rerender(<TableV2 {...props} />);
                expect(document.activeElement).toBe(box);
            });

            it('unlocks the panel when loading ends', async () => {
                const props = { dataSource, columns, isPaginated: false, columnView: { title: 'Users' } };
                const { rerender } = render(<TableV2 {...props} />);
                await openView();
                rerender(<TableV2 {...props} isLoading />);
                rerender(<TableV2 {...props} />);
                expect((await screen.findByRole('dialog', { name: 'Users' })).hasAttribute('inert')).toBe(false);
            });

            it('moves focus into the panel when it opens', async () => {
                render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
                const panel = await openView();
                await waitFor(() => expect(document.activeElement).toBe(panel.getByRole('checkbox', { name: 'Name' })));
            });

            it('closes on Escape and gives focus back to View', async () => {
                render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
                const panel = await openView();
                fireEvent.keyDown(panel.getByRole('checkbox', { name: 'Name' }), { key: 'Escape' });
                const button = screen.getByRole('button', { name: 'View' });
                expect(button.getAttribute('aria-expanded')).toBe('false');
                expect(document.activeElement).toBe(button);
            });

            it('tells assistive tech that View opens a dialog, and whether it is open', async () => {
                render(<TableV2 dataSource={dataSource} columns={columns} isPaginated={false} columnView={{ title: 'Users' }} />);
                const button = screen.getByRole('button', { name: 'View' });
                expect(button.getAttribute('aria-haspopup')).toBe('dialog');
                expect(button.getAttribute('aria-expanded')).toBe('false');
                await openView();
                expect(button.getAttribute('aria-expanded')).toBe('true');
            });

            it('stays open when a server-side table reloads after a filtered column is hidden', async () => {
                const cityColumn = { title: 'City', dataIndex: 'address', key: 'city', filters: [{ text: 'A', value: 'A' }] };
                const withFilter = (filteredValue: string[] | null) => [...columns, { ...cityColumn, filteredValue }];
                const props = { dataSource, isPaginated: false, columnView: { title: 'Users' } };
                const { rerender } = render(<TableV2 {...props} columns={withFilter(['10 Downing Street'])} />);
                fireEvent.click((await openView()).getByRole('checkbox', { name: 'City' }));
                rerender(<TableV2 {...props} columns={withFilter(null)} isLoading />);
                rerender(<TableV2 {...props} columns={withFilter(null)} />);
                expect(await screen.findByRole('dialog', { name: 'Users' })).toBeTruthy();
            });

            const sharedIndex = [
                { title: 'Name', dataIndex: 'name' },
                { title: 'Name length', dataIndex: 'name', render: (name: string) => name.length },
                { title: 'Age', dataIndex: 'age' },
            ];

            it('keeps two columns sharing a dataIndex apart when one moves', async () => {
                render(<TableV2 dataSource={dataSource} columns={sharedIndex} isPaginated={false} columnView={{ title: 'Users' }} />);
                const panel = await openView();
                fireEvent.keyDown(panel.getByRole('button', { name: 'Age, Drag to reorder' }), { key: 'ArrowUp' });
                expect(headers()).toEqual(['Name', 'Age', 'Name length']);
            });

            it('hides only the unticked one of two columns sharing a dataIndex', async () => {
                render(<TableV2 dataSource={dataSource} columns={sharedIndex} isPaginated={false} columnView={{ title: 'Users' }} />);
                fireEvent.click((await openView()).getByRole('checkbox', { name: 'Name length' }));
                expect(headers()).toEqual(['Name', 'Age']);
            });
        });

        it('lists a column without a text title by its key', async () => {
            render(<TableV2 dataSource={dataSource} columns={[...columns, { key: 'actions', render: () => 'Edit' }]} isPaginated={false} columnView={{ title: 'Users' }} />);
            expect((await openView()).getByRole('checkbox', { name: 'actions' })).toBeTruthy();
        });
    });
});
