import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia, { AssetType } from '../../SlideMedia';
import { WrapLink, LinkAsset } from '../../Link';
import styles from '../Card.module.css';

export type NavItemCardProps = {
	data: {
		asset: AssetType;
		title: string;
		link?: LinkAsset;
	};
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const NavItemCard = forwardRef<HTMLElement, NavItemCardProps>(
	function NavItemCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: className.trim().split(' '),
			cssModules: [styles],
		});

		return (
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				<div className={styles['card-inner']}>
					<div className={styles.details}>
						<Text
							className={styles['card-title']}
							as={`h${heading}`}
							variant={`heading${heading}`}
						>
							<WrapLink link={data.link}>
								{data.title}
							</WrapLink>
						</Text>
					</div>

					<SlideMedia
						asset={data.asset}
						link={data.link}
					/>
				</div>
			</article>
		);
	},
);

export default NavItemCard;
