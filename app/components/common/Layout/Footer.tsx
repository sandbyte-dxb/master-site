import Image from "next/image";
import Link from "next/link";
import { footerData } from "@/public/data/data";
import CurrentYear from "./CurrentYear";
import { Mail,Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white mt-8">

      <div className="sm:mx-4 xl:mx-7.5">
        {/* Main footer */}
      <div className="container pt-8 pb-[52px] md:pb-4 lg:py-10.5 ">
        {/* Large screens: the details column on the left, link columns on the right (1920 design: 514px | 1106px) */}
        <div className="grid grid-cols-1 gap-6 lg:gap-6 2xl:gap-10 2xl:grid-cols-[1fr_900px] 2xl:gap-0 2xl:max-3xl:grid-rows-[auto_1fr_auto] 3xl:grid-cols-[1fr_1106px]">

          {/* Left: logo, address, social, contact, working hours.
              Tablet to xl: logo and address on the left, social and contact on the right, hours below.
              2xl to 3xl: "contents" puts these blocks straight in the main grid, so the hours can span its full width */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] md:gap-x-8 2xl:grid-cols-1 2xl:content-start 2xl:max-3xl:contents">
            <div className="flex flex-col md:gap-8 2xl:max-3xl:col-start-1 2xl:max-3xl:row-start-1">
              <Link href="/" className="w-fit">
                <Image
                  src={footerData.logo}
                  alt="GS IT"
                  width={120}
                  height={48}
                  className="w-[106px] lg:w-[199px] object-contain"
                />
              </Link>

              <div className="flex flex-col pt-8 pb-6 md:pt-0 md:pb-0">
                {footerData.address.map((line, i) => (
                  <p key={i} className="text-paragraph text-18 lg:!text-[17px] lg:!leading-[1.765]">{line}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:gap-8 lg:gap-[22.59px] md:items-end 2xl:items-start 2xl:mt-9 2xl:max-3xl:col-start-1 2xl:max-3xl:row-start-2">
              {/* Social */}
              <div className="flex items-center gap-[11.29px]">
                {footerData.social.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    aria-label={s.alt}
                    className="w-[39.53px] h-[39.53px] border border-[#E0E0E0] rounded-[2px] flex items-center justify-center hover:border-primary hover:bg-primary/5 transition-all duration-200"
                  >
                    <Image src={s.icon} alt={s.alt} width={18} height={18} className={`${s.h} w-fit object-contain`} />
                  </a>
                ))}
              </div>
              {/* wraps on the smallest phones. The divider hangs off the phone link, centred in the gap;
                  when the phone wraps to its own line the divider falls left of the row and overflow-hidden clips it */}
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 overflow-hidden md:mt-0 lg:gap-x-14">
                <a href={`mailto:${footerData.contact.email}`} className="flex items-center gap-2 lg:gap-4">
                  <div className="py-[5.5px]">
                    <Mail strokeWidth={1} />
                  </div>
                  <span className="text-paragraph text-18 !leading-[1.945] tracking-[-0.03em] hover:text-primary transition-colors duration-200 font-[500]">{footerData.contact.email}</span>
                </a>
                <a
                  href={`tel:${footerData.contact.phone.replace(/\s/g, "")}`}
                  className="relative flex items-center gap-2 lg:gap-4 before:absolute before:inset-y-0 before:-left-2 before:w-px before:bg-paragraph lg:before:-left-7"
                >
                  <div className="py-[5.5px]">
                    <Phone strokeWidth={1} />
                  </div>
                  <span className="text-paragraph text-18 !leading-[1.945] tracking-[-0.03em] hover:text-primary transition-colors duration-200 font-[500]">{footerData.contact.phone}</span>
                </a>
              </div>
            </div>

            {/* Working hours. md to 3xl: one full-width row, the title on the left and the hours beside it */}
            <div className="mt-8 md:col-start-1 2xl:mt-11 md:max-3xl:col-span-full md:max-3xl:flex md:max-3xl:flex-wrap md:max-3xl:items-center md:max-3xl:justify-between md:max-3xl:gap-x-8 md:max-3xl:gap-y-2 md:max-3xl:border-y md:max-3xl:border-[#E6E6E6] md:max-3xl:py-4 2xl:max-3xl:row-start-3">
              <p className="text-primary text-[20px] lg:text-[24px] leading-[1.3] tracking-[-0.03em]">Working Hours</p>
              <ul className="mt-2 lg:mt-[5px] lg:flex flex-col gap-1 md:max-3xl:mt-0 md:max-3xl:flex md:max-3xl:flex-row md:max-3xl:flex-wrap md:max-3xl:gap-x-8">
                {footerData.workingHours.map((h) => (
                  <li key={h.label} className="text-paragraph text-[16px] md:text-[18px] leading-[30px] !md:leading-[35px]">
                    <span className="font-medium tracking-[-0.03em]">{h.label}</span> : {h.value}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* end Left */}

          {/* Right: link columns. The Company column (side) sits fourth in the first row from lg up, after a divider;
              smaller screens list it last */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-4 gap-y-8 2xl:max-3xl:col-start-2 2xl:max-3xl:row-start-1 2xl:max-3xl:row-span-2 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 lg:gap-y-10.5 2xl:grid-cols-[235px_240px_220px_1fr] 2xl:gap-x-0 3xl:grid-cols-[290px_290px_290px_1fr]"
          >
            {[...footerData.navColumns.filter((c) => !c.side), ...footerData.navColumns.filter((c) => c.side)].map((col) => (
              <div
                key={col.title}
                className={col.side ? "lg:col-start-4 lg:row-start-1 lg:border-l lg:border-[#E6E6E6] lg:pl-6 3xl:ml-[11px]" : undefined}
              >
                <p className="text-black text-[18px] font-medium leading-[32px] tracking-[-0.03em]">{col.title}</p>
                <ul className="pt-1 lg:pt-2">
                  {col.links.map((link) => (
                    <li key={link.href + link.label} className="py-[3px] text-[16px] leading-[24px] md:py-1 last:md:pb-0 xl:text-[18px] xl:leading-[30px]">
                      <Link
                        href={link.href}
                        className="text-paragraph hover:text-primary transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          {/* end Right */}

        </div>
      </div>
      {/* end Main footer */}

      {/* Group companies */}
      <div className="container" >
        <div className=" !p-4 lg:!p-6 border border-[#d3d3d3] rounded-2xl">
          <div className="flex flex-col lg:grid   lg:grid-cols-[auto_550px] xl:grid-cols-[auto_740px] 2xl:grid-cols-[auto_840px] items-start lg:items-center gap-4.5 md:gap-6  lg:gap-4  xl:gap-8 md:justify-between">
           <div className="flex gap-4 lg:gap-8 items-center">
            <Image
                    src={'/assets/images/group.svg'}
                    alt={'Global Surf Group'}
                    width={91}
                    height={32}
                    className="h-4 lg:h-6 2xl:h-8 w-auto object-contain  transition-opacity duration-200"
                  />  
                  <p className="text-paragraph text-18 tracking-[-3%] md:text-[20px] lg:text-27 lg:my-[4.5px]">
              Our Group Companies</p>
           </div>
           <div className="flex gap-8 items-center justify-between w-full">
            <div className="hidden lg:block border-l border-[#D3D3D3] w-[1px] h-[35px]"> </div>
             <div className="flex w-full lg:w-fit items-center justify-between lg:gap-[30px] xl:gap-[100px] 2xl:gap-[134px] flex-wrap">
             <div > 
                  <Image
                    src={'/assets/images/gs-it.svg'}
                    alt={'GS IT'}
                    width={62}
                    height={19}
                    className="h-3 sm:h-4 lg:h-[19px] w-auto object-contain  transition-opacity duration-200"
                  /> 
                  </div><div > 
                  <Image
                    src={'/assets/images/gs-digital.svg'}
                    alt={'GS Digital'}
                    width={110}
                    height={24}
                    className="h-3 sm:h-4 lg:h-6 w-auto object-contain  transition-opacity duration-200"
                  /> 
                  </div>
                 <div>
                  <Image
                    src={'/assets/images/gs-security.svg'}
                    alt={'GS IT Security'}
                    width={160}
                    height={22}
                    className="h-3 sm:h-4 lg:h-[22.5px] w-auto object-contain  transition-opacity duration-200"
                  /> 
                  </div>
                 <div>
                  <Image
                    src={'/assets/images/gs-av.svg'}
                    alt={'GS AV'}
                    width={70}
                    height={19}
                    className="h-3 sm:h-4 lg:h-[19px] w-auto object-contain  transition-opacity duration-200"
                  /> 
                  </div>
              </div>
           </div>
          </div>
        </div>
      </div>
      {/* end Group companies */}

      {/* Bottom bar */}
      <div >
        <div className="container py-4 md:py-[10.5px] lg:py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-0 lg:gap-3">
            <div className="flex items-center gap-[18.5px] flex-wrap">
              {footerData.legal.map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  className="text-paragraph text-[12px] md:text-[14px] leading-[2.167] md:leading-[1.858] lg:leading-[1.79] hover:text-primary transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <p className="text-paragraph text-[12px] md:text-[14px] leading-[2.167] lg:leading-[2.358]">©<CurrentYear builtYear={new Date().getFullYear()} /> {footerData.copyright}</p>
          </div>
        </div>
      </div>
      {/* end Bottom bar */}
      </div>

    </footer>
  );
}