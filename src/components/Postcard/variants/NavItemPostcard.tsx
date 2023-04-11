import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import styles from '../Postcard.module.css';
import { PostcardVariants, aspectRatios } from '../Postcard.types';

export type NavItemPostcardProps = {
	data: DataType;
	heading?: HeadingType;
	variant: keyof typeof PostcardVariants;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const NavItemPostcard = forwardRef<HTMLElement, NavItemPostcardProps>(
	function NavItemPostcard(
		{ data, heading = 2, className = '', variant, ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: [
				'postcard-nav-item',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				<div className={styles['postcard-inner']}>
					<div className={styles.details}>
						<Text
							className={styles['postcard-title']}
							as={`h${heading}`}
							variant='slideTitle'
						>
							<WrapLink link={data.link}>
								{data.title}
							</WrapLink>
						</Text>
					</div>

					<SlideMedia
						asset={{
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
						}}
						type={data.asset.type}
						link={data.link}
						aspectRatio={aspectRatios[variant]}
					/>
				</div>
			</article>
		);
	},
);

export default NavItemPostcard;
