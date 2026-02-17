import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n'
// import App from './App.tsx'
import NavBar from "./ui/NavBar.tsx";
import Header from "./ui/Header.tsx";

import { IoIosArrowRoundBack } from "react-icons/io";
import CarSettings from "./ui/CarSettings.tsx";


createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Header leftContent={<IoIosArrowRoundBack size={32} />} />
        {/*<App />*/}
        <NavBar className="absolute bottom-0 left-0 w-full"></NavBar>

        <CarSettings></CarSettings>
    </StrictMode>,
)
