import React from 'react';
import { BulletsType, SVComponent } from '../../../../types/shared';
export type LEOBulletsProps = BulletsType & SVComponent & React.HtmlHTMLAttributes<HTMLTableElement>;
declare const LEOBullets: React.ForwardRefExoticComponent<BulletsType & SVComponent & React.HtmlHTMLAttributes<HTMLTableElement> & React.RefAttributes<HTMLTableElement>>;
export default LEOBullets;
