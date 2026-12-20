import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  BookOpen,
  BookMarked,
  CheckCircle2,
  Plus,
  X,
  Search,
  LoaderCircle,
} from "lucide-react";
import BookCards from "../components/BookCards";
import { searchBooks } from "../config/bookAxios";

const Books = () => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      author: "",
      cover: "",
      status: "want to read",
    },
  });

  const [suggestions, setSuggestions] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchError, setSearchError] = useState("");

  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("lumos-books");
    return savedBooks ? JSON.parse(savedBooks) : [];
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!showForm || query.trim().length < 2) {
      setSuggestions([]);
      setSearchError("");
      setLoading(false);
      return;
    }

    let ignore = false;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setSearchError("");

        const results = await searchBooks(query.trim());

        if (!ignore) {
          setSuggestions(results);
        }
      } catch (error) {
        if (!ignore) {
          setSearchError("unable to fetch books. please try again.");
          setSuggestions([]);
          console.error("book search error:", error);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [query, showForm]);

  useEffect(() => {
    localStorage.setItem("lumos-books", JSON.stringify(books));
  }, [books]);

  const currentlyReading = books.filter(
    (book) => book.status === "currently reading",
  ).length;

  const completedBooks = books.filter(
    (book) => book.status === "completed",
  ).length;

  const handleAddBook = (data) => {
    const book = {
      ...data,
      id: Date.now(),
      progress: data.status === "completed" ? 100 : 0,
    };

    setBooks((prev) => [...prev, book]);
    reset();
    setQuery("");
    setSuggestions([]);
    setShowForm(false);
  };

  const handleSelectBook = (book) => {
    setValue("title", book.title || "");
    setValue("author", book.author_name?.[0] || "");
    setValue(
      "cover",
      book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : "",
    );

    setQuery("");
    setSuggestions([]);
    setSearchError("");
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setQuery("");
    setSuggestions([]);
    setSearchError("");
    reset();
  };

  const handleStatusChange = (id, status) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id
          ? {
              ...book,
              status,
              progress:
                status === "completed"
                  ? 100
                  : status === "want to read"
                    ? 0
                    : book.progress,
            }
          : book,
      ),
    );
  };

  const handleProgressChange = (id, progress) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id
          ? {
              ...book,
              progress: Number(progress),
              status:
                Number(progress) === 100 ? "completed" : "currently reading",
            }
          : book,
      ),
    );
  };

  const handleDelete = (id) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
            your reading corner
          </p>

          <h1 className="mt-2 text-3xl font-semibold text-[var(--text)]">
            the book nook<span className="text-[var(--accent)]">.</span>
          </h1>

          <p className="mt-2 text-sm text-[var(--muted)]">
            a little progress, one page at a time.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--secondary)]"
        >
          <Plus size={17} />
          add a book
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "total books",
            value: books.length,
            icon: BookOpen,
          },
          {
            label: "currently reading",
            value: currentlyReading,
            icon: BookMarked,
          },
          {
            label: "books completed",
            value: completedBooks,
            icon: CheckCircle2,
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--muted)]">{stat.label}</p>

                <div className="rounded-xl bg-[var(--soft)] p-2.5 text-[var(--softText)]">
                  <Icon size={19} />
                </div>
              </div>

              <h2 className="mt-4 text-3xl font-semibold text-[var(--text)]">
                {stat.value.toString().padStart(2, "0")}
              </h2>
            </div>
          );
        })}
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[var(--text)]">
            your collection
          </h2>

          <p className="mt-1 text-xs text-[var(--muted)]">
            all the stories you've collected along the way.
          </p>
        </div>

        {books.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {books.map((book) => (
              <BookCards
                key={book.id}
                book={book}
                onStatusChange={handleStatusChange}
                onProgressChange={handleProgressChange}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] px-6 text-center">
            <div className="rounded-2xl bg-[var(--soft)] p-4 text-[var(--softText)]">
              <BookOpen size={28} strokeWidth={1.5} />
            </div>

            <h3 className="mt-4 text-base font-semibold text-[var(--text)]">
              your bookshelf is waiting
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-6 text-[var(--muted)]">
              add your first book and start keeping track of your reading
              journey.
            </p>

            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="mt-5 flex items-center gap-2 rounded-lg bg-[var(--soft)] px-4 py-2 text-xs font-medium text-[var(--softText)] transition hover:bg-[var(--primary)] hover:text-white"
            >
              <Plus size={15} />
              add your first book
            </button>
          </div>
        )}
      </section>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-[var(--text)]">
                  add a new book
                </h2>

                <p className="mt-1 text-xs text-[var(--muted)]">
                  make some room on your bookshelf.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseForm}
                className="rounded-lg p-2 text-[var(--muted)] transition hover:bg-[var(--soft)] hover:text-[var(--text)]"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit(handleAddBook)} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[var(--text)]">
                  find a book
                </label>

                <div className="relative">
                  <Search
                    size={17}
                    className="absolute top-1/2 left-3 -translate-y-1/2 text-[var(--muted)]"
                  />

                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="search by book title..."
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-3 pr-10 pl-10 text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--primary)]"
                  />

                  {loading && (
                    <LoaderCircle
                      size={17}
                      className="absolute top-1/2 right-3 -translate-y-1/2 animate-spin text-[var(--primary)]"
                    />
                  )}
                </div>

                {suggestions.length > 0 && (
                  <div className="max-h-56 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-lg">
                    {suggestions.map((book) => (
                      <button
                        key={book.key}
                        type="button"
                        onClick={() => handleSelectBook(book)}
                        className="flex w-full items-center gap-3 border-b border-[var(--border)] p-3 text-left transition last:border-b-0 hover:bg-[var(--soft)]"
                      >
                        {book.cover_i ? (
                          <img
                            src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                            alt={book.title}
                            className="h-14 w-11 shrink-0 rounded-md object-cover"
                          />
                        ) : (
                          <div className="flex h-14 w-11 shrink-0 items-center justify-center rounded-md bg-[var(--soft)] text-[var(--softText)]">
                            <BookOpen size={20} />
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[var(--text)]">
                            {book.title || "untitled"}
                          </p>

                          <p className="mt-1 truncate text-xs text-[var(--muted)]">
                            {book.author_name?.[0] || "unknown author"}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {query.trim().length >= 2 &&
                  !loading &&
                  suggestions.length === 0 &&
                  !searchError && (
                    <p className="px-1 text-xs text-[var(--muted)]">
                      no suggestions found. you can enter the details manually.
                    </p>
                  )}

                {searchError && (
                  <p className="px-1 text-xs text-red-500">{searchError}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[var(--text)]">
                  book title
                </label>

                <input
                  {...register("title", {
                    required: "book title is required",
                    minLength: {
                      value: 2,
                      message: "title must contain at least 2 characters",
                    },
                  })}
                  placeholder="enter book title"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--primary)]"
                />

                {errors.title && (
                  <p className="text-xs text-red-500">{errors.title.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[var(--text)]">
                  author
                </label>

                <input
                  {...register("author", {
                    required: "author name is required",
                  })}
                  placeholder="enter author's name"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--primary)]"
                />

                {errors.author && (
                  <p className="text-xs text-red-500">
                    {errors.author.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[var(--text)]">
                  cover image url
                </label>

                <input
                  {...register("cover")}
                  placeholder="https://example.com/book-cover.jpg"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--primary)]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[var(--text)]">
                  reading status
                </label>

                <select
                  {...register("status")}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
                >
                  <option value="want to read">want to read</option>
                  <option value="currently reading">currently reading</option>
                  <option value="completed">completed</option>
                </select>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] py-3 text-sm font-medium text-white transition hover:bg-[var(--secondary)]"
              >
                <Plus size={16} />
                add to bookshelf
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Books;
