import React from 'react';
const PlayButtonIconLarge = () => {
    return (React.createElement("svg", { xmlns: 'http://www.w3.org/2000/svg', width: 80, height: 80, fill: 'none' },
        React.createElement("g", { filter: 'url(#a)' },
            React.createElement("path", { "data-sv-play-button-fill-path": true, fillRule: 'evenodd', d: 'M40 80c22.091 0 40-17.909 40-40S62.091 0 40 0 0 17.909 0 40s17.909 40 40 40Zm-6.25-25.328 22.5-12.576a2.382 2.382 0 0 0 0-4.192l-22.5-12.576c-1.667-.932-3.75.233-3.75 2.096v25.152c0 1.863 2.083 3.028 3.75 2.096Z', clipRule: 'evenodd' })),
        React.createElement("defs", null,
            React.createElement("filter", { id: 'a', width: 112, height: 112, x: -16, y: -16, colorInterpolationFilters: 'sRGB', filterUnits: 'userSpaceOnUse' },
                React.createElement("feFlood", { floodOpacity: 0, result: 'BackgroundImageFix' }),
                React.createElement("feGaussianBlur", { in: 'BackgroundImageFix', stdDeviation: 8 }),
                React.createElement("feComposite", { in2: 'SourceAlpha', operator: 'in', result: 'effect1_backgroundBlur_1377_12742' }),
                React.createElement("feBlend", { in: 'SourceGraphic', in2: 'effect1_backgroundBlur_1377_12742', result: 'shape' })))));
};
export default PlayButtonIconLarge;
