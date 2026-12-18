import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { icons } from '@config';
import { Icon, IconSize, getIconSize } from '@components';

describe('<Icon>', () => {
    it('Should render the classNamePrefix component', () => {
        render(<Icon ariaLabel='icon test' />);
        expect(screen.getAllByTestId('icon').length).toEqual(1);
    });
    it('Should have icon config', () => {
        expect(icons.length).toBeTruthy();
    });
    it.each([
        ['activity', 'translate(1 2)'],
        ['bar-line-chart', 'translate(1.5 2.5)'],
        ['bell-ringing-03', 'translate(1.5 1)'],
        ['check-done-02', 'translate(1 1)'],
        ['check-verified-03', 'translate(1 1)'],
        ['clipboard-check', 'translate(3 1)'],
        ['layout-alt-04', 'translate(2 2)'],
        ['line-chart-up-01', 'translate(2 2)'],
        ['percent-03', 'translate(1 1)'],
        ['settings', 'translate(1 1)'],
    ])('Should center %s in a 24px viewBox', (name, transform) => {
        render(<Icon name={name} ariaLabel={`${name} icon`} />);
        const icon = screen.getByTestId('icon');
        expect(icon).toHaveAttribute('viewBox', '0 0 24 24');
        expect(icon.querySelector('path')).toHaveAttribute('transform', transform);
    });
    it('Should have correct size passing small sizes', () => {
        render(<Icon size='small' ariaLabel='small icon test' />);
        expect(screen.getByTestId('icon').getAttribute('width')).toBe(getIconSize(IconSize.SMALL).toString());
    });
    it('Should have correct size passing medium sizes', () => {
        render(<Icon size='medium' ariaLabel='medium icon test' />);
        expect(screen.getByTestId('icon').getAttribute('width')).toBe(getIconSize(IconSize.MEDIUM).toString());
    });
    it('Should have correct size passing large sizes', () => {
        render(<Icon size='large' ariaLabel='large icon test' />);
        expect(screen.getByTestId('icon').getAttribute('width')).toBe(getIconSize(IconSize.LARGE).toString());
    });
    it('Should have correct size passing xlarge sizes', () => {
        render(<Icon size='xlarge' ariaLabel='xlarge icon test' />);
        expect(screen.getByTestId('icon').getAttribute('width')).toBe(getIconSize(IconSize.XLARGE).toString());
    });
});
