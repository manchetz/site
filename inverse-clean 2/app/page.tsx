import Link from "next/link";

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-inverse-border bg-inverse-bg-secondary px-3 py-1 text-xs text-inverse-text-secondary">
      {children}
    </span>
  );
}

function CommitPath() {
  return (
    <div className="rounded-2xl border border-inverse-border bg-inverse-bg-secondary p-6">
      <div className="mb-4 text-xs font-semibold tracking-widest text-inverse-text-tertiary">EXECUTION PATH</div>

      <div className="space-y-3">
        {[
          { label: "Proposal received", meta: "intent" },
          { label: "Boundaries enforced", meta: "validation" },
          { label: "Approval gated", meta: "if required" },
        ].map((s) => (
          <div
            key={s.label}
            className="flex items-center justify-between rounded-xl border border-inverse-border bg-inverse-bg-tertiary px-4 py-3"
          >
            <div className="text-sm text-white">{s.label}</div>
            <div className="text-xs text-inverse-text-tertiary">{s.meta}</div>
          </div>
        ))}

        <div className="relative overflow-hidden rounded-xl border border-inverse-border bg-inverse-bg-tertiary px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="text-sm text-white">Commit</div>
            <div className="text-xs text-inverse-text-tertiary">state mutation</div>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-[#00E6FF]" />
          <div className="pointer-events-none absolute inset-0 animate-[pulse_2.4s_ease-in-out_infinite] bg-[#00E6FF]/[0.05]" />
        </div>
      </div>

      <div className="mt-5 text-xs text-inverse-text-tertiary">
        Agents propose actions. INVERSE enforces boundaries before state changes occur.
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-inverse-bg-primary">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-inverse-border bg-inverse-bg-primary/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="text-sm font-semibold tracking-tight text-white">INVERSE</div>
            <div className="hidden text-xs text-inverse-text-tertiary md:block">Operating system for autonomous agents</div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-inverse-text-secondary md:flex">
            <Link className="hover:text-white transition" href="#how-it-works">
              How it works
            </Link>
            <Link className="hover:text-white transition" href="#usecases">
              Use cases
            </Link>
            <Link className="hover:text-white transition" href="#compatibility">
              Compatibility
            </Link>
            <Link className="hover:text-white transition" href="#proof">
              Proof
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="#request-demo"
              className="rounded-xl bg-[#00E6FF] px-4 py-2 text-sm font-semibold text-black hover:opacity-90"
            >
              Request demo
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-24 md:pb-20 md:pt-28">
          <div className="grid items-start gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-inverse-border bg-inverse-bg-secondary px-3 py-1 text-xs text-inverse-text-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E6FF]" />
                Execution authority for autonomous agents
              </div>

              <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
                The operating system for autonomous agents.
              </h1>

              <p className="mt-5 text-xl font-semibold text-white">
                Agents propose. <span className="text-inverse-text-secondary">The OS commits.</span>
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-inverse-text-secondary">
                INVERSE sits beneath any agent framework and on top of any infrastructure, enforcing execution authority
                before state changes occur—without rewriting your stack or locking you into a vendor.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  id="request-demo"
                  href="#demo"
                  className="rounded-xl bg-[#00E6FF] px-5 py-3 text-sm font-semibold text-black hover:opacity-90"
                >
                  Request demo
                </Link>
                <Link
                  href="#how-it-works"
                  className="rounded-xl border border-inverse-border bg-inverse-bg-secondary px-5 py-3 text-sm text-white hover:bg-inverse-bg-tertiary"
                >
                  How it works
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-2">
                <Chip>Agents can act</Chip>
                <Chip>You stay in control</Chip>
                <Chip>Everything is provable</Chip>
                <Chip>Works with your stack</Chip>
              </div>
            </div>

            <div className="md:col-span-5">
              <CommitPath />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-inverse-border" />
      </div>

      {/* Problem */}
      <section id="problem" className="scroll-mt-24 py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <div className="mb-3 text-xs font-semibold tracking-widest text-inverse-text-tertiary">
              PROBLEM
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Autonomy breaks at execution time.</h2>
          </div>
          <div className="mt-8">
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="text-base leading-relaxed text-inverse-text-secondary">
                  Agents can plan. But real systems require execution authority: scope control, approvals, reversibility,
                  and tenant isolation. Intelligence isn't the bottleneck — execution is.
                </p>

                <ul className="mt-6 space-y-2 text-sm text-inverse-text-secondary">
                  {[
                    "Scope expands silently",
                    "Blast radius becomes unpredictable",
                    "Approvals are bypassed",
                    "Rollback is undefined",
                    "Tenancy boundaries blur",
                  ].map((x) => (
                    <li key={x} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-inverse-text-tertiary" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-5">
                <div className="rounded-2xl border border-inverse-border bg-inverse-bg-secondary p-6">
                  <div className="text-sm font-semibold text-white">Key insight</div>
                  <p className="mt-2 text-sm leading-relaxed text-inverse-text-secondary">
                    Autonomous systems need an execution boundary — a place where actions can be validated and either
                    committed or rejected before they mutate state.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-inverse-border" />
      </div>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-24 py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <div className="mb-3 text-xs font-semibold tracking-widest text-inverse-text-tertiary">
              HOW IT WORKS
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Simple concept. Sophisticated execution.</h2>
          </div>
          <div className="mt-8">
            <div className="mx-auto max-w-3xl">
              <div className="space-y-6">
                <div className="rounded-2xl border border-inverse-border bg-inverse-bg-secondary p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#00E6FF] text-sm font-semibold text-black">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">Your agents propose actions</h3>
                      <p className="mt-1 text-sm text-inverse-text-secondary">Just like they do now.</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-inverse-border bg-inverse-bg-secondary p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#00E6FF] text-sm font-semibold text-black">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">INVERSE enforces your boundaries</h3>
                      <p className="mt-1 text-sm text-inverse-text-secondary">
                        Authority, scope, impact limits, reversibility, approvals—all checked automatically before anything
                        changes.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-inverse-border bg-inverse-bg-secondary p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#00E6FF] text-sm font-semibold text-black">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">Safe actions execute. Unsafe ones don't.</h3>
                      <p className="mt-1 text-sm text-inverse-text-secondary">
                        Everything is recorded with complete decision lineage.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-8 text-center text-sm text-inverse-text-secondary">
                You define the limits. INVERSE enforces them.
                <br />
                Your agents stay autonomous within bounds you control.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-inverse-border" />
      </div>

      {/* Use cases */}
      <section id="usecases" className="scroll-mt-24 py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <div className="mb-3 text-xs font-semibold tracking-widest text-inverse-text-tertiary">
              ENABLES
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">One system. Every autonomous operation.</h2>
          </div>
          <div className="mt-8">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                "Block / allow network rules",
                "Revoke access & rotate secrets",
                "Scale workloads & rebalance capacity",
                "Gate patch rollouts & rollbacks",
                "Enforce residency & compliance boundaries",
                "Quarantine workloads & restore safely",
              ].map((x) => (
                <div key={x} className="rounded-2xl border border-inverse-border bg-inverse-bg-secondary p-5 text-sm text-white">
                  {x}
                </div>
              ))}
            </div>

            <p className="mt-6 max-w-3xl text-sm text-inverse-text-secondary">
              Same execution boundary. Different mutation domains. Agents handle intelligence, INVERSE handles authority.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-inverse-border" />
      </div>

      {/* Compatibility */}
      <section id="compatibility" className="scroll-mt-24 py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <div className="mb-3 text-xs font-semibold tracking-widest text-inverse-text-tertiary">
              COMPATIBILITY
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Works with any agent framework.</h2>
          </div>
          <div className="mt-8">
            <div className="flex flex-wrap gap-2">
              <Chip>LangGraph</Chip>
              <Chip>AutoGen</Chip>
              <Chip>CrewAI</Chip>
              <Chip>Custom agents</Chip>
            </div>

            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-inverse-text-secondary">
              INVERSE sits beneath agent frameworks and above any infrastructure — cloud, on-prem, hybrid. No stack
              rewrite. No lock-in.
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-inverse-border bg-inverse-bg-secondary p-6">
                <div className="mb-3 text-sm font-semibold text-white">Your Agents</div>
                <div className="space-y-2 text-xs text-inverse-text-secondary">
                  <div>Keep your frameworks</div>
                  <div>Keep your tooling</div>
                  <div>Keep your models</div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#00E6FF]/30 bg-[#00E6FF]/5 p-6">
                <div className="mb-3 text-sm font-semibold text-[#00E6FF]">INVERSE</div>
                <div className="space-y-2 text-xs text-inverse-text-secondary">
                  <div>Add execution boundary</div>
                  <div>Enforce limits</div>
                  <div>Record everything</div>
                </div>
              </div>

              <div className="rounded-2xl border border-inverse-border bg-inverse-bg-secondary p-6">
                <div className="mb-3 text-sm font-semibold text-white">Your Infrastructure</div>
                <div className="space-y-2 text-xs text-inverse-text-secondary">
                  <div>AWS, Azure, GCP</div>
                  <div>On-prem, hybrid</div>
                  <div>Kubernetes, VMs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-inverse-border" />
      </div>

      {/* Proof */}
      <section id="proof" className="scroll-mt-24 py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <div className="mb-3 text-xs font-semibold tracking-widest text-inverse-text-tertiary">
              PROOF
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">We use it first.</h2>
          </div>
          <div className="mt-8">
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="text-sm leading-relaxed text-inverse-text-secondary">
                  INVERSE governs our own infrastructure agents before we ask you to trust it with yours. The same OS that
                  enforces bounded autonomy in production can govern your agents on whatever infrastructure you already run.
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="rounded-xl border border-inverse-border bg-inverse-bg-secondary p-4 text-center">
                    <div className="text-2xl font-semibold text-white">247K+</div>
                    <div className="mt-1 text-xs text-inverse-text-tertiary">Operations governed</div>
                  </div>
                  <div className="rounded-xl border border-inverse-border bg-inverse-bg-secondary p-4 text-center">
                    <div className="text-2xl font-semibold text-white">0</div>
                    <div className="mt-1 text-xs text-inverse-text-tertiary">Uncontrolled actions</div>
                  </div>
                  <div className="rounded-xl border border-inverse-border bg-inverse-bg-secondary p-4 text-center">
                    <div className="text-2xl font-semibold text-white">100%</div>
                    <div className="mt-1 text-xs text-inverse-text-tertiary">Audit coverage</div>
                  </div>
                </div>
              </div>
              <div className="md:col-span-5">
                <div className="rounded-2xl border border-inverse-border bg-inverse-bg-secondary p-6">
                  <div className="text-sm font-semibold text-white">What this signals</div>
                  <p className="mt-2 text-sm text-inverse-text-secondary">
                    Execution authority is not a feature — it's an operating system primitive. If it's safe enough for us,
                    it's safe enough for you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-inverse-border" />
      </div>

      {/* Closing */}
      <section id="demo" className="scroll-mt-24 py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <div className="mb-3 text-xs font-semibold tracking-widest text-inverse-text-tertiary">
              READY
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Ready to trust your agents?</h2>
          </div>
          <div className="mt-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-base leading-relaxed text-inverse-text-secondary">
                We'll deploy INVERSE on your infrastructure and prove it works with your actual agent workloads. Typically
                2-4 weeks.
              </p>

              <Link
                href="#request-demo"
                className="mt-8 inline-flex rounded-xl bg-[#00E6FF] px-8 py-4 text-sm font-semibold text-black hover:opacity-90"
              >
                Request design lab
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-inverse-border bg-inverse-bg-primary py-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-2 text-sm text-inverse-text-tertiary md:flex-row md:items-center md:justify-between">
            <div>© {new Date().getFullYear()} INVERSE</div>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-white">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
