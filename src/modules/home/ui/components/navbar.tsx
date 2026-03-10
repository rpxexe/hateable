"use client"
import { Button } from "@/components/ui/button"
import { UserControl } from "@/components/user-control"
import { useScroll } from "@/hooks/use-scroll"
import { cn } from "@/lib/utils"
import { SignInButton, SignUpButton, Show } from "@clerk/nextjs"
import Image from "next/image"
import Link from "next/link"

export const Navbar = () => {
    const isScrolled=useScroll()
  return (
      <nav className={cn("p-4 bg-transparent fixed z-50 top-0 right-0 left-0 transition-all duration-200 border-b border-transparent",
          isScrolled && "bg-background border-border"
          
      )}>
          <div className="max-w-5xl mx-auto flex justify-between items-center w-full">
              <Link
                  href="/"
                  className="flex items-center gap-2"
              >
                  <Image
                      src="/logo.svg"
                      alt="Hateable"
                      width={24}
                      height={24}

                  />
                  <span className="font-semibold text-lg">Hateable</span>
              </Link>
                  <Show when="signed-out">
              <div className="flex gap-2">
                      <SignUpButton>
                          <Button variant="outline" size="sm">
                              Sign up
                          </Button>
                      </SignUpButton>
                      <SignInButton>
                          <Button size="sm">
                              Sign in
                          </Button>
                      </SignInButton>
                </div>
              </Show>
              <Show when="signed-in">
                 <UserControl showName/>
              </Show>
          </div>
   </nav>
  )
}