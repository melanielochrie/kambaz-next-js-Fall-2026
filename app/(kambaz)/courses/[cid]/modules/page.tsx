"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import Module from "./Module";
import Lesson from "./Lesson";
import {
    useModulesStore,
    type CourseModule,
} from "../../../store/modulesStore";
import * as client from "../../client";

export default function Modules() {
    const { cid } = useParams();
    const courseId = String(cid);

    const modules = useModulesStore((state) => state.modules);
    const setModules = useModulesStore((state) => state.setModules);
    const addModule = useModulesStore((state) => state.addModule);
    const deleteModule = useModulesStore((state) => state.deleteModule);
    const updateModule = useModulesStore((state) => state.updateModule);

    useEffect(() => {
        const load = async () => {
            setModules(await client.findModulesForCourse(courseId));
        };

        load();
    }, [courseId, setModules]);

    const onAddModule = async () => {
        const name = prompt("Module name:");

        if (!name?.trim()) return;

        const created = await client.createModuleForCourse(
            courseId,
            {
                name: name.trim(),
                description: "",
                lessons: [],
            }
        );

        addModule(created);
    };

    const onRemoveModule = async (moduleId: string) => {
        await client.deleteModule(moduleId);
        deleteModule(moduleId);
    };

    const onUpdateModule = async (module: CourseModule) => {
        const updated = await client.updateModule(module);
        updateModule(updated);
    };

    return (
        <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
                >
                    Collapse All
                </button>

                <button
                    type="button"
                    className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
                >
                    View Progress
                </button>

                <select
                    defaultValue="publish-all"
                    className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
                >
                    <option value="publish-all">Publish All</option>
                </select>

                <button
                    type="button"
                    className="rounded border border-red-600 bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
                    onClick={onAddModule}
                >
                    + Module
                </button>
            </div>

            <ul id="wd-modules" className="m-0 list-none p-0">
                {modules.map((module) => (
                    <Module
                        key={module._id}
                        module={module}
                        onRemove={() => onRemoveModule(module._id)}
                        onUpdate={onUpdateModule}
                    >
                        {module.lessons?.map((lesson) => (
                            <Lesson key={lesson._id} title={lesson.name} />
                        ))}
                    </Module>
                ))}
            </ul>
        </div>
    );
}