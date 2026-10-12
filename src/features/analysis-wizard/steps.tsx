import type { ReactNode } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EmptyState } from "@/components/common/ui-states";
import { CATEGORY_LABELS, type DomainCategory, type Evidence } from "@/types/domain";
import { cn } from "@/lib/utils";
import { newId, weightTotal, type AnalysisDraft } from "./draft";
import { Library, ListChecks, Scale } from "lucide-react";

type StepProps = { draft: AnalysisDraft; update: (patch: Partial<AnalysisDraft>) => void };

function Field({ id, label, hint, children, required }: { id: string; label: string; hint?: string; children: ReactNode; required?: boolean }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>
        {label} {required && <span className="text-destructive" aria-hidden>*</span>}
      </Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function ProblemStep({ draft, update }: StepProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="md:col-span-2">
        <Field id="title" label="Analysis title" required>
          <Input id="title" value={draft.title} maxLength={160} onChange={(e) => update({ title: e.target.value })} placeholder="e.g. Maintenance scheduling for vehicle fleet" />
        </Field>
      </div>
      <div className="md:col-span-2">
        <Field id="description" label="Problem description" required>
          <Textarea id="description" rows={4} maxLength={4000} value={draft.description} onChange={(e) => update({ description: e.target.value })} />
        </Field>
      </div>
      <Field id="objective" label="Decision objective" required hint="What should the decision achieve?">
        <Input id="objective" value={draft.objective} maxLength={300} onChange={(e) => update({ objective: e.target.value })} />
      </Field>
      <Field id="category" label="Domain / scenario category" required>
        <Select value={draft.category} onValueChange={(v) => update({ category: v as DomainCategory })}>
          <SelectTrigger id="category">
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
              <SelectItem key={k} value={k}>
                {v}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field id="context" label="Context">
        <Textarea id="context" rows={3} maxLength={2000} value={draft.context} onChange={(e) => update({ context: e.target.value })} />
      </Field>
      <Field id="constraints" label="Constraints">
        <Textarea id="constraints" rows={3} maxLength={2000} value={draft.constraints} onChange={(e) => update({ constraints: e.target.value })} placeholder="Budget, schedule, regulatory, capacity…" />
      </Field>
      <Field id="horizon" label="Time horizon" hint="Where applicable, e.g. “12 months”.">
        <Input id="horizon" value={draft.timeHorizon} maxLength={100} onChange={(e) => update({ timeHorizon: e.target.value })} />
      </Field>
      <p className="text-xs text-muted-foreground md:col-span-2">
        Scope: non-operational decision support only. Weapon control, target selection, attack planning, and autonomous use-of-force workflows are out of scope.
      </p>
    </div>
  );
}

export function EvidenceStep({ draft, update }: StepProps) {
  const set = (id: string, patch: Partial<Evidence>) => update({ evidence: draft.evidence.map((e) => (e.id === id ? { ...e, ...patch } : e)) });
  const add = () =>
    update({
      evidence: [...draft.evidence, { id: newId(), title: "", source: "", sourceType: "report", kind: "fact", verificationStatus: "unverified" }],
    });
  return (
    <div className="space-y-4">
      <div className="rounded-md border bg-muted/40 p-3 text-xs text-muted-foreground">
        Record observations and supporting data manually. Document upload and automated evidence retrieval are not available until the backend supports them.
      </div>
      {draft.evidence.length === 0 && <EmptyState icon={Library} title="No evidence yet" description="Add sources, observations, or data points. Mark each as a verified fact or an assumption." />}
      {draft.evidence.map((e, i) => (
        <fieldset key={e.id} className="rounded-lg border bg-card p-4">
          <legend className="sr-only">Evidence {i + 1}</legend>
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground">EVIDENCE #{i + 1}</span>
            <Button variant="ghost" size="sm" onClick={() => update({ evidence: draft.evidence.filter((x) => x.id !== e.id) })} aria-label={`Remove evidence ${i + 1}`}>
              <Trash2 />
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field id={`ev-t-${e.id}`} label="Title / observation" required>
              <Input id={`ev-t-${e.id}`} value={e.title} maxLength={200} onChange={(x) => set(e.id, { title: x.target.value })} />
            </Field>
            <Field id={`ev-s-${e.id}`} label="Source name" required>
              <Input id={`ev-s-${e.id}`} value={e.source} maxLength={200} onChange={(x) => set(e.id, { source: x.target.value })} />
            </Field>
            <Field id={`ev-st-${e.id}`} label="Source type">
              <Select value={e.sourceType} onValueChange={(v) => set(e.id, { sourceType: v as Evidence["sourceType"] })}>
                <SelectTrigger id={`ev-st-${e.id}`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["report", "dataset", "publication", "observation", "expert_input", "other"].map((t) => (
                    <SelectItem key={t} value={t}>
                      {t.replace("_", " ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field id={`ev-d-${e.id}`} label="Date">
              <Input id={`ev-d-${e.id}`} type="date" value={e.date ?? ""} onChange={(x) => set(e.id, { date: x.target.value || undefined })} />
            </Field>
            <Field id={`ev-u-${e.id}`} label="URL (optional)">
              <Input id={`ev-u-${e.id}`} type="url" value={e.url ?? ""} maxLength={500} onChange={(x) => set(e.id, { url: x.target.value || undefined })} />
            </Field>
            <Field id={`ev-k-${e.id}`} label="Classification">
              <div className="flex gap-2" role="radiogroup" aria-label="Classification">
                {(["fact", "assumption"] as const).map((k) => (
                  <Button
                    key={k}
                    type="button"
                    role="radio"
                    aria-checked={e.kind === k}
                    variant={e.kind === k ? "default" : "outline"}
                    size="sm"
                    onClick={() => set(e.id, { kind: k, verificationStatus: k === "assumption" ? "unverified" : e.verificationStatus })}
                  >
                    {k === "fact" ? "Verified fact" : "Assumption"}
                  </Button>
                ))}
              </div>
            </Field>
            <div className="md:col-span-2">
              <Field id={`ev-n-${e.id}`} label="Notes">
                <Textarea id={`ev-n-${e.id}`} rows={2} maxLength={2000} value={e.notes ?? ""} onChange={(x) => set(e.id, { notes: x.target.value })} />
              </Field>
            </div>
          </div>
        </fieldset>
      ))}
      <Button variant="outline" onClick={add}>
        <Plus /> Add evidence
      </Button>
    </div>
  );
}

export function AlternativesStep({ draft, update }: StepProps) {
  const set = (id: string, patch: Partial<{ name: string; description: string }>) =>
    update({ alternatives: draft.alternatives.map((a) => (a.id === id ? { ...a, ...patch } : a)) });
  return (
    <div className="space-y-4">
      <div className="rounded-md border bg-muted/40 p-3 text-xs text-muted-foreground">
        All alternatives here are user-provided. System-generated suggestions will only appear when a connected backend service produces them.
      </div>
      {draft.alternatives.length === 0 && <EmptyState icon={ListChecks} title="No alternatives yet" description="Add at least two options to compare." />}
      {draft.alternatives.map((a, i) => (
        <div key={a.id} className="rounded-lg border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground">ALT-{String.fromCharCode(65 + (i % 26))}</span>
              <Badge variant="secondary">User-provided</Badge>
            </div>
            <Button variant="ghost" size="sm" onClick={() => update({ alternatives: draft.alternatives.filter((x) => x.id !== a.id) })} aria-label={`Remove alternative ${i + 1}`}>
              <Trash2 />
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Field id={`alt-n-${a.id}`} label="Name" required>
              <Input id={`alt-n-${a.id}`} value={a.name} maxLength={120} onChange={(e) => set(a.id, { name: e.target.value })} />
            </Field>
            <div className="md:col-span-2">
              <Field id={`alt-d-${a.id}`} label="Description">
                <Textarea id={`alt-d-${a.id}`} rows={2} maxLength={1000} value={a.description} onChange={(e) => set(a.id, { description: e.target.value })} />
              </Field>
            </div>
          </div>
        </div>
      ))}
      <Button variant="outline" onClick={() => update({ alternatives: [...draft.alternatives, { id: newId(), name: "", description: "", origin: "user" }] })}>
        <Plus /> Add alternative
      </Button>
    </div>
  );
}

export function CriteriaStep({ draft, update }: StepProps) {
  const total = weightTotal(draft.criteria);
  const ok = Math.abs(total - 100) < 0.01;
  const set = (id: string, patch: Partial<AnalysisDraft["criteria"][number]>) =>
    update({ criteria: draft.criteria.map((c) => (c.id === id ? { ...c, ...patch } : c)) });
  const distribute = () => {
    const n = draft.criteria.length;
    if (!n) return;
    const base = Math.floor((100 / n) * 100) / 100;
    update({ criteria: draft.criteria.map((c, i) => ({ ...c, weight: i === n - 1 ? Math.round((100 - base * (n - 1)) * 100) / 100 : base })) });
  };
  return (
    <div className="space-y-4">
      <div className={cn("flex flex-wrap items-center justify-between gap-3 rounded-md border p-3 text-sm", ok ? "border-success/40 bg-success/5" : "border-warning/50 bg-warning/10")} aria-live="polite">
        <span>
          Total weight: <strong className="tabular-nums">{total}%</strong> {ok ? "— consistent" : "— must equal 100%"}
        </span>
        <Button size="sm" variant="outline" onClick={distribute} disabled={!draft.criteria.length}>
          Distribute equally
        </Button>
      </div>
      {draft.criteria.length === 0 && <EmptyState icon={Scale} title="No criteria yet" description="Add the criteria the alternatives will be judged against." />}
      {draft.criteria.map((c, i) => (
        <div key={c.id} className="rounded-lg border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground">CRITERION #{i + 1}</span>
            <Button variant="ghost" size="sm" onClick={() => update({ criteria: draft.criteria.filter((x) => x.id !== c.id) })} aria-label={`Remove criterion ${i + 1}`}>
              <Trash2 />
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="md:col-span-2">
              <Field id={`cr-n-${c.id}`} label="Name" required>
                <Input id={`cr-n-${c.id}`} value={c.name} maxLength={120} onChange={(e) => set(c.id, { name: e.target.value })} />
              </Field>
            </div>
            <Field id={`cr-t-${c.id}`} label="Type">
              <Select value={c.type} onValueChange={(v) => set(c.id, { type: v as "benefit" | "cost" })}>
                <SelectTrigger id={`cr-t-${c.id}`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="benefit">Benefit (higher is better)</SelectItem>
                  <SelectItem value="cost">Cost (lower is better)</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field id={`cr-w-${c.id}`} label="Weight (%)" required>
              <Input id={`cr-w-${c.id}`} type="number" min={0} max={100} step="0.5" value={Number.isFinite(c.weight) ? c.weight : ""} onChange={(e) => set(c.id, { weight: e.target.value === "" ? NaN : Number(e.target.value) })} />
            </Field>
            <div className="md:col-span-2">
              <Field id={`cr-d-${c.id}`} label="Description">
                <Input id={`cr-d-${c.id}`} value={c.description ?? ""} maxLength={500} onChange={(e) => set(c.id, { description: e.target.value })} />
              </Field>
            </div>
            <Field id={`cr-u-${c.id}`} label="Unit">
              <Input id={`cr-u-${c.id}`} value={c.unit ?? ""} maxLength={40} placeholder="e.g. hours, USD" onChange={(e) => set(c.id, { unit: e.target.value || undefined })} />
            </Field>
            <Field id={`cr-m-${c.id}`} label="Min. acceptable threshold">
              <Input id={`cr-m-${c.id}`} type="number" value={c.minThreshold ?? ""} onChange={(e) => set(c.id, { minThreshold: e.target.value === "" ? undefined : Number(e.target.value) })} />
            </Field>
          </div>
        </div>
      ))}
      <Button variant="outline" onClick={() => update({ criteria: [...draft.criteria, { id: newId(), name: "", type: "benefit", weight: 0 }] })}>
        <Plus /> Add criterion
      </Button>
    </div>
  );
}
