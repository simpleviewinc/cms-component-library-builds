import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponentWithChildren } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import Icon, { IconProps } from '../../Icon';
import { Text, TextProps } from '../../Text';
import styles from '../LEODetail.module.css';

export type SidebarDetailProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	icon?: IconProps;
  textProps: TextProps;
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const SidebarDetail = forwardRef<HTMLDivElement, SidebarDetailProps>(
  function SidebarDetail({ icon, textProps, children, className = '', ...otherProps }, ref) {
    const classes = getClasses({
      classes: ['sidebar-detail', ...className.trim().split(' ')],
      cssModules: [styles],
    });

    return (
		<ErrorBoundary name='SidebarDetail'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{icon !== undefined && (
					<Icon
						name={icon.name}
						appearance={icon.appearance}
						iconSize={icon.iconSize}
						className={icon.className}
					/>
				)}
				<Text {...textProps}>{children}</Text>
			</div>
		</ErrorBoundary>
	);
  },
);

export default SidebarDetail;
