import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import Link from './Link';

export default {
	title: 'Components/UI/Elements/Link',
	component: Link,
	parameters: {
		docs: {
			description: {
				component:
					'The Link component is used to trigger an action or event where the primary intention is navigation.  <br/><br/> The `target` property can be specified in two places, either as a property of the `to` object, or as a prop on the Link component itself. If both are specified, the `to` object is ignored.  This way, you can override the target without modifing the `to` object.  <br/><br/> The Link component will selectively render an anchor tag or the [Next.js Link component](https://nextjs.org/docs/api-reference/next/link) based on the following conditions; if `to.url` is a relative path, and `target` is either `_self` or not set, the Next.js Link component will be used, otherwise an anchor tag will be used. This means that Next.js Link component properties may only be used for relative links with the `_self` target, or no target at all.',
			},
		},
	},
} as ComponentMeta<typeof Link>;

const Template: ComponentStory<typeof Link> = (args) => {
	const { children } = args;
	return <Link {...args}>{children}</Link>;
};

// Storybook does not read description comments from union types, manually added here
const argTypes = {
	to: {
		description:
			'The `to` object specifies the URL to link to, and optionally a target.',
	},
	target: {
		description:
			'The target attribute specifies where to open the linked document.',
	},
	size: {
		description:
			'Sets the visual size of the Link; these sizes are shared with the `Button` component.',
	},
	variant: {
		description:
			'Set the visual style of the Link; these variants are shared with the `Button` component.',
	},
	as: {
		description:
			'Optional decorator for the path that will be shown in the browser URL bar.',
	},
	replace: {
		description:
			'Replace the current `history` state instead of adding a new url into the stack. Defaults to `false`',
	},
	scroll: {
		description:
			'Scroll to the top of the page after a navigation. Defaults to `true`',
	},
	shallow: {
		description:
			'Update the path of the current page without rerunning `getStaticProps`, `getServerSideProps` or `getInitialProps`. Defaults to `false`',
	},
	passHref: {
		description:
			'Forces Link to send the `href` property to its child. Defaults to `false`',
	},
	prefetch: {
		description:
			'Prefetch the page in the background. Defaults to `true`',
	},
	locale: {
		description:
			'The active locale is automatically prepended. locale allows for providing a different locale.',
	},
	ariaLabel: {
		description:
			'A label associated with the link for accessibility purposes',
	},
};

export const Standard = Template.bind({});
Standard.argTypes = argTypes;
Standard.args = {
	to: {
		url: '/',
		target: '_self',
	},
	target: '_self',
	variant: 'link',
	children: 'I am a link',
	ariaLabel: 'I am an aria-label',
};
Standard.parameters = {
	controls: {
		exclude: ['onMouseEnter', 'onTouchStart', 'onClick'],
	},
};

export const InternalLink = Template.bind({});
InternalLink.argTypes = {
	...argTypes,
	target: {
		description: 'Only `_self` is supported for Next.js Links',
		control: {
			type: 'select',
			options: ['_self'],
		},
	},
};
InternalLink.args = {
	to: {
		url: '/',
		target: '_self',
	},
	target: '_self',
	variant: 'link',
	children: 'Next.js Link',
	ariaLabel: 'I am an aria-label',
};
InternalLink.parameters = {
	controls: {
		exclude: ['onMouseEnter', 'onTouchStart', 'onClick'],
	},
	docs: {
		storyDescription:
			'Links with a relative path and the `_self` target will use the Next.js Link component. In this case, you can use any of the [Next.js Link component properties](https://nextjs.org/docs/api-reference/next/link) except for `legacyBehavior`',
	},
};

export const ExternalLink = Template.bind({});
ExternalLink.argTypes = argTypes;
ExternalLink.args = {
	to: {
		url: 'https://simpleviewinc.com',
		target: '_blank',
	},
	target: '_blank',
	variant: 'link',
	children: 'Anchor Tag',
	ariaLabel: 'I am an aria-label',
};
ExternalLink.parameters = {
	controls: {
		include: [
			'to',
			'target',
			'children',
			'variant',
			'className',
			'style',
		],
	},
	docs: {
		storyDescription:
			'Links with an absolute path or a target other than `_self` will use an anchor tag. In this case, you can use any of the [anchor tag properties](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#attributes)',
	},
};

export const Variants: ComponentStory<typeof Link> = (args) => {
	return (
		<div
			style={{
				display: 'flex',
				gap: '20px',
				alignItems: 'center',
			}}
		>
			<Link
				variant='link'
				{...args}
			>
				Link
			</Link>
			<Link
				variant='inherit'
				{...args}
			>
				Inherit
			</Link>
			<Link
				variant='primary'
				{...args}
			>
				Primary
			</Link>
			<Link
				variant='secondary'
				{...args}
			>
				Secondary
			</Link>
			<Link
				variant='tertiary'
				{...args}
			>
				Tertiary
			</Link>
		</div>
	);
};
Variants.argTypes = argTypes;
Variants.args = {
	to: {
		url: '/',
		target: '_self',
	},
	target: '_self',
	ariaLabel: 'I am an aria-label',
};
Variants.parameters = {
	controls: {
		include: ['to'],
	},
};

export const Sizes: ComponentStory<typeof Link> = (args) => {
	return (
		<div
			style={{
				display: 'flex',
				gap: '20px',
				alignItems: 'center',
			}}
		>
			<Link
				variant='primary'
				size='small'
				{...args}
			>
				Small
			</Link>
			<Link
				variant='primary'
				size='medium'
				{...args}
			>
				Medium
			</Link>
			<Link
				variant='primary'
				size='large'
				{...args}
			>
				Large
			</Link>
		</div>
	);
};
Sizes.argTypes = argTypes;
Sizes.args = {
	to: {
		url: '/',
		target: '_self',
	},
	target: '_self',
	ariaLabel: 'I am an aria-label',
};
Sizes.parameters = {
	controls: {
		include: ['to'],
	},
};

export const States: ComponentStory<typeof Link> = (args) => {
	return (
		<div style={{ display: 'grid', gap: '20px' }}>
			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Link
					aria-pressed='true'
					variant='link'
					{...args}
				>
					Active
				</Link>
				<Link
					className='btn-focus-visible'
					variant='link'
					{...args}
				>
					Focused
				</Link>
				<Link
					className='btn-hover'
					variant='link'
					{...args}
				>
					Hovered
				</Link>
			</div>
			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Link
					aria-pressed='true'
					variant='inherit'
					{...args}
				>
					Active
				</Link>
				<Link
					className='btn-focus-visible'
					variant='inherit'
					{...args}
				>
					Focused
				</Link>
				<Link
					className='btn-hover'
					variant='inherit'
					{...args}
				>
					Hovered
				</Link>
			</div>
			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Link
					aria-pressed='true'
					variant='primary'
					{...args}
				>
					Active
				</Link>
				<Link
					className='btn-focus-visible'
					variant='primary'
					{...args}
				>
					Focused
				</Link>
				<Link
					className='btn-hover'
					variant='primary'
					{...args}
				>
					Hovered
				</Link>
			</div>
			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Link
					aria-pressed='true'
					variant='secondary'
					{...args}
				>
					Active
				</Link>
				<Link
					className='btn-focus-visible'
					variant='secondary'
					{...args}
				>
					Focused
				</Link>
				<Link
					className='btn-hover'
					variant='secondary'
					{...args}
				>
					Hovered
				</Link>
			</div>
			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Link
					aria-pressed='true'
					variant='tertiary'
					{...args}
				>
					Active
				</Link>
				<Link
					className='btn-focus-visible'
					variant='tertiary'
					{...args}
				>
					Focused
				</Link>
				<Link
					className='btn-hover'
					variant='tertiary'
					{...args}
				>
					Hovered
				</Link>
			</div>
		</div>
	);
};
States.argTypes = argTypes;
States.args = {
	to: {
		url: '/',
		target: '_self',
	},
	target: '_self',
	ariaLabel: 'I am an aria-label',
};
States.parameters = {
	controls: {
		include: ['to'],
	},
};
