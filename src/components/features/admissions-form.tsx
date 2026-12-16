"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { CheckboxField, SelectField, TextareaField, TextField } from "@/components/forms/fields";
import { Badge, Button, Card, CardContent, Icon } from "@/components/primitives";
import { submitForm } from "@/lib/forms";
import {
  admissionsFormSchema,
  type AdmissionsFormInput,
  type Batch,
  type Program,
  type UiStrings,
} from "@/lib/schema";
import { cn } from "@/lib/utils";

type AdmissionsFormProps = {
  programs: Program[];
  batches: Batch[];
  copy: UiStrings["admissions"];
  formCopy: UiStrings["form"];
  privacy: { label: string; href: string | null };
  endpoint: string;
};

/**
 * 4-step Admissions / Join form:
 * 1. Program & Batch -> 2. Student / Member Details -> 3. Parent / Guardian Contact -> 4. Review & Submit.
 * Prefills program/batch from ?program=...&batch=... URL parameters if present.
 */
export function AdmissionsForm({
  programs,
  batches,
  copy,
  formCopy,
  privacy,
  endpoint,
}: AdmissionsFormProps) {
  const [step, setStep] = useState(0);
  const [refId, setRefId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState(false);

  const defaultProgram = programs[0]?.slug ?? "";
  const defaultBatch = batches.find((b) => b.program === defaultProgram)?.id ?? batches[0]?.id ?? "";

  const form = useForm<AdmissionsFormInput>({
    resolver: zodResolver(admissionsFormSchema),
    defaultValues: {
      program: defaultProgram,
      batch: defaultBatch,
      studentName: "",
      studentAge: "",
      parentName: "",
      phone: "",
      email: "",
      notes: "",
      consent: false,
      company: "",
    },
    mode: "onTouched",
  });

  const { control, handleSubmit, trigger, watch, setValue, register, reset, formState } = form;
  const selectedProgram = watch("program");
  const values = watch();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = params.get("program");
    const b = params.get("batch");
    if (p && programs.some((item) => item.slug === p)) {
      setValue("program", p);
    }
    if (b && batches.some((item) => item.id === b)) {
      setValue("batch", b);
    }
  }, [programs, batches, setValue]);

  const filteredBatches = useMemo(() => {
    const matching = batches.filter((b) => b.program === selectedProgram);
    return matching.length > 0 ? matching : batches;
  }, [batches, selectedProgram]);

  useEffect(() => {
    if (!filteredBatches.some((b) => b.id === values.batch) && filteredBatches[0]) {
      setValue("batch", filteredBatches[0].id);
    }
  }, [filteredBatches, values.batch, setValue]);

  async function nextStep() {
    const fieldsByStep: (keyof AdmissionsFormInput)[][] = [
      ["program", "batch"],
      ["studentName", "studentAge"],
      ["parentName", "phone", "email"],
    ];
    const ok = await trigger(fieldsByStep[step] ?? []);
    if (ok) setStep((s) => Math.min(3, s + 1));
  }

  async function onSubmit(data: AdmissionsFormInput) {
    setSubmitError(false);
    const result = await submitForm({ kind: "admissions", input: data }, endpoint);
    if (result.ok) {
      setRefId(result.referenceId ?? "ADM-1001");
      reset();
    } else {
      setSubmitError(true);
    }
  }

  if (refId) {
    return (
      <Card className="mx-auto max-w-2xl rounded-3xl border-2 border-success/40 bg-card shadow-md">
        <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-success/15 text-success">
            <Icon name="circle-check" className="size-8" />
          </span>
          <h2 className="font-heading text-2xl font-bold text-foreground">{copy.successTitle}</h2>
          <p className="max-w-md text-muted-foreground">{copy.successMessage}</p>
          <div className="rounded-2xl bg-secondary px-5 py-3 text-sm font-bold text-secondary-foreground">
            {copy.referenceLabel}: <span className="font-heading text-lg text-primary">{refId}</span>
          </div>
          <Button
            type="button"
            variant="outline"
            className="mt-2 h-11 rounded-full px-6 font-bold"
            onClick={() => {
              setRefId(null);
              setStep(0);
            }}
          >
            {copy.newApplication}
          </Button>
        </CardContent>
      </Card>
    );
  }

  const programObj = programs.find((p) => p.slug === values.program);
  const batchObj = batches.find((b) => b.id === values.batch);

  return (
    <Card className="mx-auto max-w-2xl rounded-3xl border-2 bg-card shadow-md">
      <CardContent className="space-y-6 p-6 sm:p-8">
        {/* Stepper */}
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Steps">
          {copy.steps.map((label, i) => (
            <li
              key={label}
              className={cn(
                "flex items-center gap-2 rounded-2xl border px-3 py-2 text-xs font-bold transition-colors",
                i === step
                  ? "border-primary bg-primary/10 text-primary"
                  : i < step
                    ? "border-success/40 bg-success/10 text-success"
                    : "border-border bg-muted/40 text-muted-foreground",
              )}
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-background text-xs font-bold shadow-xs">
                {i < step ? <Icon name="check" className="size-3.5" /> : i + 1}
              </span>
              <span className="truncate">{label}</span>
            </li>
          ))}
        </ol>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <input type="text" tabIndex={-1} autoComplete="off" className="sr-only" {...register("company")} />

          {step === 0 ? (
            <div className="space-y-4">
              <SelectField
                control={control}
                name="program"
                label={copy.fields.program}
                options={programs.map((p) => ({ value: p.slug, label: `${p.title} (${p.ageGroup})` }))}
                errorMessages={formCopy.errors}
              />
              <SelectField
                control={control}
                name="batch"
                label={copy.fields.batch}
                options={filteredBatches.map((b) => ({
                  value: b.id,
                  label: `${b.name} · ${b.time} (${b.seatsLeft} seats left)`,
                }))}
                errorMessages={formCopy.errors}
              />
            </div>
          ) : null}

          {step === 1 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                control={control}
                name="studentName"
                label={copy.fields.studentName}
                placeholder={formCopy.placeholders.name}
                errorMessages={formCopy.errors}
              />
              <TextField
                control={control}
                name="studentAge"
                label={copy.fields.studentAge}
                placeholder="e.g. 3.5 years"
                errorMessages={formCopy.errors}
              />
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-4">
              <TextField
                control={control}
                name="parentName"
                label={copy.fields.parentName}
                placeholder={formCopy.placeholders.name}
                errorMessages={formCopy.errors}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  control={control}
                  name="phone"
                  label={copy.fields.phone}
                  placeholder={formCopy.placeholders.phone}
                  type="tel"
                  errorMessages={formCopy.errors}
                />
                <TextField
                  control={control}
                  name="email"
                  label={`${copy.fields.email} (${formCopy.optional})`}
                  placeholder={formCopy.placeholders.email}
                  type="email"
                  errorMessages={formCopy.errors}
                />
              </div>
              <TextareaField
                control={control}
                name="notes"
                label={`${copy.fields.notes} (${formCopy.optional})`}
                placeholder={formCopy.placeholders.message}
                errorMessages={formCopy.errors}
              />
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-4">
              <div className="rounded-2xl bg-surface p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-heading text-lg font-bold text-foreground">{copy.reviewHeading}</h3>
                  {programObj?.fee ? (
                    <Badge className="rounded-full px-3 py-1 text-xs font-bold">{programObj.fee}</Badge>
                  ) : null}
                </div>
                <dl className="grid gap-2 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-muted-foreground">{copy.fields.program}</dt>
                    <dd className="font-semibold text-foreground">{programObj?.title ?? values.program}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">{copy.fields.batch}</dt>
                    <dd className="font-semibold text-foreground">{batchObj?.name ?? values.batch}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">{copy.fields.studentName}</dt>
                    <dd className="font-semibold text-foreground">
                      {values.studentName} ({values.studentAge})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">{copy.fields.parentName}</dt>
                    <dd className="font-semibold text-foreground">
                      {values.parentName} · {values.phone}
                    </dd>
                  </div>
                </dl>
              </div>

              <CheckboxField
                control={control}
                name="consent"
                errorMessages={formCopy.errors}
                label={
                  <span>
                    {copy.fields.consent}
                    {privacy.href ? (
                      <>
                        {" "}
                        <Link href={privacy.href} className="font-medium underline underline-offset-4">
                          {privacy.label}
                        </Link>
                      </>
                    ) : null}
                  </span>
                }
              />
            </div>
          ) : null}

          {submitError ? (
            <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-sm font-medium text-destructive">
              {formCopy.errorMessage}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {step > 0 ? (
              <Button
                type="button"
                variant="outline"
                className="h-11 rounded-full px-5 font-bold"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                <Icon name="chevron-left" className="size-4" />
                {copy.prevStep}
              </Button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <Button type="button" className="h-11 rounded-full px-6 font-bold" onClick={nextStep}>
                {copy.nextStep}
                <Icon name="arrow-right" className="size-4" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={formState.isSubmitting}
                className="h-11 rounded-full px-6 font-bold"
              >
                {formState.isSubmitting ? copy.submitting : copy.submit}
                <Icon name="sparkles" className="size-4" />
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
