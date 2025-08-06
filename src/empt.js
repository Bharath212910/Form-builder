import React, { useState } from 'react';

function CenterPanel(props) {
  const [viewMode, setViewMode] = useState('editor');
  const [theme, setTheme] = useState('light');
  const [showLeft, setShowLeft] = useState(true);
  const [showRight, setShowRight] = useState(true);

  function renderElement(el) {
    const baseStyle = { display: 'block', marginBottom: '12px' };
    const wrapperStyle = {
      border: '1px solid #ccc',
      padding: '8px',
      marginBottom: '10px',
      position: 'relative',
      background: '#f9f9f9'
    };

    const removeButton = React.createElement('button', {
      style: {
        position: 'absolute',
        top: '5px',
        right: '5px',
        backgroundColor: '#ff4d4f',
        color: '#fff',
        border: 'none',
        padding: '2px 8px',
        cursor: 'pointer'
      },
      onClick: () => props.onRemoveElement(el.id)
    }, '×');

    const commonProps = { key: el.id, style: baseStyle };

    let elementNode;
    switch (el.type) {
      case 'Text Input':
              elementNode = React.createElement('input', { ...commonProps, type: 'text', placeholder: 'Text Input' });
              break;
            case 'Number Input':
              elementNode = React.createElement('input', { ...commonProps, type: 'number', placeholder: 'Number Input' });
              break;
            case 'Email Address':
              elementNode = React.createElement('input', { ...commonProps, type: 'email', placeholder: 'Email Address' });
              break;
            case 'Phone Number':
              elementNode = React.createElement('input', { ...commonProps, type: 'tel', placeholder: 'Phone Number' });
              break;
            case 'Password':
              elementNode = React.createElement('input', { ...commonProps, type: 'password', placeholder: 'Password' });
              break;
            case 'URL':
              elementNode = React.createElement('input', { ...commonProps, type: 'url', placeholder: 'URL' });
              break;
              case 'File Upload':
              elementNode = React.createElement('input', { ...commonProps, type: 'file' });
              break;
            case 'Multi-file Upload':
              elementNode = React.createElement('input', { ...commonProps, type: 'file', multiple: true });
              break;
            case 'Image Upload':
              elementNode = React.createElement('input', { ...commonProps, type: 'file', accept: 'image/*' });
              break;
            case 'Multi-image Upload':
              elementNode = React.createElement('input', { ...commonProps, type: 'file', accept: 'image/*', multiple: true });
              break;
            case 'Gallery':
              elementNode = React.createElement('div', {
                ...commonProps,
                style: { ...commonProps.style, display: 'flex', gap: '10px' }
              },
                [1, 2, 3].map(i =>
                  React.createElement('img', {
                    key: i,
                    src: 'https://via.placeholder.com/80',
                    alt: 'Gallery',
                    style: { width: '80px', height: '80px' }
                  })
                )
              );
              break;
            case 'Captcha':
              elementNode = React.createElement('div', {
                ...commonProps,
                style: { ...commonProps.style, border: '1px solid gray', padding: '10px', textAlign: 'center' }
              }, 'CAPTCHA Placeholder');
              break;
            case 'Location':
              elementNode = React.createElement('input', { ...commonProps, type: 'text', placeholder: 'Location' });
              break;
            case 'Textarea':
              elementNode = React.createElement('textarea', { ...commonProps, placeholder: 'Textarea' });
              break;
            case 'Signature':
              elementNode = React.createElement('div', {
                ...commonProps,
                style: { ...commonProps.style, border: '1px solid black', height: '100px' }
              }, 'Signature Box');
              break;
            case 'Checkbox':
              elementNode = React.createElement('label', commonProps,
                React.createElement('input', { type: 'checkbox' }), ' Checkbox');
              break;
            case 'Checkbox Group':
              elementNode = React.createElement('div', commonProps,
                ['Option 1', 'Option 2', 'Option 3'].map((opt, i) =>
                  React.createElement('label', { key: i },
                    React.createElement('input', { type: 'checkbox' }), ' ', opt,
                    React.createElement('br')
                  )
                )
              );
              break;
            case 'WYSIWYG Editor':
              elementNode = React.createElement('div', {
                ...commonProps,
                style: { ...commonProps.style, minHeight: '100px', border: '1px dashed #aaa' }
              }, 'WYSIWYG Editor Placeholder');
              break;
            case 'Checkbox Tabs':
              elementNode = React.createElement('div', commonProps,
                ['Tab A', 'Tab B', 'Tab C'].map((tab, i) =>
                  React.createElement('button', {
                    key: i,
                    style: { marginRight: '5px' }
                  }, tab)
                )
              );
              break;
            case 'Radio':
            case 'Radio Blocks':
            case 'Radio Tabs':
              elementNode = React.createElement('div', commonProps,
                ['Option A', 'Option B', 'Option C'].map((opt, i) =>
                  React.createElement('label', { key: i, style: { marginRight: '10px' } },
                    React.createElement('input', { type: 'radio', name: el.id }), ' ', opt
                  )
                )
              );
              break;
            case 'Matrix':
            case 'Matrix Table':
              elementNode = React.createElement('table', {
                ...commonProps,
                style: { ...commonProps.style, border: '1px solid #000', width: '100%' }
              },
                React.createElement('tbody', {},
                  [1, 2].map(row =>
                    React.createElement('tr', { key: row },
                      [1, 2, 3].map(col =>
                        React.createElement('td', { key: col, style: { border: '1px solid #ccc', padding: '5px' } },
                          React.createElement('input', { type: 'text' })
                        )
                      )
                    )
                  )
                )
              );
              break;
            case 'Toggle':
              elementNode = React.createElement('label', commonProps,
                React.createElement('input', { type: 'checkbox' }), ' Toggle Switch');
              break;
            case 'Select':
            case 'Multiselect':
            case 'Tags':
              elementNode = React.createElement('select', {
                ...commonProps,
                multiple: el.type !== 'Select' // Select = single, others = multi
              },
                ['Option 1', 'Option 2', 'Option 3'].map((opt, i) =>
                  React.createElement('option', { key: i }, opt)
                )
              );
              break;
            case 'Date':
              elementNode = React.createElement('input', { ...commonProps, type: 'date' });
              break;
            case 'Time':
              elementNode = React.createElement('input', { ...commonProps, type: 'time' });
              break;
            case 'Multiple Date':
              elementNode = React.createElement('div', commonProps,
                [1, 2].map((_, i) =>
                  React.createElement('input', { key: i, type: 'date', style: { display: 'block', marginBottom: '6px' } })
                )
              );
              break;
            case 'Date Range':
              elementNode = React.createElement('div', commonProps,
                React.createElement('input', { type: 'date' }), ' to ',
                React.createElement('input', { type: 'date' })
              );
              break;
            case 'Slider':
              elementNode = React.createElement('input', { ...commonProps, type: 'range', min: 0, max: 100 });
              break;
            case 'Vertical Slider':
              elementNode = React.createElement('input', {
                ...commonProps,
                type: 'range', min: 0, max: 100,
                style: { ...commonProps.style, writingMode: 'bt-lr', WebkitAppearance: 'slider-vertical', height: '150px' }
              });
              break;
            case 'Hidden Input':
              elementNode = React.createElement('input', { ...commonProps, type: 'hidden' });
              break;
            case 'H1':
              elementNode = React.createElement('h1', commonProps, 'Heading 1');
              break;
            case 'H2':
              elementNode = React.createElement('h2', commonProps, 'Heading 2');
              break;
            case 'H4':
              elementNode = React.createElement('h4', commonProps, 'Heading 4');
              break;
            case 'Paragraph':
              elementNode = React.createElement('p', commonProps, 'This is a sample paragraph.');
              break;
            case 'Quote':
              elementNode = React.createElement('blockquote', commonProps, 'This is a quote.');
              break;
            case 'Image':
              elementNode = React.createElement('img', {
                ...commonProps,
                src: 'https://via.placeholder.com/150',
                alt: 'Placeholder',
                style: { ...commonProps.style, width: '150px' }
              });
              break;
            case 'Link':
              elementNode = React.createElement('a', {
                ...commonProps,
                href: 'https://example.com',
                target: '_blank',
                rel: 'noopener noreferrer'
              }, 'Visit Example');
              break;
            case 'Divider':
              elementNode = React.createElement('hr', commonProps);
              break;
            case 'Label':
              elementNode = React.createElement('label', commonProps, 'Label Text');
              break;
            case 'Submit Button':
              elementNode = React.createElement('button', { ...commonProps, type: 'submit' }, 'Submit');
              break;
            case 'Reset Button':
              elementNode = React.createElement('button', { ...commonProps, type: 'reset' }, 'Reset');
              break;
            case 'Primary Button':
              elementNode = React.createElement('button', {
                ...commonProps,
                style: { ...commonProps.style, backgroundColor: '#007bff', color: '#fff' }
              }, 'Primary');
              break;
            case 'Secondary Button':
              elementNode = React.createElement('button', {
                ...commonProps,
                style: { ...commonProps.style, backgroundColor: '#6c757d', color: '#fff' }
              }, 'Secondary');
              break;
            case 'Danger Button':
              elementNode = React.createElement('button', {
                ...commonProps,
                style: { ...commonProps.style, backgroundColor: '#dc3545', color: '#fff' }
              }, 'Danger');
              break;
            case 'Table':
              elementNode = React.createElement('table', {
                ...commonProps,
                style: { ...commonProps.style, border: '1px solid #000', width: '100%' }
              },
                React.createElement('tbody', {},
                  [1, 2].map((row, rIdx) =>
                    React.createElement('tr', { key: rIdx },
                      [1, 2].map((col, cIdx) =>
                        React.createElement('td', {
                          key: cIdx,
                          style: { border: '1px solid #ccc', padding: '5px' },
                          contentEditable: true,
                          suppressContentEditableWarning: true
                        }, `Row ${rIdx + 1}, Cell ${cIdx + 1}`)
                      )
                    )
                  )
                )
              );
              break;
      
            case 'Container':
              elementNode = React.createElement('div', {
                ...commonProps,
                style: { ...commonProps.style, border: '1px dashed #aaa', padding: '10px' }
              }, 'Container');
              break;
      
            case '2 Columns':
              elementNode = React.createElement('div', {
                ...commonProps,
                style: { ...commonProps.style, display: 'flex', gap: '10px' }
              }, [
                React.createElement('div', { style: { flex: 1, border: '1px solid #ccc', padding: '10px' }, key: 'col1' }, 'Column 1'),
                React.createElement('div', { style: { flex: 1, border: '1px solid #ccc', padding: '10px' }, key: 'col2' }, 'Column 2')
              ]);
              break;
      
            case '3 Columns':
              elementNode = React.createElement('div', {
                ...commonProps,
                style: { ...commonProps.style, display: 'flex', gap: '10px' }
              }, [1, 2, 3].map(i =>
                React.createElement('div', {
                  style: { flex: 1, border: '1px solid #ccc', padding: '10px' },
                  key: `col${i}`
                }, `Column ${i}`)
              ));
              break;
      
            case '4 Columns':
              elementNode = React.createElement('div', {
                ...commonProps,
                style: { ...commonProps.style, display: 'flex', gap: '10px' }
              }, [1, 2, 3, 4].map(i =>
                React.createElement('div', {
                  style: { flex: 1, border: '1px solid #ccc', padding: '10px' },
                  key: `col${i}`
                }, `Column ${i}`)
              ));
              break;
      
            case 'Tabs':
              elementNode = React.createElement('div', commonProps, 'Tabs (placeholder)');
              break;
      
            case 'Steps':
              elementNode = React.createElement('div', commonProps, 'Steps (placeholder)');
              break;
      
            case 'Grid':
              elementNode = React.createElement('div', commonProps, 'Grid (placeholder)');
              break;
      
            case 'List':
              elementNode = React.createElement('ul', commonProps,
                [1, 2, 3].map(i =>
                  React.createElement('li', { key: i, contentEditable: true, suppressContentEditableWarning: true }, `List item ${i}`)
                )
              );
              break;
      
            case 'Nested List':
              elementNode = React.createElement('ul', commonProps,
                React.createElement('li', {}, 'Item 1'),
                React.createElement('li', {}, [
                  'Item 2',
                  React.createElement('ul', { key: 'nested' },
                    React.createElement('li', {}, 'Subitem 2.1'),
                    React.createElement('li', {}, 'Subitem 2.2')
                  )
                ])
              );
              break;
      default:
        elementNode = React.createElement('div', commonProps, el.type);
    }

    return React.createElement('div', { key: el.id, style: wrapperStyle },
      removeButton,
      elementNode
    );
  }

  const editorToolbar = React.createElement('div', { className: 'editor-toolbar' }, [
    React.createElement('button', { key: 'editor', onClick: () => setViewMode('editor') }, '📝'),
    React.createElement('button', { key: 'preview', onClick: () => setViewMode('preview') }, '👁️'),
    React.createElement('button', { key: 'code', onClick: () => setViewMode('code') }, '</>')
  ]);

  const responsiveToolbar = React.createElement('div', { className: 'responsive-toolbar' }, [
    React.createElement('button', { key: 'mobile' }, '📱'),
    React.createElement('button', { key: 'tablet' }, '📟'),
    React.createElement('button', { key: 'desktop' }, '💻'),
    React.createElement('button', { key: 'dark', onClick: () => setTheme('dark') }, '🌙'),
    React.createElement('button', { key: 'light', onClick: () => setTheme('light') }, '🌞')
  ]);

  const topToolbar = React.createElement('div', { className: 'top-toolbar' }, [
    editorToolbar,
    responsiveToolbar
  ]);

  const bottomToolbar = React.createElement('div', { className: 'bottom-toolbar' }, [
    React.createElement('button', {
      key: 'toggleLeft',
      onClick: () => setShowLeft(!showLeft)
    }, showLeft ? '⬅️' : '➡️'),
    React.createElement('button', {
      key: 'delete',
      onClick: () => props.onClearAll && props.onClearAll()
    }, '🗑️'),
    React.createElement('button', {
      key: 'undo',
      onClick: () => props.onUndo && props.onUndo()
    }, '↩️'),
    React.createElement('button', {
      key: 'redo',
      onClick: () => props.onRedo && props.onRedo()
    }, '↪️'),
    React.createElement('button', {
      key: 'toggleRight',
      onClick: () => setShowRight(!showRight)
    }, showRight ? '➡️' : '⬅️'),
    React.createElement('button', {
      key: 'security'
    }, '🔒')
  ]);

  const canvasContent = props.elements.length === 0
    ? React.createElement('div', { className: 'placeholder' },
        React.createElement('img', {
          src: 'https://cdn-icons-png.flaticon.com/512/1828/1828911.png',
          alt: 'drag icon',
          style: { width: '50px', height: '50px' }
        }),
        React.createElement('h3', null, 'Drag elements here'),
        React.createElement('p', null, 'Grab an element from the left and drop it here')
      )
    : props.elements.map(renderElement);

  return React.createElement('div', { className: `center-panel ${theme}` }, [
    topToolbar,
    React.createElement('div', { className: 'form-canvas' }, canvasContent),
    bottomToolbar
  ]);
}

export default CenterPanel;





-----------------------------------------------------------------

import React, { useState } from 'react';
import './CenterPanel.css';
import {
  BsFillMoonFill, BsSun, BsFillPhoneFill, BsTabletFill, BsPcDisplay, BsArrowLeft,
  BsArrowRight, BsTrash, BsShieldLockFill, BsCodeSlash, BsEye, BsPencilSquare,
  BsArrowCounterclockwise, BsArrowClockwise
} from 'react-icons/bs';

function CenterPanel({ elements, onRemoveElement, onClearElements, onToggleLeft, onToggleRight, leftPanelVisible, rightPanelVisible }) {
  const [viewMode, setViewMode] = useState('editor'); // editor | preview | code
  const [device, setDevice] = useState('pc'); // pc | tablet | mobile
  const [theme, setTheme] = useState('light'); // light | dark
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);

  const handleUndo = () => {
    if (history.length > 0) {
      const previous = history[history.length - 1];
      setFuture([elements, ...future]);
      setHistory(history.slice(0, -1));
      onClearElements(previous);
    }
  };

  const handleRedo = () => {
    if (future.length > 0) {
      const next = future[0];
      setHistory([...history, elements]);
      setFuture(future.slice(1));
      onClearElements(next);
    }
  };

  const handleClear = () => {
    setHistory([...history, elements]);
    onClearElements([]);
  };

  const getCanvasClass = () => {
    let cls = 'canvas';
    cls += ` ${device}-view`;
    cls += theme === 'dark' ? ' dark' : ' light';
    return cls;
  };

  const renderTopLeftButtons = () => {
    return React.createElement('div', { className: 'top-left' }, [
      React.createElement('button', {
        key: 'editor',
        onClick: () => setViewMode('editor'),
        className: viewMode === 'editor' ? 'active' : ''
      }, React.createElement(BsPencilSquare)),
      React.createElement('button', {
        key: 'preview',
        onClick: () => setViewMode('preview'),
        className: viewMode === 'preview' ? 'active' : ''
      }, React.createElement(BsEye)),
      React.createElement('button', {
        key: 'code',
        onClick: () => setViewMode('code'),
        className: viewMode === 'code' ? 'active' : ''
      }, React.createElement(BsCodeSlash))
    ]);
  };

  const renderMiddleLeftButtons = () => {
    return React.createElement('div', { className: 'middle-left' }, [
      React.createElement('button', {
        key: 'mobile',
        onClick: () => setDevice('mobile'),
        className: device === 'mobile' ? 'active' : ''
      }, React.createElement(BsFillPhoneFill)),
      React.createElement('button', {
        key: 'tablet',
        onClick: () => setDevice('tablet'),
        className: device === 'tablet' ? 'active' : ''
      }, React.createElement(BsTabletFill)),
      React.createElement('button', {
        key: 'pc',
        onClick: () => setDevice('pc'),
        className: device === 'pc' ? 'active' : ''
      }, React.createElement(BsPcDisplay)),
      React.createElement('button', {
        key: 'dark',
        onClick: () => setTheme('dark'),
        className: theme === 'dark' ? 'active' : ''
      }, React.createElement(BsFillMoonFill)),
      React.createElement('button', {
        key: 'light',
        onClick: () => setTheme('light'),
        className: theme === 'light' ? 'active' : ''
      }, React.createElement(BsSun))
    ]);
  };

  const renderBottomLeftButtons = () => {
    return React.createElement('div', { className: 'bottom-left' }, [
      React.createElement('button', {
        key: 'toggle-left',
        onClick: onToggleLeft
      }, leftPanelVisible ? React.createElement(BsArrowLeft) : React.createElement(BsArrowRight)),
      React.createElement('button', {
        key: 'delete',
        onClick: handleClear
      }, React.createElement(BsTrash))
    ]);
  };

  const renderTopRightButtons = () => {
    return React.createElement('div', { className: 'top-right' }, [
      React.createElement('button', {
        key: 'undo',
        onClick: handleUndo
      }, React.createElement(BsArrowCounterclockwise))
    ]);
  };

  const renderBottomRightButtons = () => {
    return React.createElement('div', { className: 'bottom-right' }, [
      React.createElement('button', {
        key: 'redo',
        onClick: handleRedo
      }, React.createElement(BsArrowClockwise)),
      React.createElement('button', {
        key: 'toggle-right',
        onClick: onToggleRight
      }, rightPanelVisible ? React.createElement(BsArrowRight) : React.createElement(BsArrowLeft)),
      React.createElement('div', { className: 'security-icon' }, React.createElement(BsShieldLockFill))
    ]);
  };

  const renderCanvasContent = () => {
    if (viewMode === 'code') {
      return React.createElement('pre', {}, JSON.stringify(elements, null, 2));
    }

    if (viewMode === 'preview') {
      return React.createElement('div', { className: 'preview' },
        elements.map((el, idx) => React.createElement('div', { key: idx, className: 'preview-item' }, el.label || el.type))
      );
    }

    return React.createElement('div', { className: 'elements' },
      elements.length === 0
        ? React.createElement('div', { className: 'placeholder' }, '🧩 Drag elements here')
        : elements.map((el, idx) =>
            React.createElement('div', { key: idx, className: 'form-element' },
              React.createElement('span', {}, el.label || el.type),
              React.createElement('button', { onClick: () => onRemoveElement(idx) }, 'Remove')
            )
          )
    );
  };

  return React.createElement('div', { className: 'center-panel' }, [
    renderTopLeftButtons(),
    renderMiddleLeftButtons(),
    renderBottomLeftButtons(),
    renderTopRightButtons(),
    renderBottomRightButtons(),
    React.createElement('div', { className: getCanvasClass() }, renderCanvasContent())
  ]);
}

export default CenterPanel;

====================================================
.center-panel {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: #f5f5f5;
  font-family: sans-serif;
}

/* === Canvas Preview Area === */
.canvas {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50px;
  right: 50px;
  padding: 20px;
  transition: all 0.3s ease;
  border: 2px dashed #ccc;
  overflow: auto;
}

.canvas.dark {
  background-color: #1e1e1e;
  color: #fff;
  border-color: #444;
}

.canvas.light {
  background-color: #fff;
  color: #000;
}

/* Responsive Views */
.canvas.mobile-view {
  max-width: 375px;
  margin: 0 auto;
}

.canvas.tablet-view {
  max-width: 768px;
  margin: 0 auto;
}

.canvas.pc-view {
  max-width: 100%;
}

/* === Toolbar Buttons === */
.top-left,
.middle-left,
.bottom-left,
.top-right,
.bottom-right {
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.top-left {
  top: 10px;
  left: 10px;
}

.middle-left {
  top: 100px;
  left: 10px;
}

.bottom-left {
  bottom: 20px;
  left: 10px;
}

.top-right {
  top: 10px;
  right: 10px;
}

.bottom-right {
  bottom: 20px;
  right: 10px;
}

.top-left button,
.middle-left button,
.bottom-left button,
.top-right button,
.bottom-right button {
  background: #fff;
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 8px;
  cursor: pointer;
  font-size: 16px;
}

.top-left button.active,
.middle-left button.active,
.bottom-left button.active {
  background-color: #007bff;
  color: white;
  border-color: #007bff;
}

/* === Canvas Inner === */
.elements {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.placeholder {
  font-size: 18px;
  color: #888;
  text-align: center;
  padding: 60px 20px;
}

.form-element {
  background-color: #f9f9f9;
  padding: 12px;
  border: 1px solid #ddd;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 6px;
}

.form-element button {
  background: #dc3545;
  color: white;
  border: none;
  padding: 4px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.form-element button:hover {
  background: #c82333;
}

/* === Code View & Preview View === */
pre {
  background-color: #272822;
  color: #f8f8f2;
  padding: 15px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 14px;
}

.preview {
  padding: 20px;
  background-color: #eaf7ea;
  border-radius: 6px;
}

.preview-item {
  padding: 10px;
  background-color: white;
  border: 1px solid #ccc;
  margin-bottom: 8px;
  border-radius: 4px;
}

/* === Security Icon === */
.security-icon {
  font-size: 20px;
  color: #007bff;
  margin-top: 10px;
}
