"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../client";
import Questions from "./Questions";
import RichTextEditor from "../../RichTextEditor";

export default function QuizEditor() {
    const { cid, qid } = useParams<{
        cid: string;
        qid: string;
    }>();

    const router = useRouter();
    const [quiz, setQuiz] = useState<any>(null);
    const [activeTab, setActiveTab] = useState("Details");

    const fetchQuiz = async () => {
        const quiz = await client.findQuizById(qid);
        setQuiz(quiz);
    };

    useEffect(() => {
        fetchQuiz();
    }, [qid]);

    useEffect(() => {
        const params = new URLSearchParams(
            window.location.search
        );

        if (params.get("tab") === "questions") {
            setActiveTab("Questions");
        } else {
            setActiveTab("Details");
        }
    }, [qid]);

    const saveQuiz = async () => {
        await client.updateQuiz(qid, quiz);
        router.push(`/courses/${cid}/quizzes/${qid}`);
    };

    const saveAndPublish = async () => {
        await client.updateQuiz(qid, {
            ...quiz,
            published: true,
        });
        router.push(`/courses/${cid}/quizzes`);
    };

    if (!quiz) {
        return <p>Loading quiz...</p>;
    }

    return (
        <div id="wd-quiz-editor">
            <h2 className="text-2xl font-bold mb-4">
                Edit Quiz
            </h2>

            <div className="flex gap-4 border-b mb-4">
                <button
                    onClick={() => setActiveTab("Details")}
                    className={`p-3 ${activeTab === "Details"
                        ? "border-b-2 border-red-600 font-bold"
                        : ""
                        }`}
                >
                    Details
                </button>

                <button
                    onClick={() => setActiveTab("Questions")}
                    className={`p-3 ${activeTab === "Questions"
                        ? "border-b-2 border-red-600 font-bold"
                        : ""
                        }`}
                >
                    Questions
                </button>
            </div>

            {activeTab === "Details" && (
                <div className="space-y-4">
                    <div>
                        <label className="block font-bold mb-1">
                            Title
                        </label>
                        <input
                            className="border rounded p-2 w-full"
                            value={quiz.title}
                            onChange={(e) =>
                                setQuiz({
                                    ...quiz,
                                    title: e.target.value,
                                })
                            }
                        />
                    </div>

                    <div>
                        <label className="block font-bold mb-1">
                            Description
                        </label>
                        <RichTextEditor
                            value={quiz.description || ""}
                            onChange={(value) =>
                                setQuiz({ ...quiz, description: value })
                            }
                        />
                    </div>

                    <div>
                        <label className="block font-bold mb-1">
                            Quiz Type
                        </label>
                        <select
                            className="border rounded p-2 w-full"
                            value={quiz.quizType}
                            onChange={(e) =>
                                setQuiz({
                                    ...quiz,
                                    quizType: e.target.value,
                                })
                            }
                        >
                            <option>Graded Quiz</option>
                            <option>Practice Quiz</option>
                            <option>Graded Survey</option>
                            <option>Ungraded Survey</option>
                        </select>
                    </div>

                    <div>
                        <label className="block font-bold mb-1">
                            Assignment Group
                        </label>
                        <select
                            className="border rounded p-2 w-full"
                            value={quiz.assignmentGroup}
                            onChange={(e) =>
                                setQuiz({
                                    ...quiz,
                                    assignmentGroup: e.target.value,
                                })
                            }
                        >
                            <option>Quizzes</option>
                            <option>Exams</option>
                            <option>Assignments</option>
                            <option>Project</option>
                        </select>
                    </div>

                    <h3 className="font-bold text-lg">Options</h3>

                    <div>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={quiz.shuffleAnswers}
                                onChange={(e) =>
                                    setQuiz({
                                        ...quiz,
                                        shuffleAnswers: e.target.checked,
                                    })
                                }
                            />
                            Shuffle Answers
                        </label>
                    </div>

                    <div className="flex items-center gap-3">
                        <label>Time Limit</label>
                        <input
                            type="number"
                            min="1"
                            className="border rounded p-2 w-24"
                            value={quiz.timeLimit}
                            onChange={(e) =>
                                setQuiz({
                                    ...quiz,
                                    timeLimit: Number(e.target.value),
                                })
                            }
                        />
                        Minutes
                    </div>

                    <div>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={quiz.multipleAttempts}
                                onChange={(e) =>
                                    setQuiz({
                                        ...quiz,
                                        multipleAttempts: e.target.checked,
                                    })
                                }
                            />
                            Allow Multiple Attempts
                        </label>
                    </div>

                    {quiz.multipleAttempts && (
                        <div>
                            <label className="mr-3">
                                Allowed Attempts
                            </label>
                            <input
                                type="number"
                                min="1"
                                className="border rounded p-2 w-24"
                                value={quiz.howManyAttempts}
                                onChange={(e) =>
                                    setQuiz({
                                        ...quiz,
                                        howManyAttempts: Number(
                                            e.target.value
                                        ),
                                    })
                                }
                            />
                        </div>
                    )}

                    <div>
                        <label className="block font-bold mb-1">
                            Show Correct Answers
                        </label>
                        <select
                            className="border rounded p-2"
                            value={quiz.showCorrectAnswers}
                            onChange={(e) =>
                                setQuiz({
                                    ...quiz,
                                    showCorrectAnswers: e.target.value,
                                })
                            }
                        >
                            <option>Immediately</option>
                            <option>After Last Attempt</option>
                            <option>Never</option>
                        </select>
                    </div>

                    <div>
                        <label className="block font-bold mb-1">
                            Access Code
                        </label>
                        <input
                            className="border rounded p-2 w-full"
                            value={quiz.accessCode || ""}
                            onChange={(e) =>
                                setQuiz({
                                    ...quiz,
                                    accessCode: e.target.value,
                                })
                            }
                        />
                    </div>

                    <div>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={quiz.oneQuestionAtATime}
                                onChange={(e) =>
                                    setQuiz({
                                        ...quiz,
                                        oneQuestionAtATime:
                                            e.target.checked,
                                    })
                                }
                            />
                            One Question at a Time
                        </label>
                    </div>

                    <div>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={quiz.webcamRequired}
                                onChange={(e) =>
                                    setQuiz({
                                        ...quiz,
                                        webcamRequired: e.target.checked,
                                    })
                                }
                            />
                            Webcam Required
                        </label>
                    </div>

                    <div>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={quiz.lockQuestionsAfterAnswering}
                                onChange={(e) =>
                                    setQuiz({
                                        ...quiz,
                                        lockQuestionsAfterAnswering:
                                            e.target.checked,
                                    })
                                }
                            />
                            Lock Questions After Answering
                        </label>
                    </div>

                    <hr className="my-4" />

                    <div>
                        <label className="block font-bold mb-1">
                            Due Date
                        </label>
                        <input
                            type="datetime-local"
                            className="border rounded p-2"
                            value={quiz.dueDate || ""}
                            onChange={(e) =>
                                setQuiz({
                                    ...quiz,
                                    dueDate: e.target.value,
                                })
                            }
                        />
                    </div>

                    <div>
                        <label className="block font-bold mb-1">
                            Available From
                        </label>
                        <input
                            type="datetime-local"
                            className="border rounded p-2"
                            value={quiz.availableDate || ""}
                            onChange={(e) =>
                                setQuiz({
                                    ...quiz,
                                    availableDate: e.target.value,
                                })
                            }
                        />
                    </div>

                    <div>
                        <label className="block font-bold mb-1">
                            Until
                        </label>
                        <input
                            type="datetime-local"
                            className="border rounded p-2"
                            value={quiz.untilDate || ""}
                            onChange={(e) =>
                                setQuiz({
                                    ...quiz,
                                    untilDate: e.target.value,
                                })
                            }
                        />
                    </div>
                </div>
            )}

            {activeTab === "Questions" && (
                <Questions qid={qid} />
            )}

            <hr className="my-4" />

            <div className="flex justify-end gap-2">
                <button
                    onClick={() =>
                        router.push(`/courses/${cid}/quizzes`)
                    }
                    className="bg-gray-200 px-4 py-2 rounded"
                >
                    Cancel
                </button>

                <button
                    onClick={saveQuiz}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                >
                    Save
                </button>

                <button
                    onClick={saveAndPublish}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Save and Publish
                </button>
            </div>
        </div>
    );
}