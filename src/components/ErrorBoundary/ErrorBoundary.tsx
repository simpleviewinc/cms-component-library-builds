import React, { Component, ReactNode } from "react";

import { SVComponentWithChildren } from "../../types/shared";
import styles from "./ErrorBoundary.module.css";

export type ErrorBoundaryProps = {
	/**
	 * The name of the component that is wrapped by this ErrorBoundary, displayed in the defalt error message.
	 */
	name?: string;
	/**
	 * The fallback component to render instead of the default error message if an error is thrown.
	 */
	fallback?: ReactNode;
} & SVComponentWithChildren;

type State = {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, State> {
	constructor(props: ErrorBoundaryProps) {
		super(props);
		this.state = { hasError: false };
	}

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public render() {
		const { hasError } = this.state;
		const { children, name = "Unknown", fallback } = this.props;
    if (hasError) {
			if (fallback) return fallback;
      return (
				<article className={styles.error}>
					<h1 className={styles.title}>Uh-Oh...</h1>
					<p className={styles.description}>The component &quot;{name}&quot; has failed.</p>
				</article>
			);
    }

    return children;
  }
}

export default ErrorBoundary;