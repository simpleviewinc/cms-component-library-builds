import React, { CSSProperties, forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import usePopover, {
	PopoverArgs,
} from '../../hooks/usePopover/usePopover';
import Button, { ButtonProps } from '../Button';
import Link from '../Link';
import Icon, { IconProps } from '../Icon';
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

const shareItems: {
	id: string;
	title: string;
	iconColor: string;
	icon: {
		name: IconProps['name'];
		appearance: IconProps['appearance'];
	};
	getUrl: (args: { pageUrl: string; pageTitle: string }) => string;
}[] = [
	{
		id: 'email',
		title: 'Email',
		iconColor: 'var(--gray-600)',
		icon: {
			name: 'envelope',
			appearance: 'regular',
		},
		getUrl: ({ pageUrl, pageTitle }) =>
			`mailto:?subject=${pageTitle}&body=${pageUrl}`,
	},
	{
		id: 'twitter',
		title: 'Twitter',
		iconColor: 'var(--base-black)',
		icon: {
			name: 'x-twitter',
			appearance: 'brands',
		},
		getUrl: ({ pageUrl, pageTitle }) =>
			`https://twitter.com/share?url=${pageUrl}&text=${pageTitle}`,
	},
	{
		id: 'facebook',
		title: 'Facebook',
		iconColor: '#0865FE',
		icon: {
			name: 'facebook-f',
			appearance: 'brands',
		},
		getUrl: ({ pageUrl }) =>
			`https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`,
	},
	{
		id: 'linkedin',
		title: 'LinkedIn',
		iconColor: '#006EAB',
		icon: {
			name: 'linkedin',
			appearance: 'brands',
		},
		getUrl: ({ pageUrl, pageTitle }) =>
			`https://www.linkedin.com/shareArticle?url=${pageUrl}&title=${pageTitle}`,
	},
	{
		id: 'reddit',
		title: 'Reddit',
		iconColor: '#F54300',
		icon: {
			name: 'reddit',
			appearance: 'brands',
		},
		getUrl: ({ pageUrl, pageTitle }) =>
			`https://reddit.com/submit?url=${pageUrl}&title=${pageTitle}`,
	},
];

/**
 * A button that opens a popover with share options
 */
const ShareButton = forwardRef<HTMLButtonElement, ShareButtonProps>(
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
					<article {...popover}>
						<div className={styles['share-menu']}>
							{shareItems.map((item) => (
								<Link
									className={
										styles['share-menu-item']
									}
									style={
										{
											'--icon-color':
												item.iconColor,
										} as CSSProperties
									}
									key={item.id}
									to={{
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
								>
									<Icon
										className={
											styles['share-menu-icon']
										}
										iconSize='md'
										widthType='fixed'
										name={item.icon.name}
										appearance={
											item.icon.appearance
										}
									/>
								</Link>
							))}
						</div>
					</article>
				</div>
			</ErrorBoundary>
		);
	},
);

export default ShareButton;
