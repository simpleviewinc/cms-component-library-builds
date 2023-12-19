import React from 'react';

export default {
	title: 'Universal Styles/TextShadows',
};

export const TextShadows = () => {
	type TextShadow = {
		name: string;
    text: string;
    bgImg: boolean
	};

	const shadowData: TextShadow[] = [
		{ name: 'text-shadow-sm', text: 'Small', bgImg: false },
		{ name: 'text-shadow-md', text: 'Medium', bgImg: false },
	];

	return (
    <div
      style={{
        display: 'flex',
        gap: 'var(--space-6)',
        flexDirection: 'column'
      }}
    >
      <div style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
        {shadowData.map((shadow: TextShadow) => (
          <div
            key={`${shadow.name}_${shadow.bgImg && 'bg'}`}
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 'var(--radius-xl)',
              minWidth: '300px',
              aspectRatio: '460/306',
              padding: 'var(--space-8)',
              background: shadow.bgImg ? 'url("https://s3-alpha-sig.figma.com/img/5f07/3cb2/6760e4df6e5d56c6555eae02971be1fe?Expires=1704067200&Signature=pR0IwZc7bfsoaQzJkFNnuG-cwFqPFdsM48yStEGT1~wNbrQYH7e9m8~76rNHZBJV4e33m~b8fVXahTgy8n8~FsuOcAxx9uxZMeUZhx3lFPpK7ZlZO9dA1RD~DNLG9dcpp2Nf9W-C~a0b~C80HszrvAf1v9rdJq0Nn9ZWTobCmoLtBGZ8gt0pG6WcPi2z18BI1ReOwyK~zK2mYnDUUvf4RpWZPExiFugDllvp16SQaspSiRELbo3kOEWZPnqRdkl5gn74ziQTYnDqDVvJCJFgiEUmm2k8NIm2SCCPJexja3rrOKRyYI3~L113mprvPJXGFxHG~uW3FKby2aoo6gUx1A__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4")' : 'none',
              backgroundSize: 'cover',
            }}
          >
            <p
              style={{
                color: 'var(--base-white)',
                fontSize: 'var(--font-size-display-lg)',
                fontWeight: 'var(--font-weight-semibold)',
                textShadow: `var(--${shadow.name})`
              }}
            >
              {shadow.text}
            </p>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
        {shadowData.map((shadow: TextShadow) => (
          <div
            key={`${shadow.name}_bg`}
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 'var(--radius-xl)',
              minWidth: '300px',
              aspectRatio: '460/306',
              padding: 'var(--space-8)',
              background: 'url("https://s3-alpha-sig.figma.com/img/5f07/3cb2/6760e4df6e5d56c6555eae02971be1fe?Expires=1704067200&Signature=pR0IwZc7bfsoaQzJkFNnuG-cwFqPFdsM48yStEGT1~wNbrQYH7e9m8~76rNHZBJV4e33m~b8fVXahTgy8n8~FsuOcAxx9uxZMeUZhx3lFPpK7ZlZO9dA1RD~DNLG9dcpp2Nf9W-C~a0b~C80HszrvAf1v9rdJq0Nn9ZWTobCmoLtBGZ8gt0pG6WcPi2z18BI1ReOwyK~zK2mYnDUUvf4RpWZPExiFugDllvp16SQaspSiRELbo3kOEWZPnqRdkl5gn74ziQTYnDqDVvJCJFgiEUmm2k8NIm2SCCPJexja3rrOKRyYI3~L113mprvPJXGFxHG~uW3FKby2aoo6gUx1A__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4")',
              backgroundSize: 'cover',
            }}
          >
            <p
              style={{
                color: 'var(--base-white)',
                fontSize: 'var(--font-size-display-lg)',
                fontWeight: 'var(--font-weight-semibold)',
                textShadow: `var(--${shadow.name})`
              }}
            >
              {shadow.text}
            </p>
          </div>
        ))}
      </div>
    </div>
	);
};

TextShadows.parameters = {
	controls: {
		hideNoControlsWarning: true,
	},
};
