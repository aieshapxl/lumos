import React, { useState } from "react";
import { BookOpen, Trash2, CheckCircle2, BookMarked } from "lucide-react";

const BookCards = ({ book, onStatusChange, onDelete }) => {
  const [imageError, setImageError] = useState(false);

  const statusStyles = {
    "want to read": "bg-(--soft) text-(--softText)",
    "currently reading": "bg-(--soft)] text-(--primary)",
    completed: "bg-(--soft) text-(--secondary)",
  };

  const statusIcons = {
    "want to read": <BookOpen size={13} />,
    "currently reading": <BookMarked size={13} />,
    completed: <CheckCircle2 size={13} />,
  };

  return (
    <div className="group overflow-hidden rounded-2xl border border-(--border) bg-(--card) transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative flex h-52 items-center justify-center overflow-hidden bg-(--soft) p-5">
        {book.cover && !imageError ? (
          <img
            src={book.cover}
            alt={`${book.title} cover`}
            onError={() => setImageError(true)}
            className="h-full max-w-[130px] rounded-md object-contain shadow-md transition duration-500 group-hover:scale-105 group-hover:shadow-xl"
          />
        ) : (
          <div className="flex h-full w-32 flex-col items-center justify-center gap-3 rounded-lg border border-(--border) bg-(--card) text-(--softText) shadow-sm">
            <BookOpen size={38} strokeWidth={1.2} />
            <span className="text-[10px]">no cover available</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => onDelete(book.id)}
          aria-label={`delete ${book.title}`}
          className="absolute top-3 right-3 rounded-xl border border-(--border) bg-(--card)/90 p-2 text-(--muted) opacity-0 shadow-sm backdrop-blur transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 group-hover:opacity-100"
        >
          <Trash2 size={15} />
        </button>

        <span
          className={`absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-(--border) bg-(--card)/90 px-3 py-1.5 text-[10px] font-medium capitalize text-(--text) shadow-sm backdrop-blur ${statusStyles[book.status]}`}
        >
          {statusIcons[book.status]}
          {book.status}
        </span>
      </div>

      <div className="space-y-4 p-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-(--text)]">
            {book.title}
          </h3>

          <p className="mt-1 truncate text-xs text-(--muted)]">
            by {book.author}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-medium uppercase tracking-wider text-(--muted)">
              reading status
            </label>

            {book.status === "completed" && (
              <CheckCircle2 size={15} className="text-(--primary)" />
            )}
          </div>

          <select
            value={book.status}
            onChange={(e) => onStatusChange(book.id, e.target.value)}
            className="w-full cursor-pointer rounded-xl border border-(--border) bg-(--background) px-3 py-2.5 text-xs text-(--text) outline-none transition focus:border-(--primary)"
          >
            <option value="want to read">want to read</option>
            <option value="currently reading">currently reading</option>
            <option value="completed">completed</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default BookCards;
