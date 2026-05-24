import { Button } from "@/components/ui/button";
import { GoogleAuthControls } from "@/components/auth/google-auth-controls";

const flow = [
  { label: "upload", detail: "Drop in a PDF" },
  { label: "convert", detail: "We rebuild it as DOCX" },
  { label: "download", detail: "Edit it anywhere" },
];

const commands = [
  "$ pwd convert ./contract.pdf --to docx",
  "reading pages... done",
  "rebuilding layout... done",
  "output: contract.docx",
];

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-1 bg-background px-5 py-6 text-foreground md:px-8">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="flex items-center justify-between rounded-2xl border bg-card px-4 py-3 text-card-foreground shadow-sm">
          <a
            href="#top"
            className="font-mono text-sm font-semibold tracking-tight"
          >
            pwd
          </a>
          <nav aria-label="Main navigation" className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <a href="#flow">Flow</a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href="#preview">Preview</a>
            </Button>
            <Button size="sm" asChild>
              <a href="#upload">Start</a>
            </Button>
          </nav>
        </header>

        <div
          id="top"
          className="grid flex-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]"
        >
          <section className="flex flex-col justify-center gap-8 rounded-3xl border bg-card p-6 text-card-foreground shadow-sm md:p-10">
            <div className="flex flex-col gap-5">
              <p className="w-fit rounded-full border bg-background px-3 py-1 font-mono text-xs text-muted-foreground">
                pdf → docx, without drama
              </p>
              <div className="flex flex-col gap-4">
                <h1 className="max-w-3xl text-5xl font-semibold tracking-tight md:text-7xl">
                  Your PDF, editable again.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
                  Upload a PDF. Get a clean Word document back. Built for the
                  boring but painful files: contracts, forms, scans, invoices,
                  reports.
                </p>
              </div>
            </div>

            <div id="upload" className="flex flex-col gap-3">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild >
                  <a href="#preview">Convert a PDF</a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="#flow">See how it works</a>
                </Button>
              </div>
              <GoogleAuthControls />
            </div>

            <div id="flow" className="grid gap-3 sm:grid-cols-3">
              {flow.map((step, index) => (
                <article
                  key={step.label}
                  className="rounded-2xl border bg-background p-4"
                >
                  <p className="font-mono text-xs text-muted-foreground">
                    0{index + 1}
                  </p>
                  <h2 className="mt-3 text-lg font-semibold">{step.label}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {step.detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <aside
            id="preview"
            className="rounded-3xl border bg-card p-3 text-card-foreground shadow-sm"
          >
            <div className="flex h-full min-h-130 flex-col overflow-hidden rounded-2xl border bg-background">
              <div className="flex items-center justify-between border-b px-4 py-3">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-muted" />
                  <span className="size-2.5 rounded-full bg-muted" />
                  <span className="size-2.5 rounded-full bg-muted" />
                </div>
                <p className="font-mono text-xs text-muted-foreground">
                  conversion.log
                </p>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-8 p-5 md:p-7">
                <div className="flex flex-col gap-4 font-mono text-sm">
                  {commands.map((command, index) => (
                    <p
                      key={command}
                      className={
                        index === 0
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }
                    >
                      {command}
                    </p>
                  ))}
                </div>

                <div className="rounded-2xl border bg-card p-5 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <p className="font-mono text-xs text-muted-foreground">
                        ready
                      </p>
                      <h2 className="text-2xl font-semibold tracking-tight">
                        contract.docx
                      </h2>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <a href="#upload">Download</a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
