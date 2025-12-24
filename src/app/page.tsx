"use client";

import { useEffect, useState } from "react";
import { Plus, RefreshCw } from "lucide-react";
import { Withdrawal } from "@/types/withdrawal";
import { useWithdrawalStore } from "@/store/withdrawalStore";
import WithdrawalList from "@/components/WithdrawalList";
import WithdrawalForm from "@/components/WithdrawalForm";
import WithdrawalDetail from "@/components/WithdrawalDetail";
import FilterBar from "@/components/FilterBar";

export default function Home() {
  const {
    loading,
    statusFilter,
    searchQuery,
    fetchWithdrawals,
    createWithdrawal,
    setStatusFilter,
    setSearchQuery,
    getFilteredWithdrawals,
    getStats,
  } = useWithdrawalStore();

  const [showForm, setShowForm] = useState(false);
  const [selectedWithdrawal, setSelectedWithdrawal] =
    useState<Withdrawal | null>(null);

  useEffect(() => {
    fetchWithdrawals();
  }, [fetchWithdrawals]);

  const filteredWithdrawals = getFilteredWithdrawals();
  const stats = getStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                ระบบจัดการการถอนเงิน
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Withdrawal Management System
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={fetchWithdrawals}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-5 h-5 ${loading ? "animate-spin" : ""}`}
                />
                รีเฟรช
              </button>
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-lg hover:shadow-xl"
              >
                <Plus className="w-5 h-5" />
                สร้างรายการใหม่
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-1">ทั้งหมด</p>
            <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-1">รอดำเนินการ</p>
            <p className="text-3xl font-bold text-yellow-600">
              {stats.pending}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-1">กำลังดำเนินการ</p>
            <p className="text-3xl font-bold text-blue-600">
              {stats.processing}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-1">สำเร็จ</p>
            <p className="text-3xl font-bold text-green-600">
              {stats.completed}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-1">มูลค่ารวม</p>
            <p className="text-2xl font-bold text-indigo-600">
              ฿{stats.totalAmount.toLocaleString("th-TH")}
            </p>
          </div>
        </div>

        <div className="mb-6">
          <FilterBar
            onStatusChange={setStatusFilter}
            onSearchChange={setSearchQuery}
            currentStatus={statusFilter}
            searchQuery={searchQuery}
          />
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-600">
            แสดง {filteredWithdrawals.length} จาก {stats.total} รายการ
          </p>
        </div>

        <WithdrawalList
          withdrawals={filteredWithdrawals}
          onViewDetail={setSelectedWithdrawal}
          loading={loading}
        />
      </main>

      {showForm && (
        <WithdrawalForm
          onSubmit={async (data) => {
            await createWithdrawal(data);
          }}
          onClose={() => setShowForm(false)}
        />
      )}

      {selectedWithdrawal && (
        <WithdrawalDetail
          withdrawal={selectedWithdrawal}
          onClose={() => setSelectedWithdrawal(null)}
        />
      )}

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-600">
            Withdrawal Management System © 2025 | Thanakrit Mangkang auaaan_💲
          </p>
        </div>
      </footer>
    </div>
  );
}
