"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Info, LoaderCircle, LogIn } from "lucide-react";
import { toast } from "sonner";
import { IntegrationError, signIn } from "@/lib/integrations";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

/**
 * Demo login form. Validates input and calls the `signIn` integration point,
 * which reports demo mode — it never pretends the user is logged in.
 */
export function LoginForm() {
  const uid = useId();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const id = identifier.trim();
    const isPhone = /^[6-9]\d{9}$/.test(id);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(id);
    if (!isPhone && !isEmail) {
      setError("कृपया मान्य मोबाइल नंबर (10 अंक) या ईमेल लिखें।");
      return;
    }
    if (password.length < 6) {
      setError("पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const result = await signIn(id, password);
      setNotice(result.message);
      toast("डेमो मोड", { description: "लॉगिन सेवा अभी कनेक्ट नहीं है।" });
    } catch (err) {
      setError(err instanceof IntegrationError ? err.message : "कुछ गड़बड़ हो गई। कृपया दोबारा प्रयास करें।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form noValidate onSubmit={onSubmit}>
      <h2 className="font-display text-2xl font-bold text-navy-900">लॉगिन करें</h2>
      <p className="mt-1.5 text-sm text-muted">अपने पंजीकृत मोबाइल नंबर या ईमेल से लॉगिन करें।</p>

      <div className="mt-7 grid gap-5">
        <div>
          <Label htmlFor={`${uid}-id`}>मोबाइल नंबर या ईमेल</Label>
          <Input
            id={`${uid}-id`}
            className="mt-2"
            autoComplete="username"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="98XXXXXXXX या name@example.com"
            aria-invalid={!!error && !identifier}
          />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor={`${uid}-pw`}>पासवर्ड</Label>
            <button
              type="button"
              onClick={() => toast("डेमो मोड", { description: "पासवर्ड रीसेट सेवा बैकएंड जुड़ने के बाद उपलब्ध होगी।" })}
              className="text-sm font-semibold text-saffron-700 hover:underline"
            >
              पासवर्ड भूल गए?
            </button>
          </div>
          <div className="relative mt-2">
            <Input
              id={`${uid}-pw`}
              type={show ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="pr-11"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-navy-50"
              aria-label={show ? "पासवर्ड छिपाएँ" : "पासवर्ड दिखाएँ"}
            >
              {show ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <div aria-live="polite">
        {error && (
          <p role="alert" className="mt-4 text-sm font-medium text-danger">
            {error}
          </p>
        )}
        {notice && (
          <p className="mt-4 flex gap-2 rounded-btn border border-dashed border-saffron-400/60 bg-saffron-50 px-3.5 py-2.5 text-sm text-saffron-800">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {notice}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" className="mt-6 w-full" disabled={loading}>
        {loading ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <LogIn aria-hidden="true" />}
        {loading ? "जाँच हो रही है…" : "लॉगिन"}
      </Button>

      <p className="mt-6 text-center text-sm text-muted">
        नए विद्यार्थी हैं?{" "}
        <Link href="/courses" className="font-semibold text-navy-900 underline-offset-4 hover:underline">
          कोर्स देखें और नामांकन करें
        </Link>
      </p>
    </form>
  );
}
