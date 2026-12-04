import React from 'react';
import { render } from '@testing-library/react';
import { Segmented } from '@components';
import { color } from '@utils/theme';
import { describe, expect, it } from 'vitest';

const options = [
    { label: 'All', value: 'all' },
    { label: 'Critical', value: 'critical' },
    { label: 'Off', value: 'off', disabled: true },
];

// antd injects its css-in-js rules into <head>; concatenate them to inspect pseudo-class rules.
const injectedCss = () =>
    Array.from(document.head.querySelectorAll('style'))
        .map((s) => s.textContent)
        .join('\n');

const ruleFor = (selectorPart: string) => injectedCss().match(new RegExp(`[^}]*${selectorPart}[^{]*\\{[^}]*\\}`, 'g'))?.join('\n') ?? '';

describe('Segmented', () => {
    it('renders the given options', () => {
        const { getByText } = render(<Segmented value='all' options={options} />);

        expect(getByText('All')).toBeInTheDocument();
        expect(getByText('Critical')).toBeInTheDocument();
    });

    it('applies the DEX-23917 contrast colours', () => {
        const { container, getByText } = render(<Segmented value='all' options={options} />);

        expect(container.querySelector('.ant-segmented')).toHaveStyle({ backgroundColor: color.gray200 });
        expect(getByText('Critical').closest('.ant-segmented-item')).toHaveStyle({ color: color.gray900 });
        expect(getByText('Off').closest('.ant-segmented-item')).toHaveStyle({ color: color.gray500 });

        expect(ruleFor(':hover:not\\(.ant-segmented-item-selected\\):not\\(.ant-segmented-item-disabled\\)::after')).toContain(
            `background-color:${color.gray100}`
        );
        expect(ruleFor(':active:not\\(.ant-segmented-item-selected\\):not\\(.ant-segmented-item-disabled\\)::after')).toContain(
            `background-color:${color.gray300}`
        );
    });

    // The opaque hover/pressed fill is painted on ::after, which antd 5.11 stacks above the static label.
    it('keeps the item label above the hover/pressed fill', () => {
        render(<Segmented value='all' options={options} />);

        expect(ruleFor('.ant-segmented-item::after')).toMatch(/z-index:\s*-1/);
    });
});
