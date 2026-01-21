import clsx from "clsx";
import Image from "next/image";

export default function PageHeader({
  title,
  subtitle,
  children,
  image = "",
  darken = "",
  hide = true,
}) {
  return (
    <section
      className={clsx(
        "relative isolate overflow-hidden bg-primary-light px-6 lg:px-8",
        hide ? "h-0" : "h-72"
      )}
    >
      {!hide && (
        <>
          <div className="absolute inset-0 -z-10">
            <Image
              alt=""
              src={image}
              className="h-full w-full object-cover blur-[2px]"
              fill
              sizes="100vw"
              priority
            />
          </div>
          <div
            className={"absolute inset-0 -z-10 " + (darken ? darken : "")}
            aria-hidden="true"
          />
        </>
      )}

      <div
        className={clsx(
          "mx-auto max-w-2xl text-center",
          hide ? "opacity-0" : "opacity-100 flex items-center justify-center h-full"
        )}
      >
        <h1 className="flex flex-col gap-2 text-white">
          <span className="text-lg uppercase">{subtitle}</span>
          <span className="font-serif text-3xl font-semibold tracking-wider sm:text-4xl">
            {title}
          </span>
        </h1>
        {/* {children && children} */}
      </div>
    </section>
  );
}
