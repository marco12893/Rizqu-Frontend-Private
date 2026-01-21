import { useState, useEffect } from 'react';

export default function ContactForm({ onSuccess, onError }) {
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({ name: '', email: '', phone: '', message: '' });

  // Restore draft on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = window.localStorage.getItem('contact_form_draft');
      if (saved) {
        const parsed = JSON.parse(saved);
        setValues((prev) => ({ ...prev, ...parsed }));
      }
    } catch (_) {}
  }, []);

  // Autosave draft on change
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem('contact_form_draft', JSON.stringify(values));
    } catch (_) {}
  }, [values]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed');
      onSuccess?.(data);
      // Clear saved draft only after successful submit
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem('contact_form_draft');
      }
      setValues({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      onError?.(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">Name</label>
        <input
          required
          type="text"
          value={values.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">Email</label>
        <input
          required
          type="email"
          value={values.email}
          onChange={(e) => setValues({ ...values, email: e.target.value })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">Phone (optional)</label>
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={(e) => setValues({ ...values, phone: e.target.value })}
          placeholder="e.g. +62 812-3456-7890"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">Message</label>
        <textarea
          required
          rows={5}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center rounded-md bg-[#6AA84F] px-4 py-2 text-sm font-medium text-white hover:bg-[#5e9747] focus:outline-none focus:ring-2 focus:ring-[#6AA84F] disabled:opacity-50"
      >
        {loading ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}
