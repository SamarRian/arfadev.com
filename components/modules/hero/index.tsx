"use client";

import { Button } from "@/components/ui/button";
import { MessageCircleMore } from "lucide-react";
import Link from "next/link";
import BtnCTA from "../../BtnCTA";

export default function LandingHero() {
  return (
    <section className="bg-[linear-gradient(131deg,_rgba(255,255,255,1)_2%,_rgba(249,230,240,1)_11%,_rgba(249,168,212,1)_36%,_rgba(254,215,170,1)_66%,_rgba(255,255,255,1)_96%)] z-10 h-screen flex items-center justify-center">
      <div className="flex items-center md:flex-col flex-row gap-4 w-full mx-auto">
        <div className="mx-auto max-w-4xl px-4 md:px-6 text-left mt-8 flex flex-col items-center gap-y-12 justify-center self-center">
          <h1
            className={
              "text-3xl sm:text-5xl md:text-7xl font-serif text-center leading-normal capitalize font-light text-muted-foreground"
            }
          >
            Need help with
            <br />
            <u className="text-accent dark:text-primary">Software Solutions?</u>
          </h1>
          <div className="flex flex-col gap-y-8 items-center">
            <p className="w-full max-w-md text-xs sm:text-base font-sans whitespace-normal leading-relaxed! text-center text-muted-foreground">
              We&apos;re an agency based in{" "}
              <u className="text-accent dark:text-primary">North America</u>{" "}
              that offer various software solutions including App Development,
              Server Management, and Website Development.
            </p>
            <div className="flex gap-x-4">
              <BtnCTA>Hire us now!</BtnCTA>
              <Button asChild variant={"outline"}>
                <Link href={"https://wa.link/6l8yk3"}>
                  <MessageCircleMore /> Chat Now!
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
