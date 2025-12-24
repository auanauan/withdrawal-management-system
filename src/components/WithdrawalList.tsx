"use client";

import { Withdrawal } from "@/types/withdrawal";
import { Clock, CheckCircle, XCircle, AlertCircle, Eye } from "lucide-react";
import { format } from "date-fns";
import { th } from "date-fns/locale";

interface WithdrawalListProps {
  withdrawals: Withdrawal[];
  onViewDetail: (withdrawal: Withdrawal) => void;
  loading?: boolean;
}

const statusConfig = {
  pending: {
    label: "รอดำเนินการ",
    color: "bg-yellow-100 text-yellow-800",
    icon: Clock,
  },
  processing: {
    label: "กำลังดำเนินการ",
    color: "bg-blue-100 text-blue-800",
    icon: AlertCircle,
  },
  completed: {
    label: "สำเร็จ",
    color: "bg-green-100 text-green-800",
    icon: CheckCircle,
  },
  failed: { label: "ล้มเหลว", color: "bg-red-100 text-red-800", icon: XCircle },
  canceled: {
    label: "ยกเลิก",
    color: "bg-gray-100 text-gray-800",
    icon: XCircle,
  },
};

export default function WithdrawalList({
  withdrawals,
  onViewDetail,
  loading,
}: WithdrawalListProps) {
  const formatDate = (dateString: string) => {
    return format(new Date(dateString), "dd MMM yyyy HH:mm", { locale: th });
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-600">กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  if (withdrawals.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          ไม่พบข้อมูล
        </h3>
        <p className="text-gray-600">ไม่มีรายการที่ตรงกับการค้นหาของคุณ</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {withdrawals.map((withdrawal) => {
        const StatusIcon = statusConfig[withdrawal.status].icon;
        const latestHistory = withdrawal.history[withdrawal.history.length - 1];

        return (
          <div
            key={withdrawal.id}
            className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {withdrawal.userName}
                  </h3>
                  <span
                    className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                      statusConfig[withdrawal.status].color
                    }`}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {statusConfig[withdrawal.status].label}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 mb-1">ธนาคาร</p>
                    <p className="font-medium text-gray-900">
                      {withdrawal.bank}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">เลขบัญชี</p>
                    <p className="font-medium text-gray-900">
                      {withdrawal.accountNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">จำนวนเงิน</p>
                    <p className="font-bold text-blue-600">
                      ฿
                      {withdrawal.amount.toLocaleString("th-TH", {
                        minimumFractionDigits: 2,
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">อัปเดตล่าสุด</p>
                    <p className="font-medium text-gray-900">
                      {formatDate(latestHistory.at)}
                    </p>
                  </div>
                </div>

                {withdrawal.note && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-sm text-gray-600 line-clamp-2">
                      <span className="font-medium">หมายเหตุ:</span>{" "}
                      {withdrawal.note}
                    </p>
                  </div>
                )}

                {withdrawal.attachments.length > 0 && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                    <span>📎 {withdrawal.attachments.length} ไฟล์แนบ</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => onViewDetail(withdrawal)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium text-sm whitespace-nowrap"
              >
                <Eye className="w-4 h-4" />
                ดูรายละเอียด
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-400">
                Transaction ID:{" "}
                <span className="font-mono">{withdrawal.id}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
