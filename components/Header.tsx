"use client";

import Link from "next/link";
import { Home, LogIn, LogOut, Plus, UserRound } from "lucide-react";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useEffect, useState } from "react";
import AuthDialog from "./AuthDialog";

export default function Header() {
  const [user, setUser] = useState<User | null>(null);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  return (
    <>
      <header className="sticky top-0 z-[1000] border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex min-h-20 max-w-[1500px] items-center gap-3 px-4 py-3 sm:gap-6 sm:px-5">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 text-lg font-black sm:text-2xl"
          >
            <Home className="text-forest" size={24} />
            <span>mökkipaikka.fi</span>
          </Link>

          <nav className="hidden gap-7 md:flex">
            <Link href="/">Hae mökkiä</Link>
            <Link href="/hallinta">Hallintapaneeli</Link>
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            {user ? (
              <>
                <Link
                  href="/hallinta"
                  className="flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-semibold sm:border-0 sm:px-1 sm:text-base"
                >
                  <UserRound size={18} />
                  <span>Oma tili</span>
                </Link>

                <button
                  type="button"
                  aria-label="Kirjaudu ulos"
                  onClick={() => signOut(auth)}
                  className="rounded-xl border p-3"
                >
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setAuthOpen(true)}
                className="flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-semibold sm:border-0 sm:text-base"
              >
                <LogIn size={18} />
                <span>Kirjaudu</span>
              </button>
            )}

            <Link
              href="/hallinta"
              className="hidden items-center gap-2 rounded-xl bg-forest px-4 py-3 font-bold text-white sm:flex"
            >
              <Plus size={18} />
              Ilmoita mökkisi
            </Link>
          </div>
        </div>
      </header>

      <AuthDialog open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
