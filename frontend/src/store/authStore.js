import { create } from "zustand";

import { toast } from "sonner";

import { api } from "@/api/axios";

export const useAuthStore = create((set) => ({

    authUser: null,

    isCheckingAuth: true,

    isLoggingIn: false,

    isRegistering: false,

    isUpdatingProfile: false,

    setAuthUser: (user) =>
        set({ authUser: user }),

    checkAuth: async () => {

        try {

            const response =
                await api.get("/api/auth/me");

            set({
                authUser: response.data.data,
            });

        } catch (error) {

            set({
                authUser: null,
            });

        } finally {

            set({
                isCheckingAuth: false,
            });
        }
    },

    login: async (data, navigate) => {

        set({
            isLoggingIn: true,
        });

        try {

            const response =
                await api.post(
                    "/api/auth/login",
                    data
                );

            const user = response.data.data;

            set({
                authUser: user,
            });

            toast.success(
                "Login successful"
            );

            if (user.role === "ADMIN") {

                navigate("/admin/dashboard");
            }

            else if (user.role === "CUSTOMER") {

                navigate("/customer/dashboard");
            }

            else if (user.role === "EMPLOYEE") {

                navigate("/employee/dashboard");
            }

        } catch (error) {

            toast.error(
                error.response?.data?.message
                || "Login failed"
            );

        } finally {

            set({
                isLoggingIn: false,
            });
        }
    },

    register: async (data, navigate) => {

        set({
            isRegistering: true,
        });

        try {

            await api.post(
                "/api/auth/register",
                data
            );

            toast.success(
                "Registration successful"
            );

            navigate("/login");

        } catch (error) {

            toast.error(
                error.response?.data?.message
                || "Registration failed"
            );

        } finally {

            set({
                isRegistering: false,
            });
        }
    },

    logout: async (navigate) => {

        try {

            await api.post(
                "/api/auth/logout"
            );

            set({
                authUser: null,
            });

            toast.success(
                "Logged out successfully"
            );

            navigate("/login");

        } catch (error) {

            toast.error(
                error.response?.data?.message
                || "Logout failed"
            );
        }
    },
}));