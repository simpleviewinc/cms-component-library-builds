import React from 'react';
import { SVComponentWithRef, SVSharedCollectionTypeBase } from '../../../types/shared';
export type SidebarListingContactDetailsProps = Pick<SVSharedCollectionTypeBase, 'address' | 'phone' | 'phoneTollFree' | 'email'> & SVComponentWithRef<'address'>;
declare const SidebarListingContactDetails: ({ address, phone, phoneTollFree, email, className, ref, ...otherProps }: SidebarListingContactDetailsProps) => React.JSX.Element;
export default SidebarListingContactDetails;
