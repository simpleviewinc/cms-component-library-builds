import React, { forwardRef } from 'react';
import ErrorBoundary from '../../../ErrorBoundary';
import { SVComponentWithChildren } from '../../../../types/shared';
import { getClasses } from '../../../../lib/componentLib';

import LEOSidebarLayout from '../LEOSidebarLayout/LEOSidebarLayout';
import type { LEOSidebarLayoutProps } from '../LEOSidebarLayout/LEOSidebarLayout';
import LEOHeaderLayout from '../LEOHeaderLayout/LEOHeaderLayout';
import type { LEOHeaderLayoutProps } from '../LEOHeaderLayout/LEOHeaderLayout';
import { Accordion, AccordionTab } from '../../../Accordion';
import type { AccordionProps, AccordionTabProps } from '../../../Accordion';
import type { ListingType } from '../../../../types/LEO/ListingType';
import type { EventType } from '../../../../types/LEO/EventType';
import type { OfferType } from '../../../../types/LEO/OfferType';
import styles from './LEODetailLayout.module.css';

export type LEODetailLayoutProps = {
	/**
	 * The object representing the data to display.
	 */
	data: ListingType | EventType | OfferType;
	/**
	 * The type of LEO slide being rendered
	 */
	leoType: string;
	/**
	 * Sets the Header children.
	 */
	headerChildren?: LEOHeaderLayoutProps['children'];
	/**
	 * Sets the Sidebar children.
	 */
	sidebarChildren?: LEOSidebarLayoutProps['children'];
	/**
	 * Sets the Accordion Tabs.
	 */
	accordionTabs?: (AccordionTabProps & {
		children?: React.ReactNode;
	})[];
	defaultOpenAccordionTab: AccordionProps['defaultOpen'];
} & SVComponentWithChildren &
	Omit<LEOSidebarLayoutProps, 'children'> &
	Omit<
		LEOHeaderLayoutProps,
		'children' | 'colorVariant' | 'variant' | 'title'
	> &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * To be used in the LEO Detail component. This is the layout for the Detail content of a LEO detail page.
 *
 *  The following are some of the CSS variables can be utilized for easy conditional rendering to override default styles:
 * - `--leo-detail-min-height-override` overrides the minimum height of the LEO Detail.
 * - `--leo-detail-content-wrapper-margin-inline-override` overrides the inline padding of the LEO Detail content.
 * - `--leo-detail-content-wrapper-margin-block-override` overrides the block padding of the LEO Detail content.

 * - `--leo-detail-title-font-size-override` overrides the title font size.
 * - `--leo-detail-title-letter-spacing-override` overrides the title letter spacing.
 * - `--leo-detail-title-line-height-override` overrides the title line height.
 * - `--leo-detail-title-font-weight-override` overrides the title font weight.
 */

const LEODetailLayout = forwardRef<
	HTMLDivElement,
	LEODetailLayoutProps
>(function LEODetailLayout(
	{
		data,
		sliderMedia,
		leoType,
		assetFormat,
		popoverArgs,
		headerChildren,
		sidebarChildren,
		accordionTabs,
		defaultOpenAccordionTab,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'leo-detail-layout',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='LEO Detail Layout'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				<LEOHeaderLayout
					sliderMedia={sliderMedia}
					favoritesData={
						data.recid
							? {
									id: data.recid,
									type: leoType,
							  }
							: undefined
					}
					asset={data.media?.[0] || { mediaurl: data.absolute_primary_url }}
					assetFormat={assetFormat}
					title={data.title}
					popoverArgs={popoverArgs}
				>
					{headerChildren}
				</LEOHeaderLayout>
				<div className={styles['content-wrapper']}>
					<LEOSidebarLayout>
						{sidebarChildren}
					</LEOSidebarLayout>

					{accordionTabs && (
						<div className={styles['accordion-wrapper']}>
							<Accordion
								fullwidth
								className={styles.accordion}
								defaultOpen={defaultOpenAccordionTab}
							>
								{accordionTabs?.map((tab) => (
									<AccordionTab
										key={tab.id}
										id={tab.id}
										label={tab.label}
									>
										{tab.children}
									</AccordionTab>
								))}
							</Accordion>
						</div>
					)}
				</div>
			</div>
		</ErrorBoundary>
	);
});

export default LEODetailLayout;
