import { createRef } from 'react';
import { describe, expect, it, vitest } from 'vitest';
import { render, fireEvent } from '@testing-library/react';

import { Input } from '@components';

describe('<Input>', () => {
    it('Should call mock function on change', () => {
        const mockCallBack = vitest.fn();
        const { getByTestId } = render(<Input type='text' placeholder='Input text' label='Input text' onChange={mockCallBack} />);
        fireEvent.change(getByTestId('input-element'), {
            target: { value: 'new value' },
        });
        expect(mockCallBack).toBeCalled();
    });
    it('Should call mock function on focus', () => {
        const mockCallBack = vitest.fn();
        const { getByTestId } = render(<Input type='text' placeholder='Input text' label='Input text' onFocus={mockCallBack} />);
        fireEvent.focus(getByTestId('input-element'));
        expect(mockCallBack).toBeCalled();
    });
    it('Should call mock function on blur', () => {
        const mockCallBack = vitest.fn();
        const { getByTestId } = render(<Input type='text' placeholder='Input text' label='Input text' onBlur={mockCallBack} />);
        fireEvent.blur(getByTestId('input-element'));
        expect(mockCallBack).toBeCalled();
    });
});

describe('<Input> prefix & suffix', () => {
    it('renders prefix and suffix inside the wrapper', () => {
        const { getByTestId } = render(<Input type='text' label='Area' prefix='€' suffix='m²' />);
        const wrapper = getByTestId('input');
        expect(wrapper.querySelector('.input-prefix')?.textContent).toBe('€');
        expect(wrapper.querySelector('.input-suffix')?.textContent).toBe('m²');
    });
    it('renders prefix before the input and suffix after it', () => {
        const { getByTestId } = render(<Input type='text' label='Area' prefix='€' suffix='m²' />);
        const kids = Array.from(getByTestId('input').children);
        const inputAt = kids.indexOf(getByTestId('input-element'));
        const prefixAt = kids.findIndex((k) => k.classList.contains('input-prefix'));
        const suffixAt = kids.findIndex((k) => k.classList.contains('input-suffix'));
        expect(prefixAt).toBeGreaterThan(-1);
        expect(prefixAt).toBeLessThan(inputAt);
        expect(suffixAt).toBeGreaterThan(inputAt);
    });
    it('does not leak prefix/suffix as DOM attributes', () => {
        const { getByTestId } = render(<Input type='text' label='Area' prefix='€' suffix='m²' />);
        expect(getByTestId('input').hasAttribute('prefix')).toBe(false);
        expect(getByTestId('input-element').hasAttribute('prefix')).toBe(false);
        expect(getByTestId('input-element').hasAttribute('suffix')).toBe(false);
    });
    it('renders numeric 0 suffix inside the suffix slot', () => {
        const { getByTestId } = render(<Input type='text' label='Count' suffix={0} />);
        expect(getByTestId('input').querySelector('.input-suffix')?.textContent).toBe('0');
    });
    it('shows spinner instead of suffix while loading', () => {
        const { getByTestId, queryByTestId } = render(<Input type='text' label='Area' suffix='m²' isLoading />);
        expect(queryByTestId('spinner')).not.toBeNull();
        expect(getByTestId('input').querySelector('.input-suffix')).toBeNull();
    });
    it('restores suffix when loading ends', () => {
        const { getByTestId, rerender } = render(<Input type='text' label='Area' suffix='m²' isLoading />);
        rerender(<Input type='text' label='Area' suffix='m²' isLoading={false} />);
        expect(getByTestId('input').querySelector('.input-suffix')?.textContent).toBe('m²');
    });
    it('keeps affixes when disabled', () => {
        const { getByTestId } = render(<Input type='text' label='Area' prefix='€' suffix='m²' disabled />);
        expect((getByTestId('input-element') as HTMLInputElement).disabled).toBe(true);
        expect(getByTestId('input').querySelector('.input-prefix')).not.toBeNull();
        expect(getByTestId('input').querySelector('.input-suffix')).not.toBeNull();
    });
    it('forwards ref to the native input with affixes', () => {
        const ref = createRef<HTMLInputElement>();
        render(<Input ref={ref} type='text' label='Area' prefix='€' suffix='m²' />);
        expect(ref.current).toBeInstanceOf(HTMLInputElement);
    });
    it('renders icon before prefix when both are set', () => {
        const { getByTestId } = render(<Input type='text' label='Price' icon='search' prefix='€' />);
        const kids = Array.from(getByTestId('input').children);
        const iconAt = kids.findIndex((k) => k.classList.contains('icon-container'));
        const prefixAt = kids.findIndex((k) => k.classList.contains('input-prefix'));
        expect(iconAt).toBeGreaterThan(-1);
        expect(iconAt).toBeLessThan(prefixAt);
    });
    it('renders no affix spans when neither prop is passed', () => {
        const { getByTestId } = render(<Input type='text' label='Plain' />);
        expect(getByTestId('input').querySelector('.input-prefix, .input-suffix')).toBeNull();
    });
});

describe('<Input> boxed variants', () => {
    const plainHeight = () => {
        const { getByTestId, unmount } = render(<Input type='text' label='Plain' />);
        const h = getComputedStyle(getByTestId('input-element')).height;
        unmount();
        return h;
    };
    it.each([
        ['icon', { icon: 'search' }],
        ['isLoading', { isLoading: true }],
        ['prefix', { prefix: '€' }],
        ['suffix', { suffix: 'm²' }],
        ['suffix while loading', { suffix: 'm²', isLoading: true }],
    ])('%s box is as tall as a plain input, border included', (_, extra) => {
        const expected = plainHeight();
        const { getByTestId } = render(<Input type='text' label='Boxed' {...extra} />);
        const style = getComputedStyle(getByTestId('input'));
        expect(style.height).toBe(expected);
        expect(style.boxSizing).toBe('border-box');
    });
    it.each([
        ['icon', { icon: 'search' }],
        ['isLoading', { isLoading: true }],
        ['prefix', { prefix: '€' }],
    ])('%s box border turns primary on focus', (_, extra) => {
        const { getByTestId } = render(<Input type='text' label='Boxed' {...extra} />);
        fireEvent.focus(getByTestId('input-element'));
        expect(getComputedStyle(getByTestId('input')).borderColor).toBe('#008188');
    });
});

describe('<Input> boxed variants: review fixes', () => {
    it.each([
        ['icon', { icon: 'search' }],
        ['prefix', { prefix: '€' }],
    ])('%s input may shrink below a forced width', (_, extra) => {
        const { getByTestId } = render(<Input type='text' label='Boxed' {...extra} />);
        expect(getComputedStyle(getByTestId('input-element')).minWidth).toMatch(/^0(px)?$/);
    });
    it('box paints the background, the input stays transparent', () => {
        const { getByTestId } = render(<Input type='text' label='Boxed' suffix='m²' />);
        expect(getComputedStyle(getByTestId('input')).backgroundColor).toMatch(/^(#fff|#ffffff|white|rgb\(255, 255, 255\))$/i);
        expect(getComputedStyle(getByTestId('input-element')).backgroundColor).toMatch(/^(transparent|rgba\(0, 0, 0, 0\))$/); // jsdom has no UA sheet; browser-verified
    });
    it('boxed input line-height does not exceed its height', () => {
        const { getByTestId } = render(<Input type='text' label='Boxed' prefix='€' />);
        expect(getComputedStyle(getByTestId('input-element')).lineHeight).toBe('normal');
    });
    it('disabled box is tinted as a whole', () => {
        const { getByTestId } = render(<Input type='text' label='Boxed' suffix='m²' disabled />);
        expect(getComputedStyle(getByTestId('input')).backgroundColor).toBe('rgba(239, 239, 239, 0.3)');
    });
});
