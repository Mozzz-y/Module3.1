import Image from "next/image";
export default function Home() {
    return (
    <div>
    <main className="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-5">Главная страница</h1>
        <div className=" flex justify-center ">
        <div className="mr-4 w-full border p-4 rounded flex justify-center">Товар 1</div>
        <div className="mr-4 w-full border p-4 rounded flex justify-center">Товар 2</div>
        <div className="mr-4 w-full border p-4 rounded flex justify-center">Товар 3</div>
        <div className="mr-4 w-full border p-4 rounded flex justify-center">Товар 4</div>
        <div className="mr-4 w-full border p-4 rounded flex justify-center">Товар 5</div>
        </div>
    </main>
    </div>
);
}
