'use client';

import { useState } from 'react';
import { Upload, X, File, Image, Video } from 'lucide-react';

interface FileUploadProps {
  onFilesChange: (files: File[]) => void;
  maxSize?: number;
}

export default function FileUpload({ onFilesChange, maxSize = 10 }: FileUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<{ [key: string]: string }>({});
  const [error, setError] = useState<string>('');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    setError('');

    const oversizedFiles = selectedFiles.filter(
      file => file.size > maxSize * 1024 * 1024
    );

    if (oversizedFiles.length > 0) {
      setError(`ไฟล์บางไฟล์มีขนาดเกิน ${maxSize}MB`);
      return;
    }

    selectedFiles.forEach(file => {
      if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        const url = URL.createObjectURL(file);
        setPreviews(prev => ({ ...prev, [file.name]: url }));
      }
    });

    const newFiles = [...files, ...selectedFiles];
    setFiles(newFiles);
    onFilesChange(newFiles);
  };

  const removeFile = (fileName: string) => {
    const newFiles = files.filter(f => f.name !== fileName);
    setFiles(newFiles);
    onFilesChange(newFiles);

    if (previews[fileName]) {
      URL.revokeObjectURL(previews[fileName]);
      const newPreviews = { ...previews };
      delete newPreviews[fileName];
      setPreviews(newPreviews);
    }
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) return <Image className="w-5 h-5" />;
    if (file.type.startsWith('video/')) return <Video className="w-5 h-5" />;
    return <File className="w-5 h-5" />;
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
        <input
          type="file"
          id="file-upload"
          className="hidden"
          multiple
          accept="image/*,video/*,.pdf"
          onChange={handleFileSelect}
        />
        <label htmlFor="file-upload" className="cursor-pointer">
          <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
          <p className="text-sm text-gray-600">
            คลิกเพื่อเลือกไฟล์ หรือลากไฟล์มาวางที่นี่
          </p>
          <p className="text-xs text-gray-500 mt-1">
            รองรับ: รูปภาพ, วิดีโอ, PDF (สูงสุด {maxSize}MB)
          </p>
        </label>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {files.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700">
            ไฟล์ที่เลือก ({files.length})
          </p>
          {files.map(file => (
            <div
              key={file.name}
              className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg"
            >
              {previews[file.name] ? (
                file.type.startsWith('image/') ? (
                  <img
                    src={previews[file.name]}
                    alt={file.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                ) : (
                  <video
                    src={previews[file.name]}
                    className="w-16 h-16 object-cover rounded"
                  />
                )
              ) : (
                <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                  {getFileIcon(file)}
                </div>
              )}

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {file.name}
                </p>
                <p className="text-xs text-gray-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>

              <button
                onClick={() => removeFile(file.name)}
                className="p-1 hover:bg-gray-200 rounded"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}