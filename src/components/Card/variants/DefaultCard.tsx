import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import LineClamp from '../../LineClamp';
import styles from '../Card.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export type DefaultCardProps = Pick<
	SVSharedCollectionTypeBase,
	'description' | 'photoCredit'
> &
	CardLayoutTemplateProps;

const DefaultCard = ({
	description,
	heading = 2,
	photoCredit,
	hidePhotoCreditIcon,
	className = '',
	ref,
	...otherProps
}: DefaultCardProps) => {
	const classes = getClasses({
		classes: ['card-slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CardLayoutTemplate
			ref={ref}
			heading={heading}
			photoCredit={photoCredit}
			hidePhotoCreditIcon={hidePhotoCreditIcon}
			{...otherProps}
			className={classes}
		>
			{description && (
				<LineClamp maxLine={3}>
					<Text
						className={styles.description}
						variant='bodySm'
						weight='medium'
						{...injectDangerousHtml(description)}
					/>
				</LineClamp>
			)}
		</CardLayoutTemplate>
	);
};
export default DefaultCard;
