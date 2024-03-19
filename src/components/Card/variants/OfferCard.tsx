import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import OfferDateValid from '../../OfferDateValid';
import { WrapLink } from '../../Link';
import styles from '../Card.module.css';

const OfferCard = forwardRef<HTMLElement, CardLayoutTemplateProps>(
	function OfferCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['card-offer', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.listings?.length ||
			!!data.startDate ||
			!!data.endDate;

		return (
			<CardLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				stickerType='none'
				{...otherProps}
				className={classes}
			>
				{hasDetailList && (
					<>
						{!!data.listings?.length && (
							<WrapLink
								className={
									styles['listing-title-wrapper']
								}
								link={
									data.listings[0].url
										? { url: data.listings[0].url }
										: undefined
								}
							>
								<Text
									className={styles['listing-title']}
									variant='textSm'
									weight='medium'
								>
									{data.listings[0].title}
								</Text>
							</WrapLink>
						)}
						{(!!data.startDate || !!data.endDate) && (
							<Text
								className={styles['offer-valid-dates']}
								variant='textSm'
								weight='medium'
							>
								<OfferDateValid
									startDate={
										data.startDate
											? new Date(data.startDate)
											: undefined
									}
									endDate={
										data.endDate
											? new Date(data.endDate)
											: undefined
									}
								/>
							</Text>
						)}
					</>
				)}
			</CardLayoutTemplate>
		);
	},
);

export default OfferCard;
