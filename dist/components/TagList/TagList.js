import React from 'react';
import { faEllipsis } from '@fortawesome/pro-regular-svg-icons';
import IconButton from '../IconButton';
import Tag from '../Tag';
import { getClasses } from '../../lib/componentLib';
import usePopover from '../../hooks/usePopover';
import ErrorBoundary from '../ErrorBoundary';
import tagStyles from '../Tag/Tag.module.css';
import styles from './TagList.module.css';
/**
 * A list of tags that can be expanded to show more tags
 */
const TagList = ({ className = '', tags, itemsToShow = 2, ref, ...props }) => {
    const [popover, trigger, PopoverStyles] = usePopover({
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
    return (React.createElement(ErrorBoundary, { name: 'Tag List' },
        React.createElement("ul", { ref: ref, className: classes, ...props },
            showableTags.map((tag) => (React.createElement("li", { key: tag.title, "data-placement": 'shown' },
                React.createElement(Tag, { title: tag.title, link: tag.link })))),
            overflowTags.length > 0 && (React.createElement("li", { className: styles.dropdown },
                React.createElement(IconButton, { def: faEllipsis, className: dropdownToggleClasses, variant: 'inherit', label: 'more tags', ...trigger }),
                React.createElement("ul", { ...popover, className: [
                        styles['dropdown-menu'],
                        popover.className,
                    ].join(' ') },
                    React.createElement(PopoverStyles, null),
                    overflowTags.map((tag) => (React.createElement("li", { key: tag.title, "data-placement": 'overflow' },
                        React.createElement(Tag, { title: tag.title, link: tag.link }))))))))));
};
export default TagList;
