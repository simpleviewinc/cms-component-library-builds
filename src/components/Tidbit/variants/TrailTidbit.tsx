import React, { forwardRef } from 'react';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import styles from '../Tidbit.module.css';

export type TrailTidbitProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const TrailTidbit = forwardRef<
	HTMLElement,
	TrailTidbitProps
>(function TrailTidbit(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['trail', ...className.trim().split(' ')],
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

				{!!data.difficulty && (
					<Text
						as='span'
						variant='slideMeta'
						className={styles['tidbit-meta']}
					>
						{data.difficulty}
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

export default TrailTidbit;