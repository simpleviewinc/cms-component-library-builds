import React, { forwardRef } from 'react';
import ErrorBoundary from '../../../ErrorBoundary';
import { SVComponentWithChildren } from '../../../../types/shared';
import { getClasses } from '../../../../lib/componentLib';

import LEOSidebarLayout from '../LEOSidebarLayout/LEOSidebarLayout';
import type { LEOSidebarLayoutProps } from '../LEOSidebarLayout/LEOSidebarLayout';
import LEOHeaderLayout from '../LEOHeaderLayout/LEOHeaderLayout';
import type { LEOHeaderLayoutProps } from '../LEOHeaderLayout/LEOHeaderLayout';
import { Accordion, AccordionTab } from '../../../Accordion';
import type {
	AccordionProps,
	AccordionTabProps,
} from '../../../Accordion';
import type { ListingDetailType } from '../../../../types/LEO/detail/ListingDetailType';
import type { EventDetailType } from '../../../../types/LEO/detail/EventDetailType';
import type { OfferDetailType } from '../../../../types/LEO/detail/OfferDetailType';
import styles from './LEODetailLayout.module.css';

export type LEODetailLayoutProps = {
	/**
	 * The object representing the data to display.
	 */
	data: ListingDetailType | EventDetailType | OfferDetailType;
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
	/**
	 * Sets the default open tab, if any, for the Accordion.
	 */
	defaultOpenAccordionTab?: AccordionProps['defaultOpen'];
	/**
	 * Overrides the Share Button icon.
	 */
	shareButtonIcon?: LEOHeaderLayoutProps['buttonIcon'];
	/**
	 * Sets the Share Button text.
	 */
	shareButtonText?: LEOHeaderLayoutProps['buttonText'];
} & SVComponentWithChildren &
	Omit<LEOSidebarLayoutProps, 'children'> &
	Omit<
		LEOHeaderLayoutProps,
		| 'children'
		| 'colorVariant'
		| 'variant'
		| 'title'
		| 'favoritesData'
		| 'pageUrl'
		| 'pageTitle'
		| 'buttonIcon'
		| 'buttonText'
		| 'asset'
	> &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * To be used in the LEO Detail component. This is the layout for the Detail content of a LEO detail page.
 *
 *  The following are some of the CSS variables can be utilized for easy conditional rendering to override default styles:
 * - `--leo-detail-content-display-override` overrides the display type of the LEO Detail.
 * - `--leo-detail-content-max-width-override` overrides the max-width of the LEO Detail.
 * - `--leo-detail-content-padding-inline-override` overrides the inline padding of the LEO Detail content.
 * - `--leo-detail-content-padding-block-override` overrides the block padding of the LEO Detail content.
 * - `--leo-detail-content-gap-override` overrides the content gap.
 *
 *
 * - `--leo-detail-accordion-tab-background-color-override` overrides the background color of the Accordion tab in the LEO Detail
 * - `--leo-detail-accordion-tab-background-color-active-override` overrides the active background color of the Accordion tab in the LEO Detail
 * - `--leo-detail-accordion-tab-background-color-hover-override` overrides the hover state of the background color of the Accordion tab in the LEO Detail
 * - `--leo-detail-accordion-tab-border-bottom-override` overrides the border bottom of the Accordion tab in the LEO Detail
 * - `--leo-detail-accordion-tab-border-radius-override` overrides the border radius of the Accordion tab in the LEO Detail
 * - `--leo-detail-accordion-tab-content-padding-override` overrides the content padding of the Accordion in the LEO Detail
 * - `--leo-detail-accordion-tab-padding-override` overrides the tab padding of the Accordion in the LEO Detail
 */

const LEODetailLayout = forwardRef<
	HTMLDivElement,
	LEODetailLayoutProps
>(function LEODetailLayout(
	{
		data,
		sliderMedia,
		leoType,
		assetFormat = {
			defaultSize: {
				width: 600,
				aspect: 390 / 260,
			},
			sizes: [
				{
					minScreenWidth: '1000px',
					width: 2160,
					aspect: 332 / 230,
				},
				{
					minScreenWidth: '600px',
					width: 1024,
					aspect: 662 / 441,
				},
			],
			defaultFormat: 'jpg',
			formats: ['avif', 'webp', 'jpg'],
			gravity: { x: 1100, y: 600 },
		},
		popoverArgs,
		headerChildren,
		sidebarChildren,
		accordionTabs,
		defaultOpenAccordionTab = 'none',
		shareButtonIcon,
		shareButtonText,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: ['leo-detail-layout', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const leoMedia = data.media?.[0];

	return (
		<ErrorBoundary name='LEO Detail Layout'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{leoMedia && data.title && (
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
						asset={leoMedia}
						assetFormat={assetFormat}
						title={data.title}
						popoverArgs={popoverArgs}
						buttonIcon={shareButtonIcon}
						buttonText={shareButtonText}
					>
						{headerChildren}
					</LEOHeaderLayout>
				)}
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
						</div>
					)}
				</div>
			</div>
		</ErrorBoundary>
	);
});

export default LEODetailLayout;
