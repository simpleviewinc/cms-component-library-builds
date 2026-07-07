const loadStyles = async (type) => {
    let module;
    switch (type) {
        case 'card':
            module = await import('./styles/CardCarousel.module.css');
            break;
        case 'cover':
            module = await import('./styles/CoverCarousel.module.css');
            break;
        case 'tidbit':
            module = await import('./styles/TidbitCarousel.module.css');
            break;
        case 'tile':
            module = await import('./styles/TileCarousel.module.css');
            break;
        case 'iconTile':
            module = await import('./styles/IconTileCarousel.module.css');
            break;
        case 'postcard':
            module = await import('./styles/PostcardCarousel.module.css');
            break;
        case 'imageTidbit':
            module = await import('./styles/ImageTidbitCarousel.module.css');
            break;
        case 'iconTidbit':
            module = await import('./styles/IconTidbitCarousel.module.css');
            break;
        case 'dateTidbit':
            module = await import('./styles/DateTidbitCarousel.module.css');
            break;
        default:
            module = null;
            break;
    }
    return module;
};
export default loadStyles;
