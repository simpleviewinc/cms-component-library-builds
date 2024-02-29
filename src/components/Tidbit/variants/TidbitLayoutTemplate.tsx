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
	 * Determines the the size of the Tidbit.
	 */
	sizeVariant?: 'sm' | 'md';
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
		sizeVariant = 'sm',
		metaTextTitle,
		metaTextBody,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'tidbit',
			sizeVariant,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<article
			className={classes}
			ref={ref}
			{...otherProps}
		>
			{metaTextTitle && (
				<LineClamp maxLine={1}>
					<Text
						as='span'
						variant='textSm'
						weight='medium'
						className={styles['tidbit-meta-title']}
					>
						{metaTextTitle}
					</Text>
				</LineClamp>
			)}

			<Text
				className={styles['tidbit-title']}
				as={`h${heading}`}
				variant={sizeVariant === 'sm' ? 'textLg' : 'textXl'}
				weight='semibold'
			>
				<WrapLink link={data.link}>{data.title}</WrapLink>
			</Text>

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
				<LineClamp maxLine={sizeVariant === 'sm' ? 2 : 3}>
					<Text
						as='p'
						variant={
							sizeVariant === 'sm' ? 'bodySm' : 'bodyMd'
						}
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
