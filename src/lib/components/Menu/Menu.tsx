import { type Menu as AntdMenu, type MenuProps as AntdMenuProps } from 'antd';

import { StyledMenu } from '@styles/Menu/StyledMenu';

export { MENU_NESTED_ITEM_CLASS_NAME } from '@styles/Menu/StyledMenu';

export type MenuProps = AntdMenuProps;

export const Menu: typeof AntdMenu = StyledMenu;
