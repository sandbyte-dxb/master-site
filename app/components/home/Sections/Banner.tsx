"use client";


import { useEffect, useState } from "react";
import CustomButton from "@/app/components/common/CustomButton";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";

export interface buttons { 
    text: string;
    icon: string;
    hoverScroll?:boolean;
    bgButton: string;
    dark: boolean;
    href: string;
    hideUrl?: boolean; // same-page target ("#…"): show no address on hover
}
export interface FeatureItem {
  tag: string;
  heading: string;
  highlightLast: number;
  description: string;
  backgroundImage: string;
  mobbanner: string;
  buttons: buttons[]; 
}

interface BannerProps {
  data: FeatureItem;  
}
export default function Banner({ data }: BannerProps ) { 
   const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section
      className={`w-full bg-cover  rounded-2xl relative xl:mt-[11px] ${isMobile ? 'bg-top':'bg-center'}`}
    style={{
        backgroundImage: `url('${isMobile ? data.mobbanner : data.backgroundImage}')`,
      }}
    >
      {/* Phone fade: starts below the clear part of the photo (208px top + 16px bottom padding, 1px overlap) */}
      <div className="md:hidden absolute rounded-2xl top-[225px] bottom-[-1px] w-full bg-[linear-gradient(0deg,#F1F3F2_0%,rgba(248,249,249,0.9)_72.61%,rgba(255,255,255,0)_98.62%)]"></div>
           
      <div className="container">
        <div className="pt-[208px] md:pt-0 pb-4 md:pb-0 ">
          <div className="pt-[95px]  md:pb-[82px]     xl:pt-[100px] xl:pb-[100px] 3xl:pt-[132px] 3xl:pb-[229px] relative">
            <div className="relative">
              <SectionTag text={data.tag} />
            <div className="my-4 md:mb-6 md:mt-[26px]">
              <HeadingTag
                as="h1"
                highlightLast={data.highlightLast}
                className="home-banner-heading"
                text={data.heading}
              />
            </div>
            <p className="text-paragraph lg:text-paragraphlte text-[16px]  lg:text-[18px] 3xl:text-[24px] leading-[1.625] lg:leading-[1.778] 3xl:leading-[1.334] tracking-[-3%] max-w-[54ch]">
              {data.description}
            </p>
            <div className="flex flex-col md:flex-row items-center gap-4 pt-[36px] md:pt-[52px]">
              {data.buttons.map((btn, i) => (
                <CustomButton
                  key={i}
                  text={btn.text}
                  icon={btn.icon}
                  hoverScroll={btn.hoverScroll}
                  bgButton={btn.bgButton}
                  dark={btn.dark}
                  href={btn.href}
                  hideUrl={btn.hideUrl}
                />
              ))}
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}