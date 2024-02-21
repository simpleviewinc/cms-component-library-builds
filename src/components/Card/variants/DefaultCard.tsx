import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import LineClamp from '../../LineClamp';
import styles from '../Card.module.css';

const DefaultCard = forwardRef<HTMLElement, CardLayoutTemplateProps>(
	function DefaultCard(
		{
			data,
			heading = 2,
			photoCredit,
			hidePhotoCreditIcon,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['card-slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<CardLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				photoCredit={photoCredit}
				hidePhotoCreditIcon={hidePhotoCreditIcon}
				{...otherProps}
				className={classes}
			>
				{!!data.description?.trim().length && (
					<LineClamp maxLine={3}>
						<Text
							className={styles.description}
							variant='bodySm'
							weight='medium'
						>
							{data.description}
						</Text>
					</LineClamp>
				)}
			</CardLayoutTemplate>
		);
	},
);

export default DefaultCard;
