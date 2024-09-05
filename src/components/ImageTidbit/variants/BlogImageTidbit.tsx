import React, { forwardRef } from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import LineClamp from '../../LineClamp';
import { Text } from '../../Text';
import { getClasses } from '../../../lib/componentLib';
import styles from '../ImageTidbit.module.css';

const BlogImageTidbit = forwardRef<
	HTMLElement,
	ImageTidbitLayoutTemplateProps
>(function BlogImageTidbit(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['blog', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ImageTidbitLayoutTemplate
			className={classes}
			data={data}
			heading={heading}
			ref={ref}
			{...otherProps}
		>
			{data.teaser && (
				<LineClamp maxLine={2}>
					<Text
						className={styles.description}
						variant='bodySm'
					>
						{data.teaser}
					</Text>
				</LineClamp>
			)}
		</ImageTidbitLayoutTemplate>
	);
});

export default BlogImageTidbit;
