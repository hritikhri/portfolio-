"use client";

import { useTheme } from "@/contexts/ThemeContext";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const urlPath = usePathname();
  const { dark, toggleTheme } = useTheme();

  return (
    <>
      <nav className="Navbar">
        <div className="themeBtn" onClick={toggleTheme}>
          <div>{dark ? "☀" : "🌙"}</div>
        </div>
        <div className="navBtns">
          <Link href={"/"} className={urlPath === "/" ? "active":""} >
            <button>Home</button>
          </Link>
            <Link href={"/snippet"} className={urlPath==="/snippet"?"active":""}>
              <button>Snippet</button>
            </Link>
            <Link href={"/projects"} className={urlPath ==="/projects"?"active":""}>
              <button>Projects</button>
            </Link>
            <Link href={"/about"} className={urlPath ==="/about"?"active":""}>
              <button>About</button>
            </Link>
        </div>
      </nav>
    </>
  );
}
