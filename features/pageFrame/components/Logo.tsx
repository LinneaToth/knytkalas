"use client";
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/graphics/logo.svg";

export default function Logo() {
  return (
    <Link
      href="/"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="font-bagel flex cursor-pointer items-center gap-3 text-3xl tracking-wide"
    >
      <Image
        src={logo}
        alt=""
        className="object-contain"
        width={30}
        height={30}
      />
      <span className="text-secondary font-bagel relative z-10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 -z-10 select-none [-webkit-text-stroke:4px_white]"
        >
          Knytkalas
        </span>
        Knytkalas
      </span>
    </Link>
  );
}
