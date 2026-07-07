import React, { useRef, useCallback, useEffect, useState } from 'react';
import { faXmark } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import Button from '../Button';
import styles from './QVPane.module.css';
const QVPane = ({ isOpen, setIsOpen, className = '', children, ref, ...args }) => {
    const pointer = useRef({ x: 0, y: 0 });
    const closeBtnRef = useRef(null);
    const dialogRef = useRef(null);
    const instanceRef = (ref ||
        dialogRef);
    const classes = getClasses({
        classes: [
            'qv-modal',
            isOpen ? 'open' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const [fadeTransitionClassName, setFadeTransitionClassName] = useState(styles['fade-in']);
    const handleCloseQV = (e) => {
        e.preventDefault();
        setFadeTransitionClassName(styles['fade-out']);
        setTimeout(() => {
            setIsOpen(false);
            setFadeTransitionClassName(styles['fade-in']);
        }, 300);
    };
    const handleKeyDown = useCallback((event) => {
        if (isOpen && event.key === 'Escape') {
            event.preventDefault();
            setFadeTransitionClassName(styles['fade-out']);
            setTimeout(() => {
                setIsOpen(false);
                setFadeTransitionClassName(styles['fade-in']);
            }, 300);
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
        function handleQVChange() {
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
        document.addEventListener('fullscreenchange', handleQVChange);
        // --------------------------------------------------------------------------
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('fullscreenchange', handleQVChange);
        };
    }, [instanceRef, closeBtnRef, isOpen, handleKeyDown]);
    return (React.createElement("div", { className: `${styles['qv-wrapper']} ${fadeTransitionClassName}`, style: isOpen
            ? { pointerEvents: 'all' }
            : { pointerEvents: 'none' } },
        React.createElement("dialog", { className: classes, ref: instanceRef, ...args, role: 'presentation', onMouseDown: (e) => {
                pointer.current = {
                    x: e.clientX,
                    y: e.clientY,
                };
            }, onMouseUp: (e) => handleMouseUp(e) },
            React.createElement("div", { className: styles['content-wrapper'] },
                React.createElement("form", { method: 'dialog' },
                    React.createElement(Button, { ref: closeBtnRef, "aria-label": 'Close Quickview Modal Button', autoFocus: true, onClick: (e) => handleCloseQV(e) },
                        React.createElement(Icon, { def: faXmark }))),
                React.createElement("div", { className: styles['content-inner'], "aria-label": 'Quickview Content', "aria-hidden": true, onClick: (event) => event.stopPropagation() }, children)))));
};
export default QVPane;
