import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import OfferDateValid from '../../OfferDateValid';
import styles from '../Cover.module.css';
import { WrapLink } from '../../Link';

const OfferCover = forwardRef<HTMLElement, CoverLayoutTemplateProps>(
	function OfferCover(
		{
			data,
			heading = 2,
			sizeVariant,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['cover-offer', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<CoverLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				sizeVariant={sizeVariant}
				stickerType='none'
				{...otherProps}
				className={classes}
			>
				{!!data.listings?.length && (
					<WrapLink
						link={
							data.listings[0].url
								? { url: data.listings[0].url }
								: undefined
						}
					>
						<Text
							className={styles['listing-title']}
							variant={
								sizeVariant === 'sm'
									? 'textSm'
									: 'textMd'
							}
							weight='medium'
						>
							{data.listings[0].title}
						</Text>
					</WrapLink>
				)}
				{(!!data.startDate || !!data.endDate) && (
					<Text
						variant={
							sizeVariant === 'sm' ? 'textSm' : 'textMd'
						}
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
			</CoverLayoutTemplate>
		);
	},
);

export default OfferCover;
