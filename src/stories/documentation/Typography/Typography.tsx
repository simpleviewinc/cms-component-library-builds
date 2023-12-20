import React from 'react';

import styles from './Typography.module.css';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import ErrorBoundary from '../../../components/ErrorBoundary';

export type TypographyProps = {
	/**
	 * Sets the font family to display, defaults to `font-brand-body`,
	 * the `name` must match a CSS custom property in `foundations.css`
	 * (e.g. `var(--[name])`)
	 */
	font?: string;
	/**
	 * Sets the font weighs to display,
	 * the `name` of each must match a CSS custom property
	 * in `foundations.css` (e.g. `--font-weight-[name]`),
	 * defaults to regular(400), medium(500), semibold(600), and bold(700)
	 */
	weights?: {
		name: string;
		value: number;
	}[];
	/**
	 * Sets the size groups and sizes to display, each referring to
	 * the CSS custom properties in `foundations.css` as `[group]: [sizes]`,
	 * e.g. `--font-size-[group]-[size]`.
	 * Defaults to display(2xl, xl, lg, md, sm, xs),
	 * text(xl, lg, md, sm, xs, tiny), and
	 * body(xl, lg, md, sm, xs, tiny)
	 */
	sizes?: {
		[key: string]: string[];
	};
} & SVComponent;

const Typography: React.FC<TypographyProps> = ({
	className = '',
	font = 'font-brand-body',
	weights = [
		{ name: 'regular', value: 400 },
		{ name: 'medium', value: 500 },
		{ name: 'semibold', value: 600 },
		{ name: 'bold', value: 700 },
	],
	sizes = {
		display: ['2xl', 'xl', 'lg', 'md', 'sm', 'xs'],
		text: ['xl', 'lg', 'md', 'sm', 'xs', 'tiny'],
		body: ['xl', 'lg', 'md', 'sm', 'xs', 'tiny'],
	},
	...otherProps
}) => {
	const classes = getClasses({
		classes: ['typography', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const [fontName, setFontName] = React.useState('');

	const titleRef = React.useRef<HTMLHeadingElement>(null);

	React.useEffect(() => {
		if (typeof window === 'undefined') return;

		if (titleRef.current) {
			setFontName(
				window
					.getComputedStyle(titleRef.current)
					.getPropertyValue('font-family')
					.split(',')[0],
			);
		}
	}, [titleRef, font, setFontName]);

	return (
		<ErrorBoundary name='Typography'>
			<section
				className={`${classes}`}
				{...otherProps}
				style={{ fontFamily: `var(--${font})` }}
			>
				<div className={styles.top}>
					<div>
						<h2
							className={styles.fontname}
							ref={titleRef}
						>
							Typography: {fontName}
						</h2>
						<p className={styles.sample}>Ag</p>
						<p className={styles.specimen}>
							ABCDEFGHIJKLMNOPQRSTUVWXYZ
							<br />
							abcdefghijklmnopqrstuvwxyz
							<br />
							0123456789 !@#$%^&*()
						</p>
					</div>
					<div>
						{(Array.isArray(weights) ? weights : []).map(
							(weight) => (
								<div
									key={weight.name}
									className={styles.weight}
								>
									<p
										style={{
											fontWeight: `var(--font-weight-${weight.name})`,
										}}
										className={styles.specimen}
									>
										Aa
									</p>
									<div>
										<p className={styles.name}>
											{weight.name
												.charAt(0)
												.toUpperCase() +
												weight.name.slice(1)}
										</p>
										<p className={styles.value}>
											Font weight: {weight.value}
										</p>
									</div>
								</div>
							),
						)}
					</div>
				</div>
				{(Array.isArray(Object.keys(sizes))
					? Object.keys(sizes)
					: []
				).map((group) => (
					<article
						className={styles.table}
						key={group}
					>
						<h3 className={styles.heading}>
							{group.charAt(0).toUpperCase() +
								group.slice(1)}
						</h3>
						{(Array.isArray(sizes[group])
							? sizes[group]
							: []
						).map((size) => (
							<>
								<p
									className={styles['row-label']}
									key={size}
								>
									{group.charAt(0).toUpperCase() +
										group.slice(1)}{' '}
									{size}
								</p>
								<div className={styles.row}>
									{(Array.isArray(weights)
										? weights
										: []
									).map((weight) => (
										<p
											style={{
												fontWeight: `var(--font-weight-${weight.name})`,
												fontSize: `var(--font-size-${group}-${size})`,
												letterSpacing: `var(--font-letterspacing-${group}-${size})`,
												lineHeight: `var(--font-lineheight-${group}-${size})`,
											}}
											key={weight.name}
										>
											{group
												.charAt(0)
												.toUpperCase() +
												group.slice(1)}{' '}
											{size}
											<br />
											<br />
											{weight.name
												.charAt(0)
												.toUpperCase() +
												weight.name.slice(1)}
										</p>
									))}
								</div>
							</>
						))}
					</article>
				))}
			</section>
		</ErrorBoundary>
	);
};

export default Typography;
