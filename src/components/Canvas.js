// src/components/Canvas.js
import React from "react";
import FormElement from "./FormElement";

const Canvas = ({ elements }) => {
  return (
    <div className="canvas">
      {elements.map((element, index) => (
        <div key={index} className="canvas-item">
          <FormElement type={element.type} />
        </div>
      ))}
    </div>
  );
};

export default Canvas;
