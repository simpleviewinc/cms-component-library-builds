import React, { useRef, useCallback, useEffect, useState } from 'react';
import { faTimes } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import Button from '../Button';
import ErrorBoundary from '../ErrorBoundary';
import styles from './FilterOverlay.module.css';
/**
 * Filter Overlay is a modal intended to display inputs to be able to filter a set of LEOdata.
 */
const FilterOverlay = ({ isOpen, setIsOpen, className = '', children, ref, ...args }) => {
    const pointer = useRef({ x: 0, y: 0 });
    const closeBtnRef = useRef(null);
    const dialogRef = useRef(null);
    const instanceRef = (ref ||
        dialogRef);
    const classes = getClasses({
        classes: [
            'filter-modal',
            isOpen ? 'open' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const [clientHeight, setClientHeight] = useState(typeof window !== 'undefined' ? window.innerHeight : 0);
    const handleCloseoverlay = (e) => {
        e.preventDefault();
        setIsOpen(false);
    };
    const handleKeyDown = useCallback((event) => {
        if (isOpen && event.key === 'Escape') {
            event.preventDefault();
            setIsOpen(false);
        }
    }, [isOpen, setIsOpen]);
    const handleMouseUp = (event) => {
        if (!instanceRef.current)
            return;
        const { x, y } = pointer.current;
        if (event.target instanceof HTMLElement &&
            event.target.scrollHeight > event.target.clientHeight &&
            event.clientX > window.innerWidth - event.target.clientWidth) {
            return; // Click was on the scrollbar, don't close the modal
        }
        if (Math.abs(event.clientX - x) < 10 &&
            Math.abs(event.clientY - y) < 10 &&
            event.target === (event === null || event === void 0 ? void 0 : event.currentTarget)) {
            setIsOpen(false);
        }
    };
    useEffect(() => {
        function handleResize() {
            setClientHeight(window.innerHeight);
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    useEffect(() => {
        function toggleModal() {
            var _a, _b;
            if (!instanceRef.current)
                return;
            if (isOpen) {
                (_a = instanceRef.current) === null || _a === void 0 ? void 0 : _a.showModal();
                document.addEventListener('keydown', handleKeyDown);
                instanceRef.current.addEventListener('transitionend', () => {
                    if (closeBtnRef.current) {
                        closeBtnRef.current.focus(); // Focus the close button when the dialog is opened after CSS transition
                    }
                }, { once: true });
            }
            else {
                if (instanceRef.current) {
                    instanceRef.current.scrollTop = 0; // Reset the scroll position to the top
                }
                (_b = instanceRef.current) === null || _b === void 0 ? void 0 : _b.close();
                document.removeEventListener('keydown', handleKeyDown);
            }
        }
        toggleModal();
        // NOTE: Workaround for Chrome bug -----------------------------------------
        // Bug report: https://bugs.chromium.org/p/chromium/issues/detail?id=1479494
        function handleFilterOverlayChange() {
            var _a, _b;
            if (document.fullscreenElement && isOpen) {
                (_a = instanceRef.current) === null || _a === void 0 ? void 0 : _a.close();
                document.removeEventListener('keydown', handleKeyDown);
            }
            else if (!document.fullscreenElement && isOpen) {
                (_b = instanceRef.current) === null || _b === void 0 ? void 0 : _b.showModal();
                document.addEventListener('keydown', handleKeyDown);
            }
        }
        document.addEventListener('fullscreenchange', handleFilterOverlayChange);
        // --------------------------------------------------------------------------
        return () => {
            document.removeEventListener('fullscreenchange', handleFilterOverlayChange);
        };
    }, [instanceRef, closeBtnRef, isOpen, handleKeyDown]);
    return (React.createElement(ErrorBoundary, { name: 'FilterOverlay' },
        React.createElement("div", { className: styles['filter-wrapper'], style: isOpen
                ? {
                    pointerEvents: 'all',
                    '--client-height': `${clientHeight}px`,
                }
                : { pointerEvents: 'none' } },
            React.createElement("dialog", { className: classes, ref: instanceRef, ...args, role: 'presentation', onMouseDown: (e) => {
                    pointer.current = {
                        x: e.clientX,
                        y: e.clientY,
                    };
                }, onMouseUp: (e) => handleMouseUp(e) },
                React.createElement("div", { className: styles['content-wrapper'] },
                    React.createElement("form", { method: 'dialog' },
                        React.createElement(Button, { ref: closeBtnRef, "aria-label": 'Close Filter Modal Button', autoFocus: true, variant: 'inherit', onClick: (e) => handleCloseoverlay(e) },
                            React.createElement(Icon, { def: faTimes, iconSize: 'md', widthType: 'fixed' }))),
                    React.createElement("div", { className: styles['content-inner'] }, children))))));
};
export default FilterOverlay;
