import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import SlideMedia from '../../SlideMedia';
import { Text } from '../../Text';
import PhotoCredit from '../../PhotoCredit';
import styles from '../Billboard.module.css';

export type SlimBillboardProps = {
	data: DataType;
	heading?: HeadingType;
	photoCredit?: string;
	hidePhotoCreditIcon?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

const SlimBillboard = forwardRef<HTMLElement, SlimBillboardProps>(
	function SlimBillboard(
		{
			data,
			heading = 1,
			photoCredit = undefined,
			hidePhotoCreditIcon = false,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['billboard-slim', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<section
				className={classes}
				ref={ref}
				aria-labelledby={`${data._id}_title`}
				{...otherProps}
			>
				<div className={styles['billboard-inner']}>
					<div className={styles['billboard-details']}>
						<Text
							className={styles['billboard-title']}
							id={`${data._id}_title`}
							as={`h${heading}`}
							variant='displayXs'
							weight='semibold'
						>
							{data.title}
						</Text>
					</div>

					<div className={styles['billboard-image-outer']}>
						{!!photoCredit?.trim().length && (
							<PhotoCredit
								className={styles['billboard-credit']}
								hideIcon={hidePhotoCreditIcon}
								variant='contained'
								title={photoCredit}
							/>
						)}
						<SlideMedia
							asset={{
								defaultSource: {
									imageUrl: data.asset.thumbnail,
								},
								altText: data.asset.altText,
							}}
							type={data.asset.type}
							aria-label={data.title}
						/>
					</div>
				</div>
			</section>
		);
	},
);

export default SlimBillboard;
