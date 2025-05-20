import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Avatar, {
	type AvatarSizeOption,
	type AvatarProps,
} from '../Avatar/Avatar';
import { LinkAsset, WrapLink } from '../Link';
import styles from './AvatarGroup.module.css';

export type AvatarGroupProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
	/**
	 * Data for the Avatar image component.
	 */
	avatarData: AvatarProps;
	/**
	 * The text for the first line of text next to the image.
	 */
	headerText?: string;
	/**
	 * The text for the second line of text next to the image.
	 */
	subHeaderText?: string;
	/**
	 * The link object for the avatar group.
	 */
	link?: LinkAsset;
	/**
	 * Sets the size of the avatar group.
	 */
	sizeVariant?: Exclude<AvatarSizeOption, 'xs' | '2xl' | 'custom'>;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * An avatar image with related text fields.
 */
const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
	function AvatarGroup(
		{
			avatarData,
			headerText,
			subHeaderText,
			link,
			sizeVariant = 'md',
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'avatar-group',
				sizeVariant,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const ariaLabel = otherProps?.['aria-label'];
		const sanitizedArgs = { ...otherProps };
		delete sanitizedArgs['aria-label'];

		return (
			<ErrorBoundary name='Avatar Group'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				>
					<WrapLink
						className={styles.wrapper}
						aria-label={ariaLabel}
						link={link?.url ? { url: link.url } : undefined}
					>
						<Avatar
							{...avatarData}
							avatarSize={sizeVariant}
						/>
						<div>
							<p className={styles.header}>
								{headerText}
							</p>
							{subHeaderText && (
								<p className={styles['sub-header']}>
									{subHeaderText}
								</p>
							)}
						</div>
					</WrapLink>
				</div>
			</ErrorBoundary>
		);
	},
);

export default AvatarGroup;
