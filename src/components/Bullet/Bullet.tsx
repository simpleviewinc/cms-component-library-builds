import React from 'react';
import Icon, { IconProps } from '../Icon';
import { Text } from '../Text';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithRef } from '../../types/shared';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Bullet.module.css';

export type BulletProps = {
	marker: string | IconProps;
} & SVComponentWithRef;

const Bullet = ({
	marker,
	className = '',
	ref,
	...otherProps
}: BulletProps) => {
	const classes = getClasses({
		classes: ['bullet', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const bulletIconClass = getClasses({
		classes: ['bullet-icon'],
		cssModules: [styles],
	});

	if (typeof marker === 'string') {
		return (
			<ErrorBoundary name='Bullet'>
				<div
					className={classes}
					ref={ref}
				>
					<Text
						variant='displayMd'
						{...otherProps}
					>
						{marker}
					</Text>
				</div>
			</ErrorBoundary>
		);
	}
	return (
		<ErrorBoundary name='Bullet'>
			<div
				className={classes}
				ref={ref}
			>
				<Icon
					className={bulletIconClass}
					{...marker}
				/>
			</div>
		</ErrorBoundary>
	);
};

export default Bullet;
