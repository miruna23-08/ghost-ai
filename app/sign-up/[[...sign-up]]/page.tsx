import { SignUp } from "@clerk/nextjs";
import { Cpu, Users, FileText } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Left branding panel */}
      <div className="hidden lg:flex w-1/2 flex-col justify-between px-12 py-10 border-r border-border bg-card">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="inline-block h-8 w-8 rounded-md bg-[oklch(0.72_0.15_178)]" />
          <span className="text-lg font-semibold tracking-tight">Ghost AI</span>
        </div>

        {/* Hero */}
        <div className="max-w-lg">
          <h1 className="text-4xl font-bold tracking-tight leading-tight mb-4">
            Design systems at the speed of thought.
          </h1>
          <p className="text-muted-foreground text-base mb-12">
            Describe your architecture in plain English. Ghost AI maps it to a
            shared canvas your whole team can refine in real time.
          </p>

          <ul className="space-y-6">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[oklch(0.72_0.15_178)]/15 text-[oklch(0.72_0.15_178)]">
                <Cpu className="h-4 w-4" />
              </span>
              <div>
                <p className="font-medium text-sm">AI Architecture Generation</p>
                <p className="text-muted-foreground text-sm">
                  Describe your system, AI maps it to nodes and edges on a live canvas.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[oklch(0.72_0.15_178)]/15 text-[oklch(0.72_0.15_178)]">
                <Users className="h-4 w-4" />
              </span>
              <div>
                <p className="font-medium text-sm">Real-time Collaboration</p>
                <p className="text-muted-foreground text-sm">
                  Live cursors, presence indicators, and shared node editing across your team.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[oklch(0.72_0.15_178)]/15 text-[oklch(0.72_0.15_178)]">
                <FileText className="h-4 w-4" />
              </span>
              <div>
                <p className="font-medium text-sm">Instant Spec Generation</p>
                <p className="text-muted-foreground text-sm">
                  Export a complete Markdown technical spec directly from the canvas graph.
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Footer */}
        <p className="text-xs text-muted-foreground">
          &copy; 2026 Ghost AI. All rights reserved.
        </p>
      </div>

      {/* Right sign-up panel */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-8">
        <SignUp />
      </div>
    </div>
  );
}

