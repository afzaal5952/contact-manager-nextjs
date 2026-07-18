import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function Navbar() {
  const session = true;
  

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          Contact Manager
        </Link>

        <div className="flex items-center space-x-4">
          {session ? (
            <>
              <Link href="/contact" className="hover:text-gray-200">
                Contacts
              </Link>

              {<LogoutButton />}

            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-gray-200">
                Login
              </Link>

              <Link href="/register" className="hover:text-gray-200">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}