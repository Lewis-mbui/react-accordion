import starIcon from "../assets/images/icon-star.svg";
import Accordion from "./Accordion";
import { accordionData } from "../data";

const Card = () => {
  return (
    <div className="accordion-card">
      <header className="accordion-card__header">
        <img className="accordion-icon" src={starIcon} alt="" />
        <h1 className="accordion-card__title">FAQs</h1>
      </header>
      <div className="accordion-card__body">
        <ul className="accordions-list">
          {accordionData.map((data) => {
            return (
              <Accordion
                key={data.id}
                title={data.title}
                content={data.content}
              />
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Card;
