import {useTranslation} from 'react-i18next';
import ButtonAdd from '../ui/ButtonAdd.tsx';
import Header from '../ui/Header.tsx';

export interface GaragePageProps {
    carList?: ICarList[];
}

export interface ICarList {
    carImg?: string;
    car_brand_name?: string;
    car_model_name?: string;
}

function GaragePage({ carList }: GaragePageProps) {
    const { t } = useTranslation();

    return (
        <>
            <Header leftContent={'ЛОГО'} rightContent={'LANG'}></Header>
            <div className="flex flex-col gap-2">
                {carList && carList.length > 0 ? (
                    carList.map((car, index) => (
                        <div key={index}>
                            {car.car_brand_name} {car.car_model_name} — компонент с автомобилем
                        </div>
                    ))
                ) : (
                    <div className="flex gap-2 flex-col">
                        <img
                            src="https://carconfigurator.ferrari.com/rt-assets/data/cars/296gtb/ui/splashpage.jpg"
                            alt="Car avatar"
                            className="w-[100px] h-[100px] rounded-full object-cover flex-none"
                        />
                        <div className="flex text-white w-30 justify-self-center">Привет, гараж пока пустует, припаркуем твою ласточку?</div>
                    </div>
                )}
                <ButtonAdd></ButtonAdd>
            </div>

        </>
    );
}

export default GaragePage
