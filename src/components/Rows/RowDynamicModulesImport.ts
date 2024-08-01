import { componentTypeArray } from './Rows';

const loadStyles = async (type: typeof componentTypeArray[number]) => {
      let module;
      switch (type) {
        case 'card':
          module = await import('./styles/CardRow.modules.css');
          break;
        case 'cover':
          module = await import('./styles/CoverRow.styles.css');
          break;
        case 'tidbit':
          module = await import('./styles/TidbitRows.modules.css');
          break;
        case 'tile':
          module = await import('./styles/TileRow.modules.css');
          break;
        case 'iconTile':
          module = await import('./styles/IconTileRow.modules.css');
          break;
        case 'postcard':
          module = await import('./styles/PostcardRow.modules.css');
          break;
        case 'imageTidbit':
          module = await import('./styles/ImageTidbitRow.modules.css');
          break;
        case 'iconTidbit':
          module = await import('./styles/IconTidbitRow.modules.css');
          break;
        case 'dateTidbit':
          module = await import('./styles/DateTidbitRow.modules.css');
          break;
        default:
          module = null;
          break;
      }
      return module;
    };

    export default loadStyles;