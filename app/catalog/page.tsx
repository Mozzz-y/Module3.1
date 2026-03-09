import Image from "next/image";
import Link from 'next/link';
export default function Home() {
    return (
    <div>
    <main className="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-5">Выберите</h1>
        <div className=" flex justify-center ">
            <Link href="/catalog/phone" className="mr-4 w-full border p-4 rounded flex justify-center hover:underline">Phone</Link>
            <Link href="/catalog/laptop" className="mr-4 w-full border p-4 rounded flex justify-center hover:underline">Laptop</Link>
        </div>
    </main>
    </div>
);
}
