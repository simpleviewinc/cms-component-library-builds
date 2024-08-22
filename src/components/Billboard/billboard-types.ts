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

export type BillboardTitleGraphicType = {
	url: string;
	id: string;
};

export type BillboardVideoType = {
	url: string;
	tracks?: {
		label: string;
		kind: 'subtitles' | 'captions' | 'chapters' | 'metadata';
		src: string;
		srclang?: string;
		isDefault?: boolean;
	}[];
};

export type BillboardProps = {
	/**
	 * The data to display. Could be from a slide or a feed.
	 */
	data: DataType | DataType[];
	/**
	 * Determines the billboard variant type
	 */
	variant?: BillboardVariant;
	/**
	 * Determines the heading tag in the content section. For the Carousel and Mosaic Billboards, this setting only applies to the first slide, the rest of which will have `[heading + 1]`-level headings. For example, if `1` is passed in, the first slide will have an `h1` heading, and the rest will have `h2`s.
	 */
	heading?: HeadingType;
	/**
	 * Option to show or hide the slide description
	 */
	hideDescription?: boolean;
	/**
	 * The title to display in the photo credit sticker. The photo credit will not show if no string is passed.
	 */
	photoCredit?: string;
	/**
	 * Option to show or hide the camera icon when using the photo credit
	 */
	hidePhotoCreditIcon?: boolean;
	/**
	 * Option to show or hide the button link
	 */
	hideButtonLink?: boolean;
	/**
	 * Sets the link button's text
	 */
	buttonText?: string;
	/**
	 * Option to show or hide the slide subtitle
	 */
	hideSubtitle?: boolean;
	/**
	 * Only used in Video Billboard. An optional URL for a graphic to appear above the title.
	 */
	titleGraphic?: BillboardTitleGraphicType;
	/**
	 * Only used in Video Billboard. Object which describes the video file to be rendered.
	 * - url: an mp4 video file URL
	 * - tracks: one or more optional objects which add subtitles or captions
	 */
	video?: BillboardVideoType;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

export type BillboardLayoutTemplateProps = {
	titleID: string;
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLElement>;

export type BillboardSlideProps = {
	data: DataType;
	/**
	 * ID to be assigned to the first slide heading for accessibility purposes
	 */
	titleID?: string;
	heading?: HeadingType;
	hideDescription?: boolean;
	photoCredit?: string;
	hidePhotoCreditIcon?: boolean;
	hideButtonLink?: boolean;
	buttonText?: string;
	hideSubtitle?: boolean;
	variant?: BillboardVariant;
	titleGraphic?: BillboardTitleGraphicType;
	video?: BillboardVideoType;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement & HTMLDivElement>;

export type ClassicBillboardProps = {
	data: DataType;
	/**
	 * ID to be assigned to the first slide heading for accessibility purposes
	 */
	titleID: string;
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
	/**
	 * ID to be assigned to the first slide heading for accessibility purposes
	 */
	titleID: string;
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
	 * ID to be assigned to the first slide heading for accessibility purposes
	 */
	titleID: string;
	heading?: HeadingType;
	hidePhotoCreditIcon?: boolean;
	hideButtonLink?: boolean;
	buttonText?: string;
	hideSubtitle?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

export type VideoBillboardProps = {
	data: DataType;
	/**
	 * ID to be assigned to the first slide heading for accessibility purposes
	 */
	titleID: string;
	heading?: HeadingType;
	photoCredit?: string;
	hidePhotoCreditIcon?: boolean;
	titleGraphic?: BillboardTitleGraphicType;
	video?: BillboardVideoType;
	hideButtonLink?: boolean;
	buttonText?: string;
	hideSubtitle?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

export type MosaicBillboardProps = {
	/**
	 * An array of slide data to feed into the slideshow. Allows up to 5 to be rendered.
	 */
	data: DataType[];
	/**
	 * ID to be assigned to the first slide heading for accessibility purposes
	 */
	titleID: string;
	heading?: HeadingType;
	hideSubtitle?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;
