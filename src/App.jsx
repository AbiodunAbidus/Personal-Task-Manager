import useState from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TaskForm from './TaskForm.jsx'
import ThemeToggle from './ThemeToggle.jsx';
import {ThemeProvider} from './ThemeContext.jsx';

function App() {

  return (
    <ThemeProvider>
      <div>
        <ThemeToggle />
        <TaskForm />
      </div>
    </ThemeProvider>
  );
}

export default App;
