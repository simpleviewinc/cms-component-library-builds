import React, { useEffect, useRef, useCallback, } from 'react';
import { getClasses } from '../../lib/componentLib';
import ExitButton from '../ExitButton';
import LightboxSlider from '../LightboxSlider';
import LightboxVideo from '../LightboxVideo';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Lightbox.module.css';
/**
 * Lightbox will display supplied children as a dialog popup that fills the screen. Intended to be used in conjunction with the Lightbox Button as a trigger.
 */
const Lightbox = ({ isOpen, setIsOpen, className = '', children, ref, ...args }) => {
    const pointer = useRef({ x: 0, y: 0 });
    const dialogRef = useRef(null);
    const instanceRef = (ref ||
        dialogRef);
    let LightboxIsOpenProps;
    // Determine if the specific child component is present
    React.Children.forEach(children, (child) => {
        if (child.type === LightboxSlider ||
            child.type === LightboxVideo) {
            LightboxIsOpenProps = { isOpen };
        }
    });
    const handleKeyDown = useCallback((event) => {
        if (isOpen && event.key === 'Escape') {
            event.preventDefault();
            setIsOpen(false);
        }
    }, [isOpen, setIsOpen]);
    useEffect(() => {
        function toggleModal() {
            var _a, _b, _c;
            if (!instanceRef.current)
                return;
            if (isOpen) {
                (_a = instanceRef.current) === null || _a === void 0 ? void 0 : _a.showModal();
                document.addEventListener('keydown', handleKeyDown);
                if (Array.isArray(isOpen)) {
                    // Focus the close button when the dialog is opened
                    const closeButton = (_b = instanceRef.current) === null || _b === void 0 ? void 0 : _b.querySelector('button[aria-label="Close Modal Button"]');
                    if (closeButton instanceof HTMLElement &&
                        closeButton.focus) {
                        closeButton.focus();
                    }
                }
            }
            else {
                (_c = instanceRef.current) === null || _c === void 0 ? void 0 : _c.close();
                document.removeEventListener('keydown', handleKeyDown);
            }
        }
        toggleModal();
        // NOTE: Workaround for Chrome bug -----------------------------------------
        // Bug report: https://bugs.chromium.org/p/chromium/issues/detail?id=1479494
        function handleFullscreenChange() {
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
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        // --------------------------------------------------------------------------
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, [instanceRef, isOpen, handleKeyDown]);
    const classes = getClasses({
        classes: [
            'lightbox',
            'modal',
            isOpen ? 'open' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Lightbox' }, isOpen && (React.createElement("dialog", { className: classes, ref: instanceRef, ...args, role: 'presentation', onMouseDown: (e) => {
            pointer.current = {
                x: e.clientX,
                y: e.clientY,
            };
        }, onMouseUp: (e) => {
            const { x, y } = pointer.current;
            if (Math.abs(e.clientX - x) < 10 &&
                Math.abs(e.clientY - y) < 10 &&
                e.target === (e === null || e === void 0 ? void 0 : e.currentTarget)) {
                setIsOpen(false);
            }
        } },
        React.createElement("div", { className: styles.inner },
            React.createElement("form", { method: 'dialog' },
                React.createElement(ExitButton, { className: styles['lightbox-exit-button'], label: 'Close Modal Button', autoFocus: true, onClick: () => setIsOpen(false), "aria-hidden": !isOpen, disabled: !isOpen })),
            React.createElement("div", { className: styles['inner-inner'] },
                React.createElement("div", { className: styles['inner-wrapper'], "aria-label": 'Content Wrapper', "aria-hidden": true, onClick: (event) => event.stopPropagation() }, React.Children.map(children, (child) => {
                    if (child
                        .type ===
                        LightboxSlider ||
                        child
                            .type === LightboxVideo) {
                        return React.cloneElement(child, LightboxIsOpenProps);
                    }
                    return child;
                }))))))));
};
export default Lightbox;
