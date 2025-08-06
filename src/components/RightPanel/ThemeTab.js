// src/components/RightPanel/ThemeTab.js

import React from 'react';

function ThemeTab() {
  return React.createElement(
    'div',
    {},
    React.createElement('h3', {}, 'Theme Name'),
    React.createElement('input', {
      type: 'text',
      placeholder: 'Enter theme name',
    }),

    React.createElement('h3', {}, 'Load Theme'),
    React.createElement('button', {}, 'Load Theme'),

    React.createElement('h3', {}, 'Colors'),

    React.createElement('label', {}, 'Primary'),
    React.createElement('input', { type: 'color' }),

    React.createElement('label', {}, 'Primary Darker'),
    React.createElement('input', { type: 'color' }),

    React.createElement('label', {}, 'On Primary'),
    React.createElement('input', { type: 'color' }),

    React.createElement('label', {}, 'Danger Text'),
    React.createElement('input', { type: 'color' }),

    React.createElement('label', {}, 'Danger Background'),
    React.createElement('input', { type: 'color' }),

    React.createElement('label', {}, 'Success Text'),
    React.createElement('input', { type: 'color' }),

    React.createElement('label', {}, 'Success Background'),
    React.createElement('input', { type: 'color' })
  );
}

export default ThemeTab;
