import React, { useState } from 'react';
import TreePanel from './TreePanel';

function LeftPanel(props) {
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = ['elements', 'tree'];

  const subtabs = {
    elements: ['fields', 'static', 'structure'],
    tree: [],
  };

  const items = {
    fields: [
      { icon: '📁', label: 'File Upload' },
      { icon: '🗂️', label: 'Multi-File Upload' },
      { icon: '🖼️', label: 'Image Upload' },
      { icon: '🖼️🖼️', label: 'Multi-Image Upload' },
      { icon: '🖼️📚', label: 'Gallery' },
      { icon: '🧩', label: 'Captcha' },
      { icon: '🙈', label: 'Hidden Input' },
      { icon: '📝', label: 'Text Input' },
      { icon: '🔢', label: 'Number Input' },
      { icon: '📱', label: 'Phone Number' },
      { icon: '🔒', label: 'Password' },
      { icon: '🔗', label: 'URL' },
      { icon: '📍', label: 'Location' },
      { icon: '📧', label: 'Email Address' },
      { icon: '✍️', label: 'Signature' },
      { icon: '☑️', label: 'Checkbox' },
      { icon: '✅✅', label: 'Checkbox Group' },
      { icon: '📑', label: 'Checkbox Tabs' },
      { icon: '📓', label: 'Textarea' },
      { icon: '📝🖋️', label: 'WYSIWYG Editor' },
      { icon: '🔘', label: 'Radio' },
      { icon: '🔲', label: 'Radio Blocks' },
      { icon: '📻', label: 'Radio Tabs' },
      { icon: '📊', label: 'Matrix' },
      { icon: '🧮', label: 'Matrix Table' },
      { icon: '🎚️', label: 'Toggle' },
      { icon: '🔽', label: 'Select' },
      { icon: '🔼🔽', label: 'Multiselect' },
      { icon: '🏷️', label: 'Tags' },
      { icon: '📅', label: 'Date' },
      { icon: '⏰', label: 'Time' },
      { icon: '📅📅', label: 'Multiple Date' },
      { icon: '🗓️➡️🗓️', label: 'Date Range' },
      { icon: '🎚️📈', label: 'Slider' },
      { icon: '📉↕️', label: 'Vertical Slider' }
    ],
    static: [
      { icon: '🔘', label: 'Submit Button' },
      { icon: '♻️', label: 'Reset Button' },
      { icon: '🔵', label: 'Primary Button' },
      { icon: '⚪', label: 'Secondary Button' },
      { icon: '🔴', label: 'Danger Button' },
      { icon: '🔠', label: 'H1' },
      { icon: '🔡', label: 'H2' },
      { icon: '🔤', label: 'H3' },
      { icon: '🔣', label: 'H4' },
      { icon: '📄', label: 'Paragraph' },
      { icon: '💬', label: 'Quote' },
      { icon: '🖼️', label: 'Image' },
      { icon: '🔗', label: 'Link' },
      { icon: '➖', label: 'Divider' },
      { icon: '💠', label: 'Static HTML Symbols' },
      { icon: '📃', label: 'Static Text' }
    ],
    structure: [
      { icon: '📋', label: 'Tabs' },
      { icon: '🪜', label: 'Steps' },
      { icon: '🔲', label: 'Grid' },
      { icon: '📊', label: 'Table' },
      { icon: '📦', label: 'Container' },
      { icon: '🧱🧱', label: '2 Columns' },
      { icon: '🧱🧱🧱', label: '3 Columns' },
      { icon: '🧱🧱🧱🧱', label: '4 Columns' },
      { icon: '📋', label: 'List' },
      { icon: '📋➕', label: 'Nested List' }
    ]
  };

  function handleAddItem(item) {
    const type = typeof item === 'string' ? item : item.label;
    props.onAddElement({
      id: Date.now(),
      type,
      properties: {},
      children: []  // For containers that support nested structure
    });
  }

  const filteredItems = (items[props.subTab] || []).filter(item => {
    const label = typeof item === 'string' ? item : item.label;
    return label.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return React.createElement('div', { className: 'left-panel' },

    // Tabs
    React.createElement('div', { className: 'tabs' },
      tabs.map(tab =>
        React.createElement('button', {
          key: tab,
          className: tab === props.selectedTab ? 'active' : '',
          onClick: () => props.setSelectedTab(tab)
        }, tab.charAt(0).toUpperCase() + tab.slice(1))
      )
    ),

    // Search box
    props.selectedTab === 'elements' &&
    React.createElement('div', { className: 'search-box', style: { padding: '10px' } },
      React.createElement('input', {
        type: 'text',
        placeholder: 'Search...',
        value: searchTerm,
        onChange: (e) => setSearchTerm(e.target.value),
        style: { width: '100%', padding: '5px' }
      })
    ),

    // Subtabs
    props.selectedTab === 'elements' &&
    React.createElement('div', { className: 'subtabs' },
      subtabs.elements.map(sub =>
        React.createElement('button', {
          key: sub,
          className: sub === props.subTab ? 'active' : '',
          onClick: () => props.setSubTab(sub)
        }, sub.charAt(0).toUpperCase() + sub.slice(1))
      )
    ),

    // Draggable items or Tree Panel
    React.createElement('div', { className: 'draggable-items' },
      props.selectedTab === 'elements' &&
      filteredItems.map(item => {
        const label = typeof item === 'string' ? item : item.label;
        const icon = typeof item === 'object' ? item.icon : '';
        return React.createElement('div', {
          key: label,
          className: 'draggable',
          onClick: () => handleAddItem(item)
        }, `${icon} ${label}`);
      }),

      props.selectedTab === 'tree' &&
      React.createElement(TreePanel, {
        elements: props.elements,
        onSelect: props.onSelectElement
      })
    )
  );
}

export default LeftPanel;
