import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Avatar, { type AvatarSizeOption, type AvatarProps } from '../Avatar/Avatar';
import { LinkAsset, WrapLink } from '../Link';
import styles from './AvatarGroup.module.css';

export type AvatarGroupProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	avatarData: AvatarProps;
	headerText?: string;
	subHeaderText: string;
	link?: LinkAsset;
	sizeVariant?: Exclude<AvatarSizeOption, 'xs' | '2xl' | 'custom'>;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * An avatar image with related text.
 */
const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  function AvatarGroup({ avatarData, headerText, subHeaderText, link, sizeVariant = 'md', className = '', ...otherProps }, ref) {
    const classes = getClasses({
      classes: ['avatar-group', sizeVariant, ...className.trim().split(' ')],
      cssModules: [styles],
    });

    return (
		<ErrorBoundary name='Avatar Group'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
        <WrapLink className={styles.wrapper} link={link?.url ? { url: link.url } : undefined}>
          <Avatar {...avatarData} avatarSize={sizeVariant}/>
          <div>
            <p className={styles.header}>{headerText}</p>
            {subHeaderText && (
              <p className={styles['sub-header']}>{subHeaderText}</p>
            )}
          </div>
        </WrapLink>
      </div>
		</ErrorBoundary>
	);
  },
);

export default AvatarGroup;
