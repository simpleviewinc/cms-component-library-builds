import React from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import LineClamp from '../../LineClamp';
import { Text } from '../../Text';
import { getClasses } from '../../../lib/componentLib';
import { injectDangerousHtml } from '../../../utils/utils';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from '../ImageTidbit.module.css';

export interface BlogImageTidbitProps
	extends ImageTidbitLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'teaser'> {}

const BlogImageTidbit = ({
	heading = 2,
	className = '',
	teaser,
	ref,
	...otherProps
}: BlogImageTidbitProps) => {
	const classes = getClasses({
		classes: ['blog', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ImageTidbitLayoutTemplate
			className={classes}
			heading={heading}
			ref={ref}
			{...otherProps}
		>
			{teaser && (
				<LineClamp maxLine={2}>
					<Text
						className={styles.description}
						variant='bodySm'
						{...injectDangerousHtml(teaser)}
					/>
				</LineClamp>
			)}
		</ImageTidbitLayoutTemplate>
	);
};

export default BlogImageTidbit;
