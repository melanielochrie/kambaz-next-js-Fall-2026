
"use client";

import { useEffect, useState } from "react";
import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

type Todo = {
    _id: string;
    title: string;
    completed: boolean;
};

export default function Lab6Todos() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [title, setTitle] = useState("Learn Mongoose");

    const findAllTodos = async () => {
        const response = await axios.get(TODOS_API);
        setTodos(response.data);
    };

    const findCompletedTodos = async () => {
        const response = await axios.get(
            `${TODOS_API}?completed=true`
        );
        setTodos(response.data);
    };

    const createTodo = async () => {
        await axios.post(TODOS_API, {
            title,
            completed: false,
        });
        await findAllTodos();
    };

    const updateTodo = async (todo: Todo) => {
        await axios.put(`${TODOS_API}/${todo._id}`, todo);
        await findAllTodos();
    };

    const deleteTodo = async (todoId: string) => {
        await axios.delete(`${TODOS_API}/${todoId}`);
        await findAllTodos();
    };

    useEffect(() => {
        void findAllTodos();
    }, []);

    return (
        <div id="wd-lab6-todos">
            <h3>Lab 6 todos (Mongoose CRUD)</h3>

            <button
                onClick={findAllTodos}
                className="me-2 rounded bg-blue-600 px-3 py-1 text-white"
            >
                Find all
            </button>

            <button
                onClick={findCompletedTodos}
                className="me-2 rounded bg-blue-600 px-3 py-1 text-white"
            >
                Find completed
            </button>

            <button
                onClick={createTodo}
                className="rounded bg-green-600 px-3 py-1 text-white"
            >
                Create
            </button>

            <div className="my-2">
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="rounded border px-2 py-1"
                />
            </div>

            <ul>
                {todos.map((todo) => (
                    <li key={todo._id} className="border-b p-2">
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={(e) =>
                                updateTodo({
                                    ...todo,
                                    completed: e.target.checked,
                                })
                            }
                            className="me-2"
                        />

                        {todo.title}

                        <button
                            onClick={() => deleteTodo(todo._id)}
                            className="float-end rounded bg-red-600 px-3 py-1 text-white"
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
