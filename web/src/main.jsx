import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// iOS Safari ignores user-scalable=no for pinch; block the gesture events it does honor.
['gesturestart', 'gesturechange', 'gestureend'].forEach((t) => document.addEventListener(t, (e) => e.preventDefault()));

createRoot(document.getElementById('root')).render(<App />);
