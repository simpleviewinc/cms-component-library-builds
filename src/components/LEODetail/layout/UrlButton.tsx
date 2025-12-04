import React, { forwardRef } from 'react';
import {
	faChevronRight,
	faGlobe,
} from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import Link, { LinkProps } from '../../Link';
import Icon, { IconProps } from '../../Icon';
import styles from '../LEODetail.module.css';

export type UrlButtonProps = {
	/**
	 * The URL for the link.
	 */
	url: string;
	/**
	 * The URL for the link.
	 */
	variant?: LinkProps['variant'];
	/**
	 * The link's text.
	 */
	text?: string;
	/**
	 * The link's starting icon.
	 */
	startIcon?: IconProps | null;
	/**
	 * A control to use the ending icon. Must be true to be able to use `endIcon`.
	 */
	useEndIcon?: boolean;
	/**
	 * The link's ending icon. Only active if `useEndIcon` is true.
	 */
	endIcon?: IconProps;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLAnchorElement>;

const UrlButton = forwardRef<HTMLAnchorElement, UrlButtonProps>(
	function UrlButton(
		{
			url,
			variant = 'primary',
			text = 'Visit Website',
			startIcon = {
				def: faGlobe,
				iconSize: 'md',
			},
			useEndIcon,
			endIcon = {
				def: faChevronRight,
				iconSize: 'md',
			},
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'link-button',
				useEndIcon ? 'icons' : '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='UrlButton'>
				<Link
					ref={ref}
					className={classes}
					to={{ url }}
					variant={variant}
					{...otherProps}
				>
					<span className={styles['link-button-content']}>
						{startIcon !== null && <Icon {...startIcon} />}
						{text}
						{useEndIcon && <Icon {...endIcon} />}
					</span>
				</Link>
			</ErrorBoundary>
		);
	},
);

export default UrlButton;
