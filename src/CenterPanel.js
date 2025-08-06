import React, { useState } from 'react';
import './CenterPanel.css';
import {
  BsFillMoonFill, BsSun, BsFillPhoneFill, BsTabletFill, BsPcDisplay, BsArrowLeft,
  BsArrowRight, BsTrash, BsShieldLockFill, BsCodeSlash, BsEye, BsPencilSquare,
  BsArrowCounterclockwise, BsArrowClockwise
} from 'react-icons/bs';

function CenterPanel({ elements, onRemoveElement, onClearElements, onToggleLeft, onToggleRight, leftPanelVisible, rightPanelVisible }) {
  const [viewMode, setViewMode] = useState('editor');
  const [device, setDevice] = useState('pc');
  const [theme, setTheme] = useState('light');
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

  const renderTopLeftButtons = () => React.createElement('div', { className: 'top-left' }, [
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

  const renderMiddleLeftButtons = () => React.createElement('div', { className: 'middle-left' }, [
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

  const renderBottomLeftButtons = () => React.createElement('div', { className: 'bottom-left' }, [
    React.createElement('button', {
      key: 'toggle-left',
      onClick: onToggleLeft
    }, leftPanelVisible ? React.createElement(BsArrowLeft) : React.createElement(BsArrowRight)),
    React.createElement('button', {
      key: 'delete',
      onClick: handleClear
    }, React.createElement(BsTrash))
  ]);

  const renderTopRightButtons = () => React.createElement('div', { className: 'top-right' }, [
    React.createElement('button', {
      key: 'undo',
      onClick: handleUndo
    }, React.createElement(BsArrowCounterclockwise))
  ]);

  const renderBottomRightButtons = () => React.createElement('div', { className: 'bottom-right' }, [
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

  const renderElement = (el, index) => {
    const commonProps = {
      value: el.value || '',
      onChange: (e) => {
        el.value = e.target.value;
      },
      placeholder: `Enter ${el.type}`,
      style: { padding: '8px', width: '100%' }
    };

    let element;
    switch (el.type) {
      case 'text':
      case 'email':
      case 'number':
      case 'url':
      case 'password':
        element = React.createElement('input', { type: el.type, ...commonProps });
        break;
      case 'textarea':
        element = React.createElement('textarea', {
          ...commonProps,
          style: { ...commonProps.style, minHeight: '80px' }
        });
        break;
      case 'h1':
      case 'h2':
      case 'p':
        element = React.createElement(el.type, {}, el.text || `Sample ${el.type}`);
        break;
      case 'container':
        element = React.createElement('div', {
          style: {
            border: '1px dashed gray',
            padding: '10px',
            backgroundColor: '#f0f0f0'
          }
        }, 'Container');
        break;
      default:
        element = React.createElement('div', {}, `Unknown element (${el.type})`);
    }

    return React.createElement(
      'div',
      { className: 'form-element', key: index },
      element,
      React.createElement(
        'button',
        {
          onClick: () => onRemoveElement(el.id),
          style: { marginLeft: '10px' }
        },
        'Remove'
      )
    );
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
        : elements.map((el, idx) => renderElement(el, idx))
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
 