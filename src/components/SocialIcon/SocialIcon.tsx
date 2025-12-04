import React, { forwardRef } from 'react';
import { faFacebookF, faInstagram, faLinkedin, faReddit, faSnapchat, faTiktok, faTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { LinkAsset, WrapLink } from '../Link';
import Icon, { IconProps } from '../Icon';
import ErrorBoundary from '../ErrorBoundary';
import styles from './SocialIcon.module.css';

export enum LEOSocialMap {
	serviceid_4 = 'facebook',
	serviceid_1 = 'twitter-x',
	serviceid_2 = 'youtube',
	serviceid_10 = 'linkedin',
	serviceid_12 = 'pinterest',
	serviceid_13 = 'instagram',
	serviceid_17 = 'snapchat',
}

export const socialTypes = {
	'facebook': faFacebookF,
	'instagram': faInstagram,
	'snapchat': faSnapchat,
	'tiktok': faTiktok,
	'twitter-x': faTwitter,
	'youtube': faYoutube,
	'linkedin': faLinkedin,
	'reddit': faReddit,
} as const;

export type SocialTypes = typeof socialTypes;

export type SocialTypeOption = keyof SocialTypes | 'custom';

export type SocialIconProps = {
	/**
	 * The socials icon to display
	 */
	socialName: SocialTypeOption;
	/**
	 * Sets the size of the icon
	 */
	sizeVariant?: 'sm' | 'md' | 'lg';
	/**
	 * The social link for the icon.
	 */
	link?: LinkAsset;
	/**
	 * The 'custom' socials icon to display
	 */
	customIcon?: IconProps;
} & SVComponent &
	(
		| React.HTMLAttributes<HTMLAnchorElement>
		| React.HTMLAttributes<HTMLSpanElement>
	);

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
const SocialIcon = forwardRef<
	HTMLSpanElement | HTMLAnchorElement,
	SocialIconProps
>(function SocialIcon(
	{
		socialName,
		sizeVariant = 'sm',
		link,
		customIcon,
		className = '',
		...otherProps
	},
	ref,
) {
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

	return (
		<ErrorBoundary name='SocialIcons'>
			<WrapLink
				ref={ref}
				className={classes}
				link={link?.url ? link : null}
				aria-label={`visit our ${ariaLabel} page`}
				{...otherProps}
			>
				<Icon
					def={dispayedIcon.def}
					iconSize={dispayedIcon.iconSize}
					widthType={dispayedIcon.widthType}
				/>
			</WrapLink>
		</ErrorBoundary>
	);
});

export default SocialIcon;
