import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../../types/shared';
import { IconProps } from '../../Icon';
import { TextProps } from '../../Text';
export type SidebarDetailProps = {
    icon?: IconProps;
    textProps: TextProps;
} & SVComponentWithChildrenAndRef;
declare const SidebarDetail: ({ icon, textProps, children, className, ref, ...otherProps }: SidebarDetailProps) => React.JSX.Element;
export default SidebarDetail;
