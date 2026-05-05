import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Clear stale auth data if email domain has changed
const cachedUser = localStorage.getItem('user');
if (cachedUser && cachedUser.includes('@demo.com')) {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
