interface Props {
  title: string;
  content: string;
}

const Accordion = ({ title, content }: Props) => {
  return (
    <li className="accordion">
      <div className="accordion__top-section">
        <h2>{title}</h2>
        <div>
          <button className="accordion__toggler"></button>
        </div>
      </div>
      <p className="accordion__content">{content}</p>
    </li>
  );
};

export default Accordion;
