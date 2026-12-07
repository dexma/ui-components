import { useContext } from 'react';
import { Checkbox as CheckboxAntd, CheckboxProps as AntCheckboxProps } from 'antd';
import { ConfigProvider } from '@components/ConfigProvider/ConfigProvider';
import { ThemeContext } from 'styled-components';

import defaultTheme from '@utils/theme';
import { withDataId } from '@components/DataId/withDataId';

export type CheckboxProps = {
    dataId?: string;
    onBlur?: React.FocusEventHandler<HTMLInputElement>;
} & AntCheckboxProps;

export const Checkbox = withDataId(({ checked, disabled, dataId, children, ...props }: CheckboxProps) => {
    const th = useContext(ThemeContext) || defaultTheme;

    return (
        <ConfigProvider
            theme={{
                token: {
                    colorPrimary: th.primary,
                },
            }}
        >
            {/* antd passes unknown props to the box's <input>, so box clicks carry the data-id; a consumer's own data-id in props wins */}
            <CheckboxAntd data-id={dataId} disabled={disabled} checked={checked} aria-checked={checked} aria-disabled={disabled} {...props}>
                {children && <span data-id={dataId}>{children}</span>}
            </CheckboxAntd>
        </ConfigProvider>
    );
}, 'checkbox');
