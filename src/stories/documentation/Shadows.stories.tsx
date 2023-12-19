import React from 'react';

export default {
	title: 'Universal Styles/Shadows',
};

export const Shadows = () => {
	type Shadow = {
		name: string;
	};

	const shadowData: Shadow[] = [
		{ name: 'shadow-xs' },
		{ name: 'shadow-sm' },
		{ name: 'shadow-md' },
		{ name: 'shadow-lg' },
		{ name: 'shadow-xl' },
		{ name: 'shadow-2xl' },
		{ name: 'shadow-3xl' },
	];

	return (
    <div
      style={{
        display: 'flex',
        gap: 'var(--space-2)',
        rowGap: 'var(--space-6)',
        columnGap: 'var(--space-6)',
        flexWrap: 'wrap',
      }}
    >
      {shadowData.map((shadow: Shadow) => (
        <div
          key={shadow.name}
          style={{
            display: 'flex',
            flexDirection: 'column',
            boxShadow: `var(--${shadow.name})`,
            borderRadius: 'var(--radius-xl)',
            width: '150px',
            height: '150px',
            padding: 'var(--space-4)',
          }}
        >
          <p
            style={{
              fontSize: 'var(--font-size-body-md)',
              marginBottom: 'var(--space-4)',
            }}
          >
            --{shadow.name}
          </p>
        </div>
      ))}
    </div>
	);
};

Shadows.parameters = {
	controls: {
		hideNoControlsWarning: true,
	},
};
