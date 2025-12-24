export type WithdrawalStatus =
  | "pending"
  | "processing"
  | "completed"
  | "failed"
  | "canceled";

export type AttachmentType = "image" | "video" | "document";

export interface StatusHistory {
  status: WithdrawalStatus;
  at: string;
}

export interface Attachment {
  id: string;
  type: AttachmentType;
  name: string;
  url: string;
}

export interface Withdrawal {
  id: string;
  userName: string;
  accountNumber: string;
  bank: string;
  amount: number;
  status: WithdrawalStatus;
  createdAt: string;
  history: StatusHistory[];
  attachments: Attachment[];
  note?: string;
}

export interface WithdrawalAPI {
  id: string;
  userName: string;
  accountNumber: string;
  bank: string;
  amount: number;
  currency: string;
  status: WithdrawalStatus;
  createdAt: string;
  history: StatusHistory[];
  attachments: Attachment[];
  note?: string;
}

export interface WithdrawalFormData {
  userName: string;
  accountNumber: string;
  bank: string;
  amount: number;
  note?: string;
  attachments?: File[];
}
