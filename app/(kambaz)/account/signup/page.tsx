"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAccountContext } from "../AccountContext";
import * as client from "../client";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("STUDENT");

    const { setCurrentUser } = useAccountContext();
    const router = useRouter();

    const signup = async () => {
        if (!username || !password) return;

        const user = {
            username,
            password,
            firstName: "",
            lastName: "",
            email: "",
            role,
            loginId: "",
            section: "",
            lastActivity: "",
            totalActivity: "",
        };

        const current = await client.signup(user);
        setCurrentUser(current);
        router.push("/account/profile");
    };

    return (
        <div id="wd-signup-screen" className="max-w-md">
            <h3 className="text-2xl font-bold mb-4">
                Sign up
            </h3>

            <input
                id="wd-username"
                className="border rounded p-2 w-full mb-3"
                placeholder="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                id="wd-password"
                className="border rounded p-2 w-full mb-3"
                placeholder="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <label className="block font-bold mb-1">
                Role
            </label>

            <select
                id="wd-role"
                className="border rounded p-2 w-full mb-3"
                value={role}
                onChange={(e) => setRole(e.target.value)}
            >
                <option value="STUDENT">Student</option>
                <option value="FACULTY">Faculty</option>
            </select>

            <button
                type="button"
                onClick={signup}
                id="wd-signup-btn"
                className="bg-red-600 text-white rounded p-2 w-full mb-3"
            >
                Sign up
            </button>

            <Link
                href="/account/signin"
                id="wd-signin-link"
                className="text-red-600 hover:underline"
            >
                Sign in
            </Link>
        </div>
    );
}