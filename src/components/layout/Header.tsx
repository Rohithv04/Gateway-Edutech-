'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { mainNavItems } from '@/data/siteData';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Phone,
  Globe,
  School,
  FileCheck,
  Compass,
} from 'lucide-react';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change and restore body scroll
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
    document.body.style.overflow = 'unset';
  }, [pathname]);

  // Click outside listener for dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu is open, restore when closed
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Escape key closes menus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  const getSubItemIcon = (href: string) => {
    if (href.includes('study-abroad')) return <Globe className="w-5 h-5 text-gateway-sky" />;
    if (href.includes('nus-scale')) return <School className="w-5 h-5 text-gateway-navy" />;
    if (href.includes('study-services')) return <FileCheck className="w-5 h-5 text-institutional-blue" />;
    return <Compass className="w-5 h-5 text-gateway-sky" />;
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-soft-border/80'
          : 'bg-white border-b border-soft-border/60'
      }`}
    >
      {/* Top Advisory Bar */}
      <div className="bg-deep-navy text-white text-[11px] sm:text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-gateway-sky animate-pulse" />
            <span className="font-medium text-cool-blue-grey">
              Singapore-based International Education Guidance
            </span>
          </div>
          <div className="flex items-center gap-4 text-cool-blue-grey">
            <a
              href="tel:+6590216575"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-gateway-sky" />
              <span className="font-semibold text-white">(+65) 9021 6575</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Clean Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center space-x-1 xl:space-x-2"
          >
            {mainNavItems.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              const isAnchor = item.href.includes('#');
              const baseHref = item.href.split('#')[0];
              
              const isChildActive = hasChildren && item.children?.some((c) => pathname === c.href);
              const isActive = isAnchor
                ? pathname === baseHref && pathname !== '/'
                : pathname === item.href || isChildActive;

              if (hasChildren) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    {/* Unified Group for Direct Navigation & Dropdown Trigger */}
                    <div
                      className={`inline-flex items-center rounded-lg transition-colors ${
                        isActive
                          ? 'bg-pale-blue text-gateway-navy'
                          : 'hover:bg-off-white text-primary-text'
                      }`}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        className="px-3 py-2 text-sm font-heading font-bold hover:text-gateway-navy transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-gateway-navy rounded-l-lg"
                        aria-current={pathname === item.href ? 'page' : undefined}
                      >
                        {item.label}
                      </Link>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setDropdownOpen(!dropdownOpen);
                        }}
                        className="px-1.5 py-2 text-cool-blue-grey hover:text-gateway-navy transition-colors rounded-r-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gateway-navy"
                        aria-label={`Toggle ${item.label} dropdown menu`}
                        aria-expanded={dropdownOpen}
                        aria-haspopup="true"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            dropdownOpen ? 'rotate-180 text-gateway-navy' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {/* Dropdown Menu with Hover Safety Bridge */}
                    {dropdownOpen && (
                      <div
                        className="absolute top-full left-0 w-80 pt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="rounded-2xl bg-white border border-soft-border p-3 shadow-xl space-y-1">
                          
                          {/* Overview Link to Hub Page */}
                          <Link
                            href={item.href}
                            onClick={() => setDropdownOpen(false)}
                            className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-heading font-extrabold uppercase tracking-wider transition-colors border-b border-soft-border/60 pb-2 mb-1 ${
                              pathname === item.href
                                ? 'bg-pale-blue text-gateway-navy'
                                : 'text-institutional-blue hover:bg-pale-blue/60'
                            }`}
                          >
                            <span>Student Programmes Hub</span>
                            <ChevronRight className="w-3.5 h-3.5 text-gateway-sky" />
                          </Link>

                          {/* Submenu Links */}
                          {item.children?.map((child) => {
                            const isSubActive = pathname === child.href;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setDropdownOpen(false)}
                                className={`flex items-start gap-3 p-2.5 rounded-xl transition-all ${
                                  isSubActive
                                    ? 'bg-pale-blue text-gateway-navy'
                                    : 'hover:bg-off-white text-deep-navy'
                                }`}
                              >
                                <div className="w-9 h-9 rounded-lg bg-pale-blue/80 flex items-center justify-center flex-shrink-0 mt-0.5">
                                  {getSubItemIcon(child.href)}
                                </div>
                                <div>
                                  <span className="block text-sm font-heading font-bold text-deep-navy leading-tight">
                                    {child.label}
                                  </span>
                                  {child.description && (
                                    <span className="block text-[11px] text-muted-text leading-snug mt-0.5">
                                      {child.description}
                                    </span>
                                  )}
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 text-sm font-heading font-bold rounded-lg transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-gateway-navy bg-pale-blue'
                      : 'text-primary-text hover:text-gateway-navy hover:bg-off-white'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              href="/contact-us#student-enquiry"
              variant="primary"
              size="sm"
              className="px-5 py-2.5 text-sm whitespace-nowrap shadow-xs"
            >
              Book a Consultation
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Button
              href="/contact-us#student-enquiry"
              variant="primary"
              size="sm"
              className="text-xs px-3.5 py-2"
            >
              Consultation
            </Button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-deep-navy hover:bg-pale-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-gateway-navy"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu-drawer"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Accessible Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="fixed inset-0 top-[113px] z-50 lg:hidden"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-deep-navy/40 backdrop-blur-xs transition-opacity"
            onClick={() => {
              setMobileMenuOpen(false);
              document.body.style.overflow = 'unset';
            }}
            aria-hidden="true"
          />

          {/* Drawer Content */}
          <div className="relative bg-white border-b border-soft-border max-h-[calc(100vh-113px)] overflow-y-auto px-6 py-6 shadow-xl">
            <nav aria-label="Mobile Navigation" className="space-y-1.5">
              {mainNavItems.map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                const isAnchor = item.href.includes('#');
                const baseHref = item.href.split('#')[0];
                const isChildActive = hasChildren && item.children?.some((c) => pathname === c.href);
                const isActive = isAnchor
                  ? pathname === baseHref && pathname !== '/'
                  : pathname === item.href || isChildActive;

                if (hasChildren) {
                  return (
                    <div key={item.href} className="space-y-1 pt-1">
                      <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-off-white border border-soft-border/60">
                        <Link
                          href={item.href}
                          onClick={() => {
                            setMobileMenuOpen(false);
                            document.body.style.overflow = 'unset';
                          }}
                          className="font-heading font-bold text-base text-deep-navy"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileProgramsOpen(!mobileProgramsOpen)}
                          className="p-1 text-gateway-navy"
                          aria-label="Toggle student programmes sub-items"
                        >
                          <ChevronDown
                            className={`w-5 h-5 transition-transform ${
                              mobileProgramsOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {mobileProgramsOpen && (
                        <div className="pl-4 pr-1 py-1 space-y-1 border-l-2 border-pale-blue ml-4">
                          {/* Link to hub */}
                          <Link
                            href={item.href}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              document.body.style.overflow = 'unset';
                            }}
                            className={`flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider transition-colors ${
                              pathname === item.href
                                ? 'bg-pale-blue text-gateway-navy'
                                : 'text-institutional-blue hover:bg-off-white'
                            }`}
                          >
                            <span>Student Programmes Hub</span>
                            <ChevronRight className="w-3.5 h-3.5 text-gateway-sky" />
                          </Link>

                          {item.children?.map((child) => {
                            const isSubActive = pathname === child.href;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => {
                                  setMobileMenuOpen(false);
                                  document.body.style.overflow = 'unset';
                                }}
                                className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-heading font-semibold transition-colors ${
                                  isSubActive
                                    ? 'bg-pale-blue text-gateway-navy'
                                    : 'text-muted-text hover:bg-off-white hover:text-deep-navy'
                                }`}
                              >
                                <span>{child.label}</span>
                                <ChevronRight className="w-3.5 h-3.5 text-cool-blue-grey" />
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      document.body.style.overflow = 'unset';
                    }}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl font-heading font-bold text-base transition-colors ${
                      isActive
                        ? 'bg-pale-blue text-gateway-navy'
                        : 'text-deep-navy hover:bg-off-white'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span>{item.label}</span>
                    <ChevronRight
                      className={`w-4 h-4 ${
                        isActive ? 'text-gateway-navy' : 'text-cool-blue-grey'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 pt-6 border-t border-soft-border space-y-3">
              <Button
                href="/contact-us#student-enquiry"
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  document.body.style.overflow = 'unset';
                }}
              >
                Book a Student Consultation
              </Button>
              <Button
                href="/contact-us#partner-enquiry"
                variant="secondary"
                size="md"
                className="w-full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  document.body.style.overflow = 'unset';
                }}
              >
                Agent / Partner Enquiry
              </Button>
            </div>

            <div className="mt-6 pt-4 border-t border-soft-border/60 text-xs text-muted-text space-y-1">
              <p className="font-semibold text-deep-navy">Gateway Edutech SEA</p>
              <p>Singapore-based International Education Consultancy</p>
              <p className="text-institutional-blue font-bold">Tel: (+65) 9021 6575</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
