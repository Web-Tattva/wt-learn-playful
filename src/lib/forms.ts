/**
 * Form submission. Client-safe: never import data.ts or content JSON here, or the whole
 * content tree ends up in the browser bundle. The page reads `site.forms.endpoint` on the
 * server and passes it to the form component, which passes it in here.
 *
 * Today:
 * - if `endpoint` is set (site.json forms.endpoint), POSTs JSON to it;
 * - otherwise it is a stub that validates and resolves successfully with a mock reference ID.
 * A backend can replace this body later; the form UI does not change.
 */
import {
  admissionsFormSchema,
  contactFormSchema,
  trialFormSchema,
  type AdmissionsFormInput,
  type ContactFormInput,
  type FormKind,
  type SubmitFormResult,
  type TrialFormInput,
} from "./schema";

type FormPayload =
  | { kind: "contact"; input: ContactFormInput }
  | { kind: "admissions"; input: AdmissionsFormInput }
  | { kind: "trial"; input: TrialFormInput };

function mockReference(kind: FormKind): string {
  const prefix = kind === "admissions" ? "ADM" : kind === "trial" ? "TRL" : "MSG";
  const code = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${code}`;
}

export async function submitForm(payload: FormPayload, endpoint: string): Promise<SubmitFormResult>;
export async function submitForm(kind: "contact", input: ContactFormInput, endpoint: string): Promise<SubmitFormResult>;
export async function submitForm(
  kindOrPayload: FormPayload | "contact",
  inputOrEndpoint: ContactFormInput | string,
  maybeEndpoint?: string,
): Promise<SubmitFormResult> {
  const payload: FormPayload =
    typeof kindOrPayload === "string"
      ? { kind: kindOrPayload, input: inputOrEndpoint as ContactFormInput }
      : kindOrPayload;
  const endpoint = typeof kindOrPayload === "string" ? (maybeEndpoint ?? "") : (inputOrEndpoint as string);

  const schema =
    payload.kind === "admissions"
      ? admissionsFormSchema
      : payload.kind === "trial"
        ? trialFormSchema
        : contactFormSchema;

  const parsed = schema.safeParse(payload.input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const { company, ...values } = parsed.data as { company?: string; [key: string]: unknown };
  if (company) return { ok: true, referenceId: mockReference(payload.kind) };

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[submitForm stub] ${payload.kind}`, values);
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { ok: true, referenceId: mockReference(payload.kind) };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: payload.kind, ...values }),
    });
    return res.ok ? { ok: true, referenceId: mockReference(payload.kind) } : { ok: false, error: "network" };
  } catch {
    return { ok: false, error: "network" };
  }
}
