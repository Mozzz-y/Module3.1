export default function DesktopHeader() {
    return (
    <header className="
        bg-gray-800 text-white p-6
        md:p-4
        sm:p-3
    ">
    <div className="
        container mx-auto
        flex items-center justify-between
    ">
        <div className="
            text-2xl font-bold
            md:text-xl
            sm:text-lg
        ">
        Логотип
        </div>
        <nav className="
            hidden md:block
            hidden lg:block
        ">
            <a className="mr-2" href="/">Главная</a>
            <a className="mr-2" href="/catalog">Каталог</a>
            <a href="/about">О нас</a>
        </nav>
        <button className="
            
            text-2xl
        ">
        ☰
        </button>
    </div>
    </header>
);
}
