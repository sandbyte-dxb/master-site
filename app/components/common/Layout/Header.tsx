"use client";

import { useState, useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, type MotionStyle, type Variants } from "framer-motion";
import { headerData } from "@/public/data/data";
import CustomButton from "@/app/components/common/CustomButton";
import { ChevronDown, Mail, Phone } from 'lucide-react';
import { contactData } from "@/app/components/common/data";
import { useLenis } from "@/app/components/common/Layout/LenisProvider";
import { usePathname } from "next/navigation";
import Breadcrumb, { type Crumb } from "@/app/components/common/Breadcrumb";
import { CompanyDropdown, Collapse, MobileMenuSection, PartnersPanel, ProductsPanel, SolutionsPanel, type MenuKey, type OpenMenu } from "@/app/components/common/Layout/menu/MenuPanels";
import HeaderSearch from "@/app/components/common/Layout/menu/HeaderSearch";

// Breadcrumb from the URL: Home, then one crumb per path segment ("-" shown as a space).
// Each crumb links to the path up to that segment; the last one is the current page (no link). None on the home page.
function crumbsFor(pathname: string): Crumb[] | null {
  const parts = pathname.split("/").filter(Boolean);
  if (!parts.length) return null;
  return [
    { label: "Home", href: "/" },
    ...parts.map((part, i) => ({
      label: decodeURIComponent(part).replace(/-/g, " "),
      href: i < parts.length - 1 ? `/${parts.slice(0, i + 1).join("/")}` : undefined,
    })),
  ];
}
// capsule spacing values, in px — { top-margin, side-margin } per state
const SPACING = {
  top: { mobile: { mt: 24, mx: 16 }, desktop: { mt: 42, mx: 32 } },   // "mt-6 mx-4" / desktop: 10px gap + the 32px phone and email tab above the bar, "lg:mx-8"
  scrolled: { mobile: { mt: 16, mx: 24 }, desktop: { mt: 16, mx: 48 } }, // "mt-4 mx-6" / "lg:mx-12"
};

// Desktop mega menus start under the nav label that opened them and run to the right edge of the header.
// Below 2xl (1440px) the Solutions and Product & licensing menus take the header's full width instead.
// The partners menu moves left on narrower screens, only as far as it needs to keep this width (px).
const PARTNERS_MIN_WIDTH = 1180;
const MEGA_PADDING = 24; // the panel's own left padding, so its content lines up with the label

// Mobile menu items slide down from above, one after another
const mobileList: Variants = {
  hidden: {},
  // Start once the panel is mostly open, so the first rows aren't clipped while it grows
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.18 } },
};
const mobileItem: Variants = {
  hidden: { opacity: 0, y: -8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
};

export default function Header() {
  const pathname = usePathname();
  const crumbs = crumbsFor(pathname);
  // No "Contact Us" button on the page it links to.
  const showCta = pathname?.replace(/\/+$/, "") !== headerData.cta.href;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const { isHeaderPinned } = useLenis();
  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  // Open desktop menu (Solutions / Product & licensing mega menus, Company dropdown), opened by a click
  // on its nav item; "partners" is the Technology partners mega menu opened from the Company dropdown; "search" is the header search.
  // Also the open mobile section.
  const [menu, setMenu] = useState<OpenMenu | null>(null);
  const mega = menu === "solutions" || menu === "products" || menu === "partners";
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const capsuleRef = useRef<HTMLDivElement | null>(null);
  const [labelLeft, setLabelLeft] = useState(0); // the open menu's nav label, measured from the header's left edge
  const measureLabel = (label: Element | null | undefined) => {
    if (label && capsuleRef.current) setLabelLeft(label.getBoundingClientRect().left - capsuleRef.current.getBoundingClientRect().left);
  };
  const closeAll = () => {
    setMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  };

  // Close on navigation (adjusted during render, as React recommends), Escape and a click outside the header
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    const onDown = (e: MouseEvent) => {
      if (capsuleRef.current && !capsuleRef.current.contains(e.target as Node)) setMenu(null);
    };
    const onResize = () => measureLabel(capsuleRef.current?.querySelector('nav button[aria-expanded="true"]'));
    window.addEventListener("resize", onResize);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [menu]);

  // track lg breakpoint (1024px) to pick the right spacing set
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const update = () => {
      const height = el.getBoundingClientRect().height;
      if (height > 0) setHeaderHeight(height);
    };

    update();
    const raf = requestAnimationFrame(update);

    const ro = new ResizeObserver(update);
    ro.observe(el);

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(update);
    }

    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const SCROLL_THRESHOLD = 10;
    const REVEAL_AFTER = 80;

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 10);

      // Near the top the header is always shown — checked before the pinned
      // state so a programmatic scroll to the top (back-to-top button) ends
      // with the header visible instead of stuck hidden.
      if (currentY < REVEAL_AFTER) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      // An anchor/CTA-triggered scroll is in flight — force the header
      // out of view so the target lands flush at the top, unobstructed.
      if (isHeaderPinned.current) {
        setHidden(true);
        lastScrollY.current = currentY;
        return;
      }

      if (mobileOpen || menu) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (Math.abs(delta) < SCROLL_THRESHOLD) return;

      setHidden(delta > 0);
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen, menu, isHeaderPinned]);

  const spacingSet = scrolled ? SPACING.scrolled : SPACING.top;
  const { mt, mx } = isDesktop ? spacingSet.desktop : spacingSet.mobile;

  return (
    <>
      <div style={{ height: headerHeight }} aria-hidden="true" />

      <section>
        {/* Blurs the page behind an open mega menu or the search; a click on it closes the menu (outside click, above) */}
        <AnimatePresence>
          {(mega || menu === "search") && (
            <motion.div
              key="menu-blur"
              aria-hidden="true"
              className="fixed inset-0 z-[998] hidden bg-white/30 backdrop-blur-[6px] lg:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
          )}
        </AnimatePresence>
        <motion.header
          initial={false}
          animate={{ y: hidden ? "calc(-100% - 2rem)" : 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="fixed top-0 inset-x-0 z-[999]"
        >
          <motion.div
            animate={{ marginLeft: mx, marginRight: mx }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.div
              ref={capsuleRef}
              animate={{ marginTop: mt }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className={`relative rounded-lg lg:rounded-2xl w-full transition-[background-color,box-shadow] duration-300 ${
                mega
                  ? `bg-[#FFFFFD] lg:rounded-br-none ${menu === "partners" ? "" : "lg:max-2xl:rounded-bl-none"}`
                  : scrolled ? "bg-[#FFFFFD] shadow-sm" : "bg-[#FFFFFD]"
              } ${scrolled ? "" : "lg:rounded-tr-none"}`}
            >
              {/* Desktop: phone and email tab on top of the bar's right end. It is 32px tall and sits 10px from the top of the
                  screen (SPACING.top); it hides once the page scrolls and the margin above the bar shrinks (SPACING.scrolled) */}
              <div
                className={`absolute bottom-full right-0 hidden h-8 items-center gap-6 rounded-t-2xl bg-[#E8E8E8] px-4 text-[14px] font-medium leading-none text-primary transition-[opacity,visibility] duration-200 lg:flex ${
                  scrolled ? "invisible opacity-0" : ""
                }`}
              >
                <a href={contactData.phoneHref} className="flex items-center gap-2 hover:underline">
                  <Phone aria-hidden="true" strokeWidth={1.2} className="size-4 shrink-0" />
                  {contactData.phone}
                </a>
                <a href={contactData.emailHref} className="flex items-center gap-2 hover:underline">
                  <Mail aria-hidden="true" strokeWidth={1.2} className="size-4 shrink-0" />
                  {contactData.email}
                </a>
              </div>

              {/* The bar alone sets the spacer height, so an open menu overlays the page instead of pushing it down */}
              <div ref={headerRef} className=" p-4 md:px-6.5  lg:p-3.5">
                <div className="flex items-center justify-between ">

                  <div className="flex items-center gap-[42px] 2xl:gap-[80px] 3xl:gap-[102px]">

                    <Link href="/" className="flex-shrink-0">
                      <Image
                        src={headerData.logo}
                        alt="GS IT"
                        width={150}
                        height={45}
                        className="h-[20px] w-[66px] lg:h-[30px] lg:w-[106px] xl:h-[32px] xl:w-[106px] object-contain"
                      />
                    </Link>

                    {/* Desktop nav: menu items open their menu on click (click again, Escape or outside to close); the rest are links */}
                    <nav className="hidden lg:flex items-center gap-2 xl:gap-2">
                      {headerData.nav.map((item) => {
                        const key = item.menu;
                        const label = "leading-[1.316] lg:p-4 text-[14px] xl:text-18 font-medium transition-colors duration-300";
                        if (!key)
                          return (
                            <Link key={item.label} href={item.href} className={`${label} text-paragraph hover:text-primary`}>
                              {item.label}
                            </Link>
                          );
                        const open = menu === key || (key === "company" && menu === "partners");
                        return (
                          <div key={item.label} className="relative">
                            <button
                              type="button"
                              aria-expanded={open}
                              aria-haspopup="true"
                              onClick={(e) => {
                                measureLabel(e.currentTarget);
                                setMenu(open ? null : key);
                              }}
                              className={`${label} flex cursor-pointer items-center gap-[7px] ${open ? "text-primary" : "text-paragraph hover:text-primary"}`}
                            >
                              {item.label}
                              <ChevronDown
                                aria-hidden="true"
                                strokeWidth={1.2}
                                className={`size-4 xl:size-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                              />
                            </button>
                          </div>
                        );
                      })}
                    </nav>


                  </div>

                  {/* Right — search + CTA */}
                  <div className="hidden lg:flex items-center gap-2.5 ">
                    <HeaderSearch open={menu === "search"} onOpen={() => setMenu("search")} onClose={() => setMenu(null)} />
                    {showCta && (
                      <CustomButton
                        text={headerData.cta.label}
                        href={headerData.cta.href}
                        icon="/assets/images/icons/fullarrow.svg"
                        bgButton="bg-primary    !py-2   3xl:!py-2.5"
                        dark={true}
                      />
                    )}
                  </div>

                  {/* Mobile hamburger */}
                  <button
                    className="lg:hidden flex flex-col gap-[5px] p-1"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                  >
                    <span className={`block w-4.5 h-[2px] rounded-full bg-black transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                    <span className={`block w-4.5 h-[2px] rounded-full bg-black transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
                    <span className={`block w-4.5 h-[2px] rounded-full bg-black transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
                  </button>

                </div>
              </div>

              {/* Company dropdown: touches the bar's bottom edge, under its label */}
              {menu === "company" && <CompanyDropdown left={labelLeft} onNavigate={closeAll} onOpenPartners={() => setMenu("partners")} />}

              {/* Desktop mega menus: a panel under the bar, from the open label to the right edge */}
              <AnimatePresence initial={false}>
                {mega && (
                  <motion.div
                    key={menu}
                    className={`absolute right-0 top-full hidden rounded-b-2xl shadow-[0_24px_48px_rgb(17_24_39_/_0.10)] lg:block ${
                      menu === "partners" ? "left-(--menu-left)" : "left-0 2xl:left-(--menu-left)"
                    }`}
                    style={
                      {
                        "--menu-left":
                          menu === "partners"
                            ? `max(0px, min(${labelLeft - MEGA_PADDING}px, 100% - ${PARTNERS_MIN_WIDTH}px))`
                            : `${labelLeft - MEGA_PADDING}px`,
                      } as MotionStyle
                    }
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
                    transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                  >
                    {menu === "solutions" ? (
                      <SolutionsPanel onNavigate={closeAll} />
                    ) : menu === "products" ? (
                      <ProductsPanel onNavigate={closeAll} />
                    ) : (
                      <PartnersPanel onNavigate={closeAll} />
                    )}
                  </motion.div>
                  )}  
              </AnimatePresence>

              {/* Mobile menu: the panel expands, then the items drop in one after another */}
              <div className="lg:hidden bg-white rounded-2xl">
                <Collapse open={mobileOpen}>
                  <motion.div
                    data-lenis-prevent
                    variants={mobileList}
                    initial="hidden"
                    animate="show"
                    className="container border-t border-[#f8f8f8] flex max-h-[calc(100dvh-120px)] flex-col gap-1 overflow-y-auto pb-4"
                  >
                    {headerData.nav.map((item) => (
                      <motion.div key={item.label} variants={mobileItem} className="border-b border-[#F0F0F0]">
                        {item.menu ? (
                          <>
                            <button
                              type="button"
                              aria-expanded={mobileSection === item.menu}
                              onClick={() => setMobileSection(mobileSection === item.menu ? null : item.menu!)}
                              className="flex w-full items-center justify-between px-3 py-3 text-left text-16 transition-colors duration-200 hover:text-primary"
                            >
                              {item.label}
                              <ChevronDown
                                aria-hidden="true"
                                strokeWidth={1.5}
                                className={`size-4 transition-transform duration-300 ${mobileSection === item.menu ? "rotate-180" : ""}`}
                              />
                            </button>
                            <Collapse open={mobileSection === item.menu}>
                              <MobileMenuSection menu={item.menu} onNavigate={closeAll} />
                            </Collapse>
                          </>
                        ) : (
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between px-3 py-3 text-16 hover:text-primary transition-colors duration-200"
                          >
                            {item.label}
                          </Link>
                        )}
                      </motion.div>
                    ))}
                    {showCta && (
                      <motion.div variants={mobileItem} className="pt-4 pb-2">
                        <CustomButton
                          text={headerData.cta.label}
                          href={headerData.cta.href}
                          icon="/assets/images/icons/fullarrow.svg"
                          bgButton="bg-primary"
                          dark={true}
                        />
                      </motion.div>
                    )}
                  </motion.div>
                </Collapse>
              </div>

              {/* {crumbs && <Breadcrumb crumbs={crumbs} />} */}
            </motion.div>
          </motion.div>
        </motion.header>
      </section>
    </>
  );
}