import { Cell, Grid, Menu, MENU_NESTED_ITEM_CLASS_NAME, MenuProps, Paragraph, Row } from '@components';
import { useState } from 'react';

export default {
    title: 'Menu',
    component: Menu,
    tags: ['autodocs'],
};

const items: MenuProps['items'] = [
    { key: 'all', label: 'All widgets (12)' },
    { key: 'charts', label: 'Charts (5)' },
    { key: 'chart-line', label: 'Line (3)', className: MENU_NESTED_ITEM_CLASS_NAME },
    { key: 'chart-bar', label: 'Bar (2)', className: MENU_NESTED_ITEM_CLASS_NAME },
    { key: 'tables', label: 'Tables (7)' },
];

const labels: Record<string, string> = {
    all: 'All widgets',
    charts: 'Charts',
    'chart-line': 'Line charts',
    'chart-bar': 'Bar charts',
    tables: 'Tables',
};

export const Basic = (args: MenuProps) => {
    const [selected, setSelected] = useState<string>('all');
    return (
        <Grid fluid>
            <Row>
                <Cell xs={12}>
                    <Paragraph margin='1rem 0 1rem 0'>Vertical navigation menu.</Paragraph>
                </Cell>
                <Cell xs={4}>
                    <Menu
                        {...args}
                        mode='inline'
                        items={items}
                        selectedKeys={[selected]}
                        onClick={({ key }) => setSelected(key)}
                    />
                </Cell>
                <Cell xs={8}>
                    <Paragraph>Showing: {labels[selected]}</Paragraph>
                </Cell>
            </Row>
        </Grid>
    );
};
