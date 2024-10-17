import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent } from '../../../types/shared';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import OfferDateValid from '../../OfferDateValid';
import styles from './OfferPostcard.module.css';

export type OfferPostcardProps = SVComponent &
	Omit<PostcardLayoutProps, 'slideType'> &
	React.HTMLAttributes<HTMLElement>;

const OfferPostcard = forwardRef<HTMLDivElement, OfferPostcardProps>(
	function OfferPostcard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['postcard-offer', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<PostcardLayout
				ref={ref}
				className={classes}
				data={data}
				slideType='slide'
				heading={heading}
				{...otherProps}
			>
				<div className={styles['text-content']}>
					{!!data.listings?.[0] && (
						<WrapLink
							className={styles['listing-wrapper']}
							link={
								data.listings[0].url
									? { url: data.listings[0].url }
									: null
							}
						>
							<Text
								className={styles.listing}
								variant='textSm'
								weight='medium'
							>
								{data.listings?.[0].title}
							</Text>
						</WrapLink>
					)}
					{(!!data.startDate || !!data.endDate) && (
						<Text
							className={styles['valid-dates']}
							variant='textSm'
							weight='medium'
						>
							<OfferDateValid
								startDate={data.startDate}
								endDate={data.endDate}
							/>
						</Text>
					)}
				</div>
			</PostcardLayout>
		);
	},
);

export default OfferPostcard;
