export type TempMailFrom = {
  name?: string;
  address: string;
};

export type TempMailMessageSummary = {
  id: string;
  subject: string;
  intro: string;
  from: TempMailFrom;
  seen: boolean;
  hasAttachments: boolean;
  createdAt: string;
};

export type TempMailMessageDetail = TempMailMessageSummary & {
  text?: string;
  html?: string[];
};

export type GrabMailSession = {
  address: string;
  createdAt: number;
};

export class GrabMailError extends Error {
  constructor(
    message: string,
    public status?: number
  ) {
    super(message);
    this.name = "GrabMailError";
  }
}