import style from "./container.module.css";

const Container = ({ children }) => {
  return (
    <>
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh" }}
      >
        <div
          className={`${style.container} d-flex justify-content-center align-items-center rounded-2 p-2`}
        >
          {children}
        </div>
      </div>
    </>
  );
};

export default Container;
