import styled from 'styled-components';
import { Menu as AntdMenu } from 'antd';

import { gray200, primaryColor, white } from '@utils/selectors';

export const MENU_NESTED_ITEM_CLASS_NAME = 'ui-menu-nested-item';

export const StyledMenu: typeof AntdMenu = styled(AntdMenu)`
    padding: 16px 0;
    border-right: 1px solid ${(props) => gray200(props.theme)};
    overflow-y: auto;

    &.ant-menu {
        text-align: left;
    }

    .ant-menu-item {
        text-align: left;
    }

    .ant-menu-item-selected {
        background-color: ${(props) => primaryColor(props.theme)} !important;
        color: ${(props) => white(props.theme)};
    }

    .${MENU_NESTED_ITEM_CLASS_NAME} {
        padding-left: 56px !important;
    }
`;
