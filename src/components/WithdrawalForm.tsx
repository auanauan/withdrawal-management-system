"use client";

import { useState } from "react";
import { X, Check, AlertCircle, Upload as UploadIcon } from "lucide-react";

interface WithdrawalFormData {
  userName: string;
  accountNumber: string;
  bank: string;
  amount: number;
  note: string;
  attachments: File[];
}

interface WithdrawalFormProps {
  onSubmit: (data: WithdrawalFormData) => Promise<void>;
  onClose: () => void;
}

interface FileItem {
  uid: string;
  name: string;
  status: 'uploading' | 'done' | 'error';
  url?: string;
  percent?: number;
  response?: string;
  file?: File;
}

const banks = ["BBL", "KBANK", "SCB", "KTB", "TMB", "BAY"];

export default function WithdrawalForm({ onSubmit, onClose }: WithdrawalFormProps) {
  const [formData, setFormData] = useState<WithdrawalFormData>({
    userName: "",
    accountNumber: "",
    bank: "",
    amount: 0,
    note: "",
    attachments: [],
  });

  const [fileList, setFileList] = useState<FileItem[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.userName.trim()) {
      newErrors.userName = "กรุณากรอกชื่อผู้ใช้";
    }

    if (!formData.accountNumber.trim()) {
      newErrors.accountNumber = "กรุณากรอกเลขบัญชี";
    }

    if (!formData.bank) {
      newErrors.bank = "กรุณาเลือกธนาคาร";
    }

    if (formData.amount <= 0) {
      newErrors.amount = "กรุณากรอกจำนวนเงินที่มากกว่า 0";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      setLoading(true);
      
      // Get only successfully uploaded files
      const uploadedFiles = fileList
        .filter(f => f.status === 'done' && f.file)
        .map(f => f.file!);
      
      await onSubmit({
        ...formData,
        attachments: uploadedFiles
      });
      
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (error) {
      setErrors({ submit: "เกิดข้อผิดพลาดในการส่งข้อมูล" });
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles = Array.from(files).map((file, index) => ({
      uid: Date.now().toString() + index,
      name: file.name,
      status: 'uploading' as const,
      percent: 0,
      file: file,
    }));

    setFileList([...fileList, ...newFiles]);

    // Simulate upload
    for (let i = 0; i < newFiles.length; i++) {
      const fileItem = newFiles[i];
      
      // Simulate progress
      for (let progress = 0; progress <= 100; progress += 20) {
        await new Promise(resolve => setTimeout(resolve, 200));
        setFileList(prev => prev.map(f => 
          f.uid === fileItem.uid 
            ? { ...f, percent: progress }
            : f
        ));
      }

      // Mark as done
      setFileList(prev => prev.map(f => 
        f.uid === fileItem.uid 
          ? { ...f, status: 'done' as const, percent: 100 }
          : f
      ));
    }
  };

  const removeFile = (uid: string) => {
    setFileList(fileList.filter(f => f.uid !== uid));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'uploading': return 'text-blue-600 bg-blue-50';
      case 'done': return 'text-green-600 bg-green-50';
      case 'error': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'uploading': return 'กำลังอัพโหลด';
      case 'done': return 'สำเร็จ';
      case 'error': return 'ผิดพลาด';
      default: return '';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-hidden shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">สร้างรายการถอนเงิน</h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mx-6 mt-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
            <Check className="w-5 h-5" />
            <span>สร้างรายการถอนเงินสำเร็จ</span>
          </div>
        )}

        {/* Form Content */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-140px)]">
          {/* User Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              ชื่อผู้ใช้ <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.userName}
              onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
              className={`w-full px-3.5 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow ${
                errors.userName ? "border-red-300 bg-red-50" : "border-gray-200"
              }`}
              placeholder="กรอกชื่อผู้ใช้"
            />
            {errors.userName && (
              <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.userName}
              </p>
            )}
          </div>

          {/* Bank */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              ธนาคาร <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.bank}
              onChange={(e) => setFormData({ ...formData, bank: e.target.value })}
              className={`w-full px-3.5 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow ${
                errors.bank ? "border-red-300 bg-red-50" : "border-gray-200"
              }`}
            >
              <option value="">เลือกธนาคาร</option>
              {banks.map((bank) => (
                <option key={bank} value={bank}>
                  {bank}
                </option>
              ))}
            </select>
            {errors.bank && (
              <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.bank}
              </p>
            )}
          </div>

          {/* Account Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              เลขบัญชี <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.accountNumber}
              onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
              className={`w-full px-3.5 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow ${
                errors.accountNumber ? "border-red-300 bg-red-50" : "border-gray-200"
              }`}
              placeholder="xxx-xxx-xxxx"
            />
            {errors.accountNumber && (
              <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.accountNumber}
              </p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              จำนวนเงิน (THB) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={formData.amount || ""}
              onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
              className={`w-full px-3.5 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow ${
                errors.amount ? "border-red-300 bg-red-50" : "border-gray-200"
              }`}
              placeholder="0.00"
              min="0"
              step="0.01"
            />
            {errors.amount && (
              <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.amount}
              </p>
            )}
          </div>

          {/* Note */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              หมายเหตุ
            </label>
            <textarea
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow resize-none"
              placeholder="หมายเหตุเพิ่มเติม (ถ้ามี)"
              rows={3}
            />
          </div>

          {/* File Upload - Ant Design Style */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              แนบไฟล์
            </label>
            
            <label className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-500 cursor-pointer transition-all">
              <UploadIcon className="w-4 h-4" />
              <span className="text-sm font-medium">Upload</span>
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {/* File List */}
            {fileList.length > 0 && (
              <div className="mt-4 space-y-2">
                {fileList.map((file) => (
                  <div key={file.uid} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-700 truncate">{file.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded ${getStatusColor(file.status)}`}>
                          {getStatusText(file.status)}
                        </span>
                      </div>
                      {file.status === 'uploading' && file.percent !== undefined && (
                        <div className="mt-2">
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div 
                              className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                              style={{ width: `${file.percent}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500 mt-1">{file.percent}%</span>
                        </div>
                      )}
                      {file.status === 'error' && file.response && (
                        <p className="text-xs text-red-600 mt-1">{file.response}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(file.uid)}
                      className="ml-3 p-1 hover:bg-gray-100 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Error Message */}
          {errors.submit && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {errors.submit}
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="flex gap-3 px-6 py-4 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
          >
            ยกเลิก
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading || success}
            className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 transition-colors text-sm font-medium flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                กำลังบันทึก...
              </>
            ) : success ? (
              <>
                <Check className="w-4 h-4" />
                สำเร็จ
              </>
            ) : (
              "บันทึก"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}