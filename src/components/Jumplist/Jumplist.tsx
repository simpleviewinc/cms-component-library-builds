import React, {
	Children,
	forwardRef,
	ReactElement,
	useEffect,
	useState,
} from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { JumplistItemProps } from './JumplistItem';
import { slugify } from '../../lib/urlLib';
import { Text } from '../Text';
import styles from './Jumplist.module.css';

// TODO: Delete `aria-label` and `sanitizedArgs` if not needed
// TODO: Swap `SVComponent` with `SVComponentWithChildren` if needed
// TODO: Delete all `TODO` comments in file.

export type JumplistProps = {
	/**
	 * Title displayed above jumplist navigation
	 */
	title?: string;
	/**
	 * The heading tag level for the heading title
	 */
	heading?: HeadingType;
	/**
	 * An array of Jumplist Items to be displayed in the Jumplist
	 */
	items?: ReactElement<JumplistItemProps>[];
	/**
	 * How many columns to show the nav links in
	 */
	navColumns?: 1 | 2;
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

type JumplistItemEl = {
	title: string;
	slug: string;
	heading: HeadingType;
	key: string | number;
};

/**
 * Jumplist displays a list of Jumplist Items and adds quick navigation links to the top.
 */
const Jumplist = forwardRef<HTMLDivElement, JumplistProps>(
	function Jumplist(
		{
			title,
			heading = 2,
			navColumns = 1,
			items,
			fullwidth,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'jumplist',
				fullwidth ? 'full-width' : 'contained-width',
				`${navColumns === 1 ? 'one' : 'two'}-column`,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const [els, setEls] = useState<JumplistItemEl[]>([]);

		useEffect(() => {
			const newEls: JumplistItemEl[] = [];

			Children.forEach(items, (item) => {
				if (!React.isValidElement(item)) return;

				if (
					typeof process !== 'undefined' &&
					process?.env?.NODE_ENV !== 'production'
				) {
					if (!item.props.title) {
						// eslint-disable-next-line no-console
						console.warn(
							`Jumplist: omitted item due to missing title prop`,
						);
					}

					if (!item.key) {
						// eslint-disable-next-line no-console
						console.warn(
							`Jumplist: omitted item due to missing key prop`,
						);
					}
				}

				if (item.props.title && item.key) {
					newEls.push({
						title: item.props.title,
						slug: slugify(item.props.title),
						heading: item.props.heading || 3,
						key: item.key,
					});
				}
			});

			setEls(newEls);
		}, [items]);

		return (
			<ErrorBoundary name='Jumplist'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{!!title && (
						<Text
							as={`h${heading}`}
							variant='displayXs'
							weight='semibold'
							className={`jumplist-heading ${styles['jumplist-heading']}`}
						>
							{title}
						</Text>
					)}
					<nav
						className={`jumplist-links ${styles['jumplist-links']}`}
					>
						<ul>
							{els.map((item) => (
								<li key={`link-${item.key}`}>
									<a href={`#${item.slug}`}>
										{item.title}
									</a>
								</li>
							))}
						</ul>
					</nav>
					<div
						className={`jumplist-list ${styles['jumplist-list']}`}
					>
						{items}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default Jumplist;
