import React from 'react';
import { Segmented as AntdSegmented, SegmentedProps as AntdSegmentedProps } from 'antd';
import { ConfigProvider } from '@components/ConfigProvider/ConfigProvider';
import styled from 'styled-components';
import { color } from '@utils/theme';

export type SegmentedProps = AntdSegmentedProps;

// antd paints the hover/pressed fill on an absolute ::after over a static label; with opaque fills that hides the
// text. The item has `transform` (own stacking context), so z-index -1 drops the fill behind the label only.
const StyledAntdSegmented = styled(AntdSegmented)`
    .ant-segmented-item::after {
        z-index: -1;
    }
`;

export const Segmented: React.FC<SegmentedProps> = (props) => (
    <ConfigProvider
        theme={{
            components: {
                Segmented: {
                    // antd 5.11 has no `trackBg` token; the track reads the alias `colorBgLayout`, so override it here only.
                    colorBgLayout: color.gray200,
                    colorTextDisabled: color.gray500,
                    itemColor: color.gray900,
                    itemHoverColor: color.gray900,
                    itemSelectedColor: color.gray900,
                    itemHoverBg: color.gray100,
                    itemActiveBg: color.gray300,
                },
            },
        }}
    >
        {/* antd's props type a legacy string `ref`, which styled() rejects; an FC never receives `ref` anyway. */}
        <StyledAntdSegmented {...(props as Omit<SegmentedProps, 'ref'>)} />
    </ConfigProvider>
);
