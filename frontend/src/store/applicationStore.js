import { create } from "zustand";

import { toast } from "sonner";

import { api } from "@/api/axios";

export const useApplicationStore = create((set, get) => ({

    applications: [],

    isLoading: false,

    /*
    =========================
    APPLY LOAN
    =========================
    */

    applyLoan: async (data) => {

        try {

            await api.post(

                "/api/loan-applications",

                data
            );

            toast.success(
                "Loan application submitted"
            );

            get().fetchMyApplications();

        } catch (error) {

            toast.error(

                error.response?.data?.message

                || "Application failed"
            );
        }
    },

    /*
    =========================
    CUSTOMER APPLICATIONS
    =========================
    */

    fetchMyApplications: async () => {

        set({
            isLoading: true,
        });

        try {

            const response = await api.get(

                "/api/loan-applications/my"
            );

            set({

                applications:
                    response.data.data
                    || response.data,

            });

        } catch (error) {

            toast.error(
                "Failed to fetch applications"
            );

        } finally {

            set({
                isLoading: false,
            });
        }
    },

    /*
    =========================
    ADMIN / EMPLOYEE
    =========================
    */

    fetchAllApplications: async () => {

        set({
            isLoading: true,
        });

        try {

            const response = await api.get(

                "/api/loan-applications"
            );

            set({

                applications:
                    response.data.data
                    || response.data,

            });

        } catch (error) {

            toast.error(
                "Failed to fetch applications"
            );

        } finally {

            set({
                isLoading: false,
            });
        }
    },

    /*
    =========================
    APPROVE / REJECT
    =========================
    */

    updateApplicationStatus: async (

        id,
        status

    ) => {

        try {

            await api.put(

                `/api/loan-applications/${id}/status`,

                {
                    status,
                }
            );

            set((state) => ({

                applications:

                    state.applications.map((app) =>

                        app.applicationId === id

                            ? {
                                ...app,
                                approvalStatus: status,
                            }

                            : app
                    ),
            }));

            toast.success(
                `Application ${status.toLowerCase()}`
            );

        } catch (error) {

            toast.error(

                error.response?.data?.message

                || "Status update failed"
            );
        }
    },

    /*
    =========================
    CLEAR
    =========================
    */

    clearApplications: () => {

        set({
            applications: [],
        });
    },

}));