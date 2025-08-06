// src/components/RightPanel/SettingsTab.js

import React from 'react';

function SettingsTab() {
  return React.createElement(
    'div',
    {},
    React.createElement('h3', {}, 'Validation'),
    React.createElement(
      'select',
      {},
      React.createElement('option', { value: 'default' }, 'Default'),
      React.createElement('option', { value: 'on' }, 'On'),
      React.createElement('option', { value: 'off' }, 'Off')
    ),

    React.createElement('h3', {}, 'Layout'),
    React.createElement(
      'select',
      {},
      React.createElement('option', { value: 'default' }, 'Default'),
      React.createElement('option', { value: 'small' }, 'Small'),
      React.createElement('option', { value: 'medium' }, 'Medium'),
      React.createElement('option', { value: 'large' }, 'Large')
    ),

    React.createElement('h3', {}, 'Columns'),
    React.createElement(
      'select',
      {},
      React.createElement('option', { value: 'default' }, 'Default'),
      React.createElement('option', { value: 'tablet' }, 'Tablet'),
      React.createElement('option', { value: 'desktop' }, 'Desktop')
    ),

    React.createElement('h3', {}, 'Submission'),
    React.createElement('input', {
      type: 'text',
      placeholder: 'Endpoint URL',
    }),
    React.createElement('select', {},
      React.createElement('option', { value: 'POST' }, 'POST'),
      React.createElement('option', { value: 'GET' }, 'GET')
    ),

    React.createElement('h3', {}, 'Force Labels'),
    React.createElement('input', { type: 'checkbox' }),

    React.createElement('h3', {}, 'Float Placeholders'),
    React.createElement('input', { type: 'checkbox' }),

    React.createElement('h3', {}, 'Display Errors'),
    React.createElement('input', { type: 'checkbox' }),

    React.createElement('h3', {}, 'Display Messages'),
    React.createElement('input', { type: 'checkbox' })
  );
}

export default SettingsTab;
