import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './ShareButton.module.css';
import usePopover, {
	PopoverArgs,
} from '../../hooks/usePopover/usePopover';
import Button, { ButtonProps } from '../Button';
import Link from '../Link';
import Icon, { IconProps } from '../Icon';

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
	/**
	 * The URL of the page to share
	 */
	pageUrl?: string;
	/**
	 * The title of the page to share
	 */
	pageTitle?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const shareItems: {
	id: string;
	title: string;
	icon: {
		name: IconProps['name'];
		appearance: IconProps['appearance'];
	};
	getUrl: (args: { pageUrl: string; pageTitle: string }) => string;
}[] = [
	{
		id: 'email',
		title: 'Email',
		icon: {
			name: 'envelope',
			appearance: 'solid',
		},
		getUrl: ({ pageUrl, pageTitle }) =>
			`mailto:?subject=${pageTitle}&body=${pageUrl}`,
	},
	{
		id: 'twitter',
		title: 'Twitter',
		icon: {
			name: 'twitter',
			appearance: 'brands',
		},
		getUrl: ({ pageUrl, pageTitle }) =>
			`mailto:?subject=${pageTitle}&body=${pageUrl} https://twitter.com/share?url=${pageUrl}&text=${pageTitle}`,
	},
	{
		id: 'facebook',
		title: 'Facebook',
		icon: {
			name: 'facebook',
			appearance: 'brands',
		},
		getUrl: ({ pageUrl }) =>
			`https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`,
	},
	{
		id: 'linkedin',
		title: 'LinkedIn',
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
					<article
						className={styles['share-menu']}
						{...popover}
					>
						{shareItems.map((item) => (
							<Link
								key={item.id}
								to={{
									url: item.getUrl({
										pageUrl:
											pageUrl ||
											window.location.href,
										pageTitle:
											pageTitle || document.title,
									}),
									target: '_blank',
								}}
							>
								<Icon
									name={item.icon.name}
									appearance={item.icon.appearance}
								/>
							</Link>
						))}
					</article>
				</div>
			</ErrorBoundary>
		);
	},
);

export default ShareButton;
