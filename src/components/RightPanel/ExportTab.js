// src/components/RightPanel/ExportTab.js

import React from 'react';

function ExportTab() {
  return React.createElement(
    'div',
    {},
    React.createElement('h3', {}, 'Export Settings'),

    React.createElement('label', {}, 'Output'),
    React.createElement('select', {},
      React.createElement('option', {}, 'JSON'),
      React.createElement('option', {}, 'HTML'),
      React.createElement('option', {}, 'React')
    ),

    React.createElement('label', {}, 'API'),
    React.createElement('input', {
      type: 'text',
      placeholder: 'Enter API endpoint',
    }),

    React.createElement('h3', {}, 'Theme Download'),

    React.createElement('button', {}, 'Download Theme'),

    React.createElement('h3', {}, 'Background Colors'),

    React.createElement('select', {},
      React.createElement('option', {}, 'gray-50'),
      React.createElement('option', {}, 'gray-100'),
      React.createElement('option', {}, 'gray-200'),
      React.createElement('option', {}, 'gray-300'),
      React.createElement('option', {}, 'gray-400')
    )
  );
}

export default ExportTab;
