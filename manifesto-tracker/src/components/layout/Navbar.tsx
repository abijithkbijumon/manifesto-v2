import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="relative z-50 w-full pt-6 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <span className="font-bold text-xl tracking-tight text-foreground">UDF Sarkar Promises</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground pb-1 border-b-2 border-transparent">
              Home
            </Link>
            <Link href="/promises" className="text-sm font-bold text-primary border-b-2 border-primary pb-1">
              All Promises
            </Link>
            <Link href="/#major-agendas" className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground pb-1 border-b-2 border-transparent">
              Main Agenda
            </Link>
            <Link href="/faq" className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground pb-1 border-b-2 border-transparent">
              FAQ
            </Link>
          </div>
          
          <div className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
