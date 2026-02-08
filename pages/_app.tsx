import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TelegramButton } from '../components/TelegramButton';
import '../styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="min-h-screen bg-black">
        <Header />
        <main className="pt-20">
          <Component {...pageProps} />
        </main>
        <Footer />
        <TelegramButton />
      </div>
    </>
  );
}
