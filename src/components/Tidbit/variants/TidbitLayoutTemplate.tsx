import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import {
	SVComponentWithRef,
	SVSharedCollectionTypeBase,
} from '../../../types/shared';
import { Text } from '../../Text';
import LineClamp from '../../LineClamp';
import { WrapLink } from '../../Link';
import { injectDangerousHtml } from '../../../utils/utils';
import styles from '../Tidbit.module.css';

export type TidbitLayoutTemplateProps = Pick<
	SVSharedCollectionTypeBase,
	'title' | 'link' | 'heading' | 'description' | 'teaser'
> & {
	/**
	 * Sets the meta text above the title. This can be text or a component.
	 */
	metaTextTitle?: React.ReactNode;
	/**
	 * Sets the meta text below the title. This can be text or a component.
	 */
	metaTextBody?: React.ReactNode;
} & SVComponentWithRef<'article'>;

const TidbitLayoutTemplate = ({
	link,
	title,
	description,
	teaser,
	heading = 2,
	metaTextTitle,
	metaTextBody,
	className = '',
	ref,
	...otherProps
}: TidbitLayoutTemplateProps) => {
	const classes = getClasses({
		classes: ['tidbit', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<article
			className={classes}
			ref={ref}
			{...otherProps}
		>
			{metaTextTitle && (
				<Text
					as='span'
					variant='textSm'
					weight='medium'
					className={styles['tidbit-meta-title']}
				>
					{metaTextTitle}
				</Text>
			)}

			<WrapLink
				className={styles['title-text']}
				link={link}
			>
				<Text
					className={styles['tidbit-title']}
					as={`h${heading}`}
					variant='textLg'
					weight='semibold'
				>
					{title}
				</Text>
			</WrapLink>

			{metaTextBody && (
				<Text
					as='span'
					variant='textSm'
					weight='medium'
					className={styles['tidbit-meta-body']}
				>
					{metaTextBody}
				</Text>
			)}

			{(description || teaser) && (
				<LineClamp
					className={styles['tidbit-description-clamp']}
					maxLine={2}
				>
					<Text
						as='p'
						variant='bodySm'
						className={styles['tidbit-description']}
						{...injectDangerousHtml(description || teaser)}
					/>
				</LineClamp>
			)}
		</article>
	);
};
export default TidbitLayoutTemplate;
