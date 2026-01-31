// src/index.js - FICHIER MINIMAL
/*
import React from 'react';
import ReactDOM from 'react-dom/client';

const App = () => (
  <div style={{ padding: '50px', textAlign: 'center' }}>
    <h1>CRM Purchase System</h1>
    <p>Приложение загружено успешно!</p>
    <div style={{ marginTop: '30px' }}>
      <button style={{ margin: '10px', padding: '10px 20px' }}>Дашборд</button>
      <button style={{ margin: '10px', padding: '10px 20px' }}>Клиенты</button>
      <button style={{ margin: '10px', padding: '10px 20px' }}>Лоты</button>
    </div>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
*/

// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);