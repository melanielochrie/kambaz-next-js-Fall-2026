"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import * as client from "../client";
import { useAccountContext } from "../../../../account/AccountContext";
import RichText from "../RichText";

export default function QuizDetails() {
    const { cid, qid } = useParams<{
        cid: string;
        qid: string;
    }>();

    const { currentUser } = useAccountContext();
    const isFaculty = currentUser?.role === "FACULTY";
    const isStudent = currentUser?.role === "STUDENT";

    const [quiz, setQuiz] = useState<any>(null);

    const fetchQuiz = async () => {
        const quiz = await client.findQuizById(qid);
        setQuiz(quiz);
    };

    useEffect(() => {
        fetchQuiz();
    }, [qid]);

    if (!currentUser) {
        return <p>Please sign in.</p>;
    }

    if (!quiz) {
        return <p>Loading quiz...</p>;
    }

    if (isStudent && !quiz.published) {
        return <p>This quiz is not available.</p>;
    }

    return (
        <div id="wd-quiz-details">

            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">
                    {quiz.title}
                </h2>

                {isFaculty && (
                    <div className="flex gap-2">
                        <Link
                            href={`/courses/${cid}/quizzes/${qid}/preview`}
                            className="bg-gray-200 px-4 py-2 rounded"
                        >
                            Preview
                        </Link>

                        <Link
                            href={`/courses/${cid}/quizzes/${qid}/edit`}
                            className="bg-red-600 text-white px-4 py-2 rounded"
                        >
                            Edit
                        </Link>
                    </div>
                )}

                {isStudent && (
                    <Link
                        href={`/courses/${cid}/quizzes/${qid}/take`}
                        className="bg-red-600 text-white px-4 py-2 rounded"
                    >
                        Start Quiz
                    </Link>
                )}
            </div>

            <hr className="mb-4" />

            <div className="whitespace-pre-wrap mb-4">
                <RichText value={quiz.description || ""} />
            </div>

            <div className="space-y-3">
                <p>
                    <strong>Quiz Type:</strong> {quiz.quizType}
                </p>

                <p>
                    <strong>Points:</strong> {quiz.points || 0}
                </p>

                <p>
                    <strong>Questions:</strong> {quiz.questionCount || 0}
                </p>

                <p>
                    <strong>Assignment Group:</strong>{" "}
                    {quiz.assignmentGroup}
                </p>

                <p>
                    <strong>Shuffle Answers:</strong>{" "}
                    {quiz.shuffleAnswers ? "Yes" : "No"}
                </p>

                <p>
                    <strong>Time Limit:</strong>{" "}
                    {quiz.timeLimit} Minutes
                </p>

                <p>
                    <strong>Multiple Attempts:</strong>{" "}
                    {quiz.multipleAttempts ? "Yes" : "No"}
                </p>

                <p>
                    <strong>How Many Attempts:</strong>{" "}
                    {quiz.multipleAttempts
                        ? quiz.howManyAttempts
                        : 1}
                </p>

                <p>
                    <strong>Show Correct Answers:</strong>{" "}
                    {quiz.showCorrectAnswers}
                </p>

                {isFaculty && (
                    <p>
                        <strong>Access Code:</strong>{" "}
                        {quiz.accessCode || "None"}
                    </p>
                )}

                <p>
                    <strong>One Question at a Time:</strong>{" "}
                    {quiz.oneQuestionAtATime ? "Yes" : "No"}
                </p>

                <p>
                    <strong>Webcam Required:</strong>{" "}
                    {quiz.webcamRequired ? "Yes" : "No"}
                </p>

                <p>
                    <strong>Lock Questions After Answering:</strong>{" "}
                    {quiz.lockQuestionsAfterAnswering ? "Yes" : "No"}
                </p>

                <p>
                    <strong>Due Date:</strong>{" "}
                    {quiz.dueDate || "Not set"}
                </p>

                <p>
                    <strong>Available Date:</strong>{" "}
                    {quiz.availableDate || "Not set"}
                </p>

                <p>
                    <strong>Until Date:</strong>{" "}
                    {quiz.untilDate || "Not set"}
                </p>

                {isFaculty && (
                    <p>
                        <strong>Status:</strong>{" "}
                        {quiz.published
                            ? "Published"
                            : "Unpublished"}
                    </p>
                )}
            </div>
        </div>
    );
}