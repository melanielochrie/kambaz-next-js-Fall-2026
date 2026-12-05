"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as client from "./client";
import Link from "next/link";

export default function Quizzes() {
    const { cid } = useParams<{ cid: string }>();
    const [quizzes, setQuizzes] = useState<any[]>([]);

    const fetchQuizzes = async () => {
        const quizzes = await client.findQuizzesForCourse(cid);
        setQuizzes(quizzes);
    };

    const createQuiz = async () => {
        await client.createQuiz(cid, {
            title: "New Quiz",
        });

        fetchQuizzes();
    };

    const deleteQuiz = async (quizId: string) => {
        await client.deleteQuiz(quizId);
        fetchQuizzes();
    };

    useEffect(() => {
        fetchQuizzes();
    }, [cid]);

    return (
        <div id="wd-quizzes">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Quizzes</h2>

                <button
                    onClick={createQuiz}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                >
                    + Quiz
                </button>
            </div>

            <hr className="mb-4" />

            {quizzes.length === 0 && (
                <p>No quizzes yet. Click + Quiz to create a quiz.</p>
            )}

            {quizzes.map((quiz) => (
                <div
                    key={quiz._id}
                    className="border p-4 mb-2 flex justify-between items-center"
                >
                    <div>
                        <Link
                            href={`/courses/${cid}/quizzes/${quiz._id}`}
                            className="font-bold text-red-600 hover:underline"
                        >
                            {quiz.title}
                        </Link>

                        <p className="text-sm text-gray-500">
                            {quiz.published ? "Published" : "Unpublished"}
                        </p>
                    </div>

                    <button
                        onClick={() => deleteQuiz(quiz._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}