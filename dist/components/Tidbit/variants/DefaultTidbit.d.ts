import React from 'react';
import { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
export interface DefaultTibitProps extends TidbitLayoutTemplateProps {
    subtitle?: string;
}
declare const DefaultTidbit: ({ heading, className, subtitle, ref, ...otherProps }: DefaultTibitProps) => React.JSX.Element;
export default DefaultTidbit;
