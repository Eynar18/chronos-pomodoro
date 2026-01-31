import './styles/theme.css';
import './styles/global.css';
import { Heading } from './components/Heading';
import { TimerIcon } from 'lucide-react';

export function App() {
  console.log('App component rendered');
  return (
    <div>
      <Heading>
        Olá Mundo
        <button>
          <TimerIcon />
        </button>
      </Heading>
      <p>Welcome to the Chronos Pomodoro App!</p>
    </div>
  );
}
