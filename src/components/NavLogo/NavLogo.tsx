import React from 'react';
import { SVComponent } from '../../types/shared';

import styles from './NavLogo.module.css';
import Link, { LinkAsset } from '../Link';
import Image, { ImageProps } from '../Image';

export type NavLogoProps = {
	/**
	 * Defaults to `/`, where to link when logo is clicked
	 */
	link?: LinkAsset;
	/**
	 * Defaults to "Go to homepage", the label for the logo image link
	 */
	label?: string;
	/**
	 * Sets the logo image, accepts either `ImageProps` or a React node for an SVG image
	 */
	asset: ImageProps | React.ReactNode;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const LogoLink = ({
	link,
	label,
	children,
}: {
	link: LinkAsset;
	label: string;
	children: React.ReactNode;
}) => {
	return (
		<Link
			className={styles['nav-logo']}
			aria-label={label}
			to={link}
		>
			{children}
		</Link>
	);
};

const NavLogo: React.FC<NavLogoProps> = ({
	link = { url: '/', target: '_self' },
	label = 'Go to homepage',
	asset,
}) => {
	if (React.isValidElement(asset)) {
		return (
			<LogoLink
				link={link}
				label={label}
			>
				{asset}
			</LogoLink>
		);
	}

	const img = asset as ImageProps;
	return (
		<LogoLink
			link={link}
			label={label}
		>
			<Image
				id={img?.id}
				alt={img?.altText}
				aria-hidden='true'
				sources={img?.sources}
				defaultSource={img?.defaultSource}
				altText={img?.altText}
				loading={img?.loading}
				dimensions='unset'
			/>
		</LogoLink>
	);
};

export default NavLogo;
