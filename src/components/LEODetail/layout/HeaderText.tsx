import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import { Text, TextProps } from '../../Text';
import styles from '../LEODetail.module.css';
import { WrapLink } from '../../Link';

export type HeaderTextProps = {
	/**
	 * An array of string to render as styled text.
	 */
	text: (string | { text: string; url?: string })[];
	/**
	 * Overrides the text styling.
	 */
	textProps?: TextProps;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const HeaderText = forwardRef<HTMLDivElement, HeaderTextProps>(
	function HeaderText(
		{
			text,
			textProps = { variant: 'textSm', weight: 'medium' },
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['header-wrapper', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='HeaderText'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					<div className={styles['header-text-content']}>
						{text.length > 0 &&
							text.map((content) => {
								if (typeof content === 'string') {
									return (
										<Text
											className={styles.subcat}
											key={content}
											{...textProps}
										>
											{content}
										</Text>
									);
								}
								return (
									<WrapLink
										key={content.text}
										className={
											styles['link-wrapper']
										}
										link={
											content.url
												? { url: content.url }
												: null
										}
									>
										<Text
											className={styles.subcat}
											{...textProps}
										>
											{content.text}
										</Text>
									</WrapLink>
								);
							})}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default HeaderText;
