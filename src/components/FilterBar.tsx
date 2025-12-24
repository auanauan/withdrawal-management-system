'use client';

import { Search } from 'lucide-react';
import { WithdrawalStatus } from '@/types/withdrawal';

interface FilterBarProps {
  onStatusChange: (status: WithdrawalStatus | 'all') => void;
  onSearchChange: (query: string) => void;
  currentStatus: WithdrawalStatus | 'all';
  searchQuery: string;
}

const statusOptions: { value: WithdrawalStatus | 'all'; label: string; color: string }[] = [
  { value: 'all', label: 'ทั้งหมด', color: 'bg-gray-100 text-gray-800' },
  { value: 'pending', label: 'รอดำเนินการ', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'processing', label: 'กำลังดำเนินการ', color: 'bg-blue-100 text-blue-800' },
  { value: 'completed', label: 'สำเร็จ', color: 'bg-green-100 text-green-800' },
  { value: 'failed', label: 'ล้มเหลว', color: 'bg-red-100 text-red-800' },
  { value: 'canceled', label: 'ยกเลิก', color: 'bg-gray-100 text-gray-800' },
];

export default function FilterBar({
  onStatusChange,
  onSearchChange,
  currentStatus,
  searchQuery
}: FilterBarProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4 space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="ค้นหาด้วยชื่อ, เลขบัญชี, Transaction ID..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {statusOptions.map(option => (
          <button
            key={option.value}
            onClick={() => onStatusChange(option.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              currentStatus === option.value
                ? option.color + ' ring-2 ring-offset-2 ring-blue-500'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}