import React from 'react';
import { IconProps } from '../Icon';
import { SVComponentWithRef } from '../../types/shared';
export type BulletProps = {
    marker: string | IconProps;
} & SVComponentWithRef;
declare const Bullet: ({ marker, className, ref, ...otherProps }: BulletProps) => React.JSX.Element;
export default Bullet;
