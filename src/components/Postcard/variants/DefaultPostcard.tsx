import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import LineClamp from '../../LineClamp';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from './DefaultPostcard.module.css';

export interface DefaultPostcardProps
	extends PostcardLayoutProps,
		Pick<SVSharedCollectionTypeBase, 'description'> {}

const DefaultPostcard = ({
	heading = 2,
	hidePhotoCredit,
	hidePhotoCreditIcon,
	className = '',
	description,
	ref,
	...otherProps
}: DefaultPostcardProps) => {
	const { sponsored } = otherProps;
	const classes = getClasses({
		classes: [
			'slide',
			'postcard-default',
			sponsored ? 'sponsored' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			sponsored={sponsored}
			heading={heading}
			hidePhotoCredit={hidePhotoCredit}
			hidePhotoCreditIcon={hidePhotoCreditIcon}
			{...otherProps}
		>
			<div className={styles['text-content']}>
				{description && (
					<LineClamp maxLine={2}>
						<Text
							className={styles.description}
							variant='bodySm'
							weight='medium'
							{...injectDangerousHtml(description)}
						/>
					</LineClamp>
				)}
			</div>
		</PostcardLayout>
	);
};

export default DefaultPostcard;
