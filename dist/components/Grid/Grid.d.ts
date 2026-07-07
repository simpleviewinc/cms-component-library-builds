import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
export type AvailableGridBreakpoints = {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
};
export type ColumnsType = AvailableGridBreakpoints | 'auto' | number | undefined;
export type GridProps<C extends React.ElementType = 'div'> = {
    /**
     * Sets the html tag to be used for the root. Default is 'div'.
     */
    as?: C;
    /**
     * Sets the number of columns for the grid. Using a number will
     * only set lg and xl breakpoints, an object will individually override
     * each breakpoint provided. Default columnn values are in Grid.module.css.
     */
    cols?: ColumnsType;
} & Omit<SVComponentWithChildrenAndRef<C>, 'as' | 'cols'>;
/**
 * The grid component is used to render items
 * in a grid structure.
 */
declare const Grid: <C extends React.ElementType = "div">({ as, cols, style, className, children, ...props }: GridProps<C>) => React.JSX.Element;
export default Grid;
