import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import PhotoCredit from '../../PhotoCredit';
import LineClamp from '../../LineClamp';
import { injectDangerousHtml } from '../../../utils/utils';
import styles from '../Cover.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export type DefaultCoverProps = Pick<
	SVSharedCollectionTypeBase,
	'photoCredit' | 'hidePhotoCreditIcon' | 'description' | 'credit'
> &
	CoverLayoutTemplateProps & { type?: 'default' };

const DefaultCover = ({
	photoCredit = true,
	hidePhotoCreditIcon = false,
	heading = 2,
	className = '',
	description,
	credit,
	ref,
	...otherProps
}: DefaultCoverProps) => {
	const classes = getClasses({
		classes: ['cover-default', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CoverLayoutTemplate
			ref={ref}
			heading={heading}
			{...otherProps}
			className={classes}
		>
			{description && (
				<Text
					className={styles.description}
					as='div'
					variant='bodyXs'
					weight='medium'
				>
					<LineClamp maxLine={2}>
						<Text {...injectDangerousHtml(description)} />
					</LineClamp>
				</Text>
			)}
			{credit && !!photoCredit && (
				<PhotoCredit
					className={styles['cover-photo-tag']}
					hideIcon={hidePhotoCreditIcon}
					variant='contained'
					title={credit}
				/>
			)}
		</CoverLayoutTemplate>
	);
};
export default DefaultCover;
