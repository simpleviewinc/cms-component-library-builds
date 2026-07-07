import React, { Component } from 'react';
import styles from './ErrorBoundary.module.css';
export const nestedErrorBoundaryEventName = 'svNestedErrorBoundaryPropagation';
/**
 * Wraps a component and provides a fallback message if an error is thrown.
 *
 * Nested Error Boundaries will bubble up to their parent Error Boundary
 * by default, so the highest level Error Boundary in the component
 * tree will render the message.
 *
 * If the `propagate` prop is set to `parent` and there is no parent Error
 * Boundary, this Error Boundary will render a message from itself or its
 * children.
 *
 * If the `propagate` prop is set to `self`, the error will not bubble up
 * to parent Error Boundaries, this Error Boundary will render a message
 * from itself or its children instead.
 *
 * If the `propagate` prop is set to `child`, the error will not bubble
 * up to parent Error Boundaries, this Error Boundary will ignore bubbling
 * up from its children, the child Error Boundary will render a message
 * from itself or its children instead.
 */
class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.eventHandler = (e) => {
            const { hasError } = this.state;
            const { propagate = 'parent' } = this.props;
            if (hasError) {
                return;
            }
            if (propagate === 'self' || propagate === 'child') {
                e.stopPropagation();
            }
            if (propagate !== 'child') {
                requestAnimationFrame(() => {
                    const { name } = e.detail;
                    this.setState({ hasError: true, displayName: name });
                });
            }
        };
        this.fireEvent = () => {
            var _a;
            const { errorBoundaryRefs } = this.state;
            const { name, propagate = 'parent' } = this.props;
            if (propagate === 'self' || propagate === 'child') {
                return;
            }
            const activeRef = errorBoundaryRefs === null || errorBoundaryRefs === void 0 ? void 0 : errorBoundaryRefs.find((ref) => ref.current);
            if (!activeRef) {
                requestAnimationFrame(() => this.fireEvent());
                return;
            }
            const event = new CustomEvent(nestedErrorBoundaryEventName, {
                bubbles: true,
                detail: { name },
            });
            (_a = activeRef === null || activeRef === void 0 ? void 0 : activeRef.current) === null || _a === void 0 ? void 0 : _a.dispatchEvent(event);
        };
        this.state = {
            hasError: false,
            errorBoundaryRefs: [],
            displayName: props.name || 'Unknown',
        };
    }
    static getDerivedStateFromError(_) {
        return { hasError: true };
    }
    componentDidMount() {
        const { errorBoundaryRefs } = this.state;
        errorBoundaryRefs === null || errorBoundaryRefs === void 0 ? void 0 : errorBoundaryRefs.forEach((ref) => {
            var _a;
            if (typeof ((_a = ref.current) === null || _a === void 0 ? void 0 : _a.addEventListener) === 'function') {
                ref.current.addEventListener(nestedErrorBoundaryEventName, this.eventHandler);
            }
        });
    }
    componentWillUnmount() {
        const { errorBoundaryRefs } = this.state;
        errorBoundaryRefs === null || errorBoundaryRefs === void 0 ? void 0 : errorBoundaryRefs.forEach((ref) => {
            var _a, _b;
            if (typeof ((_a = ref.current) === null || _a === void 0 ? void 0 : _a.removeEventListener) === 'function') {
                (_b = ref.current) === null || _b === void 0 ? void 0 : _b.removeEventListener(nestedErrorBoundaryEventName, this.eventHandler);
            }
        });
    }
    render() {
        const { hasError, errorBoundaryRefs, displayName } = this.state;
        const { children, name, fallback } = this.props;
        let isProduction = true;
        if (typeof process !== 'undefined' &&
            process.env.NODE_ENV !== 'production') {
            isProduction = false;
        }
        const defaultMessage = (React.createElement("div", { className: styles.error },
            React.createElement("p", { className: styles.description }, "Uh-Oh... A piece of content did not render."),
            !isProduction && (React.createElement("p", { className: styles.detail },
                "Error Info: caught by \"",
                React.createElement("b", null, displayName),
                "\"",
                name !== displayName && (React.createElement(React.Fragment, null,
                    ", propagated to \"",
                    React.createElement("b", null, name),
                    "\"")),
                "."))));
        const message = fallback !== null && fallback !== void 0 ? fallback : defaultMessage;
        if (hasError) {
            this.fireEvent();
            return message;
        }
        return React.Children.map(children, (child) => {
            if (React.isValidElement(child)) {
                let newRef;
                const existingRef = child.props.ref;
                if (existingRef) {
                    newRef = existingRef;
                }
                else {
                    newRef = React.createRef();
                }
                if (newRef) {
                    errorBoundaryRefs === null || errorBoundaryRefs === void 0 ? void 0 : errorBoundaryRefs.push(newRef);
                }
                return React.cloneElement(child, {
                    ref: newRef,
                });
            }
            return child;
        });
    }
}
export default ErrorBoundary;
