import { render, fireEvent } from '@testing-library/react';
import { expect, describe, it, vitest } from 'vitest';

import { Checkbox, DataIdProvider } from '@components';

// GTM's data_id variable takes the nearest data-id walking up from the clicked element
const gtmDataId = (element: Element | null) => element?.closest('[data-id]')?.getAttribute('data-id');

describe('<Checkbox>', () => {
    it('Should attribute a click on the box and on its label to the checkbox', () => {
        const { getByRole, getByText } = render(
            <DataIdProvider dataId='page.section'>
                <Checkbox dataId='option'>Option A</Checkbox>
            </DataIdProvider>
        );

        expect(gtmDataId(getByRole('checkbox'))).toBe('page.section.option');
        expect(gtmDataId(getByText('Option A'))).toBe('page.section.option');
    });

    it('Should compose the default data-id with the namespace', () => {
        const { getByRole, getByText } = render(
            <DataIdProvider dataId='page.section'>
                <Checkbox>Option A</Checkbox>
            </DataIdProvider>
        );

        expect(gtmDataId(getByRole('checkbox'))).toBe('page.section.checkbox');
        expect(gtmDataId(getByText('Option A'))).toBe('page.section.checkbox');
    });

    it('Should let a data-id passed by the consumer win on the box', () => {
        const { getByRole } = render(
            <DataIdProvider dataId='page.section'>
                <Checkbox data-id='custom.box'>Option A</Checkbox>
            </DataIdProvider>
        );

        expect(getByRole('checkbox').getAttribute('data-id')).toBe('custom.box');
    });

    it('Should only put the data-id on the box when it has no label', () => {
        const { container, getByRole } = render(<Checkbox dataId='option' />);

        expect(container.querySelectorAll("[data-id='option']")).toHaveLength(1);
        expect(getByRole('checkbox').getAttribute('data-id')).toBe('option');
    });

    it('Should still call onChange once per click on the box', () => {
        const onChange = vitest.fn();
        const { getByRole } = render(
            <Checkbox dataId='option' onChange={onChange}>
                Option A
            </Checkbox>
        );

        fireEvent.click(getByRole('checkbox'));

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange.mock.calls[0][0].target.checked).toBe(true);
    });
});
