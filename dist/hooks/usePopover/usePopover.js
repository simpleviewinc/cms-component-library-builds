import React, { useRef, useState, useEffect, useId, } from 'react';
import debounce from 'lodash-es/debounce';
function sortPlacements(placement) {
    let newPlacements = [];
    if (Array.isArray(placement)) {
        newPlacements = [...placement];
    }
    else {
        newPlacements.push(placement);
    }
    newPlacements = newPlacements.sort((a, b) => {
        if (!a.breakpoint) {
            return -1;
        }
        if (!b.breakpoint) {
            return 1;
        }
        return a.breakpoint - b.breakpoint;
    });
    return newPlacements;
}
const defaultStyles = ['position: absolute', 'z-index: 100'];
export default function usePopover({ placement = {
    anchor: 'relative',
    position: 'bottom',
    alignment: 'center',
    gap: 5,
}, dismiss = 'auto', } = {}) {
    const triggerRef = useRef(null);
    const wrapperRef = useRef(null);
    const role = 'dialog';
    const id = useId();
    const prefixedId = `popover-${id}`;
    const selector = `:where(#${prefixedId.replaceAll(':', '\\:')})`;
    const [styles, setStyles] = useState('');
    const [isOpen, setToggle] = useState(false);
    // Trigger state change from resize event
    const [resize, setResize] = useState(false);
    useEffect(() => {
        if (!wrapperRef.current || !triggerRef.current) {
            return undefined;
        }
        const wrapperElem = wrapperRef === null || wrapperRef === void 0 ? void 0 : wrapperRef.current;
        function handleResize() {
            if (wrapperElem === null || wrapperElem === void 0 ? void 0 : wrapperElem.matches(':popover-open')) {
                setResize((prev) => !prev);
            }
        }
        function handleToggle() {
            setToggle((prev) => !prev);
        }
        wrapperElem === null || wrapperElem === void 0 ? void 0 : wrapperElem.addEventListener('beforetoggle', handleToggle);
        const resizeEvents = ['resize', 'orientationchange', 'scroll'];
        const debounceResize = debounce(handleResize, 100);
        resizeEvents.forEach((event) => window.addEventListener(event, debounceResize));
        return () => {
            window.removeEventListener('beforetoggle', handleToggle);
            resizeEvents.forEach((event) => window.removeEventListener(event, debounceResize));
        };
    }, []);
    useEffect(() => {
        if (!wrapperRef.current || !triggerRef.current) {
            return;
        }
        requestAnimationFrame(() => {
            let baseStyles = [...defaultStyles];
            const breakpointStyles = [];
            baseStyles.push(`opacity: ${isOpen ? 1 : 0}`);
            if (isOpen) {
                const placements = sortPlacements(placement);
                placements.forEach((placementItem) => {
                    const { anchor = 'relative', breakpoint, gap = 5, } = placementItem;
                    const newStyles = breakpoint
                        ? []
                        : baseStyles;
                    const triggerElem = triggerRef === null || triggerRef === void 0 ? void 0 : triggerRef.current;
                    const wrapperElem = wrapperRef === null || wrapperRef === void 0 ? void 0 : wrapperRef.current;
                    const tr = triggerElem === null || triggerElem === void 0 ? void 0 : triggerElem.getBoundingClientRect();
                    const wr = wrapperElem === null || wrapperElem === void 0 ? void 0 : wrapperElem.getBoundingClientRect();
                    const scroll = window.scrollY;
                    if (!tr || !wr)
                        return;
                    const alignPositions = {
                        start: {
                            horizontal: tr.left,
                            vertical: tr.top,
                        },
                        center: {
                            horizontal: tr.left - wr.width / 2 + tr.width / 2,
                            vertical: tr.top -
                                wr.height / 2 +
                                tr.height / 2 +
                                scroll,
                        },
                        end: {
                            horizontal: tr.right - wr.width,
                            vertical: tr.bottom - wr.height,
                        },
                    };
                    if (anchor === 'viewport') {
                        const { block = 'relative', inline = 'center', } = placementItem ||
                            {};
                        switch (block) {
                            case 'start':
                                newStyles.push(`inset-block-start: ${gap}px`, `inset-block-end: unset`);
                                break;
                            case 'end':
                                newStyles.push(`inset-block-start: unset`, `inset-block-end: ${gap}px`);
                                break;
                            case 'center':
                                newStyles.push(`inset-block-start: 50%`, `inset-block-end: unset`);
                                break;
                            default:
                                newStyles.push(`inset-block-start: ${tr.bottom + gap + scroll}px`, `inset-block-end: unset`);
                        }
                        switch (inline) {
                            case 'start':
                                newStyles.push(`inset-inline-start: ${gap}px`, `inset-inline-end: unset`);
                                break;
                            case 'end':
                                newStyles.push(`inset-inline-start: unset`, `inset-inline-end: ${gap}px`);
                                break;
                            case 'center':
                            default:
                                newStyles.push(`inset-inline-start: 50%`, `inset-inline-end: unset`);
                        }
                        newStyles.push(`transform: translate(${inline === 'center' ? '-50%' : '0'}, ${block === 'center'
                            ? `calc(-50% + ${scroll}px)`
                            : '0'})`);
                    }
                    if (anchor === 'relative') {
                        const { position = 'bottom', alignment = 'center', } = placementItem ||
                            {};
                        newStyles.push(`inset-block-end: unset`, `inset-inline-end: unset`, `transform: translate(0, 0)`);
                        switch (position) {
                            case 'top':
                                newStyles.push(`inset-block-start: ${tr.y - wr.height - gap + scroll}px`, `inset-inline-start: ${alignPositions[alignment].horizontal}px`);
                                break;
                            case 'bottom':
                                newStyles.push(`inset-block-start: ${tr.bottom + gap + scroll}px`, `inset-inline-start: ${alignPositions[alignment].horizontal}px`);
                                break;
                            case 'left':
                                newStyles.push(`inset-block-start: ${alignPositions[alignment].vertical}px`, `inset-inline-start: ${tr.left - wr.width - gap}px`);
                                break;
                            case 'right':
                                newStyles.push(`inset-block-start: ${alignPositions[alignment].vertical}px`, `inset-inline-start: ${tr.right + gap}px`);
                                break;
                            default:
                                break;
                        }
                    }
                    if (newStyles.length) {
                        if (breakpoint) {
                            breakpointStyles.push(`@container (min-width: ${breakpoint}em) { ${selector} { ${newStyles.join('; ')} } }`);
                        }
                        else {
                            baseStyles = newStyles;
                        }
                    }
                });
            }
            setStyles(`${selector} { ${baseStyles.join('; ')}} ${breakpointStyles.join(' ')}`);
        });
    }, [isOpen, resize, selector, placement]);
    const trigger = {
        ref: triggerRef,
        popoverTarget: prefixedId,
        'aria-haspopup': role,
        'aria-expanded': isOpen,
    };
    const popover = {
        popover: dismiss,
        id: prefixedId,
        className: 'popover',
        role,
        ref: wrapperRef,
    };
    const Styles = () => React.createElement("style", null, styles);
    return [popover, trigger, Styles, prefixedId];
}
