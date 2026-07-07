import React from 'react';
import type { ShareButtonProps } from '../../ShareButton';
import { SVComponentWithRef } from '../../../types/shared';
export type TrailCtaProps = {
    /**
     * Recid for enabling the favorites button.
     */
    id?: string;
    /**
     * props for the share button styling.
     */
    shareButtonProps?: ShareButtonProps;
} & SVComponentWithRef;
declare const TrailCta: ({ id, shareButtonProps, className, ref, ...otherProps }: TrailCtaProps) => React.JSX.Element;
export default TrailCta;
