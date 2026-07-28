import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { UserProvider } from './context/UserContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { SavedJobsProvider } from './context/SavedJobsContext.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider} from 'react-redux'
import store from './app/store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <UserProvider>
      <ThemeProvider>
        <SavedJobsProvider>
          <Provider store={store}>
           <App />
          </Provider> 
        </SavedJobsProvider>
      </ThemeProvider>  
    </UserProvider>
    </BrowserRouter>
  </StrictMode>,
);

























{/*import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
*/}
