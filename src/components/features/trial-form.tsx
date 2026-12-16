"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { CheckboxField, SelectField, TextField } from "@/components/forms/fields";
import { Button, Card, CardContent, Icon } from "@/components/primitives";
import { submitForm } from "@/lib/forms";
import { trialFormSchema, type Program, type TrialFormInput, type UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

type TrialFormProps = {
  programs: Program[];
  copy: UiStrings["trial"];
  formCopy: UiStrings["form"];
  privacy: { label: string; href: string | null };
  endpoint: string;
};

/**
 * Free Trial Class / Demo Session booking form with interactive time-slot pills.
 */
export function TrialForm({ programs, copy, formCopy, privacy, endpoint }: TrialFormProps) {
  const [refId, setRefId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState(false);

  const today = new Date();
  today.setDate(today.getDate() + 2);
  const defaultDate = today.toISOString().slice(0, 10);

  const form = useForm<TrialFormInput>({
    resolver: zodResolver(trialFormSchema),
    defaultValues: {
      program: programs[0]?.slug ?? "",
      date: defaultDate,
      slot: copy.slots[0] ?? "",
      studentName: "",
      parentName: "",
      phone: "",
      email: "",
      consent: false,
      company: "",
    },
    mode: "onTouched",
  });

  const { control, handleSubmit, watch, setValue, register, reset, formState } = form;
  const activeSlot = watch("slot");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = params.get("program");
    if (p && programs.some((item) => item.slug === p)) {
      setValue("program", p);
    }
  }, [programs, setValue]);

  async function onSubmit(data: TrialFormInput) {
    setSubmitError(false);
    const result = await submitForm({ kind: "trial", input: data }, endpoint);
    if (result.ok) {
      setRefId(result.referenceId ?? "TRL-2048");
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
            onClick={() => setRefId(null)}
          >
            {copy.bookAnother}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-2xl rounded-3xl border-2 bg-card shadow-md">
      <CardContent className="p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <input type="text" tabIndex={-1} autoComplete="off" className="sr-only" {...register("company")} />

          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              control={control}
              name="program"
              label={copy.selectProgram}
              options={programs.map((p) => ({ value: p.slug, label: `${p.title} (${p.ageGroup})` }))}
              errorMessages={formCopy.errors}
            />
            <TextField
              control={control}
              name="date"
              label={copy.selectDate}
              type="date"
              errorMessages={formCopy.errors}
            />
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-semibold text-foreground">{copy.selectSlot}</span>
            <div className="flex flex-wrap gap-2">
              {copy.slots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setValue("slot", slot, { shouldValidate: true })}
                  className={cn(
                    "h-11 rounded-full border-2 px-4 text-sm font-bold transition-colors",
                    activeSlot === slot
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:bg-accent",
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              control={control}
              name="studentName"
              label={copy.studentName}
              placeholder={formCopy.placeholders.name}
              errorMessages={formCopy.errors}
            />
            <TextField
              control={control}
              name="parentName"
              label={copy.parentName}
              placeholder={formCopy.placeholders.name}
              errorMessages={formCopy.errors}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              control={control}
              name="phone"
              label={copy.phone}
              placeholder={formCopy.placeholders.phone}
              type="tel"
              errorMessages={formCopy.errors}
            />
            <TextField
              control={control}
              name="email"
              label={`${copy.email} (${formCopy.optional})`}
              placeholder={formCopy.placeholders.email}
              type="email"
              errorMessages={formCopy.errors}
            />
          </div>

          <CheckboxField
            control={control}
            name="consent"
            errorMessages={formCopy.errors}
            label={
              <span>
                {copy.consent}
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

          {submitError ? (
            <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-sm font-medium text-destructive">
              {formCopy.errorMessage}
            </p>
          ) : null}

          <Button
            type="submit"
            disabled={formState.isSubmitting}
            className="h-12 w-full rounded-full text-base font-bold"
          >
            {formState.isSubmitting ? copy.submitting : copy.submit}
            <Icon name="calendar" className="size-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
