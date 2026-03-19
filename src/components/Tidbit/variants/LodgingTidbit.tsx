import React from 'react';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import { WrapLink } from '../../Link';
import Rating from '../../Rating';
import styles from '../Tidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface LodgingTidbitProps
	extends TidbitLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'rating' | 'category'> {}

const LodgingTidbit = ({
	heading = 2,
	className = '',
	category,
	rating,
	ref,
	...otherProps
}: LodgingTidbitProps) => {
	const classes = getClasses({
		classes: ['lodging', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<TidbitLayoutTemplate
			className={classes}
			heading={heading}
			metaTextTitle={category?.title}
			metaTextBody={
				rating && (
					<WrapLink
						className={styles.rating}
						link={{
							url: rating.link,
							target: '_blank',
						}}
					>
						<Rating
							ratingType='tripAdvisor'
							tripAdvisorRatingImageUrl={rating.image}
							rating={rating.rating}
						/>
					</WrapLink>
				)
			}
			ref={ref}
			{...otherProps}
		/>
	);
};

export default LodgingTidbit;
