
"use client";

import { useState } from "react";
import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function ConnectionStatus() {
    const [status, setStatus] = useState("");

    const readStatus = async () => {
        const response = await axios.get(`${HTTP_SERVER}/lab6/status`);
        setStatus(JSON.stringify(response.data));
    };

    return (
        <div id="wd-mongodb-connection">
            <h3>MongoDB connection</h3>
            <p>
                Students set DATABASE_CONNECTION_STRING on Express.
                This demo checks the server's database connection status.
            </p>

            <button
                onClick={readStatus}
                className="rounded bg-blue-600 px-3 py-2 text-white"
            >
                Read connection status
            </button>

            <p>
                {status || "Click to read the connection status."}
            </p>
        </div>
    );
}
