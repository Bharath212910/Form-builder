import React from 'react';

function TreePanel({ elements, onSelect }) {
  function renderTree(nodes, depth = 0) {
    return nodes.map(el => {
      const isContainer = ['Container', '2 Columns', '3 Columns', '4 Columns', 'Table', 'Grid', 'Tabs', 'Steps', 'List', 'Nested List'].includes(el.type);
      const hasChildren = el.children && el.children.length > 0;

      return React.createElement(
        'div',
        { key: el.id },
        React.createElement(
          'div',
          {
            style: {
              paddingLeft: `${depth * 20}px`,
              cursor: 'pointer',
              margin: '5px 0',
              fontFamily: 'monospace'
            },
            onClick: () => onSelect && onSelect(el.id)
          },
          isContainer ? '📦 ' : '🔹 ',
          `${el.type} (#${el.id})`
        ),
        hasChildren && renderTree(el.children, depth + 1)
      );
    });
  }

  return React.createElement(
    'div',
    { className: 'tree-panel', style: { padding: '10px' } },
    React.createElement('h4', {}, 'Form Tree'),
    renderTree(elements || [])
  );
}

export default TreePanel;
