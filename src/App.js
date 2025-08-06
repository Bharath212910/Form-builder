import React, { useState } from 'react';
import LeftPanel from './LeftPanel';
import CenterPanel from './CenterPanel';
import RightPanel from './components/RightPanel/RightPanel';
import './App.css';

function App() {
  const [selectedTab, setSelectedTab] = useState('elements');
  const [subTab, setSubTab] = useState('fields');
  const [elements, setElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);

  const handleRemoveElement = (id) => {
    setElements(elements.filter(el => el.id !== id));
  };

  const handleAddElement = (el) => {
    setElements([...elements, el]);
  };

  return React.createElement(
    'div',
    { className: 'app-container' },
    React.createElement(LeftPanel, {
      selectedTab,
      setSelectedTab,
      subTab,
      setSubTab,
      onAddElement: handleAddElement
    }),
    React.createElement(CenterPanel, {
      elements,
      setSelectedElement,
      onRemoveElement: handleRemoveElement
    }),
    React.createElement(RightPanel, {
      selectedElement
    })
  );
}

export default App;
