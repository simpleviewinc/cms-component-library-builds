import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import LineClamp from '../../LineClamp';
import Link from '../../Link';
import BillboardLayoutTemplate from './BillboardLayoutTemplate';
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
				data.isDTN ? 'dtn' : '',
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
		const description = (
			<Text
				className={styles['billboard-description']}
				variant='bodySm'
				weight='medium'
			>
				{data.description}
			</Text>
		);
		const descriptionRender = data.isDTN ? (
			description
		) : (
			<LineClamp
				className={styles['billboard-description-clamp']}
				maxLine={2}
			>
				{description}
			</LineClamp>
		);

		return (
			<BillboardLayoutTemplate
				ref={ref}
				data={data}
				photoCredit={photoCredit}
				hidePhotoCreditIcon={hidePhotoCreditIcon}
				className={classes}
				{...otherProps}
			>
				<div className={styles['billboard-content']}>
					<hgroup
						role='group'
						aria-roledescription='Heading Group'
					>
						{!!subtitle && (
							<Text
								className={styles['billboard-subtitle']}
								variant='textSm'
								weight='medium'
								aria-roledescription='subtitle'
							>
								{subtitle}
							</Text>
						)}
						<Text
							className={styles['billboard-title']}
							id={`${data._id}_title`}
							as={`h${heading}`}
							variant='displayXs'
							weight='semibold'
						>
							{data.title}
						</Text>
					</hgroup>

					{!!data.description?.trim().length &&
						descriptionRender}
				</div>

				{!!data.link && !hideButtonLink && (
					<Link
						to={data.link}
						size='medium'
						variant='primary'
						className={styles['billboard-button']}
					>
						{buttonText}
					</Link>
				)}
			</BillboardLayoutTemplate>
		);
	},
);

export default ClassicBillboard;
