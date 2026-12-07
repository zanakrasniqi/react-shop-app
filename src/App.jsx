import { useState } from "react";
import Button from "./components/Button";
import Input from "./components/Input";

function App() {
  const [name, setName] = useState("");

  const onClickEvent = () => {
    console.log("Button clicked!");
  };

  const onChangeInput = (event) => {
    setName(event.target.value);
    console.log("Input changed:", event.target.value);
  };

  return (
    <>
      <Button type="button" onClick={onClickEvent}>
        <p>Click here</p>
      </Button>

      <Input
        type="text"
        value={name}
        placeholder="name"
        id="name"
        onChange={onChangeInput}
      />
    </>
  );
}

export default App;