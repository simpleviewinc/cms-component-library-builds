import React from 'react';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import { WrapLink } from '../../Link';
import Rating from '../../Rating';
import styles from '../Tidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface AttractionTidbitProps
	extends TidbitLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'region' | 'rating'> {}

const AttractionTidbit = ({
	heading = 2,
	className = '',
	region,
	rating,
	ref,
	...otherProps
}: AttractionTidbitProps) => {
	const classes = getClasses({
		classes: ['attraction', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<TidbitLayoutTemplate
			className={classes}
			heading={heading}
			metaTextTitle={region?.title}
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

export default AttractionTidbit;
