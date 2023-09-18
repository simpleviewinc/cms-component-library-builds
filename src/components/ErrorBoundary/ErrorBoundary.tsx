import React, { Component, ReactNode } from "react";

import styles from "./ErrorBoundary.module.css";

export type ErrorBoundaryProps = {
	name?: string;
  children?: ReactNode;
}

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
		const { children, name = "Unknown Component" } = this.props;
    if (hasError) {
      return (
				<article className={styles.error}>
					<h1 className={styles.title}>Error</h1>
					<p className={styles.description}>The component &quot;{name}&quot; has failed.</p>
				</article>
			);
    }

    return children;
  }
}

export default ErrorBoundary;