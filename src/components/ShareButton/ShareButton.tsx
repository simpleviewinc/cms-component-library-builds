import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './ShareButton.module.css';
import usePopover, {
	PopoverArgs,
} from '../../hooks/usePopover/usePopover';
import Button, { ButtonProps } from '../Button';

export type ShareButtonProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
	/**
	 * Controls for the popover behavior
	 */
	popoverArgs?: PopoverArgs;
	/**
	 * Icon to display in the button
	 */
	buttonIcon?: ButtonProps['startIcon'];
	/**
	 * Text to display in the button
	 */
	buttonText?: string;
	/**
	 * The color variant to use
	 */
	colorVariant?: 'light' | 'dark';
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * A button that opens a popover with share options
 */
const ShareButton = forwardRef<HTMLDivElement, ShareButtonProps>(
	function ShareButton(
		{
			className = '',
			popoverArgs,
			buttonIcon = {
				name: 'arrow-up-from-bracket',
				appearance: 'solid',
			},
			buttonText,
			colorVariant = 'light',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'share-button',
				colorVariant,
				buttonText ? 'with-text' : 'icon-only',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const ariaLabel = otherProps?.['aria-label'] || 'Share';
		const sanitizedArgs = { ...otherProps };
		delete sanitizedArgs['aria-label'];

		const popoverArgsActual = { ...popoverArgs };
		if (!popoverArgsActual.placement) {
			popoverArgsActual.placement = {
				anchor: 'relative',
				position: 'bottom',
				alignment: 'center',
			};
		}

		const [popover, trigger, PopoverStyles] = usePopover<
			HTMLElement,
			HTMLButtonElement
		>(popoverArgsActual);

		const buttonProps: ButtonProps = {
			...trigger,
			label: ariaLabel,
			variant: 'custom',
			startIcon: buttonIcon,
		};

		return (
			<ErrorBoundary name='ShareButton'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				>
					{buttonText?.length ? (
						<Button {...buttonProps}>{buttonText}</Button>
					) : (
						<Button {...buttonProps} />
					)}
					<PopoverStyles />
					<article {...popover}>
						<p>test</p>
					</article>
				</div>
			</ErrorBoundary>
		);
	},
);

export default ShareButton;
