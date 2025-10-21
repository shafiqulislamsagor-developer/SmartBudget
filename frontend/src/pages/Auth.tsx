"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { Link } from "react-router";

interface AuthPageProps {
  mode: "login" | "register";
}

export default function AuthPage({ mode }: AuthPageProps) {
  const isLogin = mode === "login";

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [captchaValue, setCaptchaValue] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!captchaValue) {
      alert("Please complete the reCAPTCHA!");
      return;
    }

    if (!email || !password || (!isLogin && !name)) {
      alert("Please fill all required fields!");
      return;
    }

    if (!isLogin && !terms) {
      alert("You must accept the terms and conditions!");
      return;
    }

    // Submit form data (replace with real API call)
    console.log({ email, name, password, terms, captchaValue });
    alert(`${isLogin ? "Login" : "Register"} submitted!`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white shadow-md rounded-xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {isLogin ? "Login" : "Register"}
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {!isLogin && (
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required={!isLogin}
              />
            </div>
          )}

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {!isLogin && (
            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={terms}
                onCheckedChange={(checked) => setTerms(!!checked)}
              />
              <Label htmlFor="terms" className="text-sm">
                I agree to the Terms and Conditions
              </Label>
            </div>
          )}

          {/* Google reCAPTCHA */}
          <div className="pt-2">
            <ReCAPTCHA
              sitekey="6LdOS_IrAAAAAKsq6ghKZHm6_-NZDmAnYC4pRmqj"
              onChange={(value) => setCaptchaValue(value)}
            />
          </div>

          <Button type="submit" className="w-full mt-4">
            {isLogin ? "Login" : "Register"}
          </Button>
        </form>

        {/* Switch between Login / Register */}
        <div className="text-center mt-4 text-sm text-gray-500">
          {isLogin ? (
            <p>
              Don't have an account?{" "}
              <Link
                to="/auth/register"
                className="text-blue-500 hover:underline"
              >
                Register
              </Link>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <Link to="/auth/login" className="text-blue-500 hover:underline">
                Login
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
