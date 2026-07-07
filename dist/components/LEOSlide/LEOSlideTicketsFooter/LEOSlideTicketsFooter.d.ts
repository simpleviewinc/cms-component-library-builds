import React from 'react';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type LEOSlideTicketsFooterProps = Exclude<SVSharedCollectionTypeBase['tickets'], undefined>;
declare const LEOSlideTicketsFooter: ({ url, text, upgrades: { url: upgradesUrl, text: upgradesText, }, }: LEOSlideTicketsFooterProps) => React.JSX.Element;
export default LEOSlideTicketsFooter;
