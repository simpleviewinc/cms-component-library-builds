export type NavCollectionType = {
    title: string;
    link: {
        url: string;
        target: '_self' | '_blank' | '_parent' | '_top';
    };
    show: boolean;
};
