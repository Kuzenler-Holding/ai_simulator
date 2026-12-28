import { createRoot } from 'react-dom/client';
import './index.css';
import { Preview } from './preview';

createRoot(document.getElementById('root')!).render(<Preview spec={new URLSearchParams(location.search).get('preview') ?? 'select'} />);
