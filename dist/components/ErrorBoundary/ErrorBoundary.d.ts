import React, { Component, ReactNode } from 'react';
import { SVComponentWithChildren } from '../../types/shared';
export declare const nestedErrorBoundaryEventName = "svNestedErrorBoundaryPropagation";
export type ErrorBoundaryProps = {
    /**
     * The name of the component that is wrapped by this ErrorBoundary, displayed in the defalt error message.
     */
    name?: string;
    /**
     * The fallback component to render instead of the default error message if an error is thrown.
     */
    fallback?: ReactNode;
    /**
     * If error boundaries are nested, which boundary should display the error message
     */
    propagate?: 'parent' | 'self' | 'child';
} & SVComponentWithChildren;
type State = {
    hasError: boolean;
    errorBoundaryRefs?: React.RefObject<HTMLElement | null>[];
    displayName?: string;
};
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
declare class ErrorBoundary extends Component<ErrorBoundaryProps, State> {
    constructor(props: ErrorBoundaryProps);
    static getDerivedStateFromError(_: Error): State;
    componentDidMount(): void;
    componentWillUnmount(): void;
    eventHandler: (e: Event) => void;
    fireEvent: () => void;
    render(): string | number | bigint | boolean | Iterable<React.ReactNode> | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | React.JSX.Element | null | undefined;
}
export default ErrorBoundary;
