import { create } from "zustand";

import { api } from "@/api/axios";

import { toast } from "sonner";

export const useRepaymentStore = create((set) => ({

    repayments: [],

    isLoading: false,

    fetchRepayments: async () => {

        try {

            set({
                isLoading: true,
            });

            const response =
                await api.get("/api/repayments");

            set({
                repayments: response.data.data,
            });

        } catch (error) {

            toast.error(
                "Failed to fetch repayments"
            );

        } finally {

            set({
                isLoading: false,
            });
        }
    },

    updateRepaymentStatus: async (
        repaymentId,
        status
    ) => {

        try {

            await api.put(

                `/api/repayments/${repaymentId}/status`,

                {
                    paymentStatus: status,
                }
            );

            set((state) => ({

                repayments:

                    state.repayments.map((repayment) =>

                        repayment.repaymentId === repaymentId

                            ? {
                                ...repayment,
                                paymentStatus: status,
                            }

                            : repayment
                    ),
            }));

            toast.success(
                "Repayment updated"
            );

        } catch (error) {

            toast.error(
                "Failed to update repayment"
            );
        }
    },
}));