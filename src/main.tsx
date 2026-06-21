import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './styles/index.css'
import './styles/screnn_index.css'
import './styles/screen_catalogs.css'
import './styles/screen_details.css'
import './styles/screen_cartStrore.css'
import './styles/search.css'
import './styles/catalogIItem.css'
import './styles/BtnVerDtls.css'
import './styles/BtnSendSms.css'
import './styles/animations.css'
import './styles/sweetAlert2.css'
import './styles/navBarr.css'
import App from './route'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
