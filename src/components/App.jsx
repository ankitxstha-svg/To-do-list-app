import React, { useState, useEffect } from "react";
import ToDoItem from "./ToDoItem";

const STORAGE_KEY = "todo-items";

// Load saved items from the browser so the list survives a page refresh
function loadItems() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function App() {
  const [inputText, setInputText] = useState("");
  const [items, setItems] = useState(loadItems);

  // Save the list every time it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage can be unavailable (e.g. private mode) - the app still works without it
    }
  }, [items]);

  function handleChange(event) {
    setInputText(event.target.value);
  }

  function addItem(event) {
    event.preventDefault(); // stop the form reloading the page
    const text = inputText.trim();
    if (!text) return; // ignore empty items

    setItems(prevItems => [...prevItems, text]);
    setInputText("");
  }

  function deleteItem(id) {
    setItems(prevItems => prevItems.filter((item, index) => index !== id));
  }

  return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>
      {/* a form, so pressing Enter also adds the item */}
      <form className="form" onSubmit={addItem}>
        <input
          onChange={handleChange}
          type="text"
          value={inputText}
          placeholder="Add a task"
          aria-label="New task"
        />
        <button type="submit">
          <span>Add</span>
        </button>
      </form>
      <div>
        {items.length === 0 && <p className="empty">No tasks yet - add one above.</p>}
        <ul>
          {items.map((todoItem, index) => (
            <ToDoItem
              key={index}
              id={index}
              text={todoItem}
              onChecked={deleteItem}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
