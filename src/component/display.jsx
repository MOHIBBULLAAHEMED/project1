import style from "./display.module.css";

const Display = ({displayVal}) => {
  return (
    <div
      className={`${style.display} border border-black border-2 rounded-2 m-2`}
    >{displayVal}</div>
  );
};

export default Display;
