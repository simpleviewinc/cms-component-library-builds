import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image';
import type { MediaType } from '../../types/shared';
import Icon, { type IconProps } from '../Icon';
import { WrapLink, type LinkAsset } from '../Link';
import styles from './Avatar.module.css';

export enum AvatarSizes {
	'xs' = '1.5',
	'sm' = '2',
	'md' = '2.5',
	'lg' = '3',
	'xl' = '3.5',
	'2xl' = '4',
}

export enum AvatarSvgIconSizes {
	'xs' = '1',
	'sm' = '1.25',
	'md' = '1.5',
	'lg' = '1.75',
	'xl' = '2',
	'2xl' = '2',
}

export type AvatarSizeOption = keyof typeof AvatarSizes | 'custom';

export type AvatarProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
	/**
	 * An image or icon to be displayed.
	 */
	avatarAsset?: MediaType | IconProps | React.ReactNode;
	/**
	 * The default image or icon to display if no `avatarImage` is provided.
	 */
	avatarDefaultAsset: MediaType | IconProps | React.ReactNode;
	/**
	 * The size of the avatar container. If using a MediaType with image sources,
	 * ensure the image was generated with matching dimensions for optimal display.
	 */
	avatarSize?: AvatarSizeOption;
	/**
	 * If `avatarSize` is set to 'custom', sets the custom size of the avatar container
	 * as a number in 'rem' units. If using a MediaType with image sources, ensure the
	 * image was generated with matching dimensions for optimal display.
	 */
	customSize?: number;
	/**
	 * A link for the avatar.
	 */
	avatarLink?: LinkAsset;
} & SVComponentWithRef;

/**
 * An avatar that displays an image or icon.
 */
const Avatar = ({
	avatarAsset,
	avatarDefaultAsset,
	avatarSize = 'md',
	customSize,
	avatarLink,
	style,
	className = '',
	ref,
	...otherProps
}: AvatarProps) => {
	const ariaLabel = otherProps?.['aria-label'];
	const sanitizedArgs = { ...otherProps };
	delete sanitizedArgs['aria-label'];

	const asset = avatarAsset || avatarDefaultAsset;

	const isImageType = (): boolean | undefined => {
		return (asset as MediaType).defaultSource !== undefined;
	};
	const isIconProps = (): boolean | undefined => {
		return (asset as IconProps).def !== undefined;
	};
	const isSvgType = (): boolean | undefined => {
		return React.isValidElement(asset);
	};
	const classes = getClasses({
		classes: [
			'avatar',
			avatarSize === '2xl' ? 'xxl' : avatarSize,
			isIconProps() === true ? 'icon' : '',
			isImageType() === true ? 'image' : '',
			isSvgType() === true ? 'svg' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const avatarIconAsset =
		isIconProps() === true ? (asset as IconProps) : undefined;
	const avatarImageAsset =
		isImageType() === true ? (asset as MediaType) : undefined;
	const avatarSvgAsset =
		isSvgType() === true ? (asset as React.ReactNode) : undefined;

	const avatarWidth =
		avatarSize === 'custom'
			? Number(customSize)
			: Number(AvatarSizes[avatarSize]);
	const avatarSvgIconWidth =
		avatarSize === 'custom'
			? Number(customSize)
			: Number(AvatarSvgIconSizes[avatarSize]);

	const avatarStyles = {
		'--avatar-width': `${avatarWidth}rem`,
		...style,
	} as React.CSSProperties;

	return (
		<ErrorBoundary name='Avatar'>
			<div
				ref={ref}
				className={classes}
				style={avatarStyles}
				{...sanitizedArgs}
			>
				<WrapLink
					link={avatarLink}
					className={styles['avatar-wrapper']}
					aria-label={ariaLabel}
				>
					{avatarImageAsset && (
						<Image
							sources={avatarImageAsset.sources}
							defaultSource={
								avatarImageAsset.defaultSource
							}
							altText={avatarImageAsset.altText}
							id={avatarImageAsset.id}
						/>
					)}
					{avatarIconAsset && (
						<Icon
							iconSize={
								avatarIconAsset.iconSize || 'custom'
							}
							fixedWidth={
								avatarIconAsset.fixedWidth || true
							}
							customSize={avatarSvgIconWidth - 0.125}
							{...avatarIconAsset}
						/>
					)}
					{avatarSvgAsset && avatarSvgAsset}
				</WrapLink>
			</div>
		</ErrorBoundary>
	);
};
export default Avatar;
