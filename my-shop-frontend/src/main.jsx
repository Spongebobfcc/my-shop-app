window.addEventListener("error", (e) => {
  document.body.innerHTML = `<pre style="color:red;padding:20px;white-space:pre-wrap">${e.message}\n${e.filename}:${e.lineno}</pre>`;
});

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { AdminProvider } from './AdminContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <AdminProvider>
    <App />
  </AdminProvider>
)
