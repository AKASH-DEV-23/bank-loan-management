import { create } from "zustand";

import { api } from "@/api/axios";

import { toast } from "sonner";

export const useLoanStore = create((set) => ({

    loanProducts: [],

    isLoading: false,

    fetchLoanProducts: async () => {

        try {

            set({
                isLoading: true,
            });

            const response =
                await api.get(
                    "/api/loan-products"
                );

            set({
                loanProducts:
                    response.data.data,
            });

        } catch (error) {

            toast.error(
                "Failed to fetch loans"
            );

        } finally {

            set({
                isLoading: false,
            });
        }
    },

    createLoanProduct: async (data) => {

        try {

            await api.post(
                "/api/loan-products",
                data
            );

            toast.success(
                "Loan product created"
            );

        } catch (error) {

            toast.error(
                error.response?.data?.message
                || "Failed"
            );
        }
    },

    deleteLoanProduct: async (id) => {

        try {

            await api.delete(
                `/api/loan-products/${id}`
            );

            set((state) => ({

                loanProducts:
                    state.loanProducts.filter(
                        (loan) =>
                            loan.loanProductId !== id
                    ),
            }));

            toast.success(
                "Loan deleted"
            );

        } catch (error) {

            toast.error(
                "Delete failed"
            );
        }
    },

    updateLoanProduct: async (

        id,
        data,

    ) => {

        try {

            await api.put(

                `/api/loan-products/${id}`,

                data
            );

            toast.success(
                "Loan updated successfully"
            );

        } catch (error) {

            toast.error(
                error.response?.data?.message
                || "Update failed"
            );
        }
    },

}));