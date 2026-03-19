import React from 'react';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Link, { LinkAsset } from '../Link';
import { Text } from '../Text';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Intro.module.css';

export type IntroProps = {
	title: string;
	body?: string;
	ctaText?: string;
	ctaLink?: LinkAsset;
	heading?: HeadingType;
} & SVComponentWithRef;

const Intro = ({
	title,
	body = undefined,
	ctaText = undefined,
	ctaLink = undefined,
	heading = 1,
	className = '',
	ref,
	...otherProps
}: IntroProps) => {
	const classes = getClasses({
		classes: ['intro', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Intro'>
			<div
				className={classes}
				ref={ref}
				{...otherProps}
			>
				<div className={styles['intro-content']}>
					<Text
						className={styles['intro-title']}
						as={`h${heading}`}
						variant='displayLg'
					>
						{title}
					</Text>

					{!!body && !!body.length && (
						<Text className={styles['intro-body']}>
							{body}
						</Text>
					)}

					{!!ctaLink && !!ctaText && (
						<Link
							className={styles['intro-cta']}
							to={ctaLink}
							variant='secondary'
						>
							{ctaText}
						</Link>
					)}
				</div>
			</div>
		</ErrorBoundary>
	);
};

export default Intro;
