import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image';
import type WidgetImageType from '../../types/Widgets/ImageType';
import Icon, { type IconProps } from '../Icon';
import {
	useCloudinaryAsset,
	type GenerateSourcesProps,
} from '../../hooks';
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
	avatarAsset?: WidgetImageType | IconProps | React.ReactNode;
	/**
	 * The default image or icon to display if no `avatarImage` is provided.
	 */
	avatarDefaultAsset: WidgetImageType | IconProps | React.ReactNode;
	/**
	 * The size of the avatar.
	 */
	avatarSize?: AvatarSizeOption;
	/**
	 * If `avatarSize` is set to 'custom', sets the custom size of the icon as a number in 'rem' units
	 */
	customSize?: number;
	/**
	 * Image sources to override the default.
	 */
	imageSourceArgs?: GenerateSourcesProps;
	/**
	 * Aspect ratio of the avatar image
	 */
	avatarAspect?: [number, number];
	/**
	 * A link for the avatar.
	 */
	avatarLink?: LinkAsset;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * An avatar that displays an image or icon.
 */
const Avatar = forwardRef<HTMLDivElement, AvatarProps>(function Avatar(
	{
		avatarAsset,
		avatarDefaultAsset,
		avatarAspect = [1, 1],
		imageSourceArgs,
		avatarSize = 'md',
		customSize,
		avatarLink,
		style,
		className = '',
		...otherProps
	},
	ref,
) {
	const ariaLabel = otherProps?.['aria-label'];
	const sanitizedArgs = { ...otherProps };
	delete sanitizedArgs['aria-label'];

	const asset = avatarAsset || avatarDefaultAsset;

	const isImageType = (): boolean | undefined => {
		return (asset as WidgetImageType).resource_raw !== undefined;
	};
	const isIconProps = (): boolean | undefined => {
		return (asset as IconProps).name !== undefined;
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
		isImageType() === true ? (asset as WidgetImageType) : undefined;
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

	// Image handling
	let avatarDefaultSource;
	let avatarSources;
	let generateSourcesArgs: GenerateSourcesProps | undefined =
		imageSourceArgs;

	generateSourcesArgs = avatarImageAsset && {
		asset:
			avatarImageAsset.resource_raw.public_id ||
			avatarImageAsset.resource_raw.secure_url ||
			'',
		defaultSize: {
			width: avatarWidth * 16,
			aspect: avatarAspect[0] / avatarAspect[1],
		},
		defaultFormat: avatarImageAsset.resource_raw.format || 'jpg',
		gravity: avatarImageAsset.focal_point,
	};

	const { generateSources } = useCloudinaryAsset();
	if (generateSourcesArgs) {
		const { defaultSource, sources } = generateSources(
			generateSourcesArgs,
		);
		avatarDefaultSource = defaultSource;
		avatarSources = sources;
	}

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
					{avatarImageAsset && avatarDefaultSource && (
						<Image
							sources={avatarSources}
							defaultSource={avatarDefaultSource}
							altText={avatarImageAsset.alt_text}
							id={avatarImageAsset._id}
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
});

export default Avatar;
