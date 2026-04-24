import { h as createLucideIcon, u as useAuth, i as useSaveProfile, r as reactExports, j as jsxRuntimeExports, U as User, k as Label, I as Input, f as Award, d as Button } from "./index-Dpc21FcZ.js";
import { C as Card, a as CardHeader, b as CardTitle, d as CardDescription, c as CardContent } from "./card-FpxD5uWF.js";
import { S as Skeleton } from "./skeleton-Dqb-pj86.js";
import { u as ue } from "./index-CnFkvxEB.js";
import { m as motion } from "./proxy-wc-Epku5.js";
import { M as Mail } from "./mail-DElIWK4d.js";
import { I as Info } from "./info-xo3nZ1-R.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email address.";
  if (values.cgpa < 0 || values.cgpa > 10)
    errors.cgpa = "CGPA must be between 0.00 and 10.00.";
  return errors;
}
function StudentProfilePage() {
  const { profile, profileLoading } = useAuth();
  const saveProfile = useSaveProfile();
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    cgpa: 0
  });
  const [errors, setErrors] = reactExports.useState({});
  const [touched, setTouched] = reactExports.useState({});
  reactExports.useEffect(() => {
    if (profile) {
      setForm({ name: profile.name, email: profile.email, cgpa: profile.cgpa });
    }
  }, [profile]);
  function handleChange(field, value) {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      setErrors(validateForm(updated));
    }
  }
  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateForm(form));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const allTouched = { name: true, email: true, cgpa: true };
    setTouched(allTouched);
    const newErrors = validateForm(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    try {
      await saveProfile.mutateAsync(form);
      ue.success("Profile updated successfully!");
    } catch {
      ue.error("Failed to save profile. Please try again.");
    }
  }
  const isDirty = profile ? form.name !== profile.name || form.email !== profile.email || form.cgpa !== profile.cgpa : false;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-2xl mx-auto space-y-6",
      "data-ocid": "student-profile.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -12 },
            animate: { opacity: 1, y: 0 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "My Profile" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Manage your personal details and academic information." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.1 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "border-b border-border pb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display font-semibold flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-primary" }),
                  "Personal Information"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Your CGPA determines eligibility for internships — keep it up to date." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-6", children: profileLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-40" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-32" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "profile-name",
                      className: "flex items-center gap-1.5 text-sm font-medium",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5" }),
                        " Full Name"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "profile-name",
                      value: form.name,
                      onChange: (e) => handleChange("name", e.target.value),
                      onBlur: () => handleBlur("name"),
                      placeholder: "e.g. Arjun Sharma",
                      "aria-invalid": !!errors.name,
                      className: errors.name && touched.name ? "border-destructive" : "",
                      "data-ocid": "student-profile.name.input"
                    }
                  ),
                  errors.name && touched.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "student-profile.name.field_error",
                      children: errors.name
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "profile-email",
                      className: "flex items-center gap-1.5 text-sm font-medium",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-3.5 h-3.5" }),
                        " Email Address"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "profile-email",
                      type: "email",
                      value: form.email,
                      onChange: (e) => handleChange("email", e.target.value),
                      onBlur: () => handleBlur("email"),
                      placeholder: "you@university.edu",
                      "aria-invalid": !!errors.email,
                      className: errors.email && touched.email ? "border-destructive" : "",
                      "data-ocid": "student-profile.email.input"
                    }
                  ),
                  errors.email && touched.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "student-profile.email.field_error",
                      children: errors.email
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "profile-cgpa",
                      className: "flex items-center gap-1.5 text-sm font-medium",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-3.5 h-3.5" }),
                        " CGPA (0.0 – 10.0)"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "profile-cgpa",
                      type: "number",
                      step: "0.01",
                      min: "0",
                      max: "10",
                      value: form.cgpa,
                      onChange: (e) => handleChange(
                        "cgpa",
                        Number.parseFloat(e.target.value) || 0
                      ),
                      onBlur: () => handleBlur("cgpa"),
                      "aria-invalid": !!errors.cgpa,
                      className: `w-36 ${errors.cgpa && touched.cgpa ? "border-destructive" : ""}`,
                      "data-ocid": "student-profile.cgpa.input"
                    }
                  ),
                  errors.cgpa && touched.cgpa && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "student-profile.cgpa.field_error",
                      children: errors.cgpa
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-3 h-3" }),
                    "Higher CGPA unlocks more internship opportunities."
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2 border-t border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      disabled: saveProfile.isPending || !isDirty,
                      className: "gap-2",
                      "data-ocid": "student-profile.save.submit_button",
                      children: saveProfile.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-ocid": "student-profile.save.loading_state", children: "Saving…" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
                        " Save Changes"
                      ] })
                    }
                  ),
                  saveProfile.isSuccess && !isDirty && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-sm text-emerald-600 font-medium",
                      "data-ocid": "student-profile.save.success_state",
                      children: "✓ Profile saved"
                    }
                  )
                ] })
              ] }) })
            ] })
          }
        ),
        profile && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.2 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wider", children: "Account Details" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-1.5 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Registered" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: new Date(
                    Number(profile.registrationDate / 1000000n)
                  ).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                  }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Principal ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono text-xs text-foreground break-all bg-background rounded px-2 py-1", children: profile.userId.toString() })
                ] })
              ] })
            ] }) })
          }
        )
      ]
    }
  );
}
export {
  StudentProfilePage as default
};
