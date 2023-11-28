import React from 'react';
import { SVComponent } from '../../types/shared';

import styles from './NavLogo.module.css';
import { LinkAsset } from '../Link';
import { ImageType } from '../Image';

export type NavLogoProps = {
	/**
	 * Defaults to `/`, where to link when logo is clicked
	 */
	link?: LinkAsset;
	/**
	 * Sets the logo image
	 */
	asset: ImageType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const NavLogo: React.FC<NavLogoProps> = ({
	link,
	asset,
}) => {
	return <p className={styles['nav-logo']}>NavLogoStub</p>;
};

export default NavLogo;
