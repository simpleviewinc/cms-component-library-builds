import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import SlideMedia from '../../SlideMedia';
import { Text } from '../../Text';
import PhotoCredit from '../../PhotoCredit';
import Link from '../../Link';
import styles from '../Billboard.module.css';

export type ClassicBillboardProps = {
	data: DataType;
	heading?: HeadingType;
	photoCredit?: string;
	hidePhotoCreditIcon?: boolean;
	hideButtonLink?: boolean;
	buttonText?: string;
	hideSubtitle?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

const ClassicBillboard = forwardRef<HTMLElement, ClassicBillboardProps>(
	function ClassicBillboard(
		{
			data,
			heading = 1,
			photoCredit = undefined,
			hidePhotoCreditIcon = false,
			hideButtonLink = false,
			buttonText = 'Learn More',
			hideSubtitle = false,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'billboard-classic',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const subtitle = (() => {
			if (data.isDTN) return 'Sponsored';
			if (data.subtitle?.trim().length && !hideSubtitle)
				return data.subtitle;
			return undefined;
		})();

		return (
			<ErrorBoundary name='ClassicBillboard'>
				<section
					className={classes}
					ref={ref}
					aria-labelledby={`${data._id}_title`}
					{...otherProps}
				>
					<div className={styles['billboard-inner']}>
						<div className={styles['billboard-details']}>
							<div
								className={styles['billboard-content']}
							>
								<Text
									className={
										styles['billboard-title']
									}
									id={`${data._id}_title`}
									as={`h${heading}`}
									variant='displayXs'
									weight='semibold'
								>
									{!!subtitle && (
										<Text
											className={
												styles[
													'billboard-subtitle'
												]
											}
											variant='slideMeta'
											as='span'
										>
											{subtitle}
										</Text>
									)}

									{data.title}
								</Text>

								{!!data.description?.trim().length && (
									<div
										className={
											styles[
												'billboard-description-clamp'
											]
										}
									>
										<Text
											className={
												styles[
													'billboard-description'
												]
											}
											variant='bodySm'
											weight='medium'
										>
											{data.description}
										</Text>
									</div>
								)}
							</div>

							{!!data.link && !hideButtonLink && (
								<Link
									to={data.link}
									size='medium'
									variant='primary'
									className={
										styles['billboard-button']
									}
								>
									{buttonText}
								</Link>
							)}
						</div>

						<div
							className={styles['billboard-image-outer']}
						>
							{!!photoCredit?.trim().length && (
								<PhotoCredit
									className={
										styles['billboard-credit']
									}
									hideIcon={hidePhotoCreditIcon}
									variant='contained'
									title={photoCredit}
								/>
							)}
							<SlideMedia
								asset={{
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
			</ErrorBoundary>
		);
	},
);

export default ClassicBillboard;
