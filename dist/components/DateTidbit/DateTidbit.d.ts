import React from 'react';
import { SVComponentWithRef, SVSharedCollectionTypeBase } from '../../types/shared';
export type DateTidbitProps = Pick<SVSharedCollectionTypeBase, 'title' | 'link' | 'heading' | 'description' | 'venue' | 'category'> & {
    /**
     * Date to display next to content.
     */
    date?: string;
} & SVComponentWithRef<'article'>;
/**
 * The `DateTidbit` component displays information about a date or event.
 */
declare const DateTidbit: ({ title, description, link, date, venue, category, heading, className, ref, ...args }: DateTidbitProps) => React.JSX.Element;
export default DateTidbit;
