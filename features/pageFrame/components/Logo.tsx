"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import logo from "@/public/graphics/logo.svg";
import logoOutline from "@/public/graphics/logo_outline.svg";

export default function Logo({ outline = false }: { outline?: boolean }) {
  const router = useRouter();

  const goTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    router.push("/");
  };

  return (
    <div
      className="font-bagel flex cursor-pointer items-center gap-3 text-3xl tracking-wide"
      onClick={goTop}
    >
      <Image
        src={outline ? logoOutline : logo}
        alt="Site Logo"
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
    </div>
  );
}
