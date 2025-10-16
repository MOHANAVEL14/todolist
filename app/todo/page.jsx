"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo } from "./todoSlice";

function Form() {
  const [name, setName] = useState("");
  const dispatch = useDispatch();
  const list = useSelector(state => state.list.items);

  function handleSubmit() {
    if (name.trim() !== "") {
      dispatch(addTodo(name));
      setName("");
    }
  }
  return (
    <>
    <div className="b">
      <h1>Todo List</h1>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)}/><br />
      <button className="button" onClick={handleSubmit}>Submit</button>
      <div id="work">
        <ol>
        {list.map((item, index) => (
          <li id="l" key={index}>{item}</li>
        ))}
      </ol>
      </div>
      <div id="to"></div>
    </div>
    </>
  );
}
export default Form;