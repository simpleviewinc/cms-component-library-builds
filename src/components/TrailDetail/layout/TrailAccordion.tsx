import React, { forwardRef } from 'react';
import type { TrailData } from '../TrailDetail';
import type {
	AccordionProps,
	AccordionTabProps,
} from '../../Accordion';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import { Accordion, AccordionTab } from '../../Accordion';
import styles from '../TrailDetail.module.css';

export type TrailAccordionProps = {
	/**
	 * Sets the Accordion Tabs.
	 */
	accordionTabs?: (AccordionTabProps & {
		children?: React.ReactNode;
	})[];
	/**
	 * Sets the default open tab, if any, for the Accordion.
	 */
	defaultOpenAccordionTab?: AccordionProps['defaultOpen'];
} & SVComponent &
	TrailData &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const TrailAccordion = forwardRef<HTMLDivElement, TrailAccordionProps>(
	function TrailAccordion(
		{
			data,
			accordionTabs,
			defaultOpenAccordionTab,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'trail-accordion',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		let accordionTabEls: AccordionTabProps[] = [];
		if (accordionTabs) {
			accordionTabEls = accordionTabs;
		} else if (data.description) {
			accordionTabEls.push({
				id: 'overview',
				label: 'Overview',
				children: (
					<span
						data-inner-html
						// eslint-disable-next-line react/no-danger
						dangerouslySetInnerHTML={{
							__html: data.description,
						}}
					/>
				),
			});
		}
		return (
			<ErrorBoundary name='Trail Accordion'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{accordionTabEls && (
						<Accordion
							fullwidth
							className={styles.accordion}
							defaultOpen={defaultOpenAccordionTab}
						>
							{accordionTabEls?.map((tab) => (
								<AccordionTab
									key={tab.id}
									id={tab.id}
									label={tab.label}
									heading={tab.heading || 2}
									openIcon={tab.openIcon}
									closedIcon={tab.closedIcon}
									disabled={tab.disabled}
									className={tab.className}
								>
									{tab.children}
								</AccordionTab>
							))}
						</Accordion>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default TrailAccordion;
