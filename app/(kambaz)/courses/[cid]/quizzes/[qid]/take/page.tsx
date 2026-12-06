"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import * as client from "../../client";
import QuizTaking from "../QuizTaking";
import QuizResults from "../QuizResults";

export default function StudentQuiz() {
    const { cid, qid } = useParams<{
        cid: string;
        qid: string;
    }>();

    const [quiz, setQuiz] = useState<any>(null);
    const [questions, setQuestions] = useState<any[]>([]);
    const [attempt, setAttempt] = useState<any>(null);
    const [taking, setTaking] = useState(false);
    const [error, setError] = useState("");

    const fetchQuiz = async () => {
        try {
            const quiz = await client.findQuizById(qid);

            const questions =
                await client.findQuestionsForQuiz(qid);

            const attempt = await client.findAttempt(qid);

            setQuiz(quiz);
            setQuestions(questions);
            setAttempt(attempt);
        } catch (error) {
            setError("Unable to load quiz.");
        }
    };

    useEffect(() => {
        fetchQuiz();
    }, [qid]);

    const submitQuiz = async (answers: any) => {
        try {
            const result = await client.submitQuiz(
                qid,
                answers
            );

            setAttempt(result);
            setTaking(false);
            setError("");
        } catch (error: any) {
            setError(
                error.response?.data?.message ||
                "Unable to submit quiz."
            );

            throw error;
        }
    };

    if (!quiz) {
        return <p>{error || "Loading quiz..."}</p>;
    }

    if (!quiz.published) {
        return <p>This quiz is not available.</p>;
    }

    const allowedAttempts = quiz.multipleAttempts
        ? quiz.howManyAttempts
        : 1;

    const attemptsUsed = attempt?.attemptCount || 0;

    const attemptsRemaining =
        Math.max(0, allowedAttempts - attemptsUsed);

    return (
        <div id="wd-student-quiz">

            <Link
                href={`/courses/${cid}/quizzes`}
                className="text-red-600 hover:underline"
            >
                Back to Quizzes
            </Link>

            {error && (
                <p className="text-red-600 my-3">
                    {error}
                </p>
            )}

            {taking ? (
                <QuizTaking
                    quiz={quiz}
                    questions={questions}
                    onSubmit={submitQuiz}
                />
            ) : (
                <div className="mt-4">

                    <h2 className="text-2xl font-bold mb-4">
                        {quiz.title}
                    </h2>

                    <p className="whitespace-pre-wrap mb-4">
                        {quiz.description}
                    </p>

                    <div className="space-y-2 mb-4">
                        <p>Points: {quiz.points}</p>
                        <p>Questions: {questions.length}</p>
                        <p>Time Limit: {quiz.timeLimit} minutes</p>
                        <p>Attempts Used: {attemptsUsed}</p>
                        <p>
                            Attempts Remaining: {attemptsRemaining}
                        </p>
                    </div>

                    {attempt && (
                        <div>
                            <p className="text-gray-600">
                                Last Submitted:{" "}
                                {new Date(
                                    attempt.submittedAt
                                ).toLocaleString()}
                            </p>

                            <QuizResults
                                result={attempt}
                                questions={questions}
                            />
                        </div>
                    )}

                    {attemptsRemaining > 0 ? (
                        <button
                            onClick={() => setTaking(true)}
                            className="bg-red-600 text-white px-4 py-2 rounded mt-4"
                        >
                            {attempt ? "Retake Quiz" : "Start Quiz"}
                        </button>
                    ) : (
                        <p className="font-bold mt-4">
                            No attempts remaining.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}