// Numbered "what happens next" steps, passed to FooterCtaWithForm as `extra`
export default function SurveySteps({ steps }: { steps: { title: string; description: string }[] }) {
  return (
    <ol className="space-y-4">
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-4">
          <span className="w-8 shrink-0 text-[24px] leading-[1.25] text-primary">0{i + 1}</span>
          <div className="min-w-0">
            <h3 className="text-[18px] font-medium leading-[1.45] text-primary">{step.title}</h3>
            <p className="mt-1">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
