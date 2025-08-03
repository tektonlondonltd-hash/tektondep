
import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Tekton London | Luxury Renovations</title>
      </Head>

      <header>
        <h1>Tekton London</h1>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/projects">Projects</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <h2>High-End Property Transformations</h2>
        <a href="/contact">Get a Free Quote</a>
      </section>
    </>
  );
}
