export type MailTmAddress = {
  name?: string;
  address: string;
};

export type MailTmDomain = {
  id: string;
  domain: string;
  isActive: boolean;
  isPrivate: boolean;
};

export type MailTmAccount = {
  id: string;
  address: string;
};

export type MailTmToken = {
  token: string;
  id: string;
};

export type MailTmMessageSummary = {
  id: string;
  subject: string;
  intro: string;
  from: MailTmAddress;
  to: MailTmAddress[];
  seen: boolean;
  hasAttachments: boolean;
  createdAt: string;
};

export type MailTmMessageDetail = MailTmMessageSummary & {
  text?: string;
  html?: string[];
};

export type MailTmHydraCollection<T> = {
  "hydra:member": T[];
  "hydra:totalItems"?: number;
};

export type MailTmSession = {
  accountId: string;
  address: string;
  password: string;
  token: string;
  createdAt: number;
};

export class MailTmError extends Error {
  constructor(
    message: string,
    public status?: number
  ) {
    super(message);
    this.name = "MailTmError";
  }
}