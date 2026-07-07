export type TrailCollectionType = {
    _id: string;
    title: string;
    asset_id?: {
        id: string;
        modelName: string;
    };
    kml_id?: {
        id: string;
        modelName: string;
    };
    description_raw?: string;
    link_raw?: {
        id: string;
        type: string;
    };
    link_caption?: string;
    category_id?: string;
    features_ids?: string[];
    difficulty?: string;
    distance?: string;
    duration?: string;
    ascent?: string;
    descent?: string;
    start_date?: string;
    end_date?: string;
    address?: string;
    geolocation: {
        type: 'Point';
        coordinates: [number, number];
    };
    created: string;
    core_cms_tags_ids?: string[];
    content_owner: string;
    _updated: string;
    asset?: {
        _id: string;
        original_public_id?: string;
        title: string;
        resource_raw: {
            url?: string;
            secure_url?: string;
            width?: number;
            height?: number;
        };
        tags_ids?: string[];
        credits?: string;
        loc?: {
            type: string;
            coordinates: [number, number];
        };
        content_owner?: string;
        custom_show_credits?: boolean;
        title_sort?: string;
        updated?: string;
        private?: boolean;
        deleted?: boolean;
        created?: string;
        id?: string;
        type: 'image' | 'video';
        resource?: {
            raw?: {
                [index: string]: any;
            };
        };
        inAssetRequest: boolean;
        alt_text: string;
        expired: boolean;
    };
    kml?: {
        _id: string;
        title: string;
        resource_raw?: {
            asset_id: string;
            public_id: string;
            version: number;
            version_id: string;
            signature: string;
            resource_type: string;
            created_at: string;
            bytes: number;
            type: string;
            etag: string;
            placeholder: boolean;
            url: string;
            secure_url: string;
            folder: string;
            access_mode: string;
            original_filename: string;
            api_key: string;
        };
        categories_ids?: string[];
        tags_ids?: string[];
        content_owner?: string;
        title_sort?: string;
        updated?: string;
        private?: boolean;
        deleted?: boolean;
        created?: string;
        id?: string;
        type?: string;
        resource?: {
            raw?: {
                resource_type: string;
                public_id: string;
            };
        };
        inAssetRequest?: boolean;
        alt_text?: string;
        expired?: boolean;
    };
    description?: string;
    link?: {
        id?: string;
        url?: string;
        valid?: true;
        type?: string;
        typeLabel?: string;
        target?: string;
        uniqueId?: string;
    };
    category?: {
        _id?: string;
        tag?: string;
        group_id?: string;
        sort_tag?: string;
        updated?: string;
        created?: string;
        id?: string;
    };
    features?: {
        _id?: string;
        tag?: string;
        group_id?: string;
        sort_tag?: string;
        updated?: string;
        created?: string;
        id?: string;
    }[];
    id: string;
    detailUrl: string;
    genericUrl: string;
    absoluteDetailUrl: string;
    absolute_primary_url: string;
    _solr_ids: string[];
};
