import React, { forwardRef } from 'react';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import OfferDateValid from '../../OfferDateValid/OfferDateValid';
import styles from '../Tidbit.module.css';

export type OfferTidbitProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const OfferTidbit = forwardRef<
	HTMLElement,
	OfferTidbitProps
>(function OfferTidbit(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['offer', ...className.trim().split(' ')],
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

				{(!!data.startDate || !!data.endDate) && (
					<Text
						as='span'
						variant='slideMeta'
						className={styles['tidbit-meta']}
					>
						<OfferDateValid
							startDate={
								data.startDate
									? new Date(
											data.startDate,
										)
									: undefined
							}
							endDate={
								data.endDate
									? new Date(
											data.endDate,
										)
									: undefined
							}
						/>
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

				{!!data.listings?.length && (
					<Text
						as='p'
						variant='slideMeta'
						className={styles['tidbit-meta']}
					>
						{data.listings[0].title}
					</Text>
				)}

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

export default OfferTidbit;