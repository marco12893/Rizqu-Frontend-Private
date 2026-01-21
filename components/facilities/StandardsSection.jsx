import FadeIn from 'components/atoms/fade-in';

function LogoPlaceholder({ label }) {
  return (
    <div className="flex h-16 sm:h-20 items-center justify-center rounded-lg border border-dashed border-gray-300 text-xs sm:text-sm text-gray-500">
      {label}
    </div>
  );
}

export default function StandardsSection() {
  return (
    <section className="bg-white">
      <FadeIn className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-14">
        <h2 className="text-center text-lg sm:text-xl font-semibold text-gray-900">Trusted by Global Standards</h2>
        <div className="mt-6 sm:mt-8 grid grid-cols-2 items-center gap-6 sm:gap-8 sm:grid-cols-4">
          <LogoPlaceholder label="ISO 22000" />
          <LogoPlaceholder label="HACCP" />
          <LogoPlaceholder label="GMP" />
          <LogoPlaceholder label="Halal" />
        </div>
      </FadeIn>
    </section>
  );
}
