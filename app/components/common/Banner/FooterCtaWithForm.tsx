"use client";

import {
  useEffect,
  useState,
  type FormEvent,
} from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";
import CustomButton from "../CustomButton";
import Image from "next/image";
import { contactData } from "@/app/components/common/data";
import { submitFormSubmission } from "@/app/lib/form-submissions";
import SendingText from "@/app/components/common/forms/SendingText";
import FormSelect from "@/app/components/common/forms/FormSelect";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import FieldError from "@/app/components/common/forms/FieldError";
import { inputFilterFor } from "@/app/components/common/forms/inputFilters";
import RequiredMark, { withoutStar } from "@/app/components/common/forms/RequiredMark";
import { contactFieldForName, fieldErrorsFrom, type FormFieldErrors } from "@/app/lib/form-validation";
import type { FormKey } from "@/app/types/formSubmission";
import { toTitleCase } from "@/app/components/common/titleCase";

export interface FeatureItem {
  backgroundImage: string;
  mobbanner: string;
  imageAlt?: string; // optional alt for the photo (the phone image carries it); default empty, as before
  // Opt-in, with imageAlt: the desktop photo (backgroundImage, 768px and up) is a real image with the same alt,
  // in place of the CSS background. It looks the same (cover, right center). Default off: CSS background, no alt.
  altOnDesktop?: boolean;
  tag: string;
  heading: string;
  highlightLast: number;
  description?: string;
  cta?: string; // omit when the form is the only action
  ctaHref?: string;
  ctaOutline?: boolean; // outlined main button instead of the filled one
  secondaryCta?: string;
  secondaryCtaHref?: string;
  ctaIcon?: string; // lucide icon name shown before the primary button text, e.g. "Phone"
  secondaryCtaIcon?: string; // lucide icon name shown before the text, e.g. "Mail"
  points?: string[];
}

/** Submitted values, keyed by each field's `name`. */
export type FormValues = Record<string, string>;

export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  options?: (string | { value: string; label: string })[]; // for "select"; value is saved when it differs from the visible label
  half?: boolean; // half width beside the next half field (sm and up)
  rows?: number; // for "textarea"
}

export interface CallbackFormData {
  title: string;
  titleAs?: "h2" | "p"; // tag of the form title (default h2)
  subtitle?: string; // optional: no line under the title when left out
  submitText: string;
  fields?: FormField[]; // defaults to name, company, email, phone, number of users
  userOptions?: string[]; // options for the default "Number of users" select
}

interface ctaProps {
  data: FeatureItem;
  descclass?: string;
  sectionspace?: string;
  /** Set to null to hide the form */
  form?: CallbackFormData | null;
  formKey?: FormKey;
  onSubmit?: (values: FormValues) => void | Promise<void>;
  /** Extra copy under the description, e.g. a line with phone and email links */
  extra?: React.ReactNode;
  /** Show `extra` after the points instead of under the description */
  extraAfterPoints?: boolean;
  /** Optional short note after the points (separate from `extra`) */
  note?: string;
  /** White section, no photo: copy and a two-column checklist on the left, a bordered form card on the right */
  plain?: boolean;
  /** Error messages float below the field instead of reserving a line under every field */
  floatingErrors?: boolean;
  /** Phones, opt-in: the photo at the top as a block of this height in px (e.g. 340), cropped to fill the width */
  mobileImageHeight?: number;
  /** Phones, opt-in, with mobileImageHeight: the photo edge to edge at the top, with no white margin around it */
  mobileImageEdge?: boolean;
  /** Phones, opt-in, with mobileImageEdge: which part of the photo the crop keeps (CSS object-position, default "center") */
  mobileImagePosition?: string;

  /** Opt-in: show the photo only from lg (1024px) up; phones and tablets get the copy and form on white */
  imageFromLg?: boolean;
  /** Opt-in: on tablet and small laptops (768-1279px), where the copy and form stack over the photo, a white overlay keeps them readable */
  tabletOverlay?: boolean;
  /** Opt-in: on desktop (1280px and up), a light white overlay over the whole photo, behind the copy and the form (default off) */
  desktopOverlay?: boolean;
  /** Opt-in: a whiter form card, so its labels stay readable over a dark part of the photo (default off) */
  whiterForm?: boolean;

  /** No longer used: the phone photo now always fades into the copy below it. Kept so existing pages still compile. */
  mobileImageFade?: boolean;

  /** Opt-in: anchor id on the form itself, so "#id" buttons scroll to the form instead of the top of the section */
  formId?: string;

  /** Submit with the shared CustomButton (default). Set false for the old plain full-width button */
  customSubmit?: boolean;

}

const defaultUserOptions = ["1 - 10", "11 - 25", "26 - 50", "51 - 100", "100+"];

const defaultFields = (userOptions = defaultUserOptions): FormField[] => [
  { name: "name", label: "Name", type: "text", required: true, autoComplete: "name", half: true },
  { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization", half: true },
  { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
  { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", half: true },
  {
    name: "users",
    label: "Number of users",
    type: "select",
    required: true,
    placeholder: "Select number of users",
    options: userOptions,
  },
];

const defaultForm: CallbackFormData = {
  title: "Request a Call Back",
  subtitle: "Let's discuss your IT support needs",
  submitText: "Request Call Back",
};

const emptyValues = (fields: FormField[]): FormValues =>
  Object.fromEntries(fields.map((f) => [f.name, ""]));

const formCard: Variants = {
  hidden: { opacity: 0, x: 48 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 },
  },
};

const labelClass =
  "block mb-2 text-[16px] !leading-[1] text-paragraph font-normal";

const fieldClass =
  "w-full h-[48px] rounded-xl border border-[#E5E7EB] bg-[#F7F9FC] px-3 text-[16px] text-[#333] outline-none focus:border-primary";

const textareaClass =
  "w-full rounded-xl border border-[#E5E7EB] bg-[#F7F9FC] px-3 py-3 text-[16px] text-[#333] outline-none focus:border-primary resize-none placeholder:text-[#979797]";

export default function FooterCtaWithForm({
  data,
  descclass,
  sectionspace = "",
  form = defaultForm,
  formKey = "it_amc_footer_callback",
  onSubmit,
  extra,
  extraAfterPoints = false,
  note,
  plain = false,
  floatingErrors = false,
  mobileImageHeight,
  mobileImageEdge = false,
  mobileImagePosition = "center",
  mobileImageFade = false,
  imageFromLg = false,
  tabletOverlay = false,
  desktopOverlay = false,
  whiterForm = false,
  formId,
  customSubmit = true,
}: ctaProps) {
  const [isMobile, setIsMobile] = useState(false);
  // altOnDesktop (opt-in): the desktop photo as an <Image> with imageAlt instead of a CSS background
  const desktopImg = !!(data.altOnDesktop && data.backgroundImage);
  const fields =form ? form.fields ?? defaultFields(form.userOptions) : [];
  const [values, setValues] = useState<FormValues>(() => emptyValues(fields));
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});
  const reduceMotion = useReducedMotion();
  const FormTitle = form?.titleAs ?? "h2";

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const changeValue = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    const contactField = contactFieldForName(key);
    if (contactField) {
      setFieldErrors((current) => ({ ...current, [contactField]: undefined }));
    }
    setSubmitMessage("");
    setSubmitError(false);
  };

  const handleChange = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => changeValue(key, e.target.value);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    setSubmitting(true);
    setSubmitMessage("");
    setSubmitError(false);
    setFieldErrors({});
    try {
      const contact = {
        name: values.name ?? "",
        email: values.email ?? "",
        phone: values.phone ?? "",
        // left out when the form has no Company field, so it is not asked for
        ...(fields.some((field) => field.name === "company") && { company: values.company ?? "" }),
      };
      const answers = Object.entries(values)
        .filter(([key, value]) => !["name", "email", "phone", "company"].includes(key.toLowerCase()) && value !== "")
        .map(([key, value]) => ({
          key,
          label: fields.find((field) => field.name === key)?.label ?? key,
          value,
        }));
      await submitFormSubmission({
        category: "service_enquiry",
        formKey,
        pageUrl: window.location.href,
        contact,
        answers,
      }, [], formElement);
      await onSubmit?.(values);
      setValues(emptyValues(fields));
      setSubmitMessage("Thanks, your request has been received.");
    } catch (cause) {
      const errors = fieldErrorsFrom(cause);
      setFieldErrors(errors);
      setSubmitError(true);
      setSubmitMessage(Object.keys(errors).length ? "" : cause instanceof Error ? cause.message : "We could not send your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const formEl = form ? (
            <motion.form
              variants={reduceMotion ? undefined : formCard}
              initial={reduceMotion ? undefined : "hidden"}
              whileInView={reduceMotion ? undefined : "show"}
              viewport={{ once: true, amount: 0.2 }}
              onSubmit={handleSubmit}
              className={plain
                ? "w-full shrink-0 rounded-2xl border border-[#E5E7EB] bg-white p-6"
                : `w-full xl:w-[542px] xl:max-w-[542px] shrink-0 rounded-[18px] border border-white/50 ${whiterForm ? "bg-white/85" : "bg-white/40"} p-6 shadow-[0_8px_32px_0_rgba(17,74,159,0.10)] backdrop-blur-xl`}
            >
              <div>
                <FormTitle className="text-primary text-24  leading-[1.333] tracking-[-0.03em]">
                  {FormTitle === "h2" ? toTitleCase(form.title) : form.title}
                </FormTitle>
                {form.subtitle && (
                  <p className="mt-1 text-paragraph text-18 leading-[1.444]">
                    {form.subtitle}
                  </p>
                )}
              </div>

              <div className={`mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-3 ${floatingErrors ? "gap-y-5" : "gap-y-4"}`}>
                {fields.map((field) => {
                  const id = `cb-${field.name}`;
                  const value = values[field.name] ?? "";
                  const mappedField = contactFieldForName(field.name);
                  // Company is compulsory on every form that asks for it, whatever the page data says
                  const required = mappedField === "company" || field.required;
                  const label = withoutStar(field.label);
                  const errorField = mappedField;
                  const errorId = `${id}-error`;
                  return (
                    <div key={field.name} className={`${field.half ? "" : "sm:col-span-2"} ${floatingErrors ? "relative" : ""}`}>
                      <label htmlFor={id} className={labelClass}>
                        {label}
                        {required && <RequiredMark />}
                      </label>

                      {field.type === "select" ? (
                        <FormSelect
                          id={id}
                          name={field.name}
                          required={required}
                          clearable={!required}
                          placeholder={field.placeholder ?? "Select an option"}
                          options={field.options ?? []}
                          value={value}
                          onChange={(v) => changeValue(field.name, v)}
                          invalid={Boolean(errorField && fieldErrors[errorField])}
                          describedBy={errorField ? errorId : undefined}
                          className={fieldClass}
                        />
                      ) : field.type === "textarea" ? (
                        <textarea
                          id={id}
                          name={field.name}
                          required={required}
                          rows={field.rows ?? 3}
                          placeholder={field.placeholder}
                          value={value}
                          onChange={handleChange(field.name)}
                          aria-invalid={Boolean(errorField && fieldErrors[errorField])}
                          aria-describedby={errorField ? errorId : undefined}
                          className={textareaClass}
                        />
                      ) : (
                        <input
                          id={id}
                          name={field.name}
                          type={field.type}
                          required={required}
                          autoComplete={field.autoComplete}
                          placeholder={field.placeholder}
                          value={value}
                          onInput={inputFilterFor(field.name, field.type)}
                          onChange={handleChange(field.name)}
                          aria-invalid={Boolean(errorField && fieldErrors[errorField])}
                          aria-describedby={errorField ? errorId : undefined}
                          className={fieldClass}
                        />
                      )}
                      {errorField && <FieldError id={errorId} message={fieldErrors[errorField]} floating={floatingErrors} />}
                    </div>
                  );
                })}

                <RecaptchaCheckbox />
                {customSubmit ? (
                  <div className="sm:col-span-2 mt-2">
                    <CustomButton
                      submit
                      disabled={submitting}
                      text={submitting ? "Sending…" : form.submitText}
                      icon="/assets/images/icons/fullarrow.svg"
                      dark
                      bgButton="bg-primary"
                      className="!w-full"
                    />
                  </div>
                ) : (
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={reduceMotion ? undefined : { scale: 1.015 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  className="sm:col-span-2 mt-2 lg:mt-2 w-full h-[45px] rounded-xl
  bg-primary text-white text-[16px] leading-none
  transition-colors duration-300
  hover:bg-[#0d3a7d]
  disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? <SendingText /> : form.submitText}
                </motion.button>
                )}
                {submitMessage && (
                  <p role={submitError ? "alert" : "status"} className={`sm:col-span-2 text-sm ${submitError ? "text-red-600" : "text-green-700"}`}>
                    {submitMessage}
                  </p>
                )}
              </div>
            </motion.form>
  ) : null;

  if (plain) {
    return (
      <section className="relative overflow-hidden rounded-2xl bg-white">
        <div className="container relative z-[1] grid gap-8 py-10 xl:grid-cols-[1fr_520px] lg:items-center lg:gap-16 lg:py-[72px] 3xl:py-82">
          <div>
            {data.tag && <SectionTag text={data.tag} />}
            <div className={data.tag ? "mt-4" : ""}>
              <HeadingTag
                as="h2"
                highlightLast={data.highlightLast}
                className="text-heading md:whitespace-pre-line"
                text={data.heading}
                titlebrake="hidden "
              />
            </div>
            {data.description && (
              <p className={`text-18 text-paragraph ${descclass ?? ""} mt-4`}>{data.description}</p>
            )}
            {extra && !extraAfterPoints && <div className={`text-18 text-paragraph ${descclass ?? ""} mt-4`}>{extra}</div>}
            {data.points && data.points.length > 0 && (
              <ul className="mt-7  max-w-[640px]   flex flex-col gap-4">
                {data.points.map((item) => (
                  <li key={item} className="flex gap-4 text-18 text-paragraph">
                    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-6 w-6 lg:h-8 lg:w-8 shrink-0 text-primary">
                      <circle cx="16" cy="16" r="13" />
                      <path d="M10.5 16.5l3.5 3.5 7.5-8" />
                    </svg>
                    <span className="self-center">{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {extra && extraAfterPoints && <div className={`text-18 text-paragraph ${descclass ?? ""} mt-7`}>{extra}</div>}
            {note && <p className={`text-16 text-paragraph ${descclass ?? ""} mt-7`}>{note}</p>}
            {/* {data.cta && (
              <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
                <CustomButton
                  text={data.cta}
                  dark={!data.ctaOutline}
                  bgButton={data.ctaOutline ? "bg-white" : undefined}
                  href={data.ctaHref}
                  leadingIcon={data.ctaIcon}
                  icon="/assets/images/icons/fullarrow.svg"
                />
                {data.secondaryCta && (
                  <CustomButton
                    text={data.secondaryCta}
                    dark={false}
                    bgButton="bg-white"
                    href={data.secondaryCtaHref}
                    leadingIcon={data.secondaryCtaIcon}
                    icon="/assets/images/icons/fullarrow.svg"
                  />
                )}
              </div>
            )} */}
            <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
                <CustomButton
                  text={`Call ${contactData.phone}`}
                  dark={!data.ctaOutline}
                  bgButton={data.ctaOutline ? "bg-white" : undefined}
                  href={contactData.phoneHref}
                  leadingIcon="Phone"
                  icon="/assets/images/icons/fullarrow.svg"
                />
                <CustomButton
                  text={contactData.email}
                  dark={false}
                  bgButton="bg-white"
                  href={contactData.emailHref}
                  leadingIcon="Mail"
                  icon="/assets/images/icons/fullarrow.svg"
                />
              </div>



          </div>
          {formEl}
        </div>
      </section>
    );
  }

  return (
    <section
      className={`pb-8 md:py-8 xl:py-2 md:min-h-[60dvh] xl:min-h-[81.913dvh] flex flex-col md:flex-row md:items-center w-full bg-cover rounded-2xl relative overflow-hidden ${
        isMobile ? "bg-top " : "bg-right"
      }`}
      style={{
        backgroundImage: isMobile || !data.backgroundImage || desktopImg || imageFromLg ? "none" : `url('${data.backgroundImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "right center",
        backgroundRepeat: "no-repeat",
        backgroundColor: "#fff",
      }}
    >
      {/* altOnDesktop: the desktop photo as a real image with its alt, behind the fades and the copy */}
      {imageFromLg && data.backgroundImage && (
        <Image
          src={data.backgroundImage}
          alt={data.altOnDesktop ? data.imageAlt ?? "" : ""}
          fill
          unoptimized
          className="hidden object-cover object-[right_center] lg:block"
        />
      )}
      {desktopImg && !imageFromLg && (
        <Image
          src={data.backgroundImage}
          alt={data.imageAlt ?? ""}
          fill
          unoptimized
          className="hidden object-cover object-[right_center] md:block"
        />
      )}
      {/* Phones: the photo as its own block at the top, fading into the white copy area below.
          It sits in the normal flow, so pages need no top padding to make room for it. */}
      {data.mobbanner && !imageFromLg && (
        <div className={`relative w-full md:hidden ${mobileImageEdge ? "" : "px-3 pt-3"}`}>
          {mobileImageEdge && mobileImageHeight ? (
            <div className="relative w-full overflow-hidden rounded-t-2xl" style={{ height: `${mobileImageHeight}px` }}>
              <Image src={data.mobbanner} alt={data.imageAlt ?? ""} fill sizes="(max-width: 767px) 100vw, 1px" className="object-cover" style={{ objectPosition: mobileImagePosition }} />
            </div>
          ) : mobileImageHeight ? (
            <div className="relative w-full overflow-hidden rounded-2xl" style={{ height: `${mobileImageHeight}px` }}>
              <Image src={data.mobbanner} alt={data.imageAlt ?? ""} fill sizes="(max-width: 767px) 100vw, 1px" className="object-cover" />
            </div>
          ) : (
            <Image
              src={data.mobbanner}
              alt={data.imageAlt ?? ""}
              width={900}
              height={900}
              sizes="(max-width: 767px) 100vw, 1px"
              className="h-auto w-full rounded-2xl"
            />
          )}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-[-1px] ${
              mobileImageEdge
                ? "inset-x-0 top-0 bg-[linear-gradient(0deg,#fff_0%,rgba(255,255,255,0.7)_8%,rgba(255,255,255,0.25)_17%,rgba(255,255,255,0)_26%)]"
                : "inset-x-3 top-3 bg-[linear-gradient(0deg,#fff_0%,#fff_3%,rgba(255,255,255,0.85)_12%,rgba(255,255,255,0.45)_24%,rgba(255,255,255,0.12)_34%,rgba(255,255,255,0)_42%)]"
            }`}
          />
        </div>
      )}

      <div className={`hidden ${imageFromLg ? "lg:block" : "md:block"} absolute inset-0 bg-[linear-gradient(90deg,#fff_0%,#fff_38%,rgba(255,255,255,0.9)_48%,rgba(255,255,255,0.55)_60%,rgba(255,255,255,0.2)_70%,rgba(255,255,255,0)_80%)]`} />

      {tabletOverlay && <div aria-hidden="true" className="hidden md:block xl:hidden absolute inset-0 bg-white/75" />}

      {desktopOverlay && <div aria-hidden="true" className="hidden xl:block absolute inset-0 bg-white/45" />}

      <div className={`hidden ${imageFromLg ? "lg:block" : "md:block"} 3xl:hidden absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(0deg,#fff_0%,rgba(255,255,255,0.82)_38%,rgba(255,255,255,0)_100%)]`} />


      <div className="container relative z-10">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 lg:gap-8 max-md:pb-5">
          {/* ───────── Left content ───────── */}
          <div
            className={`${sectionspace} py-12 md:py-20 lg:py-52 ${imageFromLg ? "max-md:!pt-8" : "max-md:!pt-2"} relative xl:w-fit`}
          >
            <div className="relative flex flex-col gap-6 2xl:gap-6">
              <div>
                {data.tag && <SectionTag text={data.tag} />}
                <div className={data.tag ? "mt-4 md:mt-6.5" : ""}>
                  <HeadingTag
                    as="h2"
                    highlightLast={data.highlightLast}
                    className="text-heading md:whitespace-pre-line"
                    text={data.heading}
                    titlebrake="hidden "
                  />
                </div>
                {data.description && (
                  <p
                    className={`text-18 text-paragraph ${descclass ?? ""} mt-4 2xl:mt-6`}
                  >
                    {data.description}
                  </p>
                )}
              
              </div>

              {data.points && data.points.length > 0 && (
                <div className="grid grid-cols-1  w-fit gap-2 md:gap-3 xl:gap-x-[52px]">
                  {data.points.map((item, i) => (
                    <div className="flex gap-2 items-start" key={i}>
                      <div className="mt-[3px] md:mt-1 flex items-center w-5 h-5 shrink-0 rounded-full bg-primary justify-center">
                        <svg
                          width="8"
                          height="6"
                          viewBox="0 0 8 6"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M0.75 2.75L2.75 4.75L6.75 0.75"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <p className="text-primary text-18">{item}</p>
                    </div>
                  ))}
                </div>
              )}

              {extra && extraAfterPoints && (
                <div className={`text-18 text-paragraph ${descclass ?? ""}`}>{extra}</div>
              )}
              {note && <p className={`text-16 text-paragraph ${descclass ?? ""}`}>{note}</p>}
            </div>

            {data.cta && (
            <div className="pt-6 md:pt-8 flex flex-col md:flex-row md:items-center gap-4">
              <CustomButton
                text={data.cta}
                dark={!data.ctaOutline}
                bgButton={data.ctaOutline ? "bg-white" : undefined}
                href={data.ctaHref}
                leadingIcon={data.ctaIcon}
                icon="/assets/images/icons/fullarrow.svg"
              />
              {data.secondaryCta && (
                <CustomButton
                  text={data.secondaryCta}
                  dark={false}
                  bgButton="bg-white"
                  href={data.secondaryCtaHref}
                  leadingIcon={data.secondaryCtaIcon}
                  icon="/assets/images/icons/fullarrow.svg"
                />
              )}
            </div>
            )}
              {extra && !extraAfterPoints && (
                  <div className={`text-18 text-paragraph ${descclass ?? ""} mt-4`}>{extra}</div>
                )}
          </div>

          {/* ───────── Right glass form card ───────── */}
          {formId ? <div id={formId} className="w-full shrink-0 scroll-mt-4 xl:my-10 xl:w-auto">{formEl}</div> : formEl}
        </div>
      </div>
    </section>
  );
}
