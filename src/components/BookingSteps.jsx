// currentStep byrjar á 1
export default function BookingSteps({ steps, currentStep }) {
  return (
    <div className="c" data-c="BookingSteps">
      <ol className="steps">
        {steps.map((step, i) => {
          const n = i + 1;
          const state = n < currentStep ? 'done' : n === currentStep ? 'now' : '';
          return (
            <li key={step} className={state} aria-current={state === 'now' ? 'step' : undefined}>
              {state === 'done' ? '✓' : n} {step}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
