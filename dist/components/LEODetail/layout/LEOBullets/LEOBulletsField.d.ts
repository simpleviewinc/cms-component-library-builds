import React from 'react';
import { BulletsFieldType } from '../../../../types/shared';
interface LEOBulletsFieldProps extends BulletsFieldType {
    dataIndex?: number;
}
declare const LEOBulletsField: React.FC<LEOBulletsFieldProps>;
export default LEOBulletsField;
