import React, { CSSProperties, forwardRef } from 'react';
import { faArrowUpFromBracket } from '@fortawesome/pro-solid-svg-icons';
import { faEnvelope } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import usePopover, {
	PopoverArgs,
} from '../../hooks/usePopover/usePopover';
import Button, { ButtonProps } from '../Button';
import SocialIcon, { SocialTypeOption } from '../SocialIcon/SocialIcon';
import { IconProps } from '../Icon';
import styles from './ShareButton.module.css';

export type ShareButtonProps = {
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
	 * The color variant to use for the button (does not apply to the popover menu)
	 */
	colorVariant?: 'light' | 'dark';
	/**
	 * The URL of the page to share
	 */
	pageUrl?: string;
	/**
	 * The title of the page to share
	 */
	pageTitle?: string;
} & SVComponent &
	React.ButtonHTMLAttributes<HTMLButtonElement>;

export type ShareButtonMenuItem = {
	/**
	 * A unique identifier for the menu item
	 */
	id: string;
	/**
	 * The `aria-label` text for the menu item
	 */
	label: string;
	/**
	 * The color of the icon for the share option (defaults to gray-600)
	 */
	iconColor?: string;
	/**
	 * The icon for the share option
	 */
	icon: SocialTypeOption;
	/**
	 * The icon for the share option when `icon` is set to `custom`
	 */
	customIcon?: IconProps;
	/**
	 * A function that returns the URL for the share option
	 * @param args - { pageUrl, pageTitle }
	 * @returns string
	 */
	getUrl: (args: { pageUrl: string; pageTitle: string }) => string;
};

const shareMenuItems: ShareButtonMenuItem[] = [
	{
		id: 'email',
		label: 'Share by Email',
		iconColor: 'var(--gray-600)',
		icon: 'custom',
		customIcon: {
			def: faEnvelope,
		},
		getUrl: ({ pageUrl, pageTitle }) =>
			`mailto:?subject=${pageTitle}&body=${pageUrl}`,
	},
	{
		id: 'twitter',
		label: 'Share on Twitter',
		iconColor: 'var(--base-black)',
		icon: 'twitter-x',
		getUrl: ({ pageUrl, pageTitle }) =>
			`https://twitter.com/share?url=${pageUrl}&text=${pageTitle}`,
	},
	{
		id: 'facebook',
		label: 'Share on Facebook',
		iconColor: '#0865FE',
		icon: 'facebook',
		getUrl: ({ pageUrl }) =>
			`https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`,
	},
	{
		id: 'linkedin',
		label: 'Share on LinkedIn',
		iconColor: '#006EAB',
		icon: 'linkedin',
		getUrl: ({ pageUrl, pageTitle }) =>
			`https://www.linkedin.com/shareArticle?url=${pageUrl}&title=${pageTitle}`,
	},
	{
		id: 'reddit',
		label: 'Share on Reddit',
		iconColor: '#F54300',
		icon: 'reddit',
		getUrl: ({ pageUrl, pageTitle }) =>
			`https://reddit.com/submit?url=${pageUrl}&title=${pageTitle}`,
	},
];

/**
 * A button that opens a popover with share options
 *
 * CSS Custom Properties:
 * - `--share-button-backdrop-filter-override`: The backdrop filter to apply to the share button
 * - `--share-button-background-color-override`: The background color to apply to the share button
 * - `--share-button-background-color-hover-override`: The background color to apply to the share button on hover
 * - `--share-button-background-color-disabled-override`: The background color to apply to the share button when disabled
 * - `--share-button-disabled-text-opacity-override`: The opacity to apply to the text of the share button when disabled
 * - `--share-button-menu-background-override`: The background color to apply to the share button menu
 */
const ShareButton = forwardRef<HTMLButtonElement, ShareButtonProps>(
	function ShareButton(
		{
			className = '',
			popoverArgs,
			buttonIcon = {
				def: faArrowUpFromBracket,
			},
			buttonText,
			colorVariant = 'light',
			pageUrl,
			pageTitle,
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
			size: 'small',
			startIcon: buttonIcon,
			className: styles['share-button-trigger'],
			...sanitizedArgs,
		};

		return (
			<ErrorBoundary name='ShareButton'>
				<div className={classes}>
					{buttonText?.length ? (
						<Button
							ref={ref}
							{...buttonProps}
						>
							{buttonText}
						</Button>
					) : (
						<Button
							ref={ref}
							{...buttonProps}
						/>
					)}
					<PopoverStyles />
					<div
						{...popover}
						aria-label='Share Menu'
					>
						<div className={styles['share-menu']}>
							{shareMenuItems.map((item) => (
								<SocialIcon
									className={
										styles['share-menu-item']
									}
									style={
										{
											'--icon-color':
												item.iconColor ||
												'var(--gray-600)',
										} as CSSProperties
									}
									key={item.id}
									socialName={item.icon}
									customIcon={item.customIcon}
									aria-label={item.label}
									sizeVariant='md'
									link={{
										url: item.getUrl({
											pageUrl: encodeURIComponent(
												pageUrl ||
													window.location
														.href,
											),
											pageTitle:
												encodeURIComponent(
													pageTitle ||
														document.title,
												),
										}),
										target: '_blank',
									}}
								/>
							))}
						</div>
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default ShareButton;
