import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import styles from '../Cover.module.css';

const EventCover = forwardRef<HTMLElement, CoverLayoutTemplateProps>(
	function EventCover(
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
			classes: ['cover-event', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const category = (() => {
			if (data.primary_cat) return data.primary_cat;
			if (data.cat) return data.cat;
			if (data.cats?.length) return data.cats[0];
			if (data.subcats?.length) return data.subcats[0];
			return null;
		})();

		return (
			<CoverLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				sizeVariant={sizeVariant}
				stickerType='date'
				stickerTitle={
					data.nextDate && `${new Date(data.nextDate)}`
				}
				{...otherProps}
				className={classes}
			>
				{!!data.venue && (
					<WrapLink
						link={
							data.venue.url
								? { url: data.venue.url }
								: undefined
						}
					>
						<Text
							className={styles.venue}
							variant={
								sizeVariant === 'sm'
									? 'textSm'
									: 'textMd'
							}
							weight='medium'
						>
							{data.venue.title}
						</Text>
					</WrapLink>
				)}

				{!!category && (
					<Text
						className={styles.cat}
						as='p'
						variant='textXs'
						weight='medium'
					>
						{category.title}
					</Text>
				)}
			</CoverLayoutTemplate>
		);
	},
);

export default EventCover;
