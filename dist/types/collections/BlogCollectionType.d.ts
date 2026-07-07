export type BlogCollectionType = {
    [index: string]: any;
    _id: string;
    title: string;
    startDate?: string;
    link: {
        url: string;
    };
    description?: string;
    asset?: {
        _id: string;
        original_public_id: string;
        title: string;
        created?: string;
        resource_raw: {
            url: string;
            secure_url: string;
            width?: number;
            height?: number;
        };
        focal_point?: {
            x: number;
            y: number;
        };
        content_owner?: string;
        title_sort: string;
        updated?: string;
        private?: boolean;
        deleted?: boolean;
    };
    categories?: {
        _id: string;
        title: string;
        blog: string;
        _title_sort: string;
        updated?: string;
        created?: string;
        totalPosts?: number;
    }[];
    timeToRead?: {
        words: number;
        minutes: number;
    };
};
