import React, { forwardRef } from 'react';
import { SVComponentWithChildren } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import PhotoCredit from '../../PhotoCredit';
import SlideMedia from '../../SlideMedia';
import styles from '../Billboard.module.css';

export type BillboardLayoutTemplateProps = {
	data: DataType;
	photoCredit?: string;
	hidePhotoCreditIcon?: boolean;
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLElement>;

const BillboardLayoutTemplate = forwardRef<
	HTMLElement,
	BillboardLayoutTemplateProps
>(function BillboardLayoutTemplate(
	{
		data,
		children,
		photoCredit = undefined,
		hidePhotoCreditIcon = false,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: className.trim().split(' '),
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
					{children}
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
						className={styles['billboard-img-cont']}
						asset={{
							id: data.asset._id,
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
});

export default BillboardLayoutTemplate;
