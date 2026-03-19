import React from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import PhotoCredit from '../../PhotoCredit';
import LineClamp from '../../LineClamp';
import { Text } from '../../Text';
import { getClasses } from '../../../lib/componentLib';
import { injectDangerousHtml } from '../../../utils/utils';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from '../ImageTidbit.module.css';

export interface DefaultImageTidbitProps
	extends ImageTidbitLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'description' | 'credit'> {
	/**
	 * An option for the Default slide variant to hide or display the photo credit.
	 */
	hidePhotoCredit?: boolean;
}

const DefaultImageTidbit = ({
	heading = 2,
	hidePhotoCredit = false,
	className = '',
	description,
	credit,
	ref,
	...otherProps
}: DefaultImageTidbitProps) => {
	const classes = getClasses({
		classes: ['slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ImageTidbitLayoutTemplate
			className={classes}
			heading={heading}
			ref={ref}
			{...otherProps}
		>
			{description && (
				<LineClamp maxLine={2}>
					<Text
						className={styles.description}
						variant='bodySm'
						{...injectDangerousHtml(description)}
					/>
				</LineClamp>
			)}
			{!hidePhotoCredit && credit && (
				<PhotoCredit
					className={styles['photo-credit']}
					variant='uncontained'
					title={credit}
				/>
			)}
		</ImageTidbitLayoutTemplate>
	);
};

export default DefaultImageTidbit;
