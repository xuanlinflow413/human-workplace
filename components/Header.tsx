"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import { Coins, LogIn, LogOut, ChevronDown, CreditCard } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useAnalytics } from "@/lib/analytics";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const { user, getLoginUrl, logout, isPro, creditsBalance } = useAuth();
  const { trackLoginClicked, trackBuyCreditsClicked } = useAnalytics();

  // Close user menu when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      setMobileOpen(false);
      setUserMenuOpen(false);
    });
  }, [pathname]);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const handleLogout = useCallback(() => {
    logout();
    setUserMenuOpen(false);
  }, [logout]);

  return (
    <header className="editorial-header">
      <div className="editorial-shell editorial-header-row">
        <Link href="/" className="editorial-brand">
          <span className="editorial-seal" aria-hidden="true" />
          <span>KindReply</span>
        </Link>

        <nav className="editorial-nav" aria-label="Primary navigation">
          <Link href="/tools/email-reply-generator/">
            Reply Generator
          </Link>
          <Link href="/tools/customer-service-reply-generator/">
            Customer Support
          </Link>
          <Link href="/type-and-release/">
            Type &amp; Release
          </Link>
          <Link href="/pricing/">
            Pricing
          </Link>
          <Link href="/workplace/">
            Workplace
          </Link>
        </nav>

        {/* Auth Section */}
        <div className="editorial-head-actions">
          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="editorial-account"
                aria-expanded={userMenuOpen}
              >
                {isPro && (
                  <span className="editorial-chip editorial-chip-pro" aria-label="KindReply Pro">
                    <span className="editorial-pro-mobile">PRO</span>
                    <span className="editorial-pro-desktop">👑 PRO</span>
                  </span>
                )}
                <span className="editorial-account-email">{user.email}</span>
                {isPro && creditsBalance !== null && (
                  <span className="editorial-chip editorial-chip-credits" role="meter" aria-valuemin={0} aria-valuemax={300} aria-valuenow={creditsBalance}>
                    <span>👑 PRO · {creditsBalance} Credits</span>
                  </span>
                )}
                {!isPro && creditsBalance !== null && (
                  <span className="editorial-chip editorial-chip-credits" role="meter" aria-valuemin={0} aria-valuemax={10} aria-valuenow={creditsBalance}>
                    <Coins className="h-3 w-3" />
                    {creditsBalance}
                  </span>
                )}
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              </button>

              {userMenuOpen && (
                <div className="editorial-account-menu">
                  <div className="px-4 py-2 border-b border-border">
                    <p className="text-sm font-medium text-foreground truncate">{user.email}</p>
                    {isPro && creditsBalance !== null && (
                      <p className="text-xs text-amber-700 mt-0.5 font-medium">
                        👑 PRO · {creditsBalance} Credits
                      </p>
                    )}
                    {!isPro && creditsBalance !== null && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {creditsBalance} credits remaining
                      </p>
                    )}
                  </div>
                  <Link
                    href="/pricing/"
                    onClick={() => {
                      trackBuyCreditsClicked("header_user_menu");
                      setUserMenuOpen(false);
                    }}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                  >
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    Buy Reply Pack
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-700 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => {
                trackLoginClicked("header");
                window.location.href = getLoginUrl();
              }}
              className="editorial-signin"
            >
              <LogIn className="h-3 w-3" />
              Sign in
            </button>
          )}
        </div>

        <button
          className="editorial-menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-controls="mobile-navigation"
          aria-expanded={mobileOpen}
        >
          Menu
        </button>
      </div>

      <nav id="mobile-navigation" className={`editorial-drawer${mobileOpen ? " is-open" : ""}`} aria-label="Mobile navigation" hidden={!mobileOpen}>
        <div className="editorial-shell editorial-drawer-inner">
          <Link
            href="/tools/email-reply-generator/"
            onClick={() => setMobileOpen(false)}
          >
            Reply Generator
          </Link>
          <Link
            href="/tools/customer-service-reply-generator/"
            onClick={() => setMobileOpen(false)}
          >
            Customer Support
          </Link>
          <Link
            href="/type-and-release/"
            onClick={() => setMobileOpen(false)}
          >
            Type &amp; Release
          </Link>
          <Link
            href="/pricing/"
            onClick={() => setMobileOpen(false)}
          >
            Pricing
          </Link>
          <Link
            href="/workplace/"
            onClick={() => setMobileOpen(false)}
          >
            Workplace
          </Link>
          <Link
            href="/salary-negotiation-generator/"
            onClick={() => setMobileOpen(false)}
          >
            Salary Negotiation
          </Link>
          <Link
            href="/about/"
            onClick={() => setMobileOpen(false)}
          >
            About
          </Link>
          {!user && (
            <button
              type="button"
              className="editorial-drawer-auth"
              onClick={() => {
                trackLoginClicked("header_mobile");
                window.location.href = getLoginUrl();
              }}
            >
              Sign in
            </button>
          )}
          {user && (
            <>
              <div className="border-t border-border pt-3">
                <p className="text-sm font-medium text-foreground">{user.email}</p>
                {creditsBalance !== null && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {creditsBalance} credits
                  </p>
                )}
                <Link
                  href="/pricing/"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 flex items-center gap-2 text-sm text-foreground hover:text-foreground/80"
                >
                  <CreditCard className="h-4 w-4" />
                  Buy Reply Pack
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileOpen(false);
                  }}
                  className="mt-2 flex items-center gap-2 text-sm text-red-700"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
