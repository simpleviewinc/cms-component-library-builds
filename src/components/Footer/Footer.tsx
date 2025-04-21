import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import SocialIcon from '../SocialIcon';
import type {
	SocialIconProps,
	SocialTypes,
} from '../SocialIcon/SocialIcon';
import SocialIconContainer from '../SocialIconContainer';
import Link, { WrapLink, type LinkAsset } from '../Link';
import type { SocialMediaLinkType } from '../../types/data-types';
import NavLogo, { type NavLogoProps } from '../NavLogo';
import styles from './Footer.module.css';

export type FooterProps = {
	/**
	 * A logo to display.
	 */
	logo?: NavLogoProps;
	/**
	 * Address fields
	 */
	address?: {
		line1: string;
		line2?: string;
		line3?: string;
	};
	/**
	 * An array of contact info and any link for that information, such as a phone number or email.
	 */
	contactInfo?: { title: string; link?: string }[];
	/**
	 * An array os shortcut links.
	 */
	links?: {
		link: LinkAsset;
		title?: string;
	}[];
	/**
	 * An array of social media link types.
	 */
	socialMedia?: SocialMediaLinkType[];
	/**
	 * Sets the size of the Social Media icons.
	 */
	socialIconSize?: SocialIconProps['sizeVariant'];
	/**
	 * An object containing the infor for the `made by` information. `madeByText` will only show if there is not a logo.
	 */
	madeBy?: {
		madeByText?: string;
		logo?: NavLogoProps;
		ariaLabel?: string;
	};
	/**
	 * The copyright text to show at the bottom of the footer.
	 */
	copyrightText?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The footer component displays contact info, relevant links, and other useful information at the foot of the page.
 *
 *
 * The following CSS variables can be utilized to override default styles:
 * - `--footer-background-color-override`: Adjusts the background color of the footer.
 * - `--footer-madeby-copyright-background-color-override`: Adjusts background color of bottom part of the footer that contains the copyright information.
 * - `--footer-color-override`: Adjusts the font color for the text.
 * - `--footer-link-color-override`, `--footer-link-color-active-override`, `--footer-link-color-focus-override`, `--footer-link-color-hover-override`: Adjusts the font color for the shortcut links in all their states.
 * - `--footer-madeby-copyright-flex-direction-override`: Adjusts the content flex direction of the copyright container.
 * - `--footer-content-wrapper-flex-direction-override`: Adjusts the flex direction of the content.
 * - `--footer-content-wrapper-justify-content-override`: Adjusts the content justification of the content.
 * - `--footer-content-wrapper-padding-override`: Adjusts the padding of the of the footer content.
 * - `--footer-madeby-copyright-padding-override`: Adjusts the padding of the of the footer copyright content.
 * - `--footer-contact-font-size-override`, `--footer-contact-lineheight-override`, `--footer-contact-letterspacing-override`, `--footer-contact-font-weight-override`: Adjusts the font weight, size, line-height, and letter-spacing of the address and contact info.
 * - `--footer-contact-font-weight-override`: Adjusts the font weight of the address and contact info.
 * - `--social-icon-gap-override`: Adjusts the gap between each of the social icons.
 */
const Footer = forwardRef<HTMLDivElement, FooterProps>(function Footer(
	{
		logo,
		address,
		contactInfo,
		links,
		socialMedia,
		socialIconSize,
		madeBy,
		copyrightText,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: ['footer', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const madeByAsset = madeBy?.logo;
	const madeByLogo = madeByAsset?.asset;
	const madeByLink = madeByAsset?.link;

	return (
		<ErrorBoundary name='Footer'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				<div className={styles['content-wrapper']}>
					<div className={styles['company-info']}>
						{logo && logo.asset && (
							<NavLogo
								className={styles.logo}
								asset={logo.asset}
							/>
						)}
						<div className={styles['contact-info']}>
							{address && (
								<WrapLink
									link={{
										url: `//maps.google.com/maps/?daddr=${
											address.line1 || ''
										} ${address.line2 || ''} ${
											address.line3 || ''
										}`,
										target: '_blank',
									}}
								>
									<address>
										<p>{address.line1}</p>
										<p>{address.line2}</p>
										<p>{address.line3}</p>
									</address>
								</WrapLink>
							)}
							{contactInfo && contactInfo?.length > 0 && (
								<address>
									{contactInfo.map((info) => (
										<WrapLink
											key={info.title}
											link={
												info.link
													? { url: info.link }
													: null
											}
										>
											{info.title}
										</WrapLink>
									))}
								</address>
							)}
						</div>
					</div>
					<div className={styles.content}>
						{links && links.length > 0 && (
							<div className={styles.links}>
								{links.map((link) => (
									<Link
										key={link.title}
										to={link.link}
									>
										{link.title}
									</Link>
								))}
							</div>
						)}
						{socialMedia && socialMedia?.length > 0 && (
							<SocialIconContainer
								className={styles.socials}
							>
								{socialMedia?.map((icon) => (
									<li
										key={icon.social_network}
										className={styles.social}
									>
										<SocialIcon
											socialName={
												icon.social_network as keyof typeof SocialTypes
											}
											sizeVariant={
												socialIconSize || 'md'
											}
											link={icon.link}
										/>
									</li>
								))}
							</SocialIconContainer>
						)}
					</div>
				</div>
				<div className={styles['madeby-copyright']}>
					<WrapLink
						className={styles.madeby}
						aria-label={
							madeBy?.ariaLabel || 'Made by Simpleview'
						}
						link={
							madeByLink
								? {
										url: madeByLink.url,
										target: madeByLink.target,
								  }
								: null
						}
					>
						{madeBy?.madeByText}
						{React.isValidElement(madeByLogo) && madeByLogo}
					</WrapLink>
					<div className={styles.copyright}>
						{copyrightText}
					</div>
				</div>
			</div>
		</ErrorBoundary>
	);
});

export default Footer;
