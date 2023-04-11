import React, { forwardRef } from 'react';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import styles from '../Tidbit.module.css';

export type TourTidbitProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const TourTidbit = forwardRef<
	HTMLElement,
	TourTidbitProps
>(function TourTidbit(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['tour', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<article
			className={classes}
			ref={ref}
			{...otherProps}
		>
			<div className={styles.tidbit}>
				{!!data.isDTN && (
					<Text
						as='span'
						variant='slideSponsored'
						className={styles['tidbit-sponsored']}
					>
						Sponsored
					</Text>
				)}

				{!!data.time_range && (
					<Text
						as='span'
						variant='slideMeta'
						className={styles['tidbit-meta']}
					>
						{data.time_range}
					</Text>
				)}

				<Text
					className={styles['tidbit-primary']}
					as={`h${heading}`}
					variant={`heading${heading}`}
				>
					<WrapLink link={data.link}>
						{data.title}
					</WrapLink>
				</Text>

				{!!data.description && (
					<Text
						as='p'
						variant='slideBody'
						className={styles['tidbit-description']}
					>
						{data.description}
					</Text>
				)}
			</div>
		</article>
	);
});

export default TourTidbit;