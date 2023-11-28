import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Link, { LinkAsset } from '../Link';
import { Text } from '../Text';
import styles from './Intro.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type IntroProps = {
	title: string;
	body?: string;
	ctaText?: string;
	ctaLink?: LinkAsset;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

const Intro = forwardRef<HTMLDivElement, IntroProps>(function Intro(
	{
		title,
		body = undefined,
		ctaText = undefined,
		ctaLink = undefined,
		heading = 1,
		className = '',
		...otherProps
	},
	ref,
) {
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
						variant={`heading${heading}`}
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
							variant='tertiary'
						>
							{ctaText}
						</Link>
					)}
				</div>
			</div>
		</ErrorBoundary>
	);
});

export default Intro;
