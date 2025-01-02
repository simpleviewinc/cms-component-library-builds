import React, { forwardRef } from 'react';
import * as DataTypes from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import LineClamp from '../../LineClamp';
import { WrapLink } from '../../Link';
import styles from '../Tidbit.module.css';

export type TidbitLayoutTemplateProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
	/**
	 * Determines the heading tag in the card's content section.
	 */
	heading?: HeadingType;
	/**
	 * Sets the meta text above the title. This can be text or a component.
	 */
	metaTextTitle?: React.ReactNode;
	/**
	 * Sets the meta text below the title. This can be text or a component.
	 */
	metaTextBody?: React.ReactNode;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const TidbitLayoutTemplate = forwardRef<
	HTMLElement,
	TidbitLayoutTemplateProps
>(function TidbitLayoutTemplate(
	{
		data,
		heading = 2,
		metaTextTitle,
		metaTextBody,
		className = '',
		...otherProps
	},
	ref,
) {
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
				link={data.link}
			>
				<Text
					className={styles['tidbit-title']}
					as={`h${heading}`}
					variant='textLg'
					weight='semibold'
				>
					{data.title}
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

			{(data.description || data.teaser) && (
				<LineClamp
					className={styles['tidbit-description-clamp']}
					maxLine={2}
				>
					<Text
						as='p'
						variant='bodySm'
						className={styles['tidbit-description']}
					>
						{data.description || data.teaser}
					</Text>
				</LineClamp>
			)}
		</article>
	);
});

export default TidbitLayoutTemplate;
