import React, { forwardRef, useRef } from 'react';
// import { createPortal } from 'react-dom';
import IconButton from '../IconButton';
import Tag, { TagProps } from '../Tag';
import useToggle from '../../hooks/useToggle';
import useOnClickOutside from '../../hooks/useOnClickOutside';
import { SVComponent } from '../../types/shared';
import styles from './TagList.module.css';
import tagStyles from '../Tag/Tag.module.css';
import { getClasses } from '../../lib/componentLib';
import usePopover from '../../hooks/usePopover';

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
		const overflowRef = useRef<HTMLUListElement>(null);
		const toggleRef = useRef<HTMLButtonElement>(null);
		const [expanded, toggleExpanded] = useToggle();
		const popover = usePopover(toggleRef);

		const showableTags = tags.slice(0, itemsToShow);
		const overflowTags = tags.slice(itemsToShow);

		useOnClickOutside(
			overflowRef,
			(event: MouseEvent | TouchEvent) => {
				const target = event.target as Node;
				if (
					!toggleRef.current ||
					!toggleRef?.current.contains(target)
				) {
					if (expanded) {
						toggleExpanded();
					}
				}
			},
		);

		const classes = getClasses({
			classes: ['taglist', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const dropdownToggleClasses = getClasses({
			classes: ['dropdown-toggle', 'tag', 'tag-tag'],
			cssModules: [styles, tagStyles],
		});

		return (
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
					<>
						{overflowTags.map((tag) => (
							<li
								key={tag.title}
								className='sr-only'
							>
								<Tag
									title={tag.title}
									link={tag.link}
								/>
							</li>
						))}
						<li
							className={styles.dropdown}
							aria-hidden='true'
						>
							<IconButton
								ref={toggleRef}
								className={dropdownToggleClasses}
								iconName='ellipsis'
								variant='inherit'
								label={`${
									expanded ? 'hide' : 'show'
								} more tags`}
								aria-expanded={expanded}
								onClick={toggleExpanded}
							/>
							{popover(
								<ul
									ref={overflowRef}
									className={styles['dropdown-menu']}
									data-dropdown-expanded={expanded}
								>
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
								</ul>,
							)}
						</li>
					</>
				)}
			</ul>
		);
	},
);
export default TagList;
