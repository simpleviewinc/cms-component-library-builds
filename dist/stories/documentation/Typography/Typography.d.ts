import React from 'react';
import { SVComponent } from '../../../types/shared';
export type TypographyProps = {
    /**
     * Sets the font family to display, defaults to `font-brand-body`,
     * the `name` must match a CSS custom property in `foundations.css`
     * (e.g. `var(--[name])`)
     */
    font?: string;
    /**
     * Sets the font weighs to display,
     * the `name` of each must match a CSS custom property
     * in `foundations.css` (e.g. `--font-weight-[name]`),
     * defaults to regular(400), medium(500), semibold(600), and bold(700)
     */
    weights?: {
        name: string;
        value: number;
    }[];
    /**
     * Sets the size groups and sizes to display, each referring to
     * the CSS custom properties in `foundations.css` as `[group]: [sizes]`,
     * e.g. `--font-size-[group]-[size]`.
     * Defaults to display(2xl, xl, lg, md, sm, xs),
     * text(xl, lg, md, sm, xs, tiny), and
     * body(xl, lg, md, sm, xs, tiny)
     */
    sizes?: {
        [key: string]: string[];
    };
} & SVComponent;
declare const Typography: React.FC<TypographyProps>;
export default Typography;
