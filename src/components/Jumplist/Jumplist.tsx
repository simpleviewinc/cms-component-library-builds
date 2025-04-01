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
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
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
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

type JumplistItemEl = {
	title: string;
	slug: string;
	heading: HeadingType;
	el: ReactElement<JumplistItemProps>;
};

/**
 * Jumplist displays a list of Jumplist Items and adds quick navigation links to the top.
 */
const Jumplist = forwardRef<HTMLDivElement, JumplistProps>(
	function Jumplist(
		{ title, heading = 2, items, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['jumplist', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const ariaLabel = otherProps?.['aria-label'];
		const sanitizedArgs = { ...otherProps };
		delete sanitizedArgs['aria-label'];

		const [els, setEls] = useState<JumplistItemEl[]>([]);

		useEffect(() => {
			const newEls: JumplistItemEl[] = [];

			Children.forEach(items, (item) => {
				if (!React.isValidElement(item)) return;

				newEls.push({
					title: item.props.title,
					slug: slugify(item.props.title),
					heading: item.props.heading || 3,
					el: item,
				});
			});

			setEls(newEls);
		}, [items]);

		return (
			<ErrorBoundary name='Jumplist'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				>
					<Text
						as={`h${heading}`}
						variant='displayXs'
						weight='semibold'
					>
						{title}
					</Text>
					<nav
						className={`jumplist-links ${styles['jumplist-links']}`}
					>
						<ul>
							{els.map((item) => (
								<li key={`link-${item.el.key}`}>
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
