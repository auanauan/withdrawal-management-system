import { create } from "zustand";
import {
  Withdrawal,
  WithdrawalFormData,
  WithdrawalStatus,
} from "@/types/withdrawal";
import { mockApi } from "@/lib/mockApi";

interface WithdrawalStore {
  withdrawals: Withdrawal[];
  loading: boolean;
  error: string | null;
  statusFilter: WithdrawalStatus | "all";
  searchQuery: string;

  fetchWithdrawals: () => Promise<void>;
  createWithdrawal: (data: WithdrawalFormData) => Promise<Withdrawal>;
  setStatusFilter: (status: WithdrawalStatus | "all") => void;
  setSearchQuery: (query: string) => void;
  getFilteredWithdrawals: () => Withdrawal[];
  getStats: () => {
    total: number;
    pending: number;
    processing: number;
    completed: number;
    totalAmount: number;
  };
}

export const useWithdrawalStore = create<WithdrawalStore>((set, get) => ({
  withdrawals: [],
  loading: false,
  error: null,
  statusFilter: "all",
  searchQuery: "",

  fetchWithdrawals: async () => {
    try {
      set({ loading: true, error: null });
      const data = await mockApi.getWithdrawals();
      set({ withdrawals: data, loading: false });
    } catch (err) {
      set({ error: "Failed to load withdrawals", loading: false });
    }
  },

  createWithdrawal: async (data: WithdrawalFormData) => {
    try {
      const newWithdrawal = await mockApi.createWithdrawal(data);
      set((state) => ({
        withdrawals: [newWithdrawal, ...state.withdrawals],
      }));
      return newWithdrawal;
    } catch (err) {
      throw new Error("Failed to create withdrawal");
    }
  },

  setStatusFilter: (status) => {
    set({ statusFilter: status });
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  getFilteredWithdrawals: () => {
    const { withdrawals, statusFilter, searchQuery } = get();

    return withdrawals.filter((w) => {
      const matchesStatus = statusFilter === "all" || w.status === statusFilter;
      const matchesSearch =
        searchQuery === "" ||
        w.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.accountNumber.includes(searchQuery) ||
        w.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.bank.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  },

  getStats: () => {
    const { withdrawals } = get();

    const total = withdrawals.length;
    const pending = withdrawals.filter((w) => w.status === "pending").length;
    const processing = withdrawals.filter(
      (w) => w.status === "processing"
    ).length;
    const completed = withdrawals.filter(
      (w) => w.status === "completed"
    ).length;
    const totalAmount = withdrawals.reduce((sum, w) => sum + w.amount, 0);

    return { total, pending, processing, completed, totalAmount };
  },
}));
