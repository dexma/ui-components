import styled, { css } from 'styled-components';
import { gray500, gray600, white, border, primaryColor, borderRadius, inputHeight, inputFontSize, inputPaddingX } from '@utils/selectors';
import { StyledSpinner } from '@styles/Spinner/StyledSpinner';
import { type Theme } from '@utils/theme';

type BoxProps = { theme: Theme; $focused: boolean; $isLoading?: boolean; $prefix?: boolean; $suffix?: boolean };

// Icon, spinner and affixes move the border from <input> to the wrapper; the box stays 32px like a plain input.
export const getBoxed = ({ theme, $focused }: BoxProps) => css`
    box-sizing: border-box;
    height: ${inputHeight(theme)};
    border: ${border(theme)};
    border-radius: ${borderRadius(theme)};
    background-color: ${white(theme)};
    ${$focused && `border-color: ${primaryColor(theme)}`};
    &:has(input:disabled) {
        background-color: rgba(239, 239, 239, 0.3); /* browser default disabled tint, on the whole box */
    }
    input,
    .icon-container {
        height: 100%;
    }
    input {
        border: none;
        min-width: 0;
        line-height: normal;
        background-color: transparent;
    }
`;

export const getLoading = () => css`
    input {
        padding-right: 40px;
    }
    ${StyledSpinner} {
        position: absolute;
        right: 10px;
        top: calc(50% - 10px);
    }
`;

export const getIcon = ({ theme }: BoxProps) => css`
    input {
        padding-left: 0;
    }
    .icon-container {
        border-radius: ${borderRadius(theme)} 0 0 ${borderRadius(theme)};
        padding: 0 0.5rem;
        display: flex;
        align-items: center;
    }
`;

export const getAffix = ({ theme, $isLoading, $prefix, $suffix }: BoxProps) => css`
    input {
        ${$prefix && 'padding-left: 0;'}
        ${$suffix && !$isLoading && 'padding-right: 0;'}
    }
    .input-prefix,
    .input-suffix {
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
        white-space: nowrap;
        color: ${gray600(theme)};
        font-size: 14px;
        line-height: 20px;
    }
    .input-prefix {
        padding: 0 4px 0 12px;
    }
    .icon-container + .input-prefix {
        padding-left: 0;
    }
    .input-suffix {
        padding: 0 10px 0 4px;
    }
`;

const StyledInput = styled.div<{ $focused: boolean; $icon?: string; $isLoading?: boolean; $prefix?: boolean; $suffix?: boolean; theme: Theme }>`
    position: relative;
    zoom: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    input {
        border: ${(props) => border(props.theme)};
        border-radius: ${(props) => borderRadius(props.theme)};
        padding: 0 ${(props) => inputPaddingX(props.theme)};
        height: ${(props) => inputHeight(props.theme)};
        line-height: ${(props) => inputHeight(props.theme)};
        font-size: ${(props) => inputFontSize(props.theme)};
        display: inline-flex;
        flex: 1 1 auto;
        width: 100%;
        color: ${(props) => gray500(props.theme)};
        ${(props) => props.$focused && `border: 1px solid ${primaryColor(props.theme)}`};
    }
    ${(props) => (props.$icon || props.$isLoading || props.$prefix || props.$suffix) && getBoxed(props)};
    ${(props) => props.$icon && getIcon(props)};
    ${(props) => props.$isLoading && getLoading()};
    ${(props) => (props.$prefix || props.$suffix) && getAffix(props)};
`;

const StyledInputLabel = styled.label`
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    clip: rect(0, 0, 0, 0);
    overflow: hidden;
`;

export { StyledInput, StyledInputLabel };