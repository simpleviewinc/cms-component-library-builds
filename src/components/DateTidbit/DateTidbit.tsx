import React from 'react';
import {
	SVComponentWithRef,
	SVSharedCollectionTypeBase,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { WrapLink } from '../Link';
import DateComponent from '../Date/DateComponent';
import { Text } from '../Text';
import LineClamp from '../LineClamp';
import ErrorBoundary from '../ErrorBoundary';
import { injectDangerousHtml } from '../../utils/utils';
import styles from './DateTidbit.module.css';

export type DateTidbitProps = Pick<
	SVSharedCollectionTypeBase,
	'title' | 'link' | 'heading' | 'description' | 'venue' | 'category'
> & {
	/**
	 * Date to display next to content.
	 */
	date?: string;
} & SVComponentWithRef<'article'>;

/**
 * The `DateTidbit` component displays information about a date or event.
 */
const DateTidbit = ({
	title,
	description,
	link,
	date,
	venue,
	category,
	heading = 3,
	className = '',
	ref,
	...args
}: DateTidbitProps) => {
	const classes = getClasses({
		classes: ['date-tidbit', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='DateTidbit'>
			<article
				ref={ref}
				className={classes}
				{...args}
			>
				{date && (
					<DateComponent
						date={date}
						variant='sticker'
						sizeVariant='md'
					/>
				)}
				<div className={styles['text-wrapper']}>
					<WrapLink
						link={link}
						className={styles['title-text']}
					>
						<Text
							as={`h${heading}`}
							variant='textLg'
							weight='semibold'
							className={styles.title}
						>
							{title}
						</Text>
					</WrapLink>
					{venue ? (
						<>
							<Text
								variant='textSm'
								weight='medium'
							>
								<WrapLink
									className={`${styles.venue} ${styles['meta-text']}`}
									link={
										venue.url
											? {
													url: venue.url,
													target: '_blank',
											  }
											: undefined
									}
								>
									{venue.title}
								</WrapLink>
							</Text>
							{category && (
								<Text
									className={`${styles.cat} ${styles['meta-text']}`}
									variant='textSm'
									weight='medium'
								>
									{category.title}
								</Text>
							)}
						</>
					) : (
						description && (
							<LineClamp maxLine={2}>
								<Text
									as='p'
									variant='bodySm'
									weight='regular'
									className={styles.description}
									{...injectDangerousHtml(
										description,
									)}
								/>
							</LineClamp>
						)
					)}
				</div>
			</article>
		</ErrorBoundary>
	);
};
export default DateTidbit;
