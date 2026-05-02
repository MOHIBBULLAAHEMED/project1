import "./App.css";
import Container from "./component/container.jsx";
import Display from "./component/display.jsx";
import Button from "./component/button.jsx";
import { useState } from "react";

function App() {
  let [calVal, setCalVal] = useState("");
  const onButtonClick = (innerHtml) => {
    if (innerHtml === "C") {
      setCalVal("");
    } else if (innerHtml === "DEL") {
      setCalVal(calVal.slice(0, -1));
    } else if (innerHtml === "=") {
      try {
        let result = eval(calVal);
        setCalVal(result.toString());
      } catch {
        setCalVal("Error");
      }
    } else if (["+", "-", "*", "/"].includes(innerHtml)) {
      // 👉 যদি আগে কিছু না থাকে, operator দিবে না
      if (calVal === "") return;

      // 👉 যদি আগেরটা operator হয়, তাহলে replace করবে
      if (["+", "-", "*", "/"].includes(calVal.slice(-1))) {
        setCalVal(calVal.slice(0, -1) + innerHtml);
      } else {
        setCalVal(calVal + innerHtml);
      }
    } else {
      setCalVal(calVal + innerHtml);
    }
  };

  return (
    <>
      <Container>
        <Display displayVal={calVal} />
        <Button onButtonClick={onButtonClick}></Button>
      </Container>
    </>
  );
}

export default App;
