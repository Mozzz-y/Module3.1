export default function DesktopCard() {
    return (
    <div className="
        flex flex-row
        w-[400px]
        p-6
        gap-6
        border rounded-lg
        md:flex-col
        md:w-[300px]
        md:p-
        md:gap-4
        sm:w-full
        sm:p-3
    ">
    <div className="
        w-32 h-32
        bg-gray-200 rounded
        md:w-full
        md:h-48
        sm:h-36
    "></div>
    <div className="flex-1">
        <h3 className="
        text-xl
        font-bold
        md:text-lg
        sm:text-base
        ">
        Название товара
        </h3>
        
        <p className="
        text-gray-600
        text-lg
        md:text-base
        sm:text-sm
        ">
        1000 ₽
        </p>
        <p className="
        text-gray-500 mt-2
        hidden
        md:block
        md:text-sm
        ">
        Краткое описание товара, которое видно только на больших экранах
        </p>
        
        <button className="
        mt-4
        w-auto
        px-4 py-2
        bg-blue-500 text-white rounded
        sm:w-full
        ">
        В корзину
        </button>
    </div>
    </div>
);
}