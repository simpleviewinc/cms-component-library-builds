const loadStyles = async (type) => {
    let module;
    switch (type) {
        case 'card':
            module = await import('./styles/CardRow.module.css');
            break;
        case 'cover':
            module = await import('./styles/CoverRow.module.css');
            break;
        case 'tidbit':
            module = await import('./styles/TidbitRows.module.css');
            break;
        case 'tile':
            module = await import('./styles/TileRow.module.css');
            break;
        case 'iconTile':
            module = await import('./styles/IconTileRow.module.css');
            break;
        case 'postcard':
            module = await import('./styles/PostcardRow.module.css');
            break;
        case 'imageTidbit':
            module = await import('./styles/ImageTidbitRow.module.css');
            break;
        case 'iconTidbit':
            module = await import('./styles/IconTidbitRow.module.css');
            break;
        case 'dateTidbit':
            module = await import('./styles/DateTidbitRow.module.css');
            break;
        default:
            module = null;
            break;
    }
    return module;
};
export default loadStyles;
