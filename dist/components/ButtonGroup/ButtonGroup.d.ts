import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
export type ButtonGroupProps = SVComponentWithChildrenAndRef;
/**
 * The buttons can be grouped by wrapping them with the ButtonGroup component.
 * They need to be immediate children.
 */
declare const ButtonGroup: ({ className, children, ref, ...args }: ButtonGroupProps) => React.JSX.Element;
export default ButtonGroup;
