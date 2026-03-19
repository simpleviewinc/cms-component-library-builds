import React from 'react';
import { faAngleRight } from '@fortawesome/pro-regular-svg-icons';
import Link from '../../Link';
import Icon from '../../Icon';
import styles from '../LEOSlide.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

type LEOSlideTicketsFooterProps = Exclude<
	SVSharedCollectionTypeBase['tickets'],
	undefined
>;

const LEOSlideTicketsFooter = ({
	url,
	text = 'Buy Tickets',
	upgrades: {
		url: upgradesUrl,
		text: upgradesText = 'Ticket Upgrades',
	} = {},
}: LEOSlideTicketsFooterProps) => {
	return (
		<footer className={styles['buttons-row']}>
			{url && (
				<Link
					className={styles['buy-tickets-button']}
					to={{
						url,
						target: '_blank',
					}}
					size='small'
					variant='primary'
				>
					{text}
				</Link>
			)}

			{upgradesUrl && (
				<Link
					className={styles['ticket-upgrades-button']}
					to={{
						url: upgradesUrl,
						target: '_blank',
					}}
					size='medium'
					variant='link'
				>
					{upgradesText}
					<Icon
						def={faAngleRight}
						iconSize='sm'
					/>
				</Link>
			)}
		</footer>
	);
};

export default LEOSlideTicketsFooter;
