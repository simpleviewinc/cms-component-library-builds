import React from 'react';
import { faAngleRight } from '@fortawesome/pro-regular-svg-icons';
import Link from '../../Link';
import Icon from '../../Icon';
import styles from '../LEOSlide.module.css';
const LEOSlideTicketsFooter = ({ url, text = 'Buy Tickets', upgrades: { url: upgradesUrl, text: upgradesText = 'Ticket Upgrades', } = {}, }) => {
    return (React.createElement("footer", { className: styles['buttons-row'] },
        url && (React.createElement(Link, { className: styles['buy-tickets-button'], to: {
                url,
                target: '_blank',
            }, size: 'small', variant: 'primary' }, text)),
        upgradesUrl && (React.createElement(Link, { className: styles['ticket-upgrades-button'], to: {
                url: upgradesUrl,
                target: '_blank',
            }, size: 'medium', variant: 'link' },
            upgradesText,
            React.createElement(Icon, { def: faAngleRight, iconSize: 'sm' })))));
};
export default LEOSlideTicketsFooter;
