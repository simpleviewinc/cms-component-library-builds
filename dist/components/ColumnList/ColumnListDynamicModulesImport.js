const loadStyles = async (type) => {
    let module;
    switch (type) {
        case 'card':
            module = await import('./styles/CardColumnList.module.css');
            break;
        case 'cover':
            module = await import('./styles/CoverColumnList.module.css');
            break;
        case 'tidbit':
            module = await import('./styles/TidbitColumnList.module.css');
            break;
        case 'tile':
            module = await import('./styles/TileColumnList.module.css');
            break;
        case 'iconTile':
            module = await import('./styles/IconTileColumnList.module.css');
            break;
        case 'postcard':
            module = await import('./styles/PostcardColumnList.module.css');
            break;
        case 'imageTidbit':
            module = await import('./styles/ImageTidbitColumnList.module.css');
            break;
        case 'iconTidbit':
            module = await import('./styles/IconTidbitColumnList.module.css');
            break;
        case 'dateTidbit':
            module = await import('./styles/DateTidbitColumnList.module.css');
            break;
        default:
            module = null;
            break;
    }
    return module;
};
export default loadStyles;
