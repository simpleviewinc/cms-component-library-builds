import React, { forwardRef } from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { IconProps } from '../Icon';
import { LinkProps } from '../Link';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import type { AccordionTabProps } from './Tab/AccordionTab';
import { AccordionContextProvider } from './AccordionContext';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Accordion.module.css';

export type AccordionProps = {
	/**
	 * Defines the child nodes. Should be AccordionTabs only.
	 */
	children:
		| React.ReactElement<AccordionTabProps>[]
		| React.ReactElement<AccordionTabProps>;
	/**
	 * Defaults to `'none'`. Sets the default state of the child accordion tabs. Pass in the id of an accordion tab to set a specific tab's default state to open.
	 */
	defaultOpen?: 'none' | 'all' | string | string[];
	/**
	 * The heading tag level for the heading title
	 */
	heading?: HeadingType;
	/**
	 * The title for the heading area
	 */
	headingTitle?: string;
	/**
	 * The view all button name for the heding area
	 */
	headingButtonText?: string;
	/**
	 * The link props for the view all button
	 */
	headingLink?: LinkProps;
	/**
	 * The end icon for the view all button
	 */
	headingLinkEndIcon?: IconProps;
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The Accordion component is a wrapper for AccordionTab components. The only permitted children are AccordionTabs.
 */
const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
	function Accordion(
		{
			children,
			defaultOpen = 'none',
			heading = 2,
			headingTitle,
			headingLink,
			headingLinkEndIcon = {
				def: faChevronRight,
				iconSize: 'sm',
			},
			headingButtonText = 'View All',
			fullwidth,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'accordion',
				fullwidth ? 'full-width' : 'contained-width',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Accordion'>
				<div
					className={classes}
					ref={ref}
					{...otherProps}
				>
					<AccordionContextProvider defaultOpen={defaultOpen}>
						<CollectionHeader
							title={headingTitle}
							heading={heading}
							link={headingLink}
							linkEndIcon={headingLinkEndIcon}
							buttonName={headingButtonText}
						/>
						{children}
					</AccordionContextProvider>
				</div>
			</ErrorBoundary>
		);
	},
);

export default Accordion;
