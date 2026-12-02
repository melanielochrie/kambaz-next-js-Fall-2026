import Link from "next/link";

export default function Labs() {
    return (
        <div id="wd-labs" className="p-4">
            <h1>Labs</h1>

            <h2>Melanie Lochrie</h2>

            <ul>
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
                    <Link href="/Kambaz">Kambaz</Link>
                </li>
            </ul>

            <div className="flex flex-col gap-2 mt-4">
                <a
                    id="wd-github"
                    className="text-blue-600 underline"
                    href="https://github.com/melanielochrie/kambaz-next-js-Fall-2026"
                >
                    GitHub Repository
                </a>

                <a
                    id="wd-node-github"
                    className="text-blue-600 underline"
                    href="https://github.com/melanielochrie/webdev-server"
                >
                    Node GitHub Repository
                </a>

                <a
                    id="wd-render"
                    className="text-blue-600 underline"
                    href="https://webdev-server-49ra.onrender.com"
                >
                    Render Server
                </a>
            </div>
        </div>
    );
}