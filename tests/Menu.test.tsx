import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { Menu, MENU_NESTED_ITEM_CLASS_NAME } from '@components';
import { describe, expect, it, vi } from 'vitest';

const items = [
    { key: 'all', label: 'All' },
    { key: 'charts', label: 'Charts' },
];

describe('Menu', () => {
    it('renders items and marks the selected key', () => {
        const { getByText } = render(<Menu mode='inline' items={items} selectedKeys={['charts']} />);

        expect(getByText('All')).toBeInTheDocument();
        expect(getByText('Charts').closest('li')).toHaveClass('ant-menu-item-selected');
        expect(getByText('All').closest('li')).not.toHaveClass('ant-menu-item-selected');
    });

    it('calls onClick with the clicked key', () => {
        const onClick = vi.fn();
        const { getByText } = render(<Menu mode='inline' items={items} onClick={onClick} />);

        fireEvent.click(getByText('Charts'));

        expect(onClick).toHaveBeenCalledWith(expect.objectContaining({ key: 'charts' }));
    });

    it('applies the nested item class to items that declare it', () => {
        const { getByText } = render(
            <Menu mode='inline' items={[...items, { key: 'line', label: 'Line', className: MENU_NESTED_ITEM_CLASS_NAME }]} />
        );

        expect(getByText('Line').closest('li')).toHaveClass(MENU_NESTED_ITEM_CLASS_NAME);
    });
});
