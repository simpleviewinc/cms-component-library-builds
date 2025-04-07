import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import SocialIcon from '../SocialIcon';
import type { SocialIconProps, SocialTypes } from '../SocialIcon/SocialIcon';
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
	address?: {
		line1: string;
		line2?: string;
		line3?: string;
	};
	contactInfo?: {title: string, link?: string}[];
	links?: {
		link: LinkAsset;
		title?: string;
	}[];
	socialMedia?: SocialMediaLinkType[];
	socialIconSize?: SocialIconProps['sizeVariant'];
	madeBy?: {
    prefixText?: string;
    logo?: NavLogoProps;
  };
	copyrightText?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The footer to place on all pages.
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
								<WrapLink link={{ url: `//maps.google.com/maps/?daddr=${address.line1 || ''} ${address.line2 || ''} ${address.line3 || ''}`, target: '_blank' }}>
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
						link={
							madeByLink
								? {
										url: madeByLink.url,
										target: madeByLink.target,
								  }
								: null
						}
					>
						{madeBy?.prefixText}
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
