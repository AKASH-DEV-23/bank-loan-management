import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";

import {
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Phone,
  User,
  MapPin,
} from "lucide-react";

import { motion } from "framer-motion";

import { useAuthStore } from "@/store/authStore";

import AuthBackground from "@/components/auth/AuthBackground";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function RegisterPage() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const registerUser = useAuthStore((state) => state.register);

  const isRegistering = useAuthStore((state) => state.isRegistering);

  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    registerUser(data, navigate);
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
          <Card className="border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl rounded-3xl p-6 text-white">
            <div className="space-y-1 mb-5 text-center">
              <h1 className="text-4xl font-black tracking-tight">
                Create Account
              </h1>

              <p className="text-slate-400">Register your customer account.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
              <div className="relative">
                <User className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Full Name"
                  className="pl-10 h-10 bg-white/5 border-white/10 text-white placeholder:text-slate-500"
                  {...register("name")}
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                <Input
                  type="email"
                  placeholder="Email"
                  className="pl-10 h-10 bg-white/5 border-white/10 text-white placeholder:text-slate-500"
                  {...register("email")}
                />
              </div>

              <div className="relative">
                <Phone className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Phone"
                  className="pl-10 h-10 bg-white/5 border-white/10 text-white placeholder:text-slate-500"
                  {...register("phone")}
                />
              </div>

              <div className="relative">
                <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Address"
                  className="pl-10 h-10 bg-white/5 border-white/10 text-white placeholder:text-slate-500"
                  {...register("address")}
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />

                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="pl-10 pr-10 h-10 bg-white/5 border-white/10 text-white placeholder:text-slate-500"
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

              <Button
                type="submit"
                disabled={isRegistering}
                className="w-full h-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold"
              >
                {isRegistering ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    Registering...
                  </>
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>

            <div className="mt-8 text-center text-sm text-slate-400">
              Already have an account?
              <Link
                to="/login"
                className="text-blue-400 hover:text-blue-300 ml-1 font-medium"
              >
                Login
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

export default RegisterPage;
