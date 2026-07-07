import { SVComponentWithRef, SVComponentWithChildrenAndRef, HeadingType, MediaType } from '../../types/shared';
import { LinkAsset } from '../Link';
export type BillboardVariant = 'classic' | 'slim' | 'video' | 'carousel' | 'mosaic';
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
export type SharedDataType = {
    /** The data's recid. */
    id: string;
    /** The title to be displayed on the Billboard. */
    title: string;
    /** The asset (image or video) to display. */
    asset: MediaType;
    /** The description to render on the Billboard. */
    description?: string;
    /** The subtitle to render on the Billboard. */
    subtitle?: string;
    /** The link associated with the slide content for the CTA button. */
    link?: LinkAsset;
    /** The custom label for the CTA button. Will default to 'Learn More'. */
    ctaLabel?: string;
    /** Marks Billboard as 'sponsored' and does not apply line clamp to description. */
    sponsored?: boolean;
    /** The title to display in the photo credit sticker. The photo credit will not show if no string is passed. */
    credit?: string;
};
type BaseBillboardVariantProps = {
    /** ID to be assigned to the first slide heading for accessibility purposes */
    titleID: string;
    /** Determines the heading tag in the content section */
    heading?: HeadingType;
} & SVComponentWithRef<'section'>;
type PhotoCreditProps = {
    /** The title to display in the photo credit sticker. The photo credit will not show if no string is passed. */
    photoCredit?: string;
    /** Option to show or hide the camera icon when using the photo credit */
    hidePhotoCreditIcon?: boolean;
};
type ContentVisibilityProps = {
    /** Option to show or hide the button link */
    hideButtonLink?: boolean;
    /** Sets the link button's text */
    buttonText?: string;
    /** Option to show or hide the slide subtitle */
    hideSubtitle?: boolean;
    /** Option to show or hide the slide description */
    hideDescription?: boolean;
};
export type BillboardProps = {
    /** The data to display. Could be from a slide or a feed.
     *
     * SharedDataType keys:
     * - id: string;
     * - title: string;
     * - asset: AssetType;
     * - description?: string;
     * - subtitle?: string;
     * - link?: LinkAsset;
     * - ctaLabel?: string;
     * - sponsored?: boolean;
     * - credit?: string;
     */
    data: SharedDataType | SharedDataType[];
    /** Determines the billboard variant type */
    variant?: BillboardVariant;
    /** Determines the heading tag in the content section */
    heading?: HeadingType;
    /** Only used in Video Billboard. An optional URL for a graphic to appear above the title. */
    titleGraphic?: BillboardTitleGraphicType;
    /** Only used in Video Billboard. Object which describes the video file to be rendered.
     * - url: an mp4 video file URL
     * - tracks: one or more optional objects which add subtitles or captions
     */
    video?: BillboardVideoType;
} & PhotoCreditProps & ContentVisibilityProps & SVComponentWithRef<'section'>;
export type BillboardLayoutTemplateProps = BaseBillboardVariantProps & SVComponentWithChildrenAndRef<'section'>;
export type BillboardSlideProps = {
    data: SharedDataType;
    titleID?: string;
    titleGraphic?: BillboardTitleGraphicType;
    video?: BillboardVideoType;
} & Omit<BillboardProps, 'data' | 'variant' | 'titleGraphic' | 'video' | keyof SVComponentWithRef<'section'>> & (({
    variant: 'slim' | 'mosaic';
} & SVComponentWithRef<'div'>) | ({
    variant?: 'classic' | 'video' | 'carousel';
} & SVComponentWithRef<'article'>));
export declare function isDivVariant(props: BillboardSlideProps): props is Extract<BillboardSlideProps, {
    variant: 'slim' | 'mosaic';
}>;
export type ClassicBillboardProps = {
    data: SharedDataType;
} & BaseBillboardVariantProps & PhotoCreditProps & ContentVisibilityProps;
export type SlimBillboardProps = {
    data: SharedDataType;
} & BaseBillboardVariantProps & PhotoCreditProps;
export type CarouselBillboardProps = {
    /** An array of slide data to feed into the slideshow */
    data: SharedDataType[];
} & BaseBillboardVariantProps & Pick<PhotoCreditProps, 'hidePhotoCreditIcon'> & ContentVisibilityProps;
export type VideoBillboardProps = {
    data: SharedDataType;
    /** An optional URL for a graphic to appear above the title. */
    titleGraphic?: BillboardTitleGraphicType;
    /** Object which describes the video file to be rendered.	*/
    video?: BillboardVideoType;
} & BaseBillboardVariantProps & PhotoCreditProps & ContentVisibilityProps;
export type MosaicBillboardProps = {
    /** An array of slide data to feed into the slideshow. Allows up to 5 to be rendered. */
    data: SharedDataType[];
} & BaseBillboardVariantProps & Pick<ContentVisibilityProps, 'hideSubtitle'>;
export {};
