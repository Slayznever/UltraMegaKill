import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import './pages.css';

const host = document.getElementById('root');
if (!host) throw new Error('Élément #root introuvable');

// Une seule page React : elle monte le site et, à la demande, le canvas du jeu.
createRoot(host).render(<App />);
