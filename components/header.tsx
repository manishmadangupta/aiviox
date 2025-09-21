import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/logo.jpg" alt="aiviox Logo" width={40} height={40} className="rounded-md" />
          <span className="font-bold text-xl">aiviox</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <div className="relative group">
            <button className="flex items-center text-sm font-medium hover:text-primary transition-colors">
              Solutions
              <ChevronDown className="ml-1 h-4 w-4" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-background border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <Link href="/solutions/procurement" className="block px-4 py-2 text-sm hover:bg-accent">
                Procurement
              </Link>
              <Link href="/solutions/crm" className="block px-4 py-2 text-sm hover:bg-accent text-muted-foreground">
                CRM (Coming Soon)
              </Link>
              <Link
                href="/solutions/logistics"
                className="block px-4 py-2 text-sm hover:bg-accent text-muted-foreground"
              >
                Logistics (Coming Soon)
              </Link>
            </div>
          </div>
          <Link href="/pricing" className="text-sm font-medium hover:text-primary transition-colors">
            Pricing
          </Link>
          <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
            Contact
          </Link>
          <Button asChild>
            <Link href="/contact">Book Demo</Link>
          </Button>
        </nav>

        <Button variant="ghost" size="sm" className="md:hidden">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </Button>
      </div>
    </header>
  )
}
