import React, { forwardRef } from 'react';
import TidbitLayoutTemplate, { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import { WrapLink } from '../../Link';
import Image from '../../Image';
import styles from '../Tidbit.module.css';

const RestaurantTidbit = forwardRef<HTMLElement, TidbitLayoutTemplateProps>(
	function RestaurantTidbit(
		{ data, heading = 2, sizeVariant, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['restaurant', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const metaTextTitle = data.subcats && data.subcats[0].title;

		const metaTextBody = data.rating ? (
			<WrapLink
				className={styles.rating}
				link={{
					url: data.rating.link,
					target: '_blank',
				}}
			>
				<Image
					defaultSource={{
						imageUrl: data.rating.image,
					}}
					alt={`${data.rating.rating} star rating`}
				/>
			</WrapLink>
		) : undefined;

		return (
			<TidbitLayoutTemplate
				className={classes}
				data={data}
				heading={heading}
				metaTextTitle={metaTextTitle}
				metaTextBody={metaTextBody}
				sizeVariant={sizeVariant}
				ref={ref}
				{...otherProps}
			/>
		);
	},
);

export default RestaurantTidbit;