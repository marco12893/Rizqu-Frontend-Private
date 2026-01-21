import Link from "next/link";

export default function ArticleFooter() {
    const phoneNumber = process.env.NEXT_PUBLIC_COMPANY_PHONE_RAW;
    const whatsappUrl = `https://wa.me/${phoneNumber}`;
  return (
    <div className="mt-8">
      <h3>Contact Us :</h3>
      <Link
        className="transition-colors duration-1000 hover:text-accent-500 text-accent-400 uppercase"
        href="/"
      >
        {process.env.REACT_APP_COMPANY_NAME}
      </Link>
      <p>{process.env.NEXT_PUBLIC_COMPANY_ADDRESS}</p>
      <Link
        className="transition-colors duration-1000 hover:text-accent-500 text-accent-400"
        href={whatsappUrl}
      >
        {process.env.NEXT_PUBLIC_COMPANY_PHONE} {"(WA)"}
      </Link>
    </div>
  );
}
