import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {icerikYukle} from './data/curriculumData';
import './index.css';

const kok = document.getElementById('root')!;

icerikYukle()
  .then(() => {
    createRoot(kok).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  })
  .catch((hata) => {
    console.error('İçerik yüklenemedi:', hata);
    kok.textContent = 'İçerik yüklenemedi. İnternet bağlantını kontrol edip sayfayı yenile.';
  });
