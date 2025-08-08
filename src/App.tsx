import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

xport default function App() {
  return (
    <div ="app">
      <header c="header">
        <ThemeToggleButton />
      </header>

      <main className="card">
        <TodoInput />
        <FilterButtons />
        <TodoList />
      </main>

    </div>
  );
}

export default App
