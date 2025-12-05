import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Importar Bootstrap primeiro
import 'bootstrap/dist/css/bootstrap.min.css';
// Depois seu CSS personalizado
import './App.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
