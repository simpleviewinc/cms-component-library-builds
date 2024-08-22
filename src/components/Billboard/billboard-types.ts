import React from 'react';
import {
	SVComponent,
	SVComponentWithChildren,
	HeadingType,
} from '../../types/shared';
import { DataType } from '../../types/data-types';

export type BillboardVariant =
	| 'classic'
	| 'slim'
	| 'video'
	| 'carousel'
	| 'mosaic';

export type BillboardProps = {
	/**
	 * The data to display. Could be from a slide or a feed.
	 */
	data: DataType | DataType[];
	/**
	 * Determines the billboard variant type. Defaults to `'classic'`.
	 */
	variant?: BillboardVariant;
	/**
	 * Determines the heading tag in the content section. Defaults to `1`. For the Carousel Billboard, this setting only applies to the first slide, the rest of which will have `2`-level headings.
	 */
	heading?: HeadingType;
	/**
	 * The title to display in the photo credit sticker. The photo credit will not show if no string is passed.
	 */
	photoCredit?: string;
	/**
	 * Option to show or hide the camera icon when using the photo credit. Default value is `false`.
	 */
	hidePhotoCreditIcon?: boolean;
	/**
	 * Option to show or hide the button link. Default value is `false`.
	 */
	hideButtonLink?: boolean;
	/**
	 * Sets the link button's text. Defaults to "Learn More".
	 */
	buttonText?: string;
	/**
	 * Option to show or hide the slide subtitle. Default value is `false`.
	 */
	hideSubtitle?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

export type BillboardLayoutTemplateProps = {
	data?: DataType;
	isCarousel?: boolean;
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLElement>;

export type BillboardSlideProps = {
	data: DataType;
	heading?: HeadingType;
	photoCredit?: string;
	hidePhotoCreditIcon?: boolean;
	hideButtonLink?: boolean;
	buttonText?: string;
	hideSubtitle?: boolean;
	variant?: BillboardVariant;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement | HTMLDivElement>;

export type ClassicBillboardProps = {
	data: DataType;
	heading?: HeadingType;
	photoCredit?: string;
	hidePhotoCreditIcon?: boolean;
	hideButtonLink?: boolean;
	buttonText?: string;
	hideSubtitle?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

export type SlimBillboardProps = {
	data: DataType;
	heading?: HeadingType;
	photoCredit?: string;
	hidePhotoCreditIcon?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

export type CarouselBillboardProps = {
	/**
	 * An array of slide data to feed into the slideshow
	 */
	data: DataType[];
	/**
	 * For the Carousel Billboard, `heading` only applies to the first slide. Defaults to `2`.
	 */
	heading?: HeadingType;
	hidePhotoCreditIcon?: boolean;
	hideButtonLink?: boolean;
	buttonText?: string;
	hideSubtitle?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;
