import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
export type NavCallsToActionProps = SVComponentWithChildrenAndRef;
/**
 * The Nav Calls to Action component accepts any children and maintains them in a vertically centered row.
 *
 * There are CSS variables that can be used to override the base styles:
 * - `--nav-cta-color-override`: overrides the text color
 * - `--nav-cta-background-override`: overrides the background color
 */
declare const NavCallsToAction: ({ children, className, ref, ...otherProps }: NavCallsToActionProps) => React.JSX.Element;
export default NavCallsToAction;
