import { useId } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { PrimaryCTA } from "../../components/common";

const fields = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message", multiline: true },
];

const initialValues = { name: "", email: "", message: "" };
const validationSchema = Yup.object({
  name: Yup.string().trim().required("Enter your name."),
  email: Yup.string().trim().required("Enter your email address.").email("Enter a valid email address."),
  message: Yup.string().trim().required("Enter a message."),
});

async function submitContact(values, { resetForm, setStatus }) {
  setStatus(undefined);
  try {
    const body = new URLSearchParams({ "form-name": "portfolio-contact" });
    fields.forEach(({ name }) => body.set(name, values[name].trim()));
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    if (!response.ok) throw new Error("Submission failed");

    // A static host can return the portfolio shell for an unhandled POST.
    const document = new DOMParser().parseFromString(await response.text(), "text/html");
    if (document.getElementById("root")) throw new Error("No form handler responded");

    resetForm();
    setStatus("success");
  } catch {
    setStatus("failure");
  }
}

function ContactField({ field, form }) {
  const id = useId();
  const { name, label, multiline, ...attributes } = field;
  const error = (form.touched[name] || form.submitCount > 0) && form.errors[name];
  const Input = multiline ? "textarea" : "input";

  return <div className="contact-field">
    <label className="visually-hidden" htmlFor={id}>{label}</label>
    <Input {...form.getFieldProps(name)} {...attributes} id={id} placeholder={label} rows={multiline ? 6 : undefined}
      required disabled={form.isSubmitting} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} />
    {error && <p className="contact-field-error typography-caption" id={`${id}-error`}>{error}</p>}
  </div>;
}

export default function ContactForm() {
  return <div className="contact-card">
    <h2 id="contact-form-heading">Let’s get in touch</h2>
    <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={submitContact}>
      {(form) => <form name="portfolio-contact" method="post" aria-labelledby="contact-form-heading" noValidate onSubmit={form.handleSubmit}>
        {fields.map((field) => <ContactField key={field.name} field={field} form={form} />)}
        <PrimaryCTA label={form.isSubmitting ? "Sending…" : "Send Message"} type="submit" arrow={!form.isSubmitting}
          disabled={form.isSubmitting} aria-busy={form.isSubmitting} className="contact-submit" />
        {form.status === "success" && <p className="contact-confirmation typography-caption" role="status">Thanks for reaching out! I’ll get back to you soon.</p>}
        {form.status === "failure" && <p className="contact-field-error typography-caption" role="alert">Something went wrong. Please try again.</p>}
      </form>}
    </Formik>
  </div>;
}
