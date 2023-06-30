import React, { forwardRef } from 'react';
import Icon, { IconProps } from '../Icon';
import { Text } from '../Text';
import styles from './Bullet.module.css';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';

export type BulletProps = {
    marker: string | IconProps;
  } & SVComponent & React.HTMLAttributes<HTMLDivElement>;

const Bullet = forwardRef<HTMLDivElement, BulletProps>(function Bullet(
    { marker, className = '', ...otherProps },
    ref,
    ) {
    const classes = getClasses({
        classes: ['bullet', ...className.trim().split(' ')],
        cssModules: [styles],
    });

		const bulletIconClass = getClasses({
					classes: ['bullet-icon'],
					cssModules: [styles],
				});

    if (typeof marker === 'string') {
        return (
          <div className={classes} ref={ref}>
            <Text variant='bulletText' {...otherProps}>
              {marker}
            </Text>
          </div>
        );
    }
    return (
      <div className={classes} ref={ref}>
        <Icon className={bulletIconClass} {...marker} />
      </div>
    );
});

export default Bullet;
