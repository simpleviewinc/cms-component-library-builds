import type { LinkProps as NextLinkProps } from 'next/dist/client/link';

export interface LinkProps extends NextLinkProps {
	target?: '_self' | '_blank' | '_parent' | '_top';
	children: React.ReactNode | React.ReactNode[];
}
