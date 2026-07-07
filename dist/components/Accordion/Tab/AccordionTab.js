import React, { useContext } from 'react';
import { faMinusCircle, faPlusCircle, } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { useExpander } from '../../../hooks/useExpander';
import { Text } from '../../Text';
import Icon from '../../Icon';
import AccordionContext from '../AccordionContext';
import ErrorBoundary from '../../ErrorBoundary';
import styles from './AccordionTab.module.css';
/**
 * The AccordionTab component is a child of the Accordion component. Each AccordionTab is a distinct element with its own open state, heading, and content.
 */
const AccordionTab = ({ id, label, children, heading = 3, openIcon = faPlusCircle, closedIcon = faMinusCircle, className = '', disabled = false, style = {}, ref: refEl, ...otherProps }) => {
    const { defaultOpen } = useContext(AccordionContext);
    const isOpen = defaultOpen === 'all' ||
        defaultOpen === id ||
        (defaultOpen === null || defaultOpen === void 0 ? void 0 : defaultOpen.includes(id));
    const { ref, open, height, handleExpanderClick: toggleOpen, loaded, } = useExpander(isOpen);
    const classes = getClasses({
        classes: [
            'accordion-tab',
            open ? 'open' : '',
            disabled ? 'disabled' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Accordion Tab' },
        React.createElement("div", { className: classes, id: id, ref: refEl, ...otherProps },
            React.createElement(Text, { as: `h${heading}`, variant: 'displayMd', className: styles['accordion-heading'] },
                React.createElement("button", { className: styles['accordion-trigger'], "aria-expanded": open, "aria-controls": `${id}_content`, id: `${id}_tab`, type: 'button', disabled: disabled, onClick: () => toggleOpen() },
                    React.createElement(Text, { as: 'span', className: styles['accordion-title'] },
                        label,
                        React.createElement("span", { className: styles['expander-icon'], "aria-hidden": 'true' },
                            React.createElement(Icon, { def: openIcon, className: styles['open-icon'], iconSize: 'lg' }),
                            React.createElement(Icon, { def: closedIcon, className: styles['closed-icon'], iconSize: 'lg' }))))),
            React.createElement("div", { className: styles['accordion-inner'], id: `${id}_content`, role: 'region', style: {
                    height: open ? `${height}px` : 0,
                    ...style,
                }, "aria-labelledby": `${id}_tab` },
                React.createElement("div", { className: styles['accordion-content'], "aria-hidden": !open, ref: ref }, loaded && children)))));
};
export default AccordionTab;
