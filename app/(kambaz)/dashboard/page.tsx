"use client";

import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import * as client from "../courses/client";
import * as enrollmentsClient from "../enrollments/client";
import { useAccountContext } from "../account/AccountContext";

import {
    emptyCourse,
    useCoursesStore,
    type Course,
} from "../store/coursesStore";

export default function Dashboard() {
    const { currentUser } = useAccountContext();

    const isFaculty = currentUser?.role === "FACULTY";
    const isStudent = currentUser?.role === "STUDENT";

    const courses = useCoursesStore((state) => state.courses);
    const setCourses = useCoursesStore((state) => state.setCourses);

    const [course, setCourse] = useState<Course>(emptyCourse);
    const [showEnrollments, setShowEnrollments] = useState(false);
    const [allCourses, setAllCourses] = useState<Course[]>([]);

    const reload = async () => {
        if (!currentUser) {
            setCourses([]);
            setAllCourses([]);
            return;
        }

        setCourses(await client.findMyCourses());
        setAllCourses(await client.fetchAllCourses());
    };

    useEffect(() => {
        setShowEnrollments(false);
        reload();
    }, [currentUser]);

    const onAddCourse = async () => {
        if (!isFaculty) return;
        await client.createCourse(course);
        await reload();
    };

    const onDeleteCourse = async (courseId: string) => {
        if (!isFaculty) return;
        await client.deleteCourse(courseId);
        await reload();
    };

    const onUpdateCourse = async () => {
        if (!isFaculty || course._id === "0") return;

        await client.updateCourse(course);
        await reload();
    };

    const onEnroll = async (courseId: string) => {
        if (!currentUser || !isStudent) return;

        await enrollmentsClient.enrollIntoCourse(
            currentUser._id,
            courseId
        );

        await reload();
    };

    const onUnenroll = async (courseId: string) => {
        if (!currentUser || !isStudent) return;

        await enrollmentsClient.unenrollFromCourse(
            currentUser._id,
            courseId
        );

        await reload();
    };

    if (!currentUser) {
        return <p>Please sign in.</p>;
    }

    return (
        <div id="wd-dashboard">
            <div className="flex items-center justify-between">
                <h1 id="wd-dashboard-title">Dashboard</h1>

                {isStudent && (
                    <button
                        type="button"
                        id="wd-enrollments"
                        className="rounded bg-blue-600 px-3 py-2 text-white"
                        onClick={() =>
                            setShowEnrollments(!showEnrollments)
                        }
                    >
                        {showEnrollments
                            ? "My Courses"
                            : "Enrollments"}
                    </button>
                )}
            </div>

            <hr />

            {!showEnrollments && (
                <>
                    {isFaculty && (
                        <>
                            <h5 className="flex flex-wrap items-center gap-2">
                                New Course

                                <button
                                    type="button"
                                    className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
                                    id="wd-add-new-course-click"
                                    onClick={onAddCourse}
                                >
                                    Add
                                </button>

                                <button
                                    type="button"
                                    className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
                                    id="wd-update-course-click"
                                    onClick={onUpdateCourse}
                                >
                                    Update
                                </button>
                            </h5>

                            <input
                                className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
                                value={course.name}
                                onChange={(e) =>
                                    setCourse({
                                        ...course,
                                        name: e.target.value,
                                    })
                                }
                                id="wd-course-name"
                            />

                            <input
                                type="date"
                                className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
                                value={course.startDate?.slice(0, 10) || ""}
                                onChange={(e) =>
                                    setCourse({
                                        ...course,
                                        startDate: e.target.value,
                                    })
                                }
                                id="wd-course-start-date"
                            />

                            <textarea
                                className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
                                rows={3}
                                value={course.description}
                                onChange={(e) =>
                                    setCourse({
                                        ...course,
                                        description: e.target.value,
                                    })
                                }
                                id="wd-course-description"
                            />

                            <input
                                type="text"
                                className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
                                value={course.number}
                                onChange={(e) =>
                                    setCourse({
                                        ...course,
                                        number: e.target.value,
                                    })
                                }
                                id="wd-course-number"
                            />

                            <hr />
                        </>
                    )}

                    <h2 id="wd-dashboard-published">
                        Published Courses ({courses.length})
                    </h2>

                    <hr />

                    <div
                        id="wd-dashboard-courses"
                        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
                    >
                        {courses.map((c) => (
                            <CourseCard
                                key={c._id}
                                course={c}
                                onEdit={() => {
                                    if (!isFaculty) return;

                                    setCourse(c);
                                    window.scrollTo({
                                        top: 0,
                                        behavior: "smooth",
                                    });
                                }}
                                onDelete={() =>
                                    onDeleteCourse(c._id)
                                }
                            />
                        ))}
                    </div>
                </>
            )}

            {showEnrollments && isStudent && (
                <div id="wd-enrollments-screen">
                    <h2 className="my-4 text-xl font-semibold">
                        All Courses ({allCourses.length})
                    </h2>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {allCourses.map((c) => {
                            const enrolled = courses.some(
                                (myCourse) => myCourse._id === c._id
                            );

                            return (
                                <div
                                    key={c._id}
                                    className="rounded-lg border border-neutral-300 bg-white p-4 shadow-sm"
                                >
                                    <h3 className="mb-2 text-lg font-semibold">
                                        {c.name}
                                    </h3>

                                    <p className="mb-2 text-sm text-neutral-600">
                                        {c.number}
                                    </p>

                                    <p className="mb-4 text-sm">
                                        {c.description}
                                    </p>

                                    {enrolled ? (
                                        <button
                                            type="button"
                                            className="rounded bg-red-600 px-3 py-2 text-white"
                                            onClick={() =>
                                                onUnenroll(c._id)
                                            }
                                        >
                                            Unenroll
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            className="rounded bg-green-600 px-3 py-2 text-white"
                                            onClick={() =>
                                                onEnroll(c._id)
                                            }
                                        >
                                            Enroll
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}