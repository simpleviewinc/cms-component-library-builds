import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Rows, { type RowsProps } from '../Rows';
import SearchInput, { type SearchInputProps } from '../SearchInput';
import styles from './Page404.module.css';

export type Page404Props = {
	/**
	 * Title of the page.
	 */
	title?: string;
	/**
	 * Text below the title.
	 */
	subtitle?: string;
	/**
	 * The props for the rows component. If not provided, the rows will not display.
	 */
	rowProps?: RowsProps;
	/**
	 * Search query string for default search value.
	 */
	searchQuery?: string;
	/**
	 * Callback function to run when search query string changes. The search input will only render if this or `searchProps` are provided.
	 */
	onSearchQueryChange?: (query: string) => void;
	/**
	 * Search prop overrides. The search input will only render if this or `onSearchQueryChange` is provided.
	 */
	searchProps?: SearchInputProps;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * Page content to display when the user navigates to a non-existing url.
 */
const Page404 = forwardRef<HTMLDivElement, Page404Props>(
	function Page404(
		{
			title,
			subtitle,
			rowProps,
			searchQuery,
			onSearchQueryChange,
			searchProps,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['page-404', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Page404'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					<div className={styles['content-wrapper']}>
						<h1 className={styles.title}>
							{`${title || 'Page Not Found'}`}
						</h1>
						{subtitle && (
							<p className={styles.subtitle}>
								{subtitle}
							</p>
						)}
						{(onSearchQueryChange || searchProps) && (
							<SearchInput
								name={searchProps?.name ?? 'search'}
								label={searchProps?.label ?? 'Search'}
								placeholder={
									searchProps?.placeholder ?? 'Search'
								}
								labelHidden={
									searchProps?.labelHidden ?? true
								}
								onChange={(e) =>
									searchProps?.onChange?.(e) ??
									onSearchQueryChange?.(
										e.currentTarget.value,
									)
								}
								defaultValue={
									searchProps?.defaultValue ??
									searchQuery ??
									''
								}
							/>
						)}
					</div>
					{rowProps && (
						<div className={styles['row-wrapper']}>
							<Rows {...rowProps} />
						</div>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default Page404;
