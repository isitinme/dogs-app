import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './components/App/App.tsx'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App
            mainDogAmount={__MAIN_DOG_AMOUNT__}
            thumbsDogAmount={__THUMBS_DOG_AMOUNT__}
            favoritesSize={__FAVORITES_SIZE__}
        />
    </StrictMode>
)
