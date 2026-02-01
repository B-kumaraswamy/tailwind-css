import {  useState } from "react";
function App() {
  const [darkMode, setDarkMode] = useState('light');

const toggleMode = () => {
  const newMode = darkMode === 'light' ? 'dark' : 'light';
  setDarkMode(newMode);
  document.documentElement.classList.toggle('dark', newMode === 'dark');
}

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white text-black transition-colors dark:bg-black dark:text-white">
      <h1 className="mb-4 text-3xl font-bold">Data Attribute Dark Mode</h1>
      <button
        onClick={toggleMode}
        className="rounded bg-gray-200 px-4 py-2 dark:bg-gray-800"
      >
        Toggle
      </button>

      <div className="flex h-screen items-center justify-center bg-black">
        <div className="custom-border-color bg-custom-blue flex h-50 w-50 items-center justify-center border-2 text-white">
          Hello
        </div>
        <button
          style={{ "--bg-custom": "0df5f1" } as React.CSSProperties}
          className="border-2 border-amber-700 bg-[--bg-custom] p-5 text-white"
        >
          Button
        </button>
        <button className="rounded-lg border-4 bg-pink-500 p-5 text-zinc-200">
          HELLOOOO
        </button>
        <input
          type="text"
          className="input-color"
          placeholder="Enter your name"
        />
        <div className="test-from-lib">
          <h1>If this is green, it worked!</h1>
        </div>
        <button className="button animate-pulse">New Delhi</button>
      </div>
    </div>
  );
}

export default App;
