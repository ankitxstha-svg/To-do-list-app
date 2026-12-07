# React To-Do List

A simple to-do list built with **React** and hooks. Add tasks, click a task to mark it done and remove it. Tasks are saved in the browser, so they're still there after a refresh.

**Live demo:** https://to-do-list-app-two-swart.vercel.app/

<!-- Add a screenshot: create a /screenshots folder, then uncomment
![To-do app](screenshots/todo.png)
-->

## Features
- Add a task with the button or by pressing **Enter**
- Empty tasks are ignored
- Click a task to complete and remove it
- Tasks saved to `localStorage`, so they survive a page refresh

## Tech stack
React 18 · `useState` / `useEffect` hooks · Create React App · CSS

## How it works
- `App` holds the list in state with `useState`, and saves it to `localStorage` in a `useEffect` whenever it changes.
- Each task is a `ToDoItem` component. It receives the task text and an `onChecked` function as **props**, and calls that function when clicked so `App` can remove it.
- Items are added and removed immutably (spread operator and `filter`), which is how React detects the change and re-renders.

## Run it locally
Requirements: Node.js 18+.

```bash
git clone https://github.com/ankitxstha-svg/To-do-list-app.git
cd To-do-list-app
npm install
npm start
```
It opens at http://localhost:3000

## Deploy (free)
Import this repo on [Vercel](https://vercel.com). It detects Create React App automatically: click **Deploy**.

## What I'd add next
- Edit a task, and a "completed" list instead of deleting
- Unique IDs for tasks instead of list positions
- Tests with React Testing Library
