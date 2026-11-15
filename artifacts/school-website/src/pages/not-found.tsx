import { Link } from "wouter";
export default function NotFound() {
  return (
    <section className="section container-wide not-found">
      <p className="eyebrow">404 ? Page not found</p>
      <h1 className="display">Let's find your way.</h1>
      <p>
        This page may have moved. Explore the school or choose a learning stage
        from the navigation.
      </p>
      <Link className="button button-dark" href="/">
        Return home
      </Link>
      <Link className="underlined-link" href="/contact">
        Visit & Contact
      </Link>
    </section>
  );
}
