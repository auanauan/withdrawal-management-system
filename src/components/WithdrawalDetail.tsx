"use client";

import { X, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { Withdrawal } from "@/types/withdrawal";
import { format } from "date-fns";
import { th } from "date-fns/locale";

interface WithdrawalDetailProps {
  withdrawal: Withdrawal;
  onClose: () => void;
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

export default function WithdrawalDetail({
  withdrawal,
  onClose,
}: WithdrawalDetailProps) {
  const StatusIcon = statusConfig[withdrawal.status].icon;

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), "dd MMM yyyy HH:mm", { locale: th });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              รายละเอียดการถอนเงิน
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Transaction ID: {withdrawal.id}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-3">
            <span
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${
                statusConfig[withdrawal.status].color
              }`}
            >
              <StatusIcon className="w-4 h-4" />
              {statusConfig[withdrawal.status].label}
            </span>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">ชื่อผู้ใช้</p>
                <p className="text-lg font-semibold text-gray-900">
                  {withdrawal.userName}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">ธนาคาร</p>
                <p className="text-lg font-semibold text-gray-900">
                  {withdrawal.bank}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">เลขบัญชี</p>
                <p className="text-lg font-semibold text-gray-900">
                  {withdrawal.accountNumber}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">จำนวนเงิน</p>
                <p className="text-2xl font-bold text-blue-600">
                  ฿
                  {withdrawal.amount.toLocaleString("th-TH", {
                    minimumFractionDigits: 2,
                  })}
                </p>
              </div>
            </div>

            {withdrawal.note && (
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-1">หมายเหตุ</p>
                <p className="text-gray-900">{withdrawal.note}</p>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              ประวัติสถานะ
            </h3>
            <div className="space-y-3">
              {withdrawal.history.map((item, index) => {
                const config = statusConfig[item.status];
                const HistoryIcon = config.icon;
                const isLast = index === withdrawal.history.length - 1;

                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`p-2 rounded-full ${config.color}`}>
                        <HistoryIcon className="w-4 h-4" />
                      </div>
                      {!isLast && (
                        <div className="w-0.5 h-full bg-gray-200 my-1" />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <p className="font-medium text-gray-900">
                        {config.label}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatDate(item.at)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {withdrawal.attachments.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                ไฟล์แนบ
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {withdrawal.attachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    {attachment.type === "image" && attachment.url && (
                      <img
                        src={attachment.url}
                        alt={attachment.name}
                        className="w-full h-32 object-cover rounded mb-2"
                      />
                    )}
                    {attachment.type === "video" && attachment.url && (
                      <video
                        src={attachment.url}
                        controls
                        className="w-full h-32 object-cover rounded mb-2"
                      />
                    )}
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {attachment.name}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">
                      {attachment.type}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4">
            <button
              onClick={onClose}
              className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              ปิด
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
