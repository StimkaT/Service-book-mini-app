import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n'
// import App from './App.tsx'
import NavBar from "./ui/NavBar.tsx";
import Header from "./ui/Header.tsx";

import { IoIosArrowRoundBack } from "react-icons/io";
import CarSettings from "./ui/CarSettings.tsx";
import GaragePage from './pages/GaragePage.tsx';
// const cars = [
//     {
//         car_brand_name: 'Honda',
//         car_model_name: 'Civic VI',
//     },
//     {
//         car_brand_name: 'Skoda',
//         car_model_name: 'Fabia',
//     },
//     {
//         car_brand_name: 'Lada',
//         car_model_name: '2103',
//     },
//     {
//         car_brand_name: 'Pegueot',
//         car_model_name: '407',
//     },
// ];

createRoot(document.getElementById('root')!).render(
    <StrictMode >
            {/*<Header leftContent={<IoIosArrowRoundBack size={32} />} />*/}
            {/*<App />*/}
            <GaragePage></GaragePage>
            {/*<NavBar className="absolute bottom-0 left-0 w-full"></NavBar>*/}

            {/*<CarSettings></CarSettings>*/}
    </StrictMode>,
)
