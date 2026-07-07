export type MediaGalleryAlbumCollectionType = {
    title?: string;
    description?: string;
    link?: {
        url?: string;
    };
    credit?: string;
    asset?: {
        _id?: string;
        original_public_id?: string;
        title?: string;
        resource_raw?: {
            url?: string;
            secure_url?: string;
            width?: number;
            height?: number;
        };
        categories_ids?: string[];
        tags_ids?: string[];
        alt_text_raw?: string;
        focal_point?: {
            x?: number;
            y?: number;
        };
        credits?: string;
        loc?: {
            type?: string;
            coordinates?: [number, number];
        };
        content_owner?: string;
        custom_show_credits?: boolean;
        title_sort?: string;
        updated?: string;
        private?: boolean;
        deleted?: boolean;
        created?: string;
        id?: string;
        type?: string;
        resource?: {
            raw?: {
                [index: string]: any;
            };
            focalPoint?: {
                x?: number;
                y?: number;
            };
        };
        inAssetRequest?: boolean;
        alt_text?: string;
        expired?: boolean;
    };
};
export type MediaGalleryAlbumItemCollectionType = {
    title?: string;
    link?: {
        url?: string;
    };
    description?: string;
    credit?: string;
    asset?: {
        _id: string;
        image_id?: string;
        videotype?: string;
        videoid?: string;
        original_public_id?: string;
        title?: string;
        notes?: string;
        resource_raw?: {
            url?: string;
            secure_url?: string;
            width?: number;
            height?: number;
        };
        categories_ids?: string[];
        tags_ids?: string[];
        alt_text_raw?: string;
        credits?: string;
        content_owner?: string;
        custom_show_credits?: boolean;
        title_sort?: string;
        updated?: string;
        private?: boolean;
        deleted?: boolean;
        asset_request_id?: string;
        created?: string;
        image?: {
            _id?: string;
            title?: string;
            content_owner?: string;
            title_sort?: string;
            updated?: string;
            private?: boolean;
            resource_raw?: {
                url?: string;
                secure_url?: string;
                width?: number;
                height?: number;
            };
            deleted?: boolean;
            created?: string;
            id?: string;
            type?: string;
            resource?: {
                raw?: {
                    [index: string]: any;
                };
            };
            inAssetRequest?: boolean;
            alt_text?: string;
            expired?: boolean;
        };
        id?: string;
        type?: string;
        resource?: {
            raw?: {
                [index: string]: any;
            };
        };
        inAssetRequest?: boolean;
        alt_text?: string;
        expired?: boolean;
    };
};
