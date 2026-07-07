import { NavTreeType } from '../../../types/navigation/NavigationType';
export declare const rawNavData: {
    docs: ({
        title: string;
        new_window: boolean;
        id: string;
        href: string;
        folderHref: string;
        parent_id: string;
        sortorder: number;
    } | {
        title: string;
        new_window: boolean;
        id: string;
        href: string;
        folderHref: string;
        sortorder: number;
        parent_id?: undefined;
    })[];
};
export declare const navTree: NavTreeType[];
export declare const navTreeTheSecond: NavTreeType[];
