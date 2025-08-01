import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import '../src/styles/base.css'; // this includes everything

// ✅ Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';

// ✅ Bootstrap JS (for mobile navbar toggle, modals, etc.)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
