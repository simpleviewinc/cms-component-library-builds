import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type PlayButtonProps = {
    /**
     * Sets the button's size, defaults to `large`.
     */
    size?: 'medium' | 'large';
    /**
     * Sets the `aria-label` of the button, defaults to `Play Video`.
     */
    label?: string;
} & ((SVComponentWithRef<'button'> & {
    /**
     * Allows the `button` tag to be toggled. Defaults to `true`. Set to `false` when used with `LightboxButton` as a wrapper.
     */
    isButton?: true;
}) | (SVComponentWithRef<'div'> & {
    /**
     * Allows the `button` tag to be toggled. Set to `false` when used with `LightboxButton` as a wrapper.
     */
    isButton: false;
}));
/**
 * The `PlayButton` component is a button that displays a play
 * icon. It is used to indicate that a video can be played.
 *
 * It is a wrapper around the `<button>` element, so it accepts
 * all of the same native props as a button. This means that props
 * like `onClick` are handled natively and without intervention,
 * with the exception of `aria-label` which is passed in as
 * `label` to ensure a sane default.
 *
 * If a `size` prop is not provided, or an invalid value is
 * passed in, it will default to `large`. If the value
 * is invalid a warning will be logged to the console when
 * running in development mode.
 *
 * The examples here show the `PlayButton` component over a
 * random image with a semi-opaque black overlay to
 * demonstrate how it looks in different scenarios.
 */
declare const PlayButton: (props: PlayButtonProps) => React.JSX.Element;
export default PlayButton;
