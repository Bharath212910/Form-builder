import React, { useState } from 'react';

function RightPanel({ selectedElement }) {
  const [activeTab, setActiveTab] = useState('settings');

  const groupStyle = { padding: '10px', borderBottom: '1px solid #ccc' };
  const labelStyle = { display: 'block', margin: '4px 0' };
  const inputStyle = { margin: '4px 0', padding: '4px' };
  const sectionTitle = (title) => React.createElement('h4', {}, title);

  const settingsTab = React.createElement('div', {},
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Name'),
      React.createElement('input', { type: 'text', placeholder: 'myform', style: inputStyle })
    ]),
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Preview Width'),
      React.createElement('label', {}, [
        React.createElement('input', { type: 'checkbox' }),
        ' Full Width'
      ]),
      React.createElement('input', { type: 'text', placeholder: 'e.g., 800px', style: inputStyle })
    ]),
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Nesting'),
      ['Default', 'On', 'Off'].map(opt =>
        React.createElement('label', { key: opt, style: labelStyle }, [
          React.createElement('input', { type: 'radio', name: 'nesting' }),
          ' ',
          opt
        ])
      )
    ]),
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Submission'),
      React.createElement('input', { type: 'text', placeholder: 'Endpoint URL', style: inputStyle }),
      React.createElement('select', { style: inputStyle }, [
        React.createElement('option', {}, 'GET'),
        React.createElement('option', {}, 'POST')
      ]),
      React.createElement('label', {}, [
        React.createElement('input', { type: 'checkbox' }),
        ' Add Unique Identifier'
      ])
    ]),
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Validation'),
      ['Default', 'On', 'Off'].map(opt =>
        React.createElement('label', { key: opt, style: labelStyle }, [
          React.createElement('input', { type: 'radio', name: 'validation' }),
          ' ',
          opt
        ])
      )
    ]),
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Layout Size'),
      ['Default', 'Small', 'Medium', 'Large'].map(opt =>
        React.createElement('label', { key: opt, style: labelStyle }, [
          React.createElement('input', { type: 'radio', name: 'layoutSize' }),
          ' ',
          opt
        ])
      )
    ]),
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Columns'),
      ['Default', 'Tablet', 'Desktop'].map(opt =>
        React.createElement('label', { key: opt, style: labelStyle }, [
          React.createElement('input', { type: 'radio', name: 'columns' }),
          ' ',
          opt
        ])
      )
    ]),
    React.createElement('div', { style: groupStyle }, [
  sectionTitle('Defaults'),
  React.createElement('label', {}, [
    React.createElement('input', { type: 'checkbox' }),
    ' Default Column Width'
  ]),
  ['Force Labels', 'Float Placeholder', 'Display Error', 'Display Message'].map(name =>
    React.createElement('div', {}, [
      React.createElement('label', { style: labelStyle }, name),
      ['Default', 'On', 'Off'].map(opt =>
        React.createElement('label', { key: name + opt, style: { marginRight: '8px' } }, [
          React.createElement('input', {
            type: 'radio',
            name: name.toLowerCase().replace(/ /g, '_'),
            value: opt.toLowerCase()
          }),
          ' ',
          opt
        ])
      )
    ])
  )
])

  );

  const themeTab = React.createElement('div', {},
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Theme'),
      React.createElement('input', { type: 'text', placeholder: 'Theme Name', style: inputStyle }),
      React.createElement('button', {}, 'Save Theme')
    ]),
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Load Theme'),
      React.createElement('select', { style: inputStyle }, [
        React.createElement('option', {}, 'Select Theme')
      ]),
      React.createElement('button', {}, 'Load Theme')
    ]),
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Theme Size'),
      ['Small', 'Medium', 'Large'].map(size =>
        React.createElement('label', { key: size, style: labelStyle }, [
          React.createElement('input', { type: 'radio', name: 'themeSize' }),
          ' ',
          size
        ])
      )
    ]),
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Colors'),
      [
        'Primary', 'Primary Darker', 'On Primary', 'Danger',
        'Danger Background', 'Success Text', 'Success Background',
        'Gray 50', 'Gray 100'
      ].map(color =>
        React.createElement('div', { key: color, style: labelStyle }, [
          React.createElement('label', {}, color),
          React.createElement('input', { type: 'color', style: { marginLeft: '8px' } })
        ])
      )
    ])
  );

  const exportTab = React.createElement('div', {},
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Output'),
      React.createElement('select', { style: inputStyle }, [
        React.createElement('option', {}, 'Inline')
      ])
    ]),
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('API'),
      React.createElement('select', { style: inputStyle }, [
        React.createElement('option', {}, 'API')
      ])
    ]),
    React.createElement('div', { style: groupStyle }, [
      sectionTitle('Theme Export'),
      ['None', 'Local', 'Global'].map(opt =>
        React.createElement('label', { key: opt, style: labelStyle }, [
          React.createElement('input', { type: 'radio', name: 'themeExport' }),
          ' ',
          opt
        ])
      )
    ]),
    React.createElement('div', { style: groupStyle }, [
      React.createElement('button', {}, 'Download')
    ])
  );

  return React.createElement('div', { className: 'right-panel' },
    React.createElement('div', { className: 'tabs' }, [
      React.createElement('button', {
        onClick: () => setActiveTab('settings'),
        className: activeTab === 'settings' ? 'active' : ''
      }, 'Settings'),
      React.createElement('button', {
        onClick: () => setActiveTab('theme'),
        className: activeTab === 'theme' ? 'active' : ''
      }, 'Theme'),
      React.createElement('button', {
        onClick: () => setActiveTab('export'),
        className: activeTab === 'export' ? 'active' : ''
      }, 'Export')
    ]),
    React.createElement('div', { className: 'tab-content' }, [
      activeTab === 'settings' && settingsTab,
      activeTab === 'theme' && themeTab,
      activeTab === 'export' && exportTab
    ])
  );
}

export default RightPanel;
