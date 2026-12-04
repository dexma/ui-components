import { Cell, Grid, Paragraph, Row, Segmented, SegmentedProps } from '@components';
import { useState } from 'react';
import { color } from '@utils/theme';

export default {
    title: 'Segmented',
    component: Segmented,
    tags: ['autodocs'],
};

// More on writing stories with args: https://storybook.js.org/docs/react/writing-stories/args
export const Basic = (args: SegmentedProps) => {
    const [value, setValue] = useState<string>('all');
    return (
        <Grid fluid>
            <Row>
                <Cell xs={12}>
                    <Paragraph margin='1rem 0 1rem 0'>
                        Segmented control to switch between a set of options. Component is a 1:1 port from AntD Component.
                    </Paragraph>
                </Cell>
                <Cell xs={12}>
                    <Segmented
                        {...args}
                        block
                        options={[
                            { label: 'All', value: 'all' },
                            { label: 'Critical', value: 'critical' },
                            { label: 'Warning', value: 'warning' },
                        ]}
                        value={value}
                        onChange={(next) => {
                            setValue(next as string);
                        }}
                    />
                </Cell>
            </Row>
        </Grid>
    );
};

const colorOptions = [
    { label: 'All', value: 'all' },
    { label: 'Critical', value: 'critical' },
    { label: 'Warning', value: 'warning' },
];

const colorStates: { title: string; props?: Partial<SegmentedProps> }[] = [
    {
        title: `Default: track Gray 200 (${color.gray200}), selected option white, option text Gray 900 (${color.gray900}). Hover an unselected option for Gray 100 (${color.gray100}); press it for Gray 300 (${color.gray300}).`,
    },
    {
        title: `Disabled option: text Gray 500 (${color.gray500}).`,
        props: { options: [...colorOptions.slice(0, 2), { ...colorOptions[2], disabled: true }] },
    },
    { title: 'Disabled control.', props: { disabled: true } },
];

export const Colors = () => (
    <Grid fluid>
        {colorStates.map(({ title, props }) => (
            <Row key={title}>
                <Cell xs={12}>
                    <Paragraph margin='1rem 0 0.5rem 0'>{title}</Paragraph>
                    <Segmented defaultValue='all' options={colorOptions} {...props} />
                </Cell>
            </Row>
        ))}
    </Grid>
);
