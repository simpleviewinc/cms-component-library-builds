import React from 'react';
import {
	faFacebookF,
	faInstagram,
	faLinkedin,
	faReddit,
	faSnapchat,
	faTiktok,
	faXTwitter,
	faYoutube,
	faPinterest,
} from '@fortawesome/free-brands-svg-icons';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { LinkAsset, WrapLink } from '../Link';
import Icon, { IconProps } from '../Icon';
import ErrorBoundary from '../ErrorBoundary';
import styles from './SocialIcon.module.css';

export const socialTypes = {
	facebook: faFacebookF,
	instagram: faInstagram,
	snapchat: faSnapchat,
	tiktok: faTiktok,
	'twitter-x': faXTwitter,
	youtube: faYoutube,
	linkedin: faLinkedin,
	reddit: faReddit,
	pinterest: faPinterest,
} as const;

export type SocialTypes = typeof socialTypes;

export type SocialTypeOption = keyof SocialTypes | 'custom';

type SocialIconBaseProps = {
	/**
	 * The socials icon to display
	 */
	socialName: SocialTypeOption;
	/**
	 * Sets the size of the icon
	 */
	sizeVariant?: 'sm' | 'md' | 'lg';
	/**
	 * The 'custom' socials icon to display
	 */
	customIcon?: IconProps;
};

type SocialIconAnchorProps = SocialIconBaseProps & {
	/**
	 * The social link for the icon. When provided, renders as an `<a>` tag.
	 */
	link: LinkAsset;
} & SVComponentWithRef<'a'>;

type SocialIconSpanProps = SocialIconBaseProps & {
	/**
	 * When absent, renders as a `<span>` tag.
	 */
	link?: undefined;
} & SVComponentWithRef<'span'>;

export type SocialIconProps =
	| SocialIconAnchorProps
	| SocialIconSpanProps;

/**
 * The Social Icons component displays any number of social media links with icons, plus an optional title.
 *
 * The following CSS variables can be used to override default styles:
 * - `--social-icon-color-override` sets the icon color
 * - `--social-icon-background-override` sets the icon background color if `variant` is set to `link`
 * - `--social-icon-border-radius-override` sets the border radius.
 * - `--social-icon-aspect-ratio-override` sets the aspect-ratio.
 * - `--social-icon-width-override` sets the width of the entire clickable area.
 */
const SocialIcon = (props: SocialIconProps) => {
	const {
		socialName,
		sizeVariant = 'sm',
		link,
		customIcon,
		className = '',
		...otherProps
	} = props;

	const classes = getClasses({
		classes: [
			'social-icon',
			sizeVariant,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	let ariaLabel: string | undefined = socialName;

	let dispayedIcon: IconProps;
	if (socialName === 'custom' && customIcon) {
		dispayedIcon = customIcon;
		// handle edge cases where only name is passed.
		if (customIcon.widthType === undefined) {
			dispayedIcon.widthType = 'fixed';
		}
		if (customIcon.iconSize === undefined) {
			dispayedIcon.iconSize =
				sizeVariant === 'lg' ? 'xl' : sizeVariant;
		}
		if (link && link.url) {
			const domainName =
				link &&
				link?.url
					.replace(/^https?:\/\//, '')
					.replace(/^www\./, '')
					.split('.')[0];
			ariaLabel = domainName;
		}
	} else if (socialName !== 'custom') {
		dispayedIcon = {
			def: socialTypes[socialName],
			iconSize: sizeVariant === 'lg' ? 'xl' : sizeVariant,
			widthType: 'fixed',
		};
	} else {
		return <span />;
	}

	const iconNode = (
		<Icon
			def={dispayedIcon.def}
			iconSize={dispayedIcon.iconSize}
			widthType={dispayedIcon.widthType}
		/>
	);

	if (link) {
		return (
			<ErrorBoundary name='SocialIcons'>
				<WrapLink
					className={classes}
					link={link}
					aria-label={`visit our ${ariaLabel} page`}
					{...(otherProps as React.ComponentPropsWithRef<'a'>)}
				>
					{iconNode}
				</WrapLink>
			</ErrorBoundary>
		);
	}

	return (
		<ErrorBoundary name='SocialIcons'>
			<WrapLink
				className={classes}
				{...(otherProps as React.ComponentPropsWithRef<'span'>)}
			>
				{iconNode}
			</WrapLink>
		</ErrorBoundary>
	);
};

export default SocialIcon;
