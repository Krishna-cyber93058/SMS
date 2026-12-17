import React, { useState } from 'react';
import { BookMarked, BookOpen, CheckCircle2, Plus, RotateCcw, Search } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN } from '../../utils/formatters';

export default function LibrarianPortal() {
  const { data, addLibraryBook, issueLibraryBook, returnLibraryBook } = useSchool();
  const [search, setSearch] = useState('');
  const [issueBookId, setIssueBookId] = useState(data.libraryBooks?.[0]?.id || '');
  const [issueStudentId, setIssueStudentId] = useState(data.students?.[0]?.id || '');

  const [bookForm, setBookForm] = useState({
    accessionNo: '',
    isbn: '',
    title: '',
    author: '',
    category: 'Science',
    rack: 'Rack A-1',
    totalCopies: 5,
  });

  const handleAddBook = (e) => {
    e.preventDefault();
    if (!bookForm.title.trim()) return;
    addLibraryBook(bookForm);
    setBookForm({
      accessionNo: '',
      isbn: '',
      title: '',
      author: '',
      category: 'Science',
      rack: 'Rack A-1',
      totalCopies: 5,
    });
  };

  const handleIssue = (e) => {
    e.preventDefault();
    issueLibraryBook(issueBookId, issueStudentId);
  };

  const filteredBooks = (data.libraryBooks || []).filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.accessionNo.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          School Library Portal (Pustakalayadhyaksh)
        </h1>
        <p className="text-sm text-slate-500">
          Book Accession Catalog, Student Book Issue / Return Counter & Overdue Fines (visible to Parents)
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Catalog Titles</p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">{(data.libraryBooks || []).length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Currently Issued</p>
          <p className="mt-2 text-2xl font-extrabold text-orange-600">
            {(data.libraryIssues || []).filter((i) => i.status !== 'Returned').length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Overdue Books</p>
          <p className="mt-2 text-2xl font-extrabold text-rose-700">
            {(data.libraryIssues || []).filter((i) => i.status === 'Overdue').length}
          </p>
        </div>
      </div>

      {/* Issue Desk + Add Book */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form onSubmit={handleIssue} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <BookMarked className="h-5 w-5 text-orange-600" /> Issue Book to Student
          </h3>
          <div className="text-xs">
            <label className="font-semibold text-slate-700">Select Book (Available Copies)</label>
            <select
              value={issueBookId}
              onChange={(e) => setIssueBookId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            >
              {(data.libraryBooks || []).map((b) => (
                <option key={b.id} value={b.id} disabled={b.availableCopies <= 0}>
                  {b.title} ({b.availableCopies}/{b.totalCopies} avail)
                </option>
              ))}
            </select>
          </div>
          <div className="text-xs">
            <label className="font-semibold text-slate-700">Select Student (SR No)</label>
            <select
              value={issueStudentId}
              onChange={(e) => setIssueStudentId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            >
              {data.students.filter((s) => s.status === 'Active').map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.className}-{s.section}) • {s.srNo}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-orange-700"
          >
            Issue Book (14 Days Return Period)
          </button>
        </form>

        <form onSubmit={handleAddBook} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Plus className="h-5 w-5 text-slate-800" /> Add Book to Accession Catalog
          </h3>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <input
              required
              placeholder="Accession No (e.g. ACC-1300)"
              value={bookForm.accessionNo}
              onChange={(e) => setBookForm({ ...bookForm, accessionNo: e.target.value })}
              className="rounded-xl border border-slate-200 px-3 py-2"
            />
            <input
              placeholder="ISBN"
              value={bookForm.isbn}
              onChange={(e) => setBookForm({ ...bookForm, isbn: e.target.value })}
              className="rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
          <input
            required
            placeholder="Book Title *"
            value={bookForm.title}
            onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
          />
          <div className="grid grid-cols-3 gap-3 text-xs">
            <input
              placeholder="Author"
              value={bookForm.author}
              onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
              className="rounded-xl border border-slate-200 px-3 py-2"
            />
            <input
              placeholder="Rack (e.g. B-2)"
              value={bookForm.rack}
              onChange={(e) => setBookForm({ ...bookForm, rack: e.target.value })}
              className="rounded-xl border border-slate-200 px-3 py-2"
            />
            <input
              type="number"
              min="1"
              value={bookForm.totalCopies}
              onChange={(e) => setBookForm({ ...bookForm, totalCopies: e.target.value })}
              className="rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white"
          >
            Add Book to Catalog
          </button>
        </form>
      </div>

      {/* Issue / Return Register */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 text-base font-bold text-slate-900">Issued & Overdue Books Desk</h3>
        <div className="space-y-2.5">
          {(data.libraryIssues || []).map((rec) => {
            const book = (data.libraryBooks || []).find((b) => b.id === rec.bookId);
            return (
              <div key={rec.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                <div>
                  <p className="font-bold text-slate-900">{book?.title || rec.bookId}</p>
                  <p className="text-slate-600">
                    Borrower: <strong>{rec.borrowerName}</strong> • Issued: {formatDateIN(rec.issueDate)} • Due:{' '}
                    {formatDateIN(rec.dueDate)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-bold ${
                      rec.status === 'Returned'
                        ? 'bg-emerald-100 text-emerald-800'
                        : rec.status === 'Overdue'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {rec.status} {rec.fineAmount > 0 ? `(Fine ₹${rec.fineAmount})` : ''}
                  </span>
                  {rec.status !== 'Returned' && (
                    <button
                      onClick={() => returnLibraryBook(rec.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Return Book
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Catalog */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <BookOpen className="h-5 w-5 text-blue-600" /> Library Book Catalog
          </h3>
          <div className="flex items-center rounded-xl border border-slate-200 px-3 py-1.5 text-xs">
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, accession, author..."
              className="ml-2 focus:outline-none"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Accession No</th>
                <th className="px-4 py-2.5">Title & Author</th>
                <th className="px-4 py-2.5">Rack</th>
                <th className="px-4 py-2.5 text-center">Available / Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBooks.map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-2.5 font-mono font-bold">{b.accessionNo}</td>
                  <td className="px-4 py-2.5">
                    <p className="font-bold text-slate-900">{b.title}</p>
                    <p className="text-slate-500">{b.author} • {b.category}</p>
                  </td>
                  <td className="px-4 py-2.5">{b.rack}</td>
                  <td className="px-4 py-2.5 text-center font-bold">
                    <span className={b.availableCopies > 0 ? 'text-emerald-700' : 'text-red-700'}>
                      {b.availableCopies}
                    </span>{' '}
                    / {b.totalCopies}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
