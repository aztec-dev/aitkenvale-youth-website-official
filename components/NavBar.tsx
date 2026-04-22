import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="mt-4">
      <ul className="flex gap-6 text-xl justify-center">
        <Link className="" href="/">
          Home
        </Link>
        <Link href="/about">About</Link>
      </ul>
    </nav>
  );
}
