import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import styles from '../Postcard.module.css';

export type NavItemPostcardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const NavItemPostcard = forwardRef<HTMLElement, NavItemPostcardProps>(
	function NavItemPostcard(
		{ data, heading = 2, className = '', ...otherProps },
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
							id: data.asset._id,
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
							altText: data.asset.altText || data.title,
						}}
						type={data.asset.type}
						link={data.link}
					/>
				</div>
			</article>
		);
	},
);

export default NavItemPostcard;
