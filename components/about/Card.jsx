export default function Card({ icon, title, text, className = '' }) {
  return (
    <div className={`h-full rounded-xl bg-white p-5 shadow-md transition-all duration-300 hover:shadow-lg sm:rounded-2xl sm:p-6 lg:p-7 ${className}`}>
      <div className="mb-4 flex justify-center sm:mb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary sm:h-14 sm:w-14 sm:rounded-2xl">
          {icon}
        </div>
      </div>
      <h3 className="mb-3 text-center text-lg font-bold text-gray-900 sm:mb-4 sm:text-xl">{title}</h3>
      <div className="text-sm text-gray-600 sm:text-base">{text}</div>
    </div>
  );
}
