"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useActionState } from "react";
import { Lock, Eye, EyeOff, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { signIn } from "./actions";

export default function DashboardLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction, isPending] = useActionState(signIn, null);

  return (
    <div className="min-h-screen bg-[#002537] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-2">
            <Image
              src="/logo.png"
              alt="ABBYTO Logo"
              width={160}
              height={45}
              className="object-contain brightness-0 invert"
            />
          </div>
          <p className="text-gray-400 text-sm">Agent Portal — Restricted Access</p>
        </div>

        <Card className="p-8 shadow-2xl border-0">
          <div className="text-center mb-8">
            <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Lock className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-2xl font-heading font-bold text-gray-900">
              Agent Login
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              This area is restricted to ABBYTO staff only.
            </p>
          </div>

          <form action={formAction} className="space-y-5">
            {/* Email field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  required
                  className="pl-10"
                />
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Password field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  required
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Error message */}
            {state?.error && (
              <p className="text-sm text-accent bg-red-50 border border-red-100 rounded-md px-4 py-2.5">
                {state.error}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={isPending}
            >
              {isPending ? "Signing in..." : "Sign In to Dashboard"}
            </Button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-6">
            Not an ABBYTO agent?{" "}
            <Link href="/" className="text-primary hover:underline">
              Return to website
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
