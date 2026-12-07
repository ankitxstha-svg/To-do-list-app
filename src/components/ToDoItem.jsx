import React from "react";

// Clicking a task marks it done and removes it from the list
function ToDoItem(props) {
  return (
    <li
      onClick={() => {
        props.onChecked(props.id);
      }}
      title="Click to mark as done"
    >
      {props.text}
    </li>
  );
}

export default ToDoItem;
