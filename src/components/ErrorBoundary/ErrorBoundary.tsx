import React, { Component, ReactNode } from 'react';

import { SVComponentWithChildren } from '../../types/shared';
import styles from './ErrorBoundary.module.css';

export const nestedErrorBoundaryEventName =
	'svNestedErrorBoundaryPropagation';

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
	errorBoundaryRefs?: React.RefObject<HTMLElement>[];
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
class ErrorBoundary extends Component<ErrorBoundaryProps, State> {
	static defaultProps: Partial<ErrorBoundaryProps> = {
		propagate: 'parent',
	};

	constructor(props: ErrorBoundaryProps) {
		super(props);

		this.state = {
			hasError: false,
			errorBoundaryRefs: [],
			displayName: props.name || 'Unknown',
		};
	}

	public static getDerivedStateFromError(_: Error): State {
		return { hasError: true };
	}

	componentDidMount(): void {
		const { errorBoundaryRefs } = this.state;

		errorBoundaryRefs?.forEach((ref) => {
			if (typeof ref.current?.addEventListener === 'function') {
				ref.current.addEventListener(
					nestedErrorBoundaryEventName,
					this.eventHandler,
				);
			}
		});
	}

	componentWillUnmount(): void {
		const { errorBoundaryRefs } = this.state;

		errorBoundaryRefs?.forEach((ref) => {
			if (
				typeof ref.current?.removeEventListener === 'function'
			) {
				ref.current?.removeEventListener(
					nestedErrorBoundaryEventName,
					this.eventHandler,
				);
			}
		});
	}

	eventHandler = (e: Event): void => {
		const { hasError } = this.state;
		const { propagate } = this.props;

		if (hasError) {
			return;
		}

		if (propagate === 'self' || propagate === 'child') {
			e.stopPropagation();
		}
		if (propagate !== 'child') {
			requestAnimationFrame(() => {
				const { name } = (e as CustomEvent).detail;
				this.setState({ hasError: true, displayName: name });
			});
		}
	};

	fireEvent = (): void => {
		const { errorBoundaryRefs } = this.state;
		const { name, propagate } = this.props;

		if (propagate === 'self' || propagate === 'child') {
			return;
		}

		const activeRef = errorBoundaryRefs?.find((ref) => ref.current);
		if (!activeRef) {
			requestAnimationFrame(() => this.fireEvent());
			return;
		}

		const event = new CustomEvent(nestedErrorBoundaryEventName, {
			bubbles: true,
			detail: { name },
		});
		activeRef?.current?.dispatchEvent(event);
	};

	public render() {
		const { hasError, errorBoundaryRefs, displayName } = this.state;
		const { children, name, fallback } = this.props;

		let isProduction = true;
		if (
			typeof process !== 'undefined' &&
			process.env.NODE_ENV !== 'production'
		) {
			isProduction = false;
		}

		const defaultMessage = (
			<div className={styles.error}>
				<p className={styles.description}>
					Uh-Oh... A piece of content did not render.
				</p>
				{!isProduction && (
					<p className={styles.detail}>
						Error Info: caught by &quot;
						<b>{displayName}</b>
						&quot;
						{name !== displayName && (
							<>
								, propagated to &quot;<b>{name}</b>
								&quot;
							</>
						)}
						.
					</p>
				)}
			</div>
		);

		const message = fallback ?? defaultMessage;

		if (hasError) {
			this.fireEvent();
			return message;
		}

		return React.Children.map(
			children,
			(child: React.ReactNode) => {
				if (React.isValidElement(child)) {
					let newRef:
						| React.RefObject<HTMLElement>
						| undefined;
					if (
						typeof child === 'object' &&
						(
							child as {
								ref?: React.RefObject<HTMLElement>;
							}
						)?.ref
					) {
						newRef = (
							child as {
								ref?: React.RefObject<HTMLElement>;
							}
						).ref;
					} else {
						newRef = React.createRef<HTMLElement>();
					}
					if (newRef) {
						errorBoundaryRefs?.push(newRef);
					}
					return React.cloneElement(child, {
						ref: newRef,
					} as React.Attributes);
				}
				return child;
			},
		);
	}
}

export default ErrorBoundary;
