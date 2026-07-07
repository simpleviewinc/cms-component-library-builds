import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
import { TextProps } from '../../Text';
export type SidebarTextDetailProps = {
    header?: string;
    body?: string;
    bodyUrl?: string;
    bodyTextProps: TextProps;
    headerTextProps: TextProps;
} & SVComponentWithRef;
declare const SidebarTextDetail: ({ header, body, bodyUrl, bodyTextProps, headerTextProps, className, ref, ...otherProps }: SidebarTextDetailProps) => React.JSX.Element;
export default SidebarTextDetail;
