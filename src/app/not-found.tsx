import type { Metadata } from "next";
import Link from "next/link";
import { Letters } from "@/components/motion/Letters";
import { Mascot } from "@/components/stickers/Mascot";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <main id="main" className="page wrap" style={{ minHeight: "80svh" }}>
      <h1 className="display"><Letters text="Wrong turn" now /></h1>
      <p className="lead" style={{ margin: "40px 0 24px" }}>There is no page at this address. It may have moved, or the link has a typo.</p>
      <Link className="btn btn-solid" href="/projects">See projects</Link>
      <div style={{ width: 200, marginTop: 56 }}><Mascot /></div>
    </main>
  );
}
