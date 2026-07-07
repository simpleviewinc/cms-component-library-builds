declare const columnListComponentMap: {
    readonly card: import("react").LazyExoticComponent<({ heading, hidePhotoCreditIcon, className, ref, ...otherProps }: import("../Card").CardProps) => import("react").JSX.Element>;
    readonly cover: import("react").LazyExoticComponent<({ heading, photoCredit, hidePhotoCreditIcon, className, ref, ...otherProps }: import("../Cover").CoverProps) => import("react").JSX.Element>;
    readonly tidbit: import("react").LazyExoticComponent<({ type, heading, className, ref, ...otherProps }: import("../Tidbit").TidbitProps) => import("react").JSX.Element>;
    readonly tile: import("react").LazyExoticComponent<({ heading, className, style, background, title, link, ref, ...otherProps }: import("../Tile").TileProps) => import("react").JSX.Element>;
    readonly iconTile: import("react").LazyExoticComponent<(props: import("../IconTile").IconTileProps) => import("react").JSX.Element>;
    readonly postcard: import("react").LazyExoticComponent<({ heading, hidePhotoCredit, hidePhotoCreditIcon, className, ref, ...otherProps }: import("../Postcard").PostcardProps) => import("react").JSX.Element>;
    readonly imageTidbit: import("react").LazyExoticComponent<({ type, heading, className, hidePhotoCredit, ref, ...otherProps }: import("../ImageTidbit").ImageTidbitProps) => import("react").JSX.Element>;
    readonly iconTidbit: import("react").LazyExoticComponent<({ title, description, icon, link, heading, className, ref, ...args }: import("../IconTidbit").IconTidbitProps) => import("react").JSX.Element>;
    readonly dateTidbit: import("react").LazyExoticComponent<({ title, description, link, date, venue, category, heading, className, ref, ...args }: import("../DateTidbit").DateTidbitProps) => import("react").JSX.Element>;
};
export default columnListComponentMap;
