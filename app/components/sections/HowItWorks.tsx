export default function HowItWorks() {
  const steps = [
    {
      id: "01",
      title: "You send the proposal",
      desc: "Tell us what you need through the contact page. Every message gets a reply within 24 hours.",
    },
    {
      id: "02",
      title: "Scope and fixed price",
      desc: "We agree on scope, timeline and a fixed price in writing before any work starts. No hourly billing, no open-ended meter.",
    },
    {
      id: "03",
      title: "Build and delivery",
      desc: "You follow progress as it is built. You receive the finished system with documentation, and the code is yours.",
    },
  ];

  return (
    <section className="relative w-full bg-base py-24 md:py-32 px-4 md:px-12 border-b-[4px] md:border-b-[8px] border-support z-20">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <header className="flex flex-col gap-4 max-w-4xl">
          <span className="font-mono text-shock text-sm uppercase tracking-widest">
            [ HOW HIRING WORKS ]
          </span>
          <h2 className="font-title text-5xl sm:text-7xl uppercase text-text m-0 leading-[0.9]">
            From first message
            <br />
            to delivery
          </h2>
          <p className="font-body text-support text-lg leading-relaxed max-w-2xl">
            Three steps, agreed in writing before work starts. Built for
            founders of crypto protocols and DeFi teams, companies that need
            trading infrastructure, and teams that need AI agents with
            security built in.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <article
              key={step.id}
              className="group flex flex-col gap-4 bg-white rounded-[24px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)]"
            >
              <span className="font-mono text-shock text-sm font-bold">
                [ STEP {step.id} ]
              </span>
              <h3 className="font-title text-3xl uppercase text-[#0e0d0d] m-0 leading-tight">
                {step.title}
              </h3>
              <p className="font-body text-[#625b68] text-base leading-relaxed m-0">
                {step.desc}
              </p>
            </article>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-6 border-t-[4px] border-support pt-8">
          <p className="font-body text-support text-base leading-relaxed max-w-3xl m-0">
            How we work: design before code. Every design goes through
            adversarial review, and decisions are recorded with versions. Your
            code and keys stay yours; NDA on request.
          </p>
          <a
            href="/contact"
            className="shrink-0 inline-flex items-center justify-center border-[4px] border-text bg-shock text-base px-8 py-4 font-mono text-sm font-bold uppercase shadow-[4px_4px_0px_#000] hover:bg-transparent hover:text-text transition-all"
          >
            Start a project →
          </a>
        </div>
      </div>
    </section>
  );
}
