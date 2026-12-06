import axios from "axios";

const axiosWithCredentials = axios.create({
    withCredentials: true,
});

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const COURSES_API = `${HTTP_SERVER}/api/courses`;
const QUIZZES_API = `${HTTP_SERVER}/api/quizzes`;

export const findQuizzesForCourse = async (courseId: string) => {
    const response = await axiosWithCredentials.get(
        `${COURSES_API}/${courseId}/quizzes`
    );
    return response.data;
};

export const findQuizById = async (quizId: string) => {
    const response = await axiosWithCredentials.get(
        `${QUIZZES_API}/${quizId}`
    );
    return response.data;
};

export const createQuiz = async (courseId: string, quiz: any) => {
    const response = await axiosWithCredentials.post(
        `${COURSES_API}/${courseId}/quizzes`,
        quiz
    );
    return response.data;
};

export const deleteQuiz = async (quizId: string) => {
    const response = await axiosWithCredentials.delete(
        `${QUIZZES_API}/${quizId}`
    );
    return response.data;
};

export const updateQuiz = async (quizId: string, quiz: any) => {
    const response = await axiosWithCredentials.put(
        `${QUIZZES_API}/${quizId}`,
        quiz
    );
    return response.data;
};

export const findQuestionsForQuiz = async (
    quizId: string
) => {
    const response = await axiosWithCredentials.get(
        `${QUIZZES_API}/${quizId}/questions`
    );
    return response.data;
};

export const createQuestion = async (
    quizId: string,
    question: any
) => {
    const response = await axiosWithCredentials.post(
        `${QUIZZES_API}/${quizId}/questions`,
        question
    );
    return response.data;
};

export const updateQuestion = async (
    questionId: string,
    question: any
) => {
    const response = await axiosWithCredentials.put(
        `${HTTP_SERVER}/api/questions/${questionId}`,
        question
    );
    return response.data;
};

export const deleteQuestion = async (
    questionId: string
) => {
    const response = await axiosWithCredentials.delete(
        `${HTTP_SERVER}/api/questions/${questionId}`
    );
    return response.data;
};

export const gradePreview = async (
    quizId: string,
    answers: any
) => {
    const response = await axiosWithCredentials.post(
        `${QUIZZES_API}/${quizId}/preview`,
        { answers }
    );

    return response.data;
};

export const findAttempt = async (
    quizId: string
) => {
    const response = await axiosWithCredentials.get(
        `${QUIZZES_API}/${quizId}/attempt`
    );

    return response.data;
};

export const submitQuiz = async (
    quizId: string,
    answers: any
) => {
    const response = await axiosWithCredentials.post(
        `${QUIZZES_API}/${quizId}/submit`,
        { answers }
    );

    return response.data;
};