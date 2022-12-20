import type { LinkProps as NextLinkProps } from 'next/dist/client/link';
import { HTMLAttributes } from 'react';

export interface AnchorProps extends HTMLAttributes<HTMLElement> {
	href: string;
	target: '_self' | '_blank' | '_parent' | '_top';
	children: React.ReactNode;
}

export interface NextLinkWithChildren extends NextLinkProps {
	children: React.ReactNode;
}

export type LinkProps = NextLinkWithChildren | AnchorProps;
