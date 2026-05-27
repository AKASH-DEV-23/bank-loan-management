import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";

import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";

import { motion } from "framer-motion";

import { useAuthStore } from "@/store/authStore";

import AuthBackground from "@/components/auth/AuthBackground";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function LoginPage() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const login = useAuthStore((state) => state.login);

  const isLoggingIn = useAuthStore((state) => state.isLoggingIn);

  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    login(data, navigate);
  };

  return (
    <div className="min-h-screen bg-black grid lg:grid-cols-2">
      <AuthBackground />

      <div className="flex items-center justify-center p-6 bg-linear-to-br from-slate-950 via-black to-blue-950">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl rounded-3xl p-8 text-white">
            <div className="space-y-2 mb-8 text-center">
              <h1 className="text-4xl font-black tracking-tight">
                Welcome Back
              </h1>

              <p className="text-slate-400">
                Login to continue managing your loans.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm text-slate-300">Email</label>

                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />

                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="pl-10 h-12 bg-white/5 border-white/10 text-white placeholder:text-slate-500"
                    {...register("email")}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-300">Password</label>

                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />

                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="pl-10 pr-10 h-12 bg-white/5 border-white/10 text-white placeholder:text-slate-500"
                    {...register("password")}
                  />

                  <button
                    type="button"
                    className="absolute right-3 top-3 text-slate-400"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoggingIn}
                className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold"
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </Button>
            </form>

            <div className="mt-8 text-center text-sm text-slate-400">
              Don&apos;t have an account?
              <Link
                to="/register"
                className="text-blue-400 hover:text-blue-300 ml-1 font-medium"
              >
                Register
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

export default LoginPage;
