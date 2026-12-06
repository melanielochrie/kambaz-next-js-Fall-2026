"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import * as client from "./client";
import { useAccountContext } from "../../../account/AccountContext";

export default function Quizzes() {
    const { cid } = useParams<{ cid: string }>();
    const router = useRouter();

    const { currentUser } = useAccountContext();
    const isFaculty = currentUser?.role === "FACULTY";
    const isStudent = currentUser?.role === "STUDENT";

    const [quizzes, setQuizzes] = useState<any[]>([]);
    const [attempts, setAttempts] = useState<any>({});
    const [openMenu, setOpenMenu] = useState("");
    const [sortBy, setSortBy] = useState("title");

    const fetchQuizzes = async () => {
        const quizzes = await client.findQuizzesForCourse(cid);
        setQuizzes(quizzes);

        if (isStudent) {
            const studentAttempts: any = {};

            for (const quiz of quizzes) {
                if (quiz.published) {
                    studentAttempts[quiz._id] =
                        await client.findAttempt(quiz._id);
                }
            }

            setAttempts(studentAttempts);
        }
    };

    useEffect(() => {
        if (currentUser) {
            fetchQuizzes();
        }
    }, [cid, currentUser]);

    const createQuiz = async () => {
        const quiz = await client.createQuiz(cid, {
            title: "New Quiz",
        });

        router.push(
            `/courses/${cid}/quizzes/${quiz._id}/edit`
        );
    };

    const deleteQuiz = async (quizId: string) => {
        await client.deleteQuiz(quizId);
        setOpenMenu("");
        fetchQuizzes();
    };

    const togglePublish = async (quiz: any) => {
        await client.updateQuiz(quiz._id, {
            published: !quiz.published,
        });

        setOpenMenu("");
        fetchQuizzes();
    };

    const visibleQuizzes = isFaculty
        ? quizzes
        : quizzes.filter((quiz) => quiz.published);

    const sortedQuizzes = [...visibleQuizzes].sort(
        (a, b) =>
            (a[sortBy] || "").localeCompare(b[sortBy] || "")
    );

    const getAvailability = (quiz: any) => {
        const now = new Date();

        if (
            quiz.untilDate &&
            now > new Date(quiz.untilDate)
        ) {
            return "Closed";
        }

        if (
            quiz.availableDate &&
            now < new Date(quiz.availableDate)
        ) {
            return `Not available until ${new Date(
                quiz.availableDate
            ).toLocaleString()}`;
        }

        return "Available";
    };

    if (!currentUser) {
        return <p>Please sign in.</p>;
    }

    return (
        <div id="wd-quizzes">

            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">
                    Quizzes
                </h2>

                <div className="flex items-center gap-3">
                    <select
                        className="border rounded p-2"
                        value={sortBy}
                        onChange={(e) =>
                            setSortBy(e.target.value)
                        }
                    >
                        <option value="title">
                            Sort by Name
                        </option>
                        <option value="dueDate">
                            Sort by Due Date
                        </option>
                        <option value="availableDate">
                            Sort by Available Date
                        </option>
                    </select>

                    {isFaculty && (
                        <button
                            onClick={createQuiz}
                            className="bg-red-600 text-white px-4 py-2 rounded"
                        >
                            + Quiz
                        </button>
                    )}
                </div>
            </div>

            <hr className="mb-4" />

            {sortedQuizzes.length === 0 && (
                <p>
                    {isFaculty
                        ? "No quizzes yet. Click + Quiz to create a quiz."
                        : "No quizzes available."}
                </p>
            )}

            {sortedQuizzes.map((quiz) => (
                <div
                    key={quiz._id}
                    className="border border-l-4 border-l-green-600 p-4 mb-2 flex justify-between items-center"
                >
                    <div>
                        <Link
                            href={`/courses/${cid}/quizzes/${quiz._id}`}
                            className="font-bold hover:underline"
                        >
                            {quiz.title}
                        </Link>

                        <p className="text-sm text-gray-600 mt-1">
                            {getAvailability(quiz)}
                            {" | "}
                            Due:{" "}
                            {quiz.dueDate
                                ? new Date(
                                    quiz.dueDate
                                ).toLocaleString()
                                : "No due date"}
                            {" | "}
                            {quiz.points || 0} pts
                            {" | "}
                            {quiz.questionCount || 0} Questions
                        </p>

                        {isStudent && attempts[quiz._id] && (
                            <p className="text-sm font-bold mt-1">
                                Latest Score:{" "}
                                {attempts[quiz._id].score} /{" "}
                                {attempts[quiz._id].totalPoints}
                            </p>
                        )}
                    </div>

                    {isFaculty && (
                        <div className="flex items-center gap-4">

                            <button
                                onClick={() =>
                                    togglePublish(quiz)
                                }
                                className={
                                    quiz.published
                                        ? "text-green-600 font-bold"
                                        : "text-gray-500"
                                }
                                title={
                                    quiz.published
                                        ? "Unpublish"
                                        : "Publish"
                                }
                            >
                                {quiz.published ? "✓" : "⊘"}
                            </button>

                            <div className="relative">
                                <button
                                    className="text-2xl px-2"
                                    onClick={() =>
                                        setOpenMenu(
                                            openMenu === quiz._id
                                                ? ""
                                                : quiz._id
                                        )
                                    }
                                >
                                    ⋮
                                </button>

                                {openMenu === quiz._id && (
                                    <div className="absolute right-0 top-full bg-white border rounded shadow-lg w-40 z-10">

                                        <Link
                                            href={`/courses/${cid}/quizzes/${quiz._id}`}
                                            className="block px-4 py-2 hover:bg-gray-100"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() =>
                                                togglePublish(quiz)
                                            }
                                            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                        >
                                            {quiz.published
                                                ? "Unpublish"
                                                : "Publish"}
                                        </button>

                                        <button
                                            onClick={() =>
                                                deleteQuiz(quiz._id)
                                            }
                                            className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                                        >
                                            Delete
                                        </button>

                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}