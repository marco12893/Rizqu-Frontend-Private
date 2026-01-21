import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" className="scroll-smooth">
      <Head>
        <link rel="icon" href="/surya-grain.jpg/surya-grain-indonesia.png" type="image/png" />
        <link rel="shortcut icon" href="/surya-grain.jpg/surya-grain-indonesia.png" type="image/png" />
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#000000" />
      </Head>
      <body className="bg-white text-gray-900 antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
