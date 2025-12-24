import {
  WithdrawalFormData,
  AttachmentType,
  WithdrawalAPI,
} from "@/types/withdrawal";
import { mockWithdrawals } from "./mockData";

let withdrawals = [...mockWithdrawals];

export const mockApi = {
  getWithdrawals: async (): Promise<WithdrawalAPI[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [...withdrawals];
  },

  getWithdrawalById: async (id: string): Promise<WithdrawalAPI | null> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return withdrawals.find((w) => w.id === id) || null;
  },

  createWithdrawal: async (
    data: WithdrawalFormData
  ): Promise<WithdrawalAPI> => {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const newWithdrawal: WithdrawalAPI = {
      id: `wd_${Date.now()}`,
      userName: data.userName,
      accountNumber: data.accountNumber,
      bank: data.bank,
      amount: data.amount,
      currency: "THB",
      status: "pending",
      createdAt: new Date().toISOString(),
      history: [
        {
          status: "pending",
          at: new Date().toISOString(),
        },
      ],
      attachments: [],
      note: data.note,
    };

    // If form includes files, upload them and attach results
    if (data.attachments && data.attachments.length > 0) {
      try {
        const uploaded = await Promise.all(
          data.attachments.map((f) => mockApi.uploadFile(f as File))
        );

        newWithdrawal.attachments = uploaded.map((u) => ({
          id: u.id,
          type: u.type,
          name: u.name,
          url: u.url,
        }));
      } catch {
        // ignore upload errors in mock, keep attachments empty
      }
    }

    withdrawals = [newWithdrawal, ...withdrawals];
    return newWithdrawal;
  },

  uploadFile: async (
    file: File
  ): Promise<{
    id: string;
    url: string;
    type: AttachmentType;
    name: string;
  }> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const mime = file.type || "";
    let type: AttachmentType = "document";

    if (mime.startsWith("image/")) type = "image";
    else if (mime.startsWith("video/")) type = "video";

    return {
      id: `att_${Date.now()}`,
      url: URL.createObjectURL(file),
      type,
      name: file.name,
    };
  },
};
