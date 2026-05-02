import { FaDeleteLeft } from "react-icons/fa6";
import style from "./button.module.css";

const Button = ({ onButtonClick }) => {
  const buttonList = [
    "C",
    "DEL",
    "/",
    "*",
    "7",
    "8",
    "9",
    "-",
    "4",
    "5",
    "6",
    "+",
    "1",
    "2",
    "3",
    "=",
    "0",
    ".",
  ];

  return (
    <div className={style.buttonContainer}>
      {buttonList.map((item, index) => (
        <button
          key={index}
          className={`${style.button} border border-black border-2 rounded-2 m-1 d-flex justify-content-center align-items-center`}
          onClick={() => onButtonClick(item)}
        >
          {item === "DEL" ? <FaDeleteLeft /> : item}
        </button>
      ))}
    </div>
  );
};

export default Button;
