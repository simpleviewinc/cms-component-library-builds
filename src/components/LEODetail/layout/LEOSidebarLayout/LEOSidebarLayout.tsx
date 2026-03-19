import React from 'react';
import ErrorBoundary from '../../../ErrorBoundary';
import { SVComponentWithChildrenAndRef } from '../../../../types/shared';
import { getClasses } from '../../../../lib/componentLib';
import styles from './LEOSidebarLayout.module.css';

export type LEOSidebarLayoutProps = SVComponentWithChildrenAndRef;

/**
 * To be used in the LEO Detail component. This is the layout for the contact info and other similar content of a LEO detail page.
 */

const LEOSidebarLayout = ({
	children,
	className = '',
	ref,
	...otherProps
}: LEOSidebarLayoutProps) => {
	const classes = getClasses({
		classes: ['leo-sidebar-layout', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='LEOSidebarLayout'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{children}
			</div>
		</ErrorBoundary>
	);
};

export default LEOSidebarLayout;
