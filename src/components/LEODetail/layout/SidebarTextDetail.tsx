import React from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponentWithRef } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import { Text, TextProps } from '../../Text';
import { WrapLink } from '../../Link';
import styles from '../LEODetail.module.css';

export type SidebarTextDetailProps = {
	header?: string;
	body?: string;
	bodyUrl?: string;
	bodyTextProps: TextProps;
	headerTextProps: TextProps;
} & SVComponentWithRef;

const SidebarTextDetail = ({
	header,
	body,
	bodyUrl,
	bodyTextProps,
	headerTextProps,
	className = '',
	ref,
	...otherProps
}: SidebarTextDetailProps) => {
	const classes = getClasses({
		classes: [
			'sidebar-text-detail',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Sidebar Text Detail'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{header && (
					<Text
						className={styles['detail-header']}
						as='span'
						{...headerTextProps}
					>
						{header}
					</Text>
				)}
				{body && (
					<Text
						className={styles['detail-text']}
						as='span'
						{...bodyTextProps}
					>
						<WrapLink
							className={styles['detail-text-link']}
							link={
								bodyUrl ? { url: bodyUrl } : undefined
							}
						>
							{body}
						</WrapLink>
					</Text>
				)}
			</div>
		</ErrorBoundary>
	);
};

export default SidebarTextDetail;
