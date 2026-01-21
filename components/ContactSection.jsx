import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { MapPinIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import FadeIn from 'components/atoms/fade-in';
import { Button } from '@/components/atoms/button';

export default function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [values, setValues] = useState({ 
    name: '', 
    email: '', 
    phone: '',
    subject: '', 
    message: '' 
  });
  // Support multiple requested samples via UI; we'll join them into a single subject on submit
  const [subjects, setSubjects] = useState(['']);
  const router = useRouter();

  // Restore drafts on mount (values + subjects)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const savedValues = window.localStorage.getItem('contact_form_draft');
      if (savedValues) {
        const parsed = JSON.parse(savedValues);
        setValues((prev) => ({ ...prev, ...parsed }));
      }
      const savedSubjects = window.localStorage.getItem('contact_subjects_draft');
      if (savedSubjects) {
        const parsedSubs = JSON.parse(savedSubjects);
        if (Array.isArray(parsedSubs) && parsedSubs.length) {
          setSubjects((prev) => (prev && prev.some((v) => v && v.trim()) ? prev : parsedSubs));
        }
      }
    } catch (_) {}
  }, []);

  // Debounced autosave drafts when values change
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const id = setTimeout(() => {
      try {
        window.localStorage.setItem('contact_form_draft', JSON.stringify(values));
      } catch (_) {}
    }, 300);
    return () => clearTimeout(id);
  }, [values]);

  // Debounced autosave when subjects change
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const id = setTimeout(() => {
      try {
        window.localStorage.setItem('contact_subjects_draft', JSON.stringify(subjects));
      } catch (_) {}
    }, 300);
    return () => clearTimeout(id);
  }, [subjects]);

  // Ensure last-second save on tab close or navigate away
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const saveNow = () => {
      try {
        window.localStorage.setItem('contact_form_draft', JSON.stringify(values));
        window.localStorage.setItem('contact_subjects_draft', JSON.stringify(subjects));
      } catch (_) {}
    };
    const onBeforeUnload = () => saveNow();
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') saveNow();
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [values, subjects]);

  // Prefill subjects from URL query, supports:
  // - /contact?subject=Product
  // - /contact?subjects=Prod1,Prod2
  useEffect(() => {
    const s = router?.query?.subject;
    const csv = router?.query?.subjects;
    // Parse CSV if provided
    if (typeof csv === 'string' && csv.trim()) {
      const parsed = csv.split(',').map((t) => t.trim()).filter(Boolean);
      if (parsed.length) {
        // Always reflect URL subjects when present (coming back from Products)
        setSubjects(parsed);
      }
    }
    // Fallback to single subject param
    if (typeof s === 'string' && s.trim()) {
      setSubjects((prev) => {
        if (!prev || prev.length === 0 || !prev[0] || !prev[0].trim()) return [s, ...prev.slice(1)];
        return prev;
      });
    }
    // We intentionally do not include values in deps to avoid overwriting user edits after initial set
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router?.query?.subject, router?.query?.subjects]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    
    try {
      // Join multiple subjects into one string for the backend
      const combinedSubject = subjects
        .map((t) => (typeof t === 'string' ? t.trim() : ''))
        .filter(Boolean)
        .join(', ');
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, subject: combinedSubject }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed');
      setStatus({ type: 'success', message: 'Thanks! We received your message.' });
      setValues({ name: '', email: '', phone: '', subject: '', message: '' });
      setSubjects(['']);
      // Clear drafts only after successful submit
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem('contact_form_draft');
        window.localStorage.removeItem('contact_subjects_draft');
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Sorry, something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-2">
          {/* Left Column - Contact Information */}
          <FadeIn className="space-y-6 sm:space-y-8" delay={60}>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-4">Reach Out to Us</h2>
            </div>

            {/* Address */}
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary-light rounded-full">
                <MapPinIcon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Surya Grain Indonesia</h3>
                <address className="not-italic text-gray-600 mt-1 space-y-0.5 text-sm">
                  <p>Jl. Industri KM.24 No.22, Sidorogo, Trosobo</p>
                  <p>Kec. Taman, Kabupaten Sidoarjo</p>
                  <p>Jawa Timur 61257, Indonesia</p>
                </address>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary-light rounded-full">
                <PhoneIcon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-gray-900 font-medium text-sm sm:text-base">(031) 8987175</p>
                <p className="text-gray-500 text-xs mt-0.5">We'll respond within 24 hours</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary-light rounded-full">
                <EnvelopeIcon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-gray-900 font-medium text-sm sm:text-base">info@suryagrain.com</p>
                <p className="text-gray-500 text-xs mt-0.5">We'll respond within 24 hours</p>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-2">
              <h3 className="font-semibold text-gray-900 text-base sm:text-lg mb-3">Connect With Us</h3>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-green-600 transition-colors">
                  <span className="sr-only">Facebook</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-green-600 transition-colors">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.743 3.708 12.446s.49-2.449 1.297-3.324c.875-.875 2.026-1.365 3.323-1.365s2.449.49 3.324 1.365c.875.875 1.365 2.027 1.365 3.324s-.49 2.449-1.365 3.324c-.875.875-2.027 1.365-3.324 1.365zm7.718-1.297c-.875.875-2.027 1.365-3.324 1.365s-2.449-.49-3.324-1.365c-.875-.875-1.365-2.027-1.365-3.324s.49-2.449 1.365-3.324c.875-.875 2.027-1.365 3.324-1.365s2.449.49 3.324 1.365c.875.875 1.365 2.027 1.365 3.324s-.49 2.449-1.365 3.324z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-green-600 transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.624 5.367 11.99 11.988 11.99s11.99-5.366 11.99-11.99C24.007 5.367 18.641.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.743 3.708 12.446s.49-2.449 1.297-3.324c.875-.875 2.026-1.365 3.323-1.365s2.449.49 3.324 1.365c.875.875 1.365 2.027 1.365 3.324s-.49 2.449-1.365 3.324c-.875.875-2.027 1.365-3.324 1.365zm7.718-1.297c-.875.875-2.027 1.365-3.324 1.365s-2.449-.49-3.324-1.365c-.875-.875-1.365-2.027-1.365-3.324s.49-2.449 1.365-3.324c.875-.875 2.027-1.365 3.324-1.365s2.449.49 3.324 1.365c.875.875 1.365 2.027 1.365 3.324s-.49 2.449-1.365 3.324z"/>
                  </svg>
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Right Column - Contact Form */}
          <FadeIn className="bg-white border border-gray-200 rounded-lg shadow-lg p-6 sm:p-8" delay={140}>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Send Us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={values.name}
                  onChange={(e) => setValues({ ...values, name: e.target.value })}
                  placeholder="Your Full Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors text-sm sm:text-base"
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email (optional)
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={values.email}
                  onChange={(e) => setValues({ ...values, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors text-sm sm:text-base"
                />
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={(e) => setValues({ ...values, phone: e.target.value })}
                  placeholder="************"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors text-sm sm:text-base"
                />
              </div>

              {/* Request Sample Fields (Multiple) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Request Sample
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      // Persist the latest values and navigate to Products, carrying current subjects
                      try {
                        if (typeof window !== 'undefined') {
                          window.localStorage.setItem('contact_form_draft', JSON.stringify(values));
                          window.localStorage.setItem('contact_subjects_draft', JSON.stringify(subjects));
                        }
                      } catch (_) {}
                      const csv = subjects
                        .map((t) => (typeof t === 'string' ? t.trim() : ''))
                        .filter(Boolean)
                        .join(',');
                      const href = csv ? `/products/products?subjects=${encodeURIComponent(csv)}` : '/products/products';
                      router.push(href);
                    }}
                    className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-800 font-medium cursor-pointer"
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded border border-green-600 text-white pb-0.5 bg-green-600">+</span>
                    Add
                  </button>
                </div>
                <div className="space-y-3">
                  {subjects.map((subj, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={subj}
                        onChange={(e) =>
                          setSubjects((arr) => arr.map((v, i) => (i === idx ? e.target.value : v)))
                        }
                        placeholder={idx === 0 ? 'Sample' : 'Another sample'}
                        className="flex-1 px-4 py-3 border border-gray-300 bg-gray-50 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors text-sm sm:text-base"
                      />
                      {subjects.length > 1 && (
                        <Button
                          type="button"
                          onClick={() => setSubjects((arr) => arr.filter((_, i) => i !== idx))}
                          className="h-10 w-10 p-0 flex items-center justify-center rounded-lg border border-gray-300 text-gray-500 hover:text-red-600 hover:border-red-400"
                          aria-label="Remove sample"
                          title="Remove"
                          plain
                        >
                          ×
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => setValues({ ...values, message: e.target.value })}
                  placeholder="Please describe your inquiry or feedback here..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-green-600 focus:border-green-500 transition-colors resize-none text-sm sm:text-base"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                color="green"
                className="w-full py-3 px-6 text-sm sm:text-base"
              >
                {loading ? 'Sending...' : 'Submit Message'}
              </Button>

              {/* Status Message */}
              {status && (
                <div className={`p-4 rounded-lg ${
                  status.type === 'success' 
                    ? 'bg-green-50 text-green-800 border border-green-200' 
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                  {status.message}
                </div>
              )}
            </form>
          </FadeIn>
        </div>
      </div>
      {/* Map Embed */}
      <FadeIn className="mx-auto max-w-6xl px-4 sm:px-6 mt-10 sm:mt-12" delay={220}>
        <h3 className="sr-only">Location Map</h3>
        <div className="w-full overflow-hidden rounded-xl border border-green-200 shadow-sm bg-green-50">
          <div className="relative h-0 pb-[56.25%]">{/* 16:9 ratio */}
            <iframe
              title="CV Surya Grain Indonesia - Location"
              className="absolute inset-0 w-full h-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allow="geolocation 'none'"
              src={
                'https://www.google.com/maps?hl=id&z=16&output=embed&q=' +
                encodeURIComponent(
                  'CV Surya Grain Indonesia, Jl. Industri KM.24 No.22, Sidorogo, Kec. Taman, Kabupaten Sidoarjo, Jawa Timur 61257'
                )
              }
              allowFullScreen
            />
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
