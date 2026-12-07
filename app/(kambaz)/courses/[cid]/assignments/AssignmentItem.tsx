"use client";

import Link from "next/link";
import { FaFileAlt, FaTrash } from "react-icons/fa";
import { useAccountContext } from "../../../account/AccountContext";

export default function AssignmentItem({
  cid,
  aid,
  title,
  details,
  onDelete,
}: {
  cid: string;
  aid: string;
  title: string;
  details: string;
  onDelete: () => void;
}) {
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";

  return (
    <li className="wd-assignment-list-item mb-3 flex gap-3 border border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3">
      <FaFileAlt className="mt-1 shrink-0 text-xl text-green-700" />

      <div className="flex-1">
        {isFaculty ? (
          <Link
            href={`/courses/${cid}/assignments/${aid}`}
            className="wd-assignment-link font-semibold text-neutral-900 no-underline"
          >
            {title}
          </Link>
        ) : (
          <span className="font-semibold text-neutral-900">
            {title}
          </span>
        )}

        <div className="mt-1 text-sm text-neutral-600">
          {details}
        </div>
      </div>

      {isFaculty && (
        <button
          type="button"
          id="wd-delete-assignment"
          className="text-red-600"
          title="Delete assignment"
          onClick={onDelete}
        >
          <FaTrash />
        </button>
      )}
    </li>
  );
}