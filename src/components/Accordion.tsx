import { useState } from "react";

interface Props {
  title: string;
  content: string;
}

const Accordion = ({ title, content }: Props) => {
  const [isExpanded, setExpanded] = useState(false);

  return (
    <li className={`accordion ${isExpanded ? "expanded" : ""}`}>
      <div className="accordion__top-section">
        <h2>{title}</h2>
        <div>
          <button
            className="accordion__toggler"
            onClick={() => setExpanded((isExpanded) => !isExpanded)}
          ></button>
        </div>
      </div>
      <p className="accordion__content">{content}</p>
    </li>
  );
};

export default Accordion;
