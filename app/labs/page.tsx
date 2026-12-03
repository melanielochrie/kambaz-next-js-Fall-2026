import Link from "next/link";

export default function Labs() {
    return (
        <div id="wd-labs" className="p-4">
            <h1 className="text-3xl font-bold mb-2">Labs</h1>

            <h2 className="text-xl font-semibold mb-4">
                Melanie Lochrie
            </h2>

            <ul className="list-disc pl-6 space-y-2 text-blue-600 underline">
                <li>
                    <Link href="/account/signin">Kambaz</Link>
                </li>
                <li>
                    <Link href="/labs/lab1">Lab 1</Link>
                </li>
                <li>
                    <Link href="/labs/lab2">Lab 2</Link>
                </li>
                <li>
                    <Link href="/labs/lab3">Lab 3</Link>
                </li>
                <li>
                    <Link href="/labs/lab4" id="wd-lab4-link">
                        Lab 4
                    </Link>
                </li>
                <li>
                    <Link href="/labs/lab5">Lab 5</Link>
                </li>
                <li>
                    <Link href="/labs/lab6" id="wd-lab6-link">
                        Lab 6
                    </Link>
                </li>
            </ul>

            <div className="flex flex-col gap-2 mt-4 text-blue-600 underline">
                <a
                    id="wd-github"
                    href="https://github.com/melanielochrie/kambaz-next-js-Fall-2026"
                >
                    GitHub Repository
                </a>

                <a
                    id="wd-node-github"
                    href="https://github.com/melanielochrie/webdev-server"
                >
                    Node GitHub Repository
                </a>

                <a
                    id="wd-render"
                    href="https://webdev-server-ch6-6316.onrender.com"
                >
                    Render Server
                </a>
            </div>
        </div>
    );
}