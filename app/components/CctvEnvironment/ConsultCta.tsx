import FooterCtaWithForm, { type FormField } from "@/app/components/common/Banner/FooterCtaWithForm";
import CustomButton from "@/app/components/common/CustomButton";
import { Linked } from "@/app/components/common/TextLinks";
import { contactData } from "@/app/components/common/data";
import type { ConsultData } from "./types";

// Closing "free consultation" section: the page's consult data in the shared footer form.
// Submits to /api/form-submissions as "cctv_consultation".
export default function ConsultCta({ data }: { data: ConsultData }) {
  const { form } = data;
  const fields: FormField[] = [
    { name: "name", label: "Name", type: "text", required: true, placeholder: "Your name", autoComplete: "name", half: true },
    // A field named "company" is always compulsory. With its own label (homes: "Community or area") it asks for
    // something else and stays optional, so it is saved as a normal answer.
    form.companyLabel
      ? { name: "area", label: form.companyLabel, type: "text", placeholder: form.companyPlaceholder, autoComplete: "off", half: true }
      : { name: "company", label: "Company", type: "text", required: true, placeholder: form.companyPlaceholder, autoComplete: "organization", half: true },
    { name: "email", label: "Email", type: "email", required: true, placeholder: "Your email address", autoComplete: "email", half: true },
    { name: "phone", label: "Phone", type: "tel", required: true, placeholder: "+971", autoComplete: "tel", half: true },
    { name: "Service", label: form.serviceLabel, type: "select", required: true, placeholder: "Select a service", options: form.services },
    { name: "Message", label: form.messageLabel, type: "textarea", rows: 3, placeholder: form.messagePlaceholder },
  ];

  return (
    <FooterCtaWithForm
      data={{
        backgroundImage: data.image,
        mobbanner: data.mobileImage ?? data.image,
        tag: data.tag,
        heading: data.heading,
        highlightLast: data.highlightLast,
        description: data.text,
      }}
      form={{ title: form.title, titleAs: "p", subtitle: form.sub, submitText: form.submitText, fields }}
      formKey="cctv_consultation"
      formId={data.id}
      floatingErrors
      tabletOverlay
      whiterForm
      imageFromLg={data.hideMobileImage}
      mobileImageHeight={data.mobileImageHeight ?? 220}
      mobileImageEdge
      mobileImagePosition={data.mobileImagePosition ?? "right center"}
      descclass="max-w-[65ch]"
      sectionspace="pb-4 md:py-82 xl:max-w-[640px]"
      extraAfterPoints
      extra={
        <>
          <ol className="grid list-none gap-4 p-0">
            {data.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[42px_1fr] items-start gap-4 lg:items-center">
                <span aria-hidden="true" className="flex size-[42px] items-center justify-center rounded-lg bg-primary text-[16px] font-medium text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <b className="block text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-primary">{s.title}</b>
                  <span className="text-[16px] leading-[1.55]">{s.text}</span>
                </div>
              </li>
            ))}
          </ol>
          {data.help && (
            <p className="mt-6 border-l-2 border-primary pl-3">
              <Linked value={data.help} />
            </p>
          )}
          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
            <CustomButton text={`Call ${contactData.phone}`} dark href={contactData.phoneHref} leadingIcon="Phone" icon="/assets/images/icons/fullarrow.svg" />
            <CustomButton text={contactData.email} dark={false} bgButton="bg-white" href={contactData.emailHref} leadingIcon="Mail" icon="/assets/images/icons/fullarrow.svg" />
          </div>
        </>
      }
    />
  );
}
