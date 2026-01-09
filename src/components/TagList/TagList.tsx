import React, { forwardRef } from 'react';
import { faEllipsis } from '@fortawesome/pro-regular-svg-icons';
// import { createPortal } from 'react-dom';
import IconButton from '../IconButton';
import Tag, { TagProps } from '../Tag';
import { SVComponent } from '../../types/shared';
import styles from './TagList.module.css';
import tagStyles from '../Tag/Tag.module.css';
import { getClasses } from '../../lib/componentLib';
import usePopover from '../../hooks/usePopover';
import ErrorBoundary from '../ErrorBoundary';

export type TagListProps = {
	/**
	 * An array of tags to display
	 */
	tags: TagProps[];
	/**
	 * The number of tags to show before the overflow menu
	 */
	itemsToShow?: number;
} & SVComponent &
	React.HTMLAttributes<HTMLUListElement>;

/**
 * A list of tags that can be expanded to show more tags
 */
const TagList = forwardRef<HTMLUListElement, TagListProps>(
	function TagList(
		{ className = '', tags, itemsToShow = 2, ...props },
		ref,
	) {
		const [popover, trigger, PopoverStyles] = usePopover<
			HTMLUListElement,
			HTMLElement
		>({
			placement: {
				anchor: 'relative',
				position: 'bottom',
				alignment: 'start',
				gap: 2,
			},
		});

		const showableTags = tags.slice(0, itemsToShow);
		const overflowTags = tags.slice(itemsToShow);

		const classes = getClasses({
			classes: ['taglist', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const dropdownToggleClasses = getClasses({
			classes: ['dropdown-toggle', 'tag', 'tag-tag'],
			cssModules: [styles, tagStyles],
		});

		return (
			<ErrorBoundary name='Tag List'>
				<ul
					ref={ref}
					className={classes}
					{...props}
				>
					{showableTags.map((tag) => (
						<li
							key={tag.title}
							data-placement='shown'
						>
							<Tag
								title={tag.title}
								link={tag.link}
							/>
						</li>
					))}
					{overflowTags.length > 0 && (
						<li className={styles.dropdown}>
							<IconButton
								def={faEllipsis}
								className={dropdownToggleClasses}
								variant='inherit'
								label='more tags'
								{...trigger}
							/>
							<ul
								{...popover}
								className={[
									styles['dropdown-menu'],
									popover.className,
								].join(' ')}
							>
								<PopoverStyles />
								{overflowTags.map((tag) => (
									<li
										key={tag.title}
										data-placement='overflow'
									>
										<Tag
											title={tag.title}
											link={tag.link}
										/>
									</li>
								))}
							</ul>
						</li>
					)}
				</ul>
			</ErrorBoundary>
		);
	},
);
export default TagList;
