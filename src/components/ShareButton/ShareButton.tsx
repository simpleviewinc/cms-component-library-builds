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
	 * Arguments for the Button component
	 */
	buttonProps?: ButtonProps;
	/**
	 * Icon to display in the button
	 */
	buttonIcon?: ButtonProps['startIcon'];
	/**
	 * Text to display in the button
	 */
	buttonText?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

// TODO: Describe the component below. This description acts as Storybook documentation.
/**
 *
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
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['share-button', ...className.trim().split(' ')],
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

		return (
			<ErrorBoundary name='ShareButton'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				>
					{buttonText ? (
						<Button
							{...trigger}
							startIcon={buttonIcon}
							label={ariaLabel}
						>
							{buttonText}
						</Button>
					) : (
						<Button
							{...trigger}
							startIcon={buttonIcon}
							label={ariaLabel}
						/>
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
