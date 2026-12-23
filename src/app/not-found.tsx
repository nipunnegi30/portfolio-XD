import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="page wrap" style={{ minHeight: "80svh" }}>
      <h1 className="display">Wrong turn</h1>
      <p className="lead" style={{ margin: "40px 0 24px" }}>There is no page at this address. It may have moved, or the link has a typo.</p>
      <Link className="btn btn-solid" href="/projects">See projects</Link>
    </main>
  );
}
