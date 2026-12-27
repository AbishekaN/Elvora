"use client";

import { usePathname } from "next/navigation";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";

export default function AppChrome() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      {isHome ? <AnnouncementBar /> : null}
      <Navbar />
    </>
  );
}
