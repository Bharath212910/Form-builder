import React from "react";

const FormElement = ({ type }) => {
  switch (type) {
    case "text":
      return <input type="text" placeholder="Enter text" className="form-input" />;
    case "email":
      return <input type="email" placeholder="Enter email" className="form-input" />;
    case "password":
      return <input type="password" placeholder="Enter password" className="form-input" />;
    case "number":
      return <input type="number" placeholder="Enter number" className="form-input" />;
    case "submit":
      return <button type="submit" className="btn btn-success">Submit</button>;
    case "reset":
      return <button type="reset" className="btn btn-warning">Reset</button>;
    case "primary":
      return <button className="btn btn-primary">Primary</button>;
    case "secondary":
      return <button className="btn btn-secondary">Secondary</button>;
    case "danger":
      return <button className="btn btn-danger">Danger</button>;

    case "h1":
      return <h1>Heading Level 1</h1>;
    case "h2":
      return <h2>Heading Level 2</h2>;
    case "h4":
      return <h4>Heading Level 4</h4>;
    case "paragraph":
      return <p>This is a paragraph. Edit as needed.</p>;
    case "quote":
      return <blockquote>"This is a quote block."</blockquote>;
    case "image":
      return <img src="https://via.placeholder.com/150" alt="Placeholder" />;
    case "link":
      return (
        <a href="https://example.com" target="_blank" rel="noopener noreferrer">
          Visit Example
        </a>
      );
    case "divider":
      return <hr />;
    case "static":
      return <span>Static Label</span>;

    default:
      return null;
  }
};

export default FormElement;
