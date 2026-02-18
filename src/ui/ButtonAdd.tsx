import {useTranslation} from "react-i18next";

function ButtonAdd() {
    const { t } = useTranslation();

    return (
        <>
            <button
                onClick={() => console.log('click ADD')}
                className="
                text-white bg-cyan-500 rounded-xl px-2 py-1 font-light text-xs font-sans
                hover:bg-cyan-600 active:bg-cyan-200 cursor-pointer"
            >
                Добавить автомобиль
            </button>
        </>
    )
}

export default ButtonAdd


