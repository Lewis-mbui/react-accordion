import starIcon from "../assets/images/icon-star.svg";
import Accordion from "./Accordion";

const Card = () => {
  return (
    <div className="card">
      <header>
        <img src={starIcon} alt="" />
        <h1 className="card__title">FAQs</h1>
      </header>
      <div className="card__body">
        <Accordion />
        <Accordion />
        <Accordion />
        <Accordion />
      </div>
    </div>
  );
};

export default Card;
