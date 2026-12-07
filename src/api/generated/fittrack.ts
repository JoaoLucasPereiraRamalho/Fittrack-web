/**
 * Cliente da FitTrack Pro API 1.0.0, a partir do openapi.json.
 * Não editar: rode pnpm api:generate.
 */
import { apiFetch } from '../http';
export type AuthForgotPasswordBody = {
  /**
     * @maxLength 254
     * @pattern ^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$
     */
  email: string;
};

export type AuthLoginBody = {
  /**
     * @minLength 1
     * @maxLength 254
     */
  email: string;
  /**
     * @minLength 1
     * @maxLength 1024
     */
  password: string;
};

export type AuthLogin200DataUserLoadUnit = typeof AuthLogin200DataUserLoadUnit[keyof typeof AuthLogin200DataUserLoadUnit];


export const AuthLogin200DataUserLoadUnit = {
  KG: 'KG',
  LBS: 'LBS',
} as const;

export type AuthLogin200DataUserRole = typeof AuthLogin200DataUserRole[keyof typeof AuthLogin200DataUserRole];


export const AuthLogin200DataUserRole = {
  TRAINER: 'TRAINER',
  STUDENT: 'STUDENT',
} as const;

export type AuthLogin200DataUser = {
  /** @pattern ^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$ */
  email: string;
  emailVerified: boolean;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  loadUnit: AuthLogin200DataUserLoadUnit;
  name: string;
  role: AuthLogin200DataUserRole;
  timezone: string;
};

export type AuthLogin200Data = {
  /** JWT EdDSA; vai em Authorization: Bearer */
  accessToken: string;
  /**
     * Validade do access token em segundos
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  expiresIn: number;
  /** Só no mobile; na web vai no cookie ft_refresh (HttpOnly) */
  refreshToken?: string;
  user: AuthLogin200DataUser;
};

export type AuthLogin200 = {
  data: AuthLogin200Data;
};

export type AuthRefreshBody = {
  /**
     * @minLength 1
     * @maxLength 256
     */
  refreshToken?: string;
};

export type AuthRefresh200Data = {
  /** JWT EdDSA; vai em Authorization: Bearer */
  accessToken: string;
  /**
     * Validade do access token em segundos
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  expiresIn: number;
  /** Só no mobile; na web vai no cookie ft_refresh (HttpOnly) */
  refreshToken?: string;
};

export type AuthRefresh200 = {
  data: AuthRefresh200Data;
};

export type StudentRegistrationRegisterBodyLoadUnit = typeof StudentRegistrationRegisterBodyLoadUnit[keyof typeof StudentRegistrationRegisterBodyLoadUnit];


export const StudentRegistrationRegisterBodyLoadUnit = {
  KG: 'KG',
  LBS: 'LBS',
} as const;

export type StudentRegistrationRegisterBody = {
  acceptedTerms: true;
  /** @pattern ^\d{4}-\d{2}-\d{2}$ */
  birthDate?: string;
  /**
     * @maxLength 254
     * @pattern ^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$
     */
  email: string;
  /**
     * @minLength 1
     * @maxLength 128
     */
  inviteToken?: string;
  loadUnit?: StudentRegistrationRegisterBodyLoadUnit;
  /**
     * @minLength 1
     * @maxLength 120
     */
  name: string;
  /**
     * @minLength 1
     * @maxLength 1024
     */
  password: string;
  timezone: string;
};

export type StudentRegistrationRegister201DataLinkTrainer = {
  cref: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  specialties: string[];
};

/**
 * null para aluno autônomo
 */
export type StudentRegistrationRegister201DataLink = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  startedAt: string;
  status: 'ACTIVE';
  trainer: StudentRegistrationRegister201DataLinkTrainer;
} | null;

export type StudentRegistrationRegister201Data = {
  /** @pattern ^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$ */
  email: string;
  emailVerificationSent: boolean;
  emailVerified: boolean;
  /** null para aluno autônomo */
  link: StudentRegistrationRegister201DataLink;
  name: string;
  role: 'STUDENT';
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  userId: string;
};

export type StudentRegistrationRegister201 = {
  data: StudentRegistrationRegister201Data;
};

export type AuthRegisterTrainerBodyLoadUnit = typeof AuthRegisterTrainerBodyLoadUnit[keyof typeof AuthRegisterTrainerBodyLoadUnit];


export const AuthRegisterTrainerBodyLoadUnit = {
  KG: 'KG',
  LBS: 'LBS',
} as const;

export type AuthRegisterTrainerBody = {
  acceptedTerms: true;
  /** @pattern ^\d{1,6}-[GP]\/[A-Z]{2}$ */
  cref: string;
  /**
     * @maxLength 254
     * @pattern ^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$
     */
  email: string;
  loadUnit?: AuthRegisterTrainerBodyLoadUnit;
  /**
     * @minLength 1
     * @maxLength 120
     */
  name: string;
  password: string;
  /**
     * @maxItems 10
     * @items.minLength 1
     * @items.maxLength 60
     */
  specialties?: string[];
  timezone: string;
};

export type AuthRegisterTrainer201DataTrainerProfile = {
  cref: string;
  specialties: string[];
};

export type AuthRegisterTrainer201Data = {
  /** @pattern ^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$ */
  email: string;
  emailVerificationSent: boolean;
  emailVerified: boolean;
  name: string;
  role: 'TRAINER';
  trainerProfile: AuthRegisterTrainer201DataTrainerProfile;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  userId: string;
};

export type AuthRegisterTrainer201 = {
  data: AuthRegisterTrainer201Data;
};

export type AuthResendVerificationBody = {
  /**
     * @maxLength 254
     * @pattern ^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$
     */
  email: string;
};

export type AuthResetPasswordBody = {
  password: string;
  /**
     * @minLength 1
     * @maxLength 256
     */
  token: string;
};

export type AuthListSessions200DataItemClient = typeof AuthListSessions200DataItemClient[keyof typeof AuthListSessions200DataItemClient];


export const AuthListSessions200DataItemClient = {
  WEB: 'WEB',
  MOBILE: 'MOBILE',
} as const;

export type AuthListSessions200DataItem = {
  client: AuthListSessions200DataItemClient;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** Sessão do token que fez a consulta */
  current: boolean;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  lastUsedAt: string;
  /** @nullable */
  userAgent: string | null;
};

export type AuthListSessions200 = {
  data: AuthListSessions200DataItem[];
};

export type AuthVerifyEmailBody = {
  /**
     * @minLength 1
     * @maxLength 256
     */
  token: string;
};

export type CatalogEquipment200DataItem = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

export type CatalogEquipment200 = {
  data: CatalogEquipment200DataItem[];
};

export type CatalogMuscleGroups200DataItem = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

export type CatalogMuscleGroups200 = {
  data: CatalogMuscleGroups200DataItem[];
};

export type ConfigGet200Data = {
  appUpdateUrlAndroid: string | null;
  appUpdateUrlIos: string | null;
  /**
     * @maximum 9007199254740991
     * @exclusiveMinimum 0
     */
  inviteExpiresInDays: number;
  /** @pattern ^\d+\.\d+\.\d+$ */
  minAppVersion: string;
  /** @pattern ^\d+\.\d+\.\d+$ */
  minAppVersionAndroid: string;
  /** @pattern ^\d+\.\d+\.\d+$ */
  minAppVersionIos: string;
  /**
     * @maximum 9007199254740991
     * @exclusiveMinimum 0
     */
  sessionEditWindowHours: number;
  /**
     * @maximum 100
     * @exclusiveMinimum 0
     */
  validDayMinCompletedSetsPercent: number;
  /**
     * @maximum 9007199254740991
     * @exclusiveMinimum 0
     */
  validDayMinDurationMinutes: number;
  /**
     * @maximum 9007199254740991
     * @exclusiveMinimum 0
     */
  videoMaxBytes: number;
  /**
     * @maximum 9007199254740991
     * @exclusiveMinimum 0
     */
  videoMaxDurationSeconds: number;
  /**
     * @maximum 7
     * @exclusiveMinimum 0
     */
  weeklyGoalDays: number;
};

export type ConfigGet200 = {
  data: ConfigGet200Data;
};

export type MessagingList200DataItemLastMessage = {
  fromMe: boolean;
  hasAttachment: boolean;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  sentAt: string;
  /** @nullable */
  text: string | null;
} | null;

export type MessagingList200DataItemParticipantRole = typeof MessagingList200DataItemParticipantRole[keyof typeof MessagingList200DataItemParticipantRole];


export const MessagingList200DataItemParticipantRole = {
  TRAINER: 'TRAINER',
  STUDENT: 'STUDENT',
} as const;

export type MessagingList200DataItemParticipant = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  role: MessagingList200DataItemParticipantRole;
};

export type MessagingList200DataItem = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  lastMessage: MessagingList200DataItemLastMessage;
  participant: MessagingList200DataItemParticipant;
  /** Vínculo encerrado: só leitura */
  readOnly: boolean;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  unreadCount: number;
};

export type MessagingList200 = {
  data: MessagingList200DataItem[];
};

export type MessagingHistoryParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
};

export type MessagingHistory200DataItemAttachment = {
  contentType: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  fileId: string;
  fileName: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
} | null;

export type MessagingHistory200DataItemSenderRole = typeof MessagingHistory200DataItemSenderRole[keyof typeof MessagingHistory200DataItemSenderRole];


export const MessagingHistory200DataItemSenderRole = {
  TRAINER: 'TRAINER',
  STUDENT: 'STUDENT',
} as const;

export type MessagingHistory200DataItemSender = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  role: MessagingHistory200DataItemSenderRole;
};

export type MessagingHistory200DataItemStatus = typeof MessagingHistory200DataItemStatus[keyof typeof MessagingHistory200DataItemStatus];


export const MessagingHistory200DataItemStatus = {
  SENT: 'SENT',
  READ: 'READ',
} as const;

export type MessagingHistory200DataItem = {
  attachment: MessagingHistory200DataItemAttachment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  conversationId: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  readAt: string | null;
  sender: MessagingHistory200DataItemSender;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  sentAt: string;
  status: MessagingHistory200DataItemStatus;
  /** @nullable */
  text: string | null;
};

export type MessagingHistory200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type MessagingHistory200 = {
  data: MessagingHistory200DataItem[];
  page: MessagingHistory200Page;
};

export type MessagingSendBody = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  attachmentFileId?: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  messageId: string;
  /** @maxLength 2000 */
  text?: string;
};

export type MessagingSend201DataAttachment = {
  contentType: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  fileId: string;
  fileName: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
} | null;

export type MessagingSend201DataSenderRole = typeof MessagingSend201DataSenderRole[keyof typeof MessagingSend201DataSenderRole];


export const MessagingSend201DataSenderRole = {
  TRAINER: 'TRAINER',
  STUDENT: 'STUDENT',
} as const;

export type MessagingSend201DataSender = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  role: MessagingSend201DataSenderRole;
};

export type MessagingSend201DataStatus = typeof MessagingSend201DataStatus[keyof typeof MessagingSend201DataStatus];


export const MessagingSend201DataStatus = {
  SENT: 'SENT',
  READ: 'READ',
} as const;

export type MessagingSend201Data = {
  attachment: MessagingSend201DataAttachment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  conversationId: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  readAt: string | null;
  sender: MessagingSend201DataSender;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  sentAt: string;
  status: MessagingSend201DataStatus;
  /** @nullable */
  text: string | null;
};

export type MessagingSend201 = {
  data: MessagingSend201Data;
};

export type MessagingAttachmentUrl200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  expiresAt: string;
  url: string;
};

export type MessagingAttachmentUrl200 = {
  data: MessagingAttachmentUrl200Data;
};

export type MessagingReadBody = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  upToMessageId: string;
};

export type MessagingRead200Data = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  conversationId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  marked: number;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  readAt: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  upToMessageId: string;
};

export type MessagingRead200 = {
  data: MessagingRead200Data;
};

export type DashboardGet200DataAgendaItemStudent = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type DashboardGet200DataAgendaItem = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  date: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  mesocycleId: string;
  mesocycleName: string;
  student: DashboardGet200DataAgendaItemStudent;
  type: 'MESOCYCLE_EXPIRING';
};

export type DashboardGet200DataAlertsItem = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  occurredAt: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  rpe: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  sessionId: string;
  student: {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};
  type: 'HIGH_RPE';
} | {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  daysSinceLastWorkout: number;
  student: {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};
  type: 'INACTIVE_4_DAYS';
} | {
  student: {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};
  type: 'NO_MESOCYCLE_NEXT_WEEK';
};

export type DashboardGet200DataCardsActiveStudents = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  value: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  variationThisMonth: number;
};

export type DashboardGet200DataCardsAverageWeeklyFrequency = {
  unit: 'DAYS';
  value: number;
};

export type DashboardGet200DataCardsExpiringMesocycles = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  count: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  withinDays: number;
};

export type DashboardGet200DataCardsWorkoutsToday = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  completed: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  expected: number;
};

export type DashboardGet200DataCards = {
  activeStudents: DashboardGet200DataCardsActiveStudents;
  averageWeeklyFrequency: DashboardGet200DataCardsAverageWeeklyFrequency;
  expiringMesocycles: DashboardGet200DataCardsExpiringMesocycles;
  /**
     * Preenchido quando o chat existir
     * @nullable
     */
  unreadMessages: null;
  workoutsToday: DashboardGet200DataCardsWorkoutsToday;
};

export type DashboardGet200DataRecentActivitiesItemStudent = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type DashboardGet200DataRecentActivitiesItem = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  finishedAt: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  sessionId: string;
  student: DashboardGet200DataRecentActivitiesItemStudent;
  workoutName: string;
};

export type DashboardGet200Data = {
  agenda: DashboardGet200DataAgendaItem[];
  alerts: DashboardGet200DataAlertsItem[];
  cards: DashboardGet200DataCards;
  recentActivities: DashboardGet200DataRecentActivitiesItem[];
};

export type DashboardGet200 = {
  data: DashboardGet200Data;
};

export type ExercisesListParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
  /** @maxLength 100 */
  search?: string;
  /** @pattern ^[A-Z][A-Z0-9_]*$ */
  muscleGroup?: string;
  /** @pattern ^[A-Z][A-Z0-9_]*$ */
  equipment?: string;
  scope?: ExercisesListScope;
};

export type ExercisesListScope = typeof ExercisesListScope[keyof typeof ExercisesListScope];


export const ExercisesListScope = {
  BASE: 'BASE',
  CUSTOM: 'CUSTOM',
  ALL: 'ALL',
} as const;

export type ExercisesList200DataItemEquipment = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

export type ExercisesList200DataItemMuscleGroup = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

/**
 * BASE é somente leitura
 */
export type ExercisesList200DataItemScope = typeof ExercisesList200DataItemScope[keyof typeof ExercisesList200DataItemScope];


export const ExercisesList200DataItemScope = {
  BASE: 'BASE',
  CUSTOM: 'CUSTOM',
} as const;

export type ExercisesList200DataItem = {
  /**
     * Só em exercício base (RN10)
     * @nullable
     */
  badgeKey: string | null;
  equipment: ExercisesList200DataItemEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  inUse: boolean;
  instructions: string[];
  /** @nullable */
  mediaType: string | null;
  /** Mídia enviada, por URL assinada */
  mediaUrl: string | null;
  muscleGroup: ExercisesList200DataItemMuscleGroup;
  name: string;
  /** BASE é somente leitura */
  scope: ExercisesList200DataItemScope;
  thumbnailUrl: string | null;
  /** Link externo (YouTube ou Vimeo) */
  videoUrl: string | null;
};

export type ExercisesList200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type ExercisesList200 = {
  data: ExercisesList200DataItem[];
  page: ExercisesList200Page;
};

export type ExercisesCreateBody = {
  /** @pattern ^[A-Z][A-Z0-9_]*$ */
  equipmentKey: string;
  /**
     * @maxItems 20
     * @items.minLength 1
     * @items.maxLength 500
     */
  instructions?: string[];
  mediaFileId?: string | null;
  /** @pattern ^[A-Z][A-Z0-9_]*$ */
  muscleGroupKey: string;
  /**
     * @minLength 2
     * @maxLength 120
     */
  name: string;
  videoUrl?: string | null;
};

export type ExercisesCreate201DataEquipment = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

export type ExercisesCreate201DataMuscleGroup = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

/**
 * BASE é somente leitura
 */
export type ExercisesCreate201DataScope = typeof ExercisesCreate201DataScope[keyof typeof ExercisesCreate201DataScope];


export const ExercisesCreate201DataScope = {
  BASE: 'BASE',
  CUSTOM: 'CUSTOM',
} as const;

export type ExercisesCreate201Data = {
  /**
     * Só em exercício base (RN10)
     * @nullable
     */
  badgeKey: string | null;
  equipment: ExercisesCreate201DataEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  inUse: boolean;
  instructions: string[];
  /** @nullable */
  mediaType: string | null;
  /** Mídia enviada, por URL assinada */
  mediaUrl: string | null;
  muscleGroup: ExercisesCreate201DataMuscleGroup;
  name: string;
  /** BASE é somente leitura */
  scope: ExercisesCreate201DataScope;
  thumbnailUrl: string | null;
  /** Link externo (YouTube ou Vimeo) */
  videoUrl: string | null;
};

export type ExercisesCreate201 = {
  data: ExercisesCreate201Data;
};

export type ExercisesDetail200DataAlternativesItemEquipment = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

export type ExercisesDetail200DataAlternativesItemMuscleGroup = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

/**
 * BASE é somente leitura
 */
export type ExercisesDetail200DataAlternativesItemScope = typeof ExercisesDetail200DataAlternativesItemScope[keyof typeof ExercisesDetail200DataAlternativesItemScope];


export const ExercisesDetail200DataAlternativesItemScope = {
  BASE: 'BASE',
  CUSTOM: 'CUSTOM',
} as const;

export type ExercisesDetail200DataAlternativesItem = {
  equipment: ExercisesDetail200DataAlternativesItemEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: ExercisesDetail200DataAlternativesItemMuscleGroup;
  name: string;
  /** BASE é somente leitura */
  scope: ExercisesDetail200DataAlternativesItemScope;
};

export type ExercisesDetail200DataEquipment = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

export type ExercisesDetail200DataMuscleGroup = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

/**
 * BASE é somente leitura
 */
export type ExercisesDetail200DataScope = typeof ExercisesDetail200DataScope[keyof typeof ExercisesDetail200DataScope];


export const ExercisesDetail200DataScope = {
  BASE: 'BASE',
  CUSTOM: 'CUSTOM',
} as const;

export type ExercisesDetail200Data = {
  alternatives: ExercisesDetail200DataAlternativesItem[];
  /**
     * Só em exercício base (RN10)
     * @nullable
     */
  badgeKey: string | null;
  equipment: ExercisesDetail200DataEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  inUse: boolean;
  instructions: string[];
  /** @nullable */
  mediaType: string | null;
  /** Mídia enviada, por URL assinada */
  mediaUrl: string | null;
  muscleGroup: ExercisesDetail200DataMuscleGroup;
  name: string;
  /** BASE é somente leitura */
  scope: ExercisesDetail200DataScope;
  thumbnailUrl: string | null;
  /** Link externo (YouTube ou Vimeo) */
  videoUrl: string | null;
};

export type ExercisesDetail200 = {
  data: ExercisesDetail200Data;
};

export type ExercisesUpdateBody = {
  /** @pattern ^[A-Z][A-Z0-9_]*$ */
  equipmentKey?: string;
  /**
     * @maxItems 20
     * @items.minLength 1
     * @items.maxLength 500
     */
  instructions?: string[];
  mediaFileId?: string | null;
  /** @pattern ^[A-Z][A-Z0-9_]*$ */
  muscleGroupKey?: string;
  /**
     * @minLength 2
     * @maxLength 120
     */
  name?: string;
  videoUrl?: string | null;
};

export type ExercisesUpdate200DataEquipment = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

export type ExercisesUpdate200DataMuscleGroup = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

/**
 * BASE é somente leitura
 */
export type ExercisesUpdate200DataScope = typeof ExercisesUpdate200DataScope[keyof typeof ExercisesUpdate200DataScope];


export const ExercisesUpdate200DataScope = {
  BASE: 'BASE',
  CUSTOM: 'CUSTOM',
} as const;

export type ExercisesUpdate200Data = {
  /**
     * Só em exercício base (RN10)
     * @nullable
     */
  badgeKey: string | null;
  equipment: ExercisesUpdate200DataEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  inUse: boolean;
  instructions: string[];
  /** @nullable */
  mediaType: string | null;
  /** Mídia enviada, por URL assinada */
  mediaUrl: string | null;
  muscleGroup: ExercisesUpdate200DataMuscleGroup;
  name: string;
  /** BASE é somente leitura */
  scope: ExercisesUpdate200DataScope;
  thumbnailUrl: string | null;
  /** Link externo (YouTube ou Vimeo) */
  videoUrl: string | null;
};

export type ExercisesUpdate200 = {
  data: ExercisesUpdate200Data;
};

export type ExercisesListAlternatives200DataItemEquipment = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

export type ExercisesListAlternatives200DataItemMuscleGroup = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

/**
 * BASE é somente leitura
 */
export type ExercisesListAlternatives200DataItemScope = typeof ExercisesListAlternatives200DataItemScope[keyof typeof ExercisesListAlternatives200DataItemScope];


export const ExercisesListAlternatives200DataItemScope = {
  BASE: 'BASE',
  CUSTOM: 'CUSTOM',
} as const;

export type ExercisesListAlternatives200DataItem = {
  equipment: ExercisesListAlternatives200DataItemEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: ExercisesListAlternatives200DataItemMuscleGroup;
  name: string;
  /** BASE é somente leitura */
  scope: ExercisesListAlternatives200DataItemScope;
};

export type ExercisesListAlternatives200 = {
  data: ExercisesListAlternatives200DataItem[];
};

export type ExercisesReplaceAlternativesBody = {
  /**
     * @maxItems 10
     * @items.pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
  exerciseIds: string[];
};

export type ExercisesReplaceAlternatives200DataItemEquipment = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

export type ExercisesReplaceAlternatives200DataItemMuscleGroup = {
  /** Chave estável, usada nos filtros (ex.: CHEST) */
  key: string;
  label: string;
};

/**
 * BASE é somente leitura
 */
export type ExercisesReplaceAlternatives200DataItemScope = typeof ExercisesReplaceAlternatives200DataItemScope[keyof typeof ExercisesReplaceAlternatives200DataItemScope];


export const ExercisesReplaceAlternatives200DataItemScope = {
  BASE: 'BASE',
  CUSTOM: 'CUSTOM',
} as const;

export type ExercisesReplaceAlternatives200DataItem = {
  equipment: ExercisesReplaceAlternatives200DataItemEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: ExercisesReplaceAlternatives200DataItemMuscleGroup;
  name: string;
  /** BASE é somente leitura */
  scope: ExercisesReplaceAlternatives200DataItemScope;
};

export type ExercisesReplaceAlternatives200 = {
  data: ExercisesReplaceAlternatives200DataItem[];
};

export type FeedbackSendBodyCategory = typeof FeedbackSendBodyCategory[keyof typeof FeedbackSendBodyCategory];


export const FeedbackSendBodyCategory = {
  BUG: 'BUG',
  SUGGESTION: 'SUGGESTION',
  QUESTION: 'QUESTION',
  OTHER: 'OTHER',
} as const;

export type FeedbackSendBody = {
  category: FeedbackSendBodyCategory;
  /**
     * @minLength 5
     * @maxLength 2000
     */
  message: string;
  /** @maxLength 120 */
  screen?: string;
};

export type FeedbackSend201Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
};

export type FeedbackSend201 = {
  data: FeedbackSend201Data;
};

export type FilesRequestUploadBodyPurpose = typeof FilesRequestUploadBodyPurpose[keyof typeof FilesRequestUploadBodyPurpose];


export const FilesRequestUploadBodyPurpose = {
  EXERCISE_MEDIA: 'EXERCISE_MEDIA',
  STUDENT_DOCUMENT: 'STUDENT_DOCUMENT',
  CHAT_ATTACHMENT: 'CHAT_ATTACHMENT',
  STUDENT_UPLOAD: 'STUDENT_UPLOAD',
} as const;

export type FilesRequestUploadBody = {
  /**
     * @minLength 1
     * @maxLength 100
     */
  contentType: string;
  /**
     * @minLength 1
     * @maxLength 200
     */
  fileName: string;
  purpose: FilesRequestUploadBodyPurpose;
  /**
     * @maximum 9007199254740991
     * @exclusiveMinimum 0
     */
  sizeBytes: number;
};

export type FilesRequestUpload201DataHeaders = {[key: string]: string};

export type FilesRequestUpload201Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  expiresAt: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  fileId: string;
  headers: FilesRequestUpload201DataHeaders;
  /** PUT direto no armazenamento, com os headers abaixo */
  uploadUrl: string;
};

export type FilesRequestUpload201 = {
  data: FilesRequestUpload201Data;
};

export type FilesComplete200DataPurpose = typeof FilesComplete200DataPurpose[keyof typeof FilesComplete200DataPurpose];


export const FilesComplete200DataPurpose = {
  EXERCISE_MEDIA: 'EXERCISE_MEDIA',
  STUDENT_DOCUMENT: 'STUDENT_DOCUMENT',
} as const;

export type FilesComplete200DataStatus = typeof FilesComplete200DataStatus[keyof typeof FilesComplete200DataStatus];


export const FilesComplete200DataStatus = {
  PENDING: 'PENDING',
  READY: 'READY',
} as const;

export type FilesComplete200Data = {
  completedAt: string | null;
  contentType: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  fileName: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  purpose: FilesComplete200DataPurpose;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
  status: FilesComplete200DataStatus;
};

export type FilesComplete200 = {
  data: FilesComplete200Data;
};

export type FilesDownloadUrl200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  expiresAt: string;
  /** GET direto no armazenamento; expira em poucos minutos */
  url: string;
};

export type FilesDownloadUrl200 = {
  data: FilesDownloadUrl200Data;
};

export type TrainerGamificationPortfolioParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
  atRisk?: TrainerGamificationPortfolioAtRisk;
  sort?: TrainerGamificationPortfolioSort;
};

export type TrainerGamificationPortfolioAtRisk = typeof TrainerGamificationPortfolioAtRisk[keyof typeof TrainerGamificationPortfolioAtRisk];


export const TrainerGamificationPortfolioAtRisk = {
  true: 'true',
  false: 'false',
} as const;

export type TrainerGamificationPortfolioSort = typeof TrainerGamificationPortfolioSort[keyof typeof TrainerGamificationPortfolioSort];


export const TrainerGamificationPortfolioSort = {
  currentStreak: 'currentStreak',
  bestStreak: 'bestStreak',
  latestBadgeAt: 'latestBadgeAt',
} as const;

export type TrainerGamificationPortfolio200DataItemLatestBadge = {
  key: string;
  name: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  unlockedAt: string;
} | null;

export type TrainerGamificationPortfolio200DataItemStudent = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type TrainerGamificationPortfolio200DataItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  bestStreak: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  currentStreak: number;
  latestBadge: TrainerGamificationPortfolio200DataItemLatestBadge;
  streakAtRisk: boolean;
  student: TrainerGamificationPortfolio200DataItemStudent;
};

export type TrainerGamificationPortfolio200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type TrainerGamificationPortfolio200 = {
  data: TrainerGamificationPortfolio200DataItem[];
  page: TrainerGamificationPortfolio200Page;
};

export type HealthCheck200DataChecksDatabase = typeof HealthCheck200DataChecksDatabase[keyof typeof HealthCheck200DataChecksDatabase];


export const HealthCheck200DataChecksDatabase = {
  ok: 'ok',
  down: 'down',
} as const;

export type HealthCheck200DataChecks = {
  database: HealthCheck200DataChecksDatabase;
};

export type HealthCheck200DataStatus = typeof HealthCheck200DataStatus[keyof typeof HealthCheck200DataStatus];


export const HealthCheck200DataStatus = {
  ok: 'ok',
  down: 'down',
} as const;

export type HealthCheck200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  checkedAt: string;
  checks: HealthCheck200DataChecks;
  status: HealthCheck200DataStatus;
};

export type HealthCheck200 = {
  data: HealthCheck200Data;
};

export type HealthLive200Data = {
  status: 'ok';
};

export type HealthLive200 = {
  data: HealthLive200Data;
};

export type HealthReady200DataChecksDatabase = typeof HealthReady200DataChecksDatabase[keyof typeof HealthReady200DataChecksDatabase];


export const HealthReady200DataChecksDatabase = {
  ok: 'ok',
  down: 'down',
} as const;

export type HealthReady200DataChecks = {
  database: HealthReady200DataChecksDatabase;
};

export type HealthReady200DataStatus = typeof HealthReady200DataStatus[keyof typeof HealthReady200DataStatus];


export const HealthReady200DataStatus = {
  ok: 'ok',
  down: 'down',
} as const;

export type HealthReady200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  checkedAt: string;
  checks: HealthReady200DataChecks;
  status: HealthReady200DataStatus;
};

export type HealthReady200 = {
  data: HealthReady200Data;
};

export type InvitesListParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
  status?: InvitesListStatus;
};

export type InvitesListStatus = typeof InvitesListStatus[keyof typeof InvitesListStatus];


export const InvitesListStatus = {
  PENDING: 'PENDING',
  USED: 'USED',
  EXPIRED: 'EXPIRED',
  REVOKED: 'REVOKED',
} as const;

export type InvitesList200DataItemStatus = typeof InvitesList200DataItemStatus[keyof typeof InvitesList200DataItemStatus];


export const InvitesList200DataItemStatus = {
  PENDING: 'PENDING',
  USED: 'USED',
  EXPIRED: 'EXPIRED',
  REVOKED: 'REVOKED',
} as const;

export type InvitesList200DataItem = {
  /** Código curto digitado no app, ex.: JS-7K2QX9 */
  code: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  expiresAt: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  invitedEmail: string | null;
  status: InvitesList200DataItemStatus;
};

export type InvitesList200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type InvitesList200 = {
  data: InvitesList200DataItem[];
  page: InvitesList200Page;
};

export type InvitesCreateBody = {
  /**
     * @maxLength 254
     * @pattern ^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$
     */
  email?: string;
};

export type InvitesCreate201DataStatus = typeof InvitesCreate201DataStatus[keyof typeof InvitesCreate201DataStatus];


export const InvitesCreate201DataStatus = {
  PENDING: 'PENDING',
  USED: 'USED',
  EXPIRED: 'EXPIRED',
  REVOKED: 'REVOKED',
} as const;

export type InvitesCreate201Data = {
  /** Código curto digitado no app, ex.: JS-7K2QX9 */
  code: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  expiresAt: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  invitedEmail: string | null;
  /** Conteúdo do QR Code, desenhado pelo cliente */
  qrPayload: string;
  status: InvitesCreate201DataStatus;
  /** Link de uso único; só aparece na criação */
  url: string;
};

export type InvitesCreate201 = {
  data: InvitesCreate201Data;
};

export type InviteAcceptanceAcceptBody = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  inviteId: string;
};

export type InviteAcceptanceAccept201DataTrainer = {
  cref: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  specialties: string[];
};

export type InviteAcceptanceAccept201Data = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  startedAt: string;
  status: 'ACTIVE';
  trainer: InviteAcceptanceAccept201DataTrainer;
};

export type InviteAcceptanceAccept201 = {
  data: InviteAcceptanceAccept201Data;
};

export type InviteLookupResolveParams = {
  /**
   * @minLength 1
   * @maxLength 128
   */
  token?: string;
  /**
   * @minLength 1
   * @maxLength 32
   */
  code?: string;
};

export type InviteLookupResolve200DataTrainer = {
  cref: string;
  name: string;
  specialties: string[];
};

export type InviteLookupResolve200Data = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  inviteId: string;
  trainer: InviteLookupResolve200DataTrainer;
};

export type InviteLookupResolve200 = {
  data: InviteLookupResolve200Data;
};

export type AccountDeletionScheduleBody = {
  /**
     * @minLength 1
     * @maxLength 128
     */
  password: string;
};

export type AccountDeletionSchedule202Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  requestedAt: string;
  /**
     * Quando os dados são apagados; até lá, entrar e cancelar desfaz o pedido
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
  scheduledFor: string;
} | null;

export type AccountDeletionSchedule202 = {
  data: AccountDeletionSchedule202Data;
};

export type ProfileGet200DataLinkTrainer = {
  cref: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  specialties: string[];
};

/**
 * Vínculo ativo do aluno; null para treinador e aluno autônomo
 */
export type ProfileGet200DataLink = {
  status: 'ACTIVE';
  trainer: ProfileGet200DataLinkTrainer;
} | null;

export type ProfileGet200DataLoadUnit = typeof ProfileGet200DataLoadUnit[keyof typeof ProfileGet200DataLoadUnit];


export const ProfileGet200DataLoadUnit = {
  KG: 'KG',
  LBS: 'LBS',
} as const;

export type ProfileGet200DataRole = typeof ProfileGet200DataRole[keyof typeof ProfileGet200DataRole];


export const ProfileGet200DataRole = {
  TRAINER: 'TRAINER',
  STUDENT: 'STUDENT',
} as const;

export type ProfileGet200DataStudentProfileLevel = typeof ProfileGet200DataStudentProfileLevel[keyof typeof ProfileGet200DataStudentProfileLevel] | null;


export const ProfileGet200DataStudentProfileLevel = {
  BEGINNER: 'BEGINNER',
  INTERMEDIATE: 'INTERMEDIATE',
  ADVANCED: 'ADVANCED',
} as const;

/**
 * null para treinador
 */
export type ProfileGet200DataStudentProfile = {
  birthDate: string | null;
  /** @nullable */
  goal: string | null;
  heightCm: number | null;
  level: ProfileGet200DataStudentProfileLevel;
} | null;

/**
 * null para aluno
 */
export type ProfileGet200DataTrainerProfile = {
  cref: string;
  /** Informativo, sem limite de alunos (RN01) */
  plan: string;
  specialties: string[];
} | null;

export type ProfileGet200Data = {
  /** @pattern ^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$ */
  email: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** Vínculo ativo do aluno; null para treinador e aluno autônomo */
  link: ProfileGet200DataLink;
  loadUnit: ProfileGet200DataLoadUnit;
  name: string;
  role: ProfileGet200DataRole;
  /** null para treinador */
  studentProfile: ProfileGet200DataStudentProfile;
  timezone: string;
  /** null para aluno */
  trainerProfile: ProfileGet200DataTrainerProfile;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  unreadNotifications: number;
};

export type ProfileGet200 = {
  data: ProfileGet200Data;
};

export type ProfileUpdateBodyLoadUnit = typeof ProfileUpdateBodyLoadUnit[keyof typeof ProfileUpdateBodyLoadUnit];


export const ProfileUpdateBodyLoadUnit = {
  KG: 'KG',
  LBS: 'LBS',
} as const;

export type ProfileUpdateBody = {
  loadUnit?: ProfileUpdateBodyLoadUnit;
  /**
     * @minLength 1
     * @maxLength 120
     */
  name?: string;
  timezone?: string;
};

export type ProfileUpdate200DataLinkTrainer = {
  cref: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  specialties: string[];
};

/**
 * Vínculo ativo do aluno; null para treinador e aluno autônomo
 */
export type ProfileUpdate200DataLink = {
  status: 'ACTIVE';
  trainer: ProfileUpdate200DataLinkTrainer;
} | null;

export type ProfileUpdate200DataLoadUnit = typeof ProfileUpdate200DataLoadUnit[keyof typeof ProfileUpdate200DataLoadUnit];


export const ProfileUpdate200DataLoadUnit = {
  KG: 'KG',
  LBS: 'LBS',
} as const;

export type ProfileUpdate200DataRole = typeof ProfileUpdate200DataRole[keyof typeof ProfileUpdate200DataRole];


export const ProfileUpdate200DataRole = {
  TRAINER: 'TRAINER',
  STUDENT: 'STUDENT',
} as const;

export type ProfileUpdate200DataStudentProfileLevel = typeof ProfileUpdate200DataStudentProfileLevel[keyof typeof ProfileUpdate200DataStudentProfileLevel] | null;


export const ProfileUpdate200DataStudentProfileLevel = {
  BEGINNER: 'BEGINNER',
  INTERMEDIATE: 'INTERMEDIATE',
  ADVANCED: 'ADVANCED',
} as const;

/**
 * null para treinador
 */
export type ProfileUpdate200DataStudentProfile = {
  birthDate: string | null;
  /** @nullable */
  goal: string | null;
  heightCm: number | null;
  level: ProfileUpdate200DataStudentProfileLevel;
} | null;

/**
 * null para aluno
 */
export type ProfileUpdate200DataTrainerProfile = {
  cref: string;
  /** Informativo, sem limite de alunos (RN01) */
  plan: string;
  specialties: string[];
} | null;

export type ProfileUpdate200Data = {
  /** @pattern ^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$ */
  email: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** Vínculo ativo do aluno; null para treinador e aluno autônomo */
  link: ProfileUpdate200DataLink;
  loadUnit: ProfileUpdate200DataLoadUnit;
  name: string;
  role: ProfileUpdate200DataRole;
  /** null para treinador */
  studentProfile: ProfileUpdate200DataStudentProfile;
  timezone: string;
  /** null para aluno */
  trainerProfile: ProfileUpdate200DataTrainerProfile;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  unreadNotifications: number;
};

export type ProfileUpdate200 = {
  data: ProfileUpdate200Data;
};

export type AnamnesisCurrent200DataExperienceLevel = typeof AnamnesisCurrent200DataExperienceLevel[keyof typeof AnamnesisCurrent200DataExperienceLevel] | null;


export const AnamnesisCurrent200DataExperienceLevel = {
  BEGINNER: 'BEGINNER',
  INTERMEDIATE: 'INTERMEDIATE',
  ADVANCED: 'ADVANCED',
} as const;

export type AnamnesisCurrent200DataExperience = {
  level: AnamnesisCurrent200DataExperienceLevel;
  yearsTraining: number | null;
};

export type AnamnesisCurrent200DataHealthCurrentPainsItem = {
  /**
     * @minLength 1
     * @maxLength 200
     */
  area: string;
  /** @maxLength 500 */
  description: string;
  /**
     * @minimum 0
     * @maximum 10
     */
  severity: number;
};

export type AnamnesisCurrent200DataHealth = {
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  conditions: string[];
  /** @maxItems 20 */
  currentPains: AnamnesisCurrent200DataHealthCurrentPainsItem[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  familyHistory: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  injuries: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  medications: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  restrictions: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  surgeries: string[];
};

export type AnamnesisCurrent200DataLifestyle = {
  routine: string | null;
  sleepHours: number | null;
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  supplements: string[];
  waterLitersPerDay: number | null;
};

export type AnamnesisCurrent200DataObjective = {
  desiredFrequencyPerWeek: number | null;
  goal: string | null;
};

export type AnamnesisCurrent200DataUpdatedByRole = typeof AnamnesisCurrent200DataUpdatedByRole[keyof typeof AnamnesisCurrent200DataUpdatedByRole];


export const AnamnesisCurrent200DataUpdatedByRole = {
  TRAINER: 'TRAINER',
  STUDENT: 'STUDENT',
} as const;

export type AnamnesisCurrent200DataUpdatedBy = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  role: AnamnesisCurrent200DataUpdatedByRole;
};

export type AnamnesisCurrent200Data = {
  experience: AnamnesisCurrent200DataExperience;
  health: AnamnesisCurrent200DataHealth;
  lifestyle: AnamnesisCurrent200DataLifestyle;
  objective: AnamnesisCurrent200DataObjective;
  /** Dores atuais, para o destaque */
  painAlerts: string[];
  previousTraining: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  updatedBy: AnamnesisCurrent200DataUpdatedBy;
  /**
     * Cada salvamento cria uma versão nova
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
} | null;

export type AnamnesisCurrent200 = {
  data: AnamnesisCurrent200Data;
};

export type AnamnesisSaveBodyExperienceLevel = typeof AnamnesisSaveBodyExperienceLevel[keyof typeof AnamnesisSaveBodyExperienceLevel] | null;


export const AnamnesisSaveBodyExperienceLevel = {
  BEGINNER: 'BEGINNER',
  INTERMEDIATE: 'INTERMEDIATE',
  ADVANCED: 'ADVANCED',
} as const;

export type AnamnesisSaveBodyExperience = {
  level?: AnamnesisSaveBodyExperienceLevel;
  yearsTraining?: number | null;
};

export type AnamnesisSaveBodyHealthCurrentPainsItem = {
  /**
     * @minLength 1
     * @maxLength 200
     */
  area: string;
  /** @maxLength 500 */
  description?: string;
  /**
     * @minimum 0
     * @maximum 10
     */
  severity: number;
};

export type AnamnesisSaveBodyHealth = {
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  conditions?: string[];
  /** @maxItems 20 */
  currentPains?: AnamnesisSaveBodyHealthCurrentPainsItem[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  familyHistory?: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  injuries?: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  medications?: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  restrictions?: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  surgeries?: string[];
};

export type AnamnesisSaveBodyLifestyle = {
  routine?: string | null;
  sleepHours?: number | null;
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  supplements?: string[];
  waterLitersPerDay?: number | null;
};

export type AnamnesisSaveBodyObjective = {
  desiredFrequencyPerWeek?: number | null;
  goal?: string | null;
};

export type AnamnesisSaveBody = {
  acceptedHealthDataTerms?: boolean;
  experience?: AnamnesisSaveBodyExperience;
  health?: AnamnesisSaveBodyHealth;
  lifestyle?: AnamnesisSaveBodyLifestyle;
  objective?: AnamnesisSaveBodyObjective;
  previousTraining?: string | null;
};

export type AnamnesisSave200DataExperienceLevel = typeof AnamnesisSave200DataExperienceLevel[keyof typeof AnamnesisSave200DataExperienceLevel] | null;


export const AnamnesisSave200DataExperienceLevel = {
  BEGINNER: 'BEGINNER',
  INTERMEDIATE: 'INTERMEDIATE',
  ADVANCED: 'ADVANCED',
} as const;

export type AnamnesisSave200DataExperience = {
  level: AnamnesisSave200DataExperienceLevel;
  yearsTraining: number | null;
};

export type AnamnesisSave200DataHealthCurrentPainsItem = {
  /**
     * @minLength 1
     * @maxLength 200
     */
  area: string;
  /** @maxLength 500 */
  description: string;
  /**
     * @minimum 0
     * @maximum 10
     */
  severity: number;
};

export type AnamnesisSave200DataHealth = {
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  conditions: string[];
  /** @maxItems 20 */
  currentPains: AnamnesisSave200DataHealthCurrentPainsItem[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  familyHistory: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  injuries: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  medications: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  restrictions: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  surgeries: string[];
};

export type AnamnesisSave200DataLifestyle = {
  routine: string | null;
  sleepHours: number | null;
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  supplements: string[];
  waterLitersPerDay: number | null;
};

export type AnamnesisSave200DataObjective = {
  desiredFrequencyPerWeek: number | null;
  goal: string | null;
};

export type AnamnesisSave200DataUpdatedByRole = typeof AnamnesisSave200DataUpdatedByRole[keyof typeof AnamnesisSave200DataUpdatedByRole];


export const AnamnesisSave200DataUpdatedByRole = {
  TRAINER: 'TRAINER',
  STUDENT: 'STUDENT',
} as const;

export type AnamnesisSave200DataUpdatedBy = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  role: AnamnesisSave200DataUpdatedByRole;
};

export type AnamnesisSave200Data = {
  experience: AnamnesisSave200DataExperience;
  health: AnamnesisSave200DataHealth;
  lifestyle: AnamnesisSave200DataLifestyle;
  objective: AnamnesisSave200DataObjective;
  /** Dores atuais, para o destaque */
  painAlerts: string[];
  previousTraining: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  updatedBy: AnamnesisSave200DataUpdatedBy;
  /**
     * Cada salvamento cria uma versão nova
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
};

export type AnamnesisSave200 = {
  data: AnamnesisSave200Data;
};

export type StudentFilesListMine200DataItem = {
  contentType: string;
  fileName: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
  title: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  uploadedAt: string;
};

export type StudentFilesListMine200 = {
  data: StudentFilesListMine200DataItem[];
};

export type StudentFilesAttachBody = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  fileId: string;
  /**
     * @minLength 1
     * @maxLength 120
     */
  title: string;
};

export type StudentFilesAttach201Data = {
  contentType: string;
  fileName: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
  title: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  uploadedAt: string;
};

export type StudentFilesAttach201 = {
  data: StudentFilesAttach201Data;
};

export type StudentFilesDownloadMine200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  expiresAt: string;
  url: string;
};

export type StudentFilesDownloadMine200 = {
  data: StudentFilesDownloadMine200Data;
};

export type StudentGamificationBadgesParams = {
  category?: StudentGamificationBadgesCategory;
  state?: StudentGamificationBadgesState;
};

export type StudentGamificationBadgesCategory = typeof StudentGamificationBadgesCategory[keyof typeof StudentGamificationBadgesCategory];


export const StudentGamificationBadgesCategory = {
  CONSISTENCY: 'CONSISTENCY',
  VOLUME: 'VOLUME',
  STRENGTH: 'STRENGTH',
} as const;

export type StudentGamificationBadgesState = typeof StudentGamificationBadgesState[keyof typeof StudentGamificationBadgesState];


export const StudentGamificationBadgesState = {
  LOCKED: 'LOCKED',
  IN_PROGRESS: 'IN_PROGRESS',
  UNLOCKED: 'UNLOCKED',
} as const;

export type StudentGamificationBadges200DataItemCategory = typeof StudentGamificationBadges200DataItemCategory[keyof typeof StudentGamificationBadges200DataItemCategory];


export const StudentGamificationBadges200DataItemCategory = {
  CONSISTENCY: 'CONSISTENCY',
  VOLUME: 'VOLUME',
  STRENGTH: 'STRENGTH',
} as const;

export type StudentGamificationBadges200DataItemOrigin = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  sessionId: string;
  type: 'SESSION';
} | {
  type: 'WEEK';
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekStart: string;
} | null;

export type StudentGamificationBadges200DataItemProgressUnit = typeof StudentGamificationBadges200DataItemProgressUnit[keyof typeof StudentGamificationBadges200DataItemProgressUnit];


export const StudentGamificationBadges200DataItemProgressUnit = {
  SESSIONS: 'SESSIONS',
  WEEKS: 'WEEKS',
  KG: 'KG',
} as const;

export type StudentGamificationBadges200DataItemProgress = {
  current: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  percent: number;
  target: number;
  unit: StudentGamificationBadges200DataItemProgressUnit;
};

export type StudentGamificationBadges200DataItemState = typeof StudentGamificationBadges200DataItemState[keyof typeof StudentGamificationBadges200DataItemState];


export const StudentGamificationBadges200DataItemState = {
  LOCKED: 'LOCKED',
  IN_PROGRESS: 'IN_PROGRESS',
  UNLOCKED: 'UNLOCKED',
} as const;

export type StudentGamificationBadges200DataItem = {
  category: StudentGamificationBadges200DataItemCategory;
  description: string;
  icon: string;
  key: string;
  name: string;
  origin: StudentGamificationBadges200DataItemOrigin;
  progress: StudentGamificationBadges200DataItemProgress;
  state: StudentGamificationBadges200DataItemState;
  unlockedAt: string | null;
};

export type StudentGamificationBadges200 = {
  data: StudentGamificationBadges200DataItem[];
};

export type StudentGamificationBadge200DataCategory = typeof StudentGamificationBadge200DataCategory[keyof typeof StudentGamificationBadge200DataCategory];


export const StudentGamificationBadge200DataCategory = {
  CONSISTENCY: 'CONSISTENCY',
  VOLUME: 'VOLUME',
  STRENGTH: 'STRENGTH',
} as const;

export type StudentGamificationBadge200DataOrigin = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  sessionId: string;
  type: 'SESSION';
} | {
  type: 'WEEK';
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekStart: string;
} | null;

export type StudentGamificationBadge200DataProgressUnit = typeof StudentGamificationBadge200DataProgressUnit[keyof typeof StudentGamificationBadge200DataProgressUnit];


export const StudentGamificationBadge200DataProgressUnit = {
  SESSIONS: 'SESSIONS',
  WEEKS: 'WEEKS',
  KG: 'KG',
} as const;

export type StudentGamificationBadge200DataProgress = {
  current: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  percent: number;
  target: number;
  unit: StudentGamificationBadge200DataProgressUnit;
};

export type StudentGamificationBadge200DataState = typeof StudentGamificationBadge200DataState[keyof typeof StudentGamificationBadge200DataState];


export const StudentGamificationBadge200DataState = {
  LOCKED: 'LOCKED',
  IN_PROGRESS: 'IN_PROGRESS',
  UNLOCKED: 'UNLOCKED',
} as const;

export type StudentGamificationBadge200Data = {
  category: StudentGamificationBadge200DataCategory;
  description: string;
  icon: string;
  key: string;
  name: string;
  origin: StudentGamificationBadge200DataOrigin;
  progress: StudentGamificationBadge200DataProgress;
  state: StudentGamificationBadge200DataState;
  unlockedAt: string | null;
};

export type StudentGamificationBadge200 = {
  data: StudentGamificationBadge200Data;
};

export type BodyMeasurementsListMineParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$ */
  from?: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$ */
  to?: string;
};

export type BodyMeasurementsListMine200DataItem = {
  /** @nullable */
  armCm: number | null;
  /** @nullable */
  bodyFatPercent: number | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  measuredAt: string;
  /** @nullable */
  thighCm: number | null;
  /** @nullable */
  waistCm: number | null;
  weightKg: number;
};

export type BodyMeasurementsListMine200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type BodyMeasurementsListMine200 = {
  data: BodyMeasurementsListMine200DataItem[];
  page: BodyMeasurementsListMine200Page;
};

export type BodyMeasurementsCreateBody = {
  /**
     * @maximum 300
     * @exclusiveMinimum 0
     */
  armCm?: number;
  /**
     * @minimum 2
     * @maximum 70
     */
  bodyFatPercent?: number;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$ */
  measuredAt: string;
  /**
     * @maximum 300
     * @exclusiveMinimum 0
     */
  thighCm?: number;
  /**
     * @maximum 300
     * @exclusiveMinimum 0
     */
  waistCm?: number;
  /**
     * @minimum 20
     * @maximum 400
     */
  weightKg: number;
};

export type BodyMeasurementsCreate201Data = {
  /** @nullable */
  armCm: number | null;
  /** @nullable */
  bodyFatPercent: number | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  measuredAt: string;
  /** @nullable */
  thighCm: number | null;
  /** @nullable */
  waistCm: number | null;
  weightKg: number;
};

export type BodyMeasurementsCreate201 = {
  data: BodyMeasurementsCreate201Data;
};

export type ConsentsStatus200DataConsentsItemType = typeof ConsentsStatus200DataConsentsItemType[keyof typeof ConsentsStatus200DataConsentsItemType];


export const ConsentsStatus200DataConsentsItemType = {
  TERMS_OF_USE: 'TERMS_OF_USE',
  PRIVACY_POLICY: 'PRIVACY_POLICY',
  HEALTH_DATA: 'HEALTH_DATA',
  COMMUNICATION: 'COMMUNICATION',
} as const;

export type ConsentsStatus200DataConsentsItem = {
  granted: boolean;
  grantedAt: string | null;
  type: ConsentsStatus200DataConsentsItemType;
  /** @nullable */
  version: string | null;
};

export type ConsentsStatus200DataHistoryItemType = typeof ConsentsStatus200DataHistoryItemType[keyof typeof ConsentsStatus200DataHistoryItemType];


export const ConsentsStatus200DataHistoryItemType = {
  TERMS_OF_USE: 'TERMS_OF_USE',
  PRIVACY_POLICY: 'PRIVACY_POLICY',
  HEALTH_DATA: 'HEALTH_DATA',
  COMMUNICATION: 'COMMUNICATION',
} as const;

export type ConsentsStatus200DataHistoryItem = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  grantedAt: string;
  revokedAt: string | null;
  type: ConsentsStatus200DataHistoryItemType;
  version: string;
};

export type ConsentsStatus200DataPendingItem = typeof ConsentsStatus200DataPendingItem[keyof typeof ConsentsStatus200DataPendingItem];


export const ConsentsStatus200DataPendingItem = {
  TERMS_OF_USE: 'TERMS_OF_USE',
  PRIVACY_POLICY: 'PRIVACY_POLICY',
  HEALTH_DATA: 'HEALTH_DATA',
  COMMUNICATION: 'COMMUNICATION',
} as const;

export type ConsentsStatus200Data = {
  consents: ConsentsStatus200DataConsentsItem[];
  history: ConsentsStatus200DataHistoryItem[];
  /** Termos e política sem aceite na versão vigente: o app bloqueia até aceitar */
  pending: ConsentsStatus200DataPendingItem[];
  privacyPolicyVersion: string;
  termsOfUseVersion: string;
};

export type ConsentsStatus200 = {
  data: ConsentsStatus200Data;
};

export type ConsentsGrantBodyType = typeof ConsentsGrantBodyType[keyof typeof ConsentsGrantBodyType];


export const ConsentsGrantBodyType = {
  TERMS_OF_USE: 'TERMS_OF_USE',
  PRIVACY_POLICY: 'PRIVACY_POLICY',
  HEALTH_DATA: 'HEALTH_DATA',
  COMMUNICATION: 'COMMUNICATION',
} as const;

export type ConsentsGrantBody = {
  type: ConsentsGrantBodyType;
  /**
     * @minLength 1
     * @maxLength 40
     */
  version: string;
};

export type ConsentsGrant200DataConsentsItemType = typeof ConsentsGrant200DataConsentsItemType[keyof typeof ConsentsGrant200DataConsentsItemType];


export const ConsentsGrant200DataConsentsItemType = {
  TERMS_OF_USE: 'TERMS_OF_USE',
  PRIVACY_POLICY: 'PRIVACY_POLICY',
  HEALTH_DATA: 'HEALTH_DATA',
  COMMUNICATION: 'COMMUNICATION',
} as const;

export type ConsentsGrant200DataConsentsItem = {
  granted: boolean;
  grantedAt: string | null;
  type: ConsentsGrant200DataConsentsItemType;
  /** @nullable */
  version: string | null;
};

export type ConsentsGrant200DataHistoryItemType = typeof ConsentsGrant200DataHistoryItemType[keyof typeof ConsentsGrant200DataHistoryItemType];


export const ConsentsGrant200DataHistoryItemType = {
  TERMS_OF_USE: 'TERMS_OF_USE',
  PRIVACY_POLICY: 'PRIVACY_POLICY',
  HEALTH_DATA: 'HEALTH_DATA',
  COMMUNICATION: 'COMMUNICATION',
} as const;

export type ConsentsGrant200DataHistoryItem = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  grantedAt: string;
  revokedAt: string | null;
  type: ConsentsGrant200DataHistoryItemType;
  version: string;
};

export type ConsentsGrant200DataPendingItem = typeof ConsentsGrant200DataPendingItem[keyof typeof ConsentsGrant200DataPendingItem];


export const ConsentsGrant200DataPendingItem = {
  TERMS_OF_USE: 'TERMS_OF_USE',
  PRIVACY_POLICY: 'PRIVACY_POLICY',
  HEALTH_DATA: 'HEALTH_DATA',
  COMMUNICATION: 'COMMUNICATION',
} as const;

export type ConsentsGrant200Data = {
  consents: ConsentsGrant200DataConsentsItem[];
  history: ConsentsGrant200DataHistoryItem[];
  /** Termos e política sem aceite na versão vigente: o app bloqueia até aceitar */
  pending: ConsentsGrant200DataPendingItem[];
  privacyPolicyVersion: string;
  termsOfUseVersion: string;
};

export type ConsentsGrant200 = {
  data: ConsentsGrant200Data;
};

export type ConsentsRevoke200DataConsentsItemType = typeof ConsentsRevoke200DataConsentsItemType[keyof typeof ConsentsRevoke200DataConsentsItemType];


export const ConsentsRevoke200DataConsentsItemType = {
  TERMS_OF_USE: 'TERMS_OF_USE',
  PRIVACY_POLICY: 'PRIVACY_POLICY',
  HEALTH_DATA: 'HEALTH_DATA',
  COMMUNICATION: 'COMMUNICATION',
} as const;

export type ConsentsRevoke200DataConsentsItem = {
  granted: boolean;
  grantedAt: string | null;
  type: ConsentsRevoke200DataConsentsItemType;
  /** @nullable */
  version: string | null;
};

export type ConsentsRevoke200DataHistoryItemType = typeof ConsentsRevoke200DataHistoryItemType[keyof typeof ConsentsRevoke200DataHistoryItemType];


export const ConsentsRevoke200DataHistoryItemType = {
  TERMS_OF_USE: 'TERMS_OF_USE',
  PRIVACY_POLICY: 'PRIVACY_POLICY',
  HEALTH_DATA: 'HEALTH_DATA',
  COMMUNICATION: 'COMMUNICATION',
} as const;

export type ConsentsRevoke200DataHistoryItem = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  grantedAt: string;
  revokedAt: string | null;
  type: ConsentsRevoke200DataHistoryItemType;
  version: string;
};

export type ConsentsRevoke200DataPendingItem = typeof ConsentsRevoke200DataPendingItem[keyof typeof ConsentsRevoke200DataPendingItem];


export const ConsentsRevoke200DataPendingItem = {
  TERMS_OF_USE: 'TERMS_OF_USE',
  PRIVACY_POLICY: 'PRIVACY_POLICY',
  HEALTH_DATA: 'HEALTH_DATA',
  COMMUNICATION: 'COMMUNICATION',
} as const;

export type ConsentsRevoke200Data = {
  consents: ConsentsRevoke200DataConsentsItem[];
  history: ConsentsRevoke200DataHistoryItem[];
  /** Termos e política sem aceite na versão vigente: o app bloqueia até aceitar */
  pending: ConsentsRevoke200DataPendingItem[];
  privacyPolicyVersion: string;
  termsOfUseVersion: string;
};

export type ConsentsRevoke200 = {
  data: ConsentsRevoke200Data;
};

export type DataExportLatest200DataStatus = typeof DataExportLatest200DataStatus[keyof typeof DataExportLatest200DataStatus];


export const DataExportLatest200DataStatus = {
  PENDING: 'PENDING',
  READY: 'READY',
  EXPIRED: 'EXPIRED',
  FAILED: 'FAILED',
} as const;

export type DataExportLatest200Data = {
  completedAt: string | null;
  /** URL assinada de curta duração (15 min); só com status READY */
  downloadUrl: string | null;
  /** Até quando o arquivo pode ser baixado */
  expiresAt: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  requestedAt: string;
  sizeBytes: number | null;
  status: DataExportLatest200DataStatus;
} | null;

export type DataExportLatest200 = {
  data: DataExportLatest200Data;
};

export type DataExportRequestBody = {
  /**
     * @minLength 1
     * @maxLength 128
     */
  password: string;
};

export type DataExportRequest202DataStatus = typeof DataExportRequest202DataStatus[keyof typeof DataExportRequest202DataStatus];


export const DataExportRequest202DataStatus = {
  PENDING: 'PENDING',
  READY: 'READY',
  EXPIRED: 'EXPIRED',
  FAILED: 'FAILED',
} as const;

export type DataExportRequest202Data = {
  completedAt: string | null;
  /** URL assinada de curta duração (15 min); só com status READY */
  downloadUrl: string | null;
  /** Até quando o arquivo pode ser baixado */
  expiresAt: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  requestedAt: string;
  sizeBytes: number | null;
  status: DataExportRequest202DataStatus;
} | null;

export type DataExportRequest202 = {
  data: DataExportRequest202Data;
};

export type AccountDeletionStatus200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  requestedAt: string;
  /**
     * Quando os dados são apagados; até lá, entrar e cancelar desfaz o pedido
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
  scheduledFor: string;
} | null;

export type AccountDeletionStatus200 = {
  data: AccountDeletionStatus200Data;
};

export type DevicesRegisterBodyPlatform = typeof DevicesRegisterBodyPlatform[keyof typeof DevicesRegisterBodyPlatform];


export const DevicesRegisterBodyPlatform = {
  ANDROID: 'ANDROID',
  IOS: 'IOS',
} as const;

export type DevicesRegisterBody = {
  /** @pattern ^\d+\.\d+\.\d+$ */
  appVersion: string;
  platform: DevicesRegisterBodyPlatform;
  /** @pattern ^Expo(nent)?PushToken\[[^\]]{1,200}\]$ */
  pushToken: string;
};

export type DevicesRegister201DataPlatform = typeof DevicesRegister201DataPlatform[keyof typeof DevicesRegister201DataPlatform];


export const DevicesRegister201DataPlatform = {
  ANDROID: 'ANDROID',
  IOS: 'IOS',
} as const;

export type DevicesRegister201Data = {
  appVersion: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  lastSeenAt: string;
  platform: DevicesRegister201DataPlatform;
};

export type DevicesRegister201 = {
  data: DevicesRegister201Data;
};

export type StudentGamificationOverview200DataCurrentWeek = {
  completed: boolean;
  /**
     * Treinos que faltam para a meta
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  remainingDays: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  trainedDays: number;
  /** @items.pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  trainedLocalDates: string[];
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekEnd: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekStart: string;
};

/**
 * null quando todos os marcos de sequência foram conquistados
 */
export type StudentGamificationOverview200DataNextGoal = {
  badgeKey: string;
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  progressPercent: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  targetWeeks: number;
} | null;

export type StudentGamificationOverview200DataRecentBadgesItem = {
  key: string;
  name: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  unlockedAt: string;
};

export type StudentGamificationOverview200DataTrackItemState = typeof StudentGamificationOverview200DataTrackItemState[keyof typeof StudentGamificationOverview200DataTrackItemState];


export const StudentGamificationOverview200DataTrackItemState = {
  COMPLETED: 'COMPLETED',
  CURRENT: 'CURRENT',
  FUTURE: 'FUTURE',
} as const;

export type StudentGamificationOverview200DataTrackItem = {
  state: StudentGamificationOverview200DataTrackItemState;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  weekNumber: number;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekStart: string;
};

export type StudentGamificationOverview200Data = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  bestStreak: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  completedWeeks: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  currentStreak: number;
  currentWeek: StudentGamificationOverview200DataCurrentWeek;
  /** null quando todos os marcos de sequência foram conquistados */
  nextGoal: StudentGamificationOverview200DataNextGoal;
  recentBadges: StudentGamificationOverview200DataRecentBadgesItem[];
  streakAtRisk: boolean;
  track: StudentGamificationOverview200DataTrackItem[];
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  weeklyGoalDays: number;
};

export type StudentGamificationOverview200 = {
  data: StudentGamificationOverview200Data;
};

export type StudentGamificationWeeksParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
};

export type StudentGamificationWeeks200DataItem = {
  closed: boolean;
  completed: boolean;
  completedAt: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  goalDays: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  trainedDays: number;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekEnd: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekStart: string;
};

export type StudentGamificationWeeks200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type StudentGamificationWeeks200 = {
  data: StudentGamificationWeeks200DataItem[];
  page: StudentGamificationWeeks200Page;
};

export type StudentGamificationWeek200DataDaysItemReason = typeof StudentGamificationWeek200DataDaysItemReason[keyof typeof StudentGamificationWeek200DataDaysItemReason] | null;


export const StudentGamificationWeek200DataDaysItemReason = {
  NO_PRESCRIBED_SETS: 'NO_PRESCRIBED_SETS',
  LESS_THAN_50_PERCENT_SETS: 'LESS_THAN_50_PERCENT_SETS',
  SHORTER_THAN_15_MINUTES: 'SHORTER_THAN_15_MINUTES',
  LATE_SYNC_WINDOW_EXPIRED: 'LATE_SYNC_WINDOW_EXPIRED',
} as const;

export type StudentGamificationWeek200DataDaysItem = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  localDate: string;
  reason: StudentGamificationWeek200DataDaysItemReason;
  valid: boolean;
};

export type StudentGamificationWeek200Data = {
  closed: boolean;
  completed: boolean;
  completedAt: string | null;
  days: StudentGamificationWeek200DataDaysItem[];
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  goalDays: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  trainedDays: number;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekEnd: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekStart: string;
};

export type StudentGamificationWeek200 = {
  data: StudentGamificationWeek200Data;
};

export type StudentWorkoutsActive200DataSessionsItemItemsItemExerciseEquipment = {
  key: string;
  label: string;
};

export type StudentWorkoutsActive200DataSessionsItemItemsItemExerciseMuscleGroup = {
  key: string;
  label: string;
};

export type StudentWorkoutsActive200DataSessionsItemItemsItemExercise = {
  equipment: StudentWorkoutsActive200DataSessionsItemItemsItemExerciseEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: StudentWorkoutsActive200DataSessionsItemItemsItemExerciseMuscleGroup;
  name: string;
  thumbnailUrl: string | null;
} | null;

export type StudentWorkoutsActive200DataSessionsItemItemsItemGroupType = typeof StudentWorkoutsActive200DataSessionsItemItemsItemGroupType[keyof typeof StudentWorkoutsActive200DataSessionsItemItemsItemGroupType];


export const StudentWorkoutsActive200DataSessionsItemItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type StudentWorkoutsActive200DataSessionsItemItemsItemGroup = {
  key: string;
  type: StudentWorkoutsActive200DataSessionsItemItemsItemGroupType;
} | null;

export type StudentWorkoutsActive200DataSessionsItemItemsItem = {
  /** @nullable */
  cadence: string | null;
  exercise: StudentWorkoutsActive200DataSessionsItemItemsItemExercise;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group: StudentWorkoutsActive200DataSessionsItemItemsItemGroup;
  /** @nullable */
  note: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedItemId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type StudentWorkoutsActive200DataSessionsItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  items: StudentWorkoutsActive200DataSessionsItemItemsItem[];
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  /** @nullable */
  subtitle: string | null;
};

export type StudentWorkoutsActive200DataStatus = typeof StudentWorkoutsActive200DataStatus[keyof typeof StudentWorkoutsActive200DataStatus];


export const StudentWorkoutsActive200DataStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
} as const;

export type StudentWorkoutsActive200Data = {
  activatedAt: string | null;
  archivedAt: string | null;
  clonedFromId: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  endsOn: string | null;
  /** @nullable */
  focus: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  ownerId: string;
  sessions: StudentWorkoutsActive200DataSessionsItem[];
  startsOn: string | null;
  status: StudentWorkoutsActive200DataStatus;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  /**
     * Envie de volta no PUT (controle otimista)
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
} | null;

export type StudentWorkoutsActive200 = {
  data: StudentWorkoutsActive200Data;
};

export type PreferencesGet200DataCategories = {
  achievements: boolean;
  messages: boolean;
  newWorkout: boolean;
  streakAtRisk: boolean;
  workoutReminder: boolean;
};

/**
 * Sem push nesse intervalo (fuso do usuário); null = sem horário silencioso
 */
export type PreferencesGet200DataQuietHours = {
  /** @pattern ^([01]\d|2[0-3]):[0-5]\d$ */
  end: string;
  /** @pattern ^([01]\d|2[0-3]):[0-5]\d$ */
  start: string;
} | null;

export type PreferencesGet200DataWorkoutReminderWeekdaysItem = typeof PreferencesGet200DataWorkoutReminderWeekdaysItem[keyof typeof PreferencesGet200DataWorkoutReminderWeekdaysItem];


export const PreferencesGet200DataWorkoutReminderWeekdaysItem = {
  MON: 'MON',
  TUE: 'TUE',
  WED: 'WED',
  THU: 'THU',
  FRI: 'FRI',
  SAT: 'SAT',
  SUN: 'SUN',
} as const;

export type PreferencesGet200DataWorkoutReminder = {
  /** null = lembrete desligado */
  time: string | null;
  weekdays: PreferencesGet200DataWorkoutReminderWeekdaysItem[];
};

export type PreferencesGet200Data = {
  categories: PreferencesGet200DataCategories;
  /** false = a push de mensagem não mostra o texto */
  messagePreview: boolean;
  /** Sem push nesse intervalo (fuso do usuário); null = sem horário silencioso */
  quietHours: PreferencesGet200DataQuietHours;
  workoutReminder: PreferencesGet200DataWorkoutReminder;
};

export type PreferencesGet200 = {
  data: PreferencesGet200Data;
};

export type PreferencesUpdateBodyCategories = {
  achievements?: boolean;
  messages?: boolean;
  newWorkout?: boolean;
  streakAtRisk?: boolean;
  workoutReminder?: boolean;
};

export type PreferencesUpdateBodyQuietHours = {
  /** @pattern ^([01]\d|2[0-3]):[0-5]\d$ */
  end: string;
  /** @pattern ^([01]\d|2[0-3]):[0-5]\d$ */
  start: string;
} | null;

export type PreferencesUpdateBodyWorkoutReminderWeekdaysItem = typeof PreferencesUpdateBodyWorkoutReminderWeekdaysItem[keyof typeof PreferencesUpdateBodyWorkoutReminderWeekdaysItem];


export const PreferencesUpdateBodyWorkoutReminderWeekdaysItem = {
  MON: 'MON',
  TUE: 'TUE',
  WED: 'WED',
  THU: 'THU',
  FRI: 'FRI',
  SAT: 'SAT',
  SUN: 'SUN',
} as const;

export type PreferencesUpdateBodyWorkoutReminder = {
  time?: string | null;
  /** @maxItems 7 */
  weekdays?: PreferencesUpdateBodyWorkoutReminderWeekdaysItem[];
};

export type PreferencesUpdateBody = {
  categories?: PreferencesUpdateBodyCategories;
  messagePreview?: boolean;
  quietHours?: PreferencesUpdateBodyQuietHours;
  workoutReminder?: PreferencesUpdateBodyWorkoutReminder;
};

export type PreferencesUpdate200DataCategories = {
  achievements: boolean;
  messages: boolean;
  newWorkout: boolean;
  streakAtRisk: boolean;
  workoutReminder: boolean;
};

/**
 * Sem push nesse intervalo (fuso do usuário); null = sem horário silencioso
 */
export type PreferencesUpdate200DataQuietHours = {
  /** @pattern ^([01]\d|2[0-3]):[0-5]\d$ */
  end: string;
  /** @pattern ^([01]\d|2[0-3]):[0-5]\d$ */
  start: string;
} | null;

export type PreferencesUpdate200DataWorkoutReminderWeekdaysItem = typeof PreferencesUpdate200DataWorkoutReminderWeekdaysItem[keyof typeof PreferencesUpdate200DataWorkoutReminderWeekdaysItem];


export const PreferencesUpdate200DataWorkoutReminderWeekdaysItem = {
  MON: 'MON',
  TUE: 'TUE',
  WED: 'WED',
  THU: 'THU',
  FRI: 'FRI',
  SAT: 'SAT',
  SUN: 'SUN',
} as const;

export type PreferencesUpdate200DataWorkoutReminder = {
  /** null = lembrete desligado */
  time: string | null;
  weekdays: PreferencesUpdate200DataWorkoutReminderWeekdaysItem[];
};

export type PreferencesUpdate200Data = {
  categories: PreferencesUpdate200DataCategories;
  /** false = a push de mensagem não mostra o texto */
  messagePreview: boolean;
  /** Sem push nesse intervalo (fuso do usuário); null = sem horário silencioso */
  quietHours: PreferencesUpdate200DataQuietHours;
  workoutReminder: PreferencesUpdate200DataWorkoutReminder;
};

export type PreferencesUpdate200 = {
  data: PreferencesUpdate200Data;
};

export type PrivacyAccessLogParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
};

export type PrivacyAccessLog200DataItemReaderRole = typeof PrivacyAccessLog200DataItemReaderRole[keyof typeof PrivacyAccessLog200DataItemReaderRole];


export const PrivacyAccessLog200DataItemReaderRole = {
  TRAINER: 'TRAINER',
  STUDENT: 'STUDENT',
} as const;

export type PrivacyAccessLog200DataItemReader = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  role: PrivacyAccessLog200DataItemReaderRole;
};

export type PrivacyAccessLog200DataItemResource = typeof PrivacyAccessLog200DataItemResource[keyof typeof PrivacyAccessLog200DataItemResource];


export const PrivacyAccessLog200DataItemResource = {
  ANAMNESIS: 'ANAMNESIS',
  BODY_MEASUREMENTS: 'BODY_MEASUREMENTS',
  STUDENT_ATTACHMENT: 'STUDENT_ATTACHMENT',
} as const;

export type PrivacyAccessLog200DataItem = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  readAt: string;
  reader: PrivacyAccessLog200DataItemReader;
  resource: PrivacyAccessLog200DataItemResource;
};

export type PrivacyAccessLog200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type PrivacyAccessLog200 = {
  data: PrivacyAccessLog200DataItem[];
  page: PrivacyAccessLog200Page;
};

export type ProgressMineParams = {
  metric?: ProgressMineMetric;
  period?: ProgressMinePeriod;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId?: string;
  /**
   * @minLength 1
   * @maxLength 40
   */
  muscleGroup?: string;
};

export type ProgressMineMetric = typeof ProgressMineMetric[keyof typeof ProgressMineMetric];


export const ProgressMineMetric = {
  VOLUME: 'VOLUME',
  LOAD: 'LOAD',
  ONE_RM: 'ONE_RM',
} as const;

export type ProgressMinePeriod = typeof ProgressMinePeriod[keyof typeof ProgressMinePeriod];


export const ProgressMinePeriod = {
  '4W': '4W',
  '3M': '3M',
  '6M': '6M',
  ALL: 'ALL',
} as const;

export type ProgressMine200DataAvailableExercisesItem = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type ProgressMine200DataCardsOneRmItemReason = typeof ProgressMine200DataCardsOneRmItemReason[keyof typeof ProgressMine200DataCardsOneRmItemReason] | null;


export const ProgressMine200DataCardsOneRmItemReason = {
  INSUFFICIENT_DATA: 'INSUFFICIENT_DATA',
} as const;

export type ProgressMine200DataCardsOneRmItem = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  exerciseName: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  missingExecutions: number;
  reason: ProgressMine200DataCardsOneRmItemReason;
  /** @nullable */
  valueKg: number | null;
};

export type ProgressMine200DataCards = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  completedSessionsThisMonth: number;
  oneRm: ProgressMine200DataCardsOneRmItem[];
};

export type ProgressMine200DataEstimatedOneRepMaxBasedOn = {
  loadKg: number;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  localDate: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  reps: number;
} | null;

export type ProgressMine200DataEstimatedOneRepMaxReason = typeof ProgressMine200DataEstimatedOneRepMaxReason[keyof typeof ProgressMine200DataEstimatedOneRepMaxReason] | null;


export const ProgressMine200DataEstimatedOneRepMaxReason = {
  INSUFFICIENT_DATA: 'INSUFFICIENT_DATA',
} as const;

/**
 * Só com exerciseId (LOAD ou ONE_RM)
 */
export type ProgressMine200DataEstimatedOneRepMax = {
  basedOn: ProgressMine200DataEstimatedOneRepMaxBasedOn;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  missingExecutions: number;
  reason: ProgressMine200DataEstimatedOneRepMaxReason;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  requiredExecutions: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  validExecutions: number;
  /**
     * Estimativa (Epley); null sem base mínima
     * @nullable
     */
  valueKg: number | null;
} | null;

export type ProgressMine200DataMetric = typeof ProgressMine200DataMetric[keyof typeof ProgressMine200DataMetric];


export const ProgressMine200DataMetric = {
  VOLUME: 'VOLUME',
  LOAD: 'LOAD',
  ONE_RM: 'ONE_RM',
} as const;

export type ProgressMine200DataPeriod = typeof ProgressMine200DataPeriod[keyof typeof ProgressMine200DataPeriod];


export const ProgressMine200DataPeriod = {
  '4W': '4W',
  '3M': '3M',
  '6M': '6M',
  ALL: 'ALL',
} as const;

export type ProgressMine200DataPointsItem = {
  label: string;
  /**
     * null: semana sem dado (carga)
     * @nullable
     */
  value: number | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekStart: string;
};

export type ProgressMine200Data = {
  availableExercises: ProgressMine200DataAvailableExercisesItem[];
  cards: ProgressMine200DataCards;
  /** Só com exerciseId (LOAD ou ONE_RM) */
  estimatedOneRepMax: ProgressMine200DataEstimatedOneRepMax;
  metric: ProgressMine200DataMetric;
  period: ProgressMine200DataPeriod;
  points: ProgressMine200DataPointsItem[];
  unit: 'KG';
  variationComparedTo: 'PREVIOUS_PERIOD';
  /** @nullable */
  variationPercent: number | null;
};

export type ProgressMine200 = {
  data: ProgressMine200Data;
};

export type StudentSessionsListParams = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  from?: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  to?: string;
  /** @minLength 1 */
  cursor?: string;
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
};

export type StudentSessionsList200DataItemClosedBy = typeof StudentSessionsList200DataItemClosedBy[keyof typeof StudentSessionsList200DataItemClosedBy] | null;


export const StudentSessionsList200DataItemClosedBy = {
  STUDENT: 'STUDENT',
  SYSTEM: 'SYSTEM',
} as const;

export type StudentSessionsList200DataItemStatus = typeof StudentSessionsList200DataItemStatus[keyof typeof StudentSessionsList200DataItemStatus];


export const StudentSessionsList200DataItemStatus = {
  IN_PROGRESS: 'IN_PROGRESS',
  FINISHED: 'FINISHED',
} as const;

export type StudentSessionsList200DataItem = {
  closedBy: StudentSessionsList200DataItemClosedBy;
  completedSets: number | null;
  /** @nullable */
  countedForGamification: boolean | null;
  durationSeconds: number | null;
  finishedAt: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  localDate: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  prescribedSets: number | null;
  rpe: number | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  startedAt: string;
  status: StudentSessionsList200DataItemStatus;
  /** @nullable */
  volumeKg: number | null;
  workoutName: string;
};

export type StudentSessionsList200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type StudentSessionsList200 = {
  data: StudentSessionsList200DataItem[];
  page: StudentSessionsList200Page;
};

export type StudentSessionsActive200DataClosedBy = typeof StudentSessionsActive200DataClosedBy[keyof typeof StudentSessionsActive200DataClosedBy] | null;


export const StudentSessionsActive200DataClosedBy = {
  STUDENT: 'STUDENT',
  SYSTEM: 'SYSTEM',
} as const;

export type StudentSessionsActive200DataExercisesItemExercise = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
} | null;

export type StudentSessionsActive200DataExercisesItemSetsItem = {
  actualRestSeconds: number | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  completedAt: string;
  isExtra: boolean;
  loadKg: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  reps: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  setId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  setNumber: number;
};

export type StudentSessionsActive200DataExercisesItemStatus = typeof StudentSessionsActive200DataExercisesItemStatus[keyof typeof StudentSessionsActive200DataExercisesItemStatus];


export const StudentSessionsActive200DataExercisesItemStatus = {
  DONE: 'DONE',
  PARTIAL: 'PARTIAL',
  SKIPPED: 'SKIPPED',
  SUBSTITUTED: 'SUBSTITUTED',
  PENDING: 'PENDING',
} as const;

export type StudentSessionsActive200DataExercisesItemSubstitutedFrom = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
} | null;

export type StudentSessionsActive200DataExercisesItem = {
  exercise: StudentSessionsActive200DataExercisesItemExercise;
  /** @nullable */
  note: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedItemId: string;
  sets: StudentSessionsActive200DataExercisesItemSetsItem[];
  status: StudentSessionsActive200DataExercisesItemStatus;
  substitutedFrom: StudentSessionsActive200DataExercisesItemSubstitutedFrom;
};

export type StudentSessionsActive200DataStatus = typeof StudentSessionsActive200DataStatus[keyof typeof StudentSessionsActive200DataStatus];


export const StudentSessionsActive200DataStatus = {
  IN_PROGRESS: 'IN_PROGRESS',
  FINISHED: 'FINISHED',
} as const;

export type StudentSessionsActive200Data = {
  closedBy: StudentSessionsActive200DataClosedBy;
  completedSets: number | null;
  /** @nullable */
  countedForGamification: boolean | null;
  durationSeconds: number | null;
  editableUntil: string | null;
  exercises: StudentSessionsActive200DataExercisesItem[];
  finishedAt: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  localDate: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  prescribedSets: number | null;
  rpe: number | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  startedAt: string;
  status: StudentSessionsActive200DataStatus;
  /** @nullable */
  volumeKg: number | null;
  workoutName: string;
} | null;

export type StudentSessionsActive200 = {
  data: StudentSessionsActive200Data;
};

export type StudentSessionsDetail200DataClosedBy = typeof StudentSessionsDetail200DataClosedBy[keyof typeof StudentSessionsDetail200DataClosedBy] | null;


export const StudentSessionsDetail200DataClosedBy = {
  STUDENT: 'STUDENT',
  SYSTEM: 'SYSTEM',
} as const;

export type StudentSessionsDetail200DataExercisesItemExercise = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
} | null;

export type StudentSessionsDetail200DataExercisesItemSetsItem = {
  actualRestSeconds: number | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  completedAt: string;
  isExtra: boolean;
  loadKg: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  reps: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  setId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  setNumber: number;
};

export type StudentSessionsDetail200DataExercisesItemStatus = typeof StudentSessionsDetail200DataExercisesItemStatus[keyof typeof StudentSessionsDetail200DataExercisesItemStatus];


export const StudentSessionsDetail200DataExercisesItemStatus = {
  DONE: 'DONE',
  PARTIAL: 'PARTIAL',
  SKIPPED: 'SKIPPED',
  SUBSTITUTED: 'SUBSTITUTED',
  PENDING: 'PENDING',
} as const;

export type StudentSessionsDetail200DataExercisesItemSubstitutedFrom = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
} | null;

export type StudentSessionsDetail200DataExercisesItem = {
  exercise: StudentSessionsDetail200DataExercisesItemExercise;
  /** @nullable */
  note: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedItemId: string;
  sets: StudentSessionsDetail200DataExercisesItemSetsItem[];
  status: StudentSessionsDetail200DataExercisesItemStatus;
  substitutedFrom: StudentSessionsDetail200DataExercisesItemSubstitutedFrom;
};

export type StudentSessionsDetail200DataStatus = typeof StudentSessionsDetail200DataStatus[keyof typeof StudentSessionsDetail200DataStatus];


export const StudentSessionsDetail200DataStatus = {
  IN_PROGRESS: 'IN_PROGRESS',
  FINISHED: 'FINISHED',
} as const;

export type StudentSessionsDetail200Data = {
  closedBy: StudentSessionsDetail200DataClosedBy;
  completedSets: number | null;
  /** @nullable */
  countedForGamification: boolean | null;
  durationSeconds: number | null;
  editableUntil: string | null;
  exercises: StudentSessionsDetail200DataExercisesItem[];
  finishedAt: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  localDate: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  prescribedSets: number | null;
  rpe: number | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  startedAt: string;
  status: StudentSessionsDetail200DataStatus;
  /** @nullable */
  volumeKg: number | null;
  workoutName: string;
};

export type StudentSessionsDetail200 = {
  data: StudentSessionsDetail200Data;
};

export type StudentVideosListParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId?: string;
  /** @pattern ^\d{4}-(0[1-9]|1[0-2])$ */
  month?: string;
  status?: StudentVideosListStatus;
};

export type StudentVideosListStatus = typeof StudentVideosListStatus[keyof typeof StudentVideosListStatus];


export const StudentVideosListStatus = {
  UPLOADING: 'UPLOADING',
  PENDING_REVIEW: 'PENDING_REVIEW',
  REVIEWED: 'REVIEWED',
} as const;

export type StudentVideosList200DataItemExercise = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type StudentVideosList200DataItemStatus = typeof StudentVideosList200DataItemStatus[keyof typeof StudentVideosList200DataItemStatus];


export const StudentVideosList200DataItemStatus = {
  UPLOADING: 'UPLOADING',
  PENDING_REVIEW: 'PENDING_REVIEW',
  REVIEWED: 'REVIEWED',
} as const;

export type StudentVideosList200DataItemStudent = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type StudentVideosList200DataItem = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  durationSeconds: number;
  exercise: StudentVideosList200DataItemExercise;
  /** @nullable */
  feedback: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @nullable */
  note: string | null;
  /** Só no detalhe de vídeo enviado; vale 1 hora e aceita Range */
  playbackUrl: string | null;
  reviewedAt: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
  status: StudentVideosList200DataItemStatus;
  student: StudentVideosList200DataItemStudent;
  submittedAt: string | null;
};

export type StudentVideosList200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type StudentVideosList200 = {
  data: StudentVideosList200DataItem[];
  page: StudentVideosList200Page;
};

export type StudentVideosStartBodyContentType = typeof StudentVideosStartBodyContentType[keyof typeof StudentVideosStartBodyContentType];


export const StudentVideosStartBodyContentType = {
  'video/mp4': 'video/mp4',
  'video/quicktime': 'video/quicktime',
} as const;

export type StudentVideosStartBody = {
  contentType: StudentVideosStartBodyContentType;
  /**
     * @maximum 9007199254740991
     * @exclusiveMinimum 0
     */
  durationSeconds: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  /** @maxLength 500 */
  note?: string;
  /**
     * @maximum 9007199254740991
     * @exclusiveMinimum 0
     */
  sizeBytes: number;
};

export type StudentVideosStart201DataUploadPartsItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  partNumber: number;
  url: string;
};

export type StudentVideosStart201DataUpload = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  expiresAt: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  partSizeBytes: number;
  parts: StudentVideosStart201DataUploadPartsItem[];
  /**
     * @items.minimum -9007199254740991
     * @items.maximum 9007199254740991
     */
  receivedParts: number[];
};

export type StudentVideosStart201DataVideoExercise = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type StudentVideosStart201DataVideoStatus = typeof StudentVideosStart201DataVideoStatus[keyof typeof StudentVideosStart201DataVideoStatus];


export const StudentVideosStart201DataVideoStatus = {
  UPLOADING: 'UPLOADING',
  PENDING_REVIEW: 'PENDING_REVIEW',
  REVIEWED: 'REVIEWED',
} as const;

export type StudentVideosStart201DataVideoStudent = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type StudentVideosStart201DataVideo = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  durationSeconds: number;
  exercise: StudentVideosStart201DataVideoExercise;
  /** @nullable */
  feedback: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @nullable */
  note: string | null;
  /** Só no detalhe de vídeo enviado; vale 1 hora e aceita Range */
  playbackUrl: string | null;
  reviewedAt: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
  status: StudentVideosStart201DataVideoStatus;
  student: StudentVideosStart201DataVideoStudent;
  submittedAt: string | null;
};

export type StudentVideosStart201Data = {
  upload: StudentVideosStart201DataUpload;
  video: StudentVideosStart201DataVideo;
};

export type StudentVideosStart201 = {
  data: StudentVideosStart201Data;
};

export type StudentVideosDetail200DataExercise = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type StudentVideosDetail200DataStatus = typeof StudentVideosDetail200DataStatus[keyof typeof StudentVideosDetail200DataStatus];


export const StudentVideosDetail200DataStatus = {
  UPLOADING: 'UPLOADING',
  PENDING_REVIEW: 'PENDING_REVIEW',
  REVIEWED: 'REVIEWED',
} as const;

export type StudentVideosDetail200DataStudent = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type StudentVideosDetail200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  durationSeconds: number;
  exercise: StudentVideosDetail200DataExercise;
  /** @nullable */
  feedback: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @nullable */
  note: string | null;
  /** Só no detalhe de vídeo enviado; vale 1 hora e aceita Range */
  playbackUrl: string | null;
  reviewedAt: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
  status: StudentVideosDetail200DataStatus;
  student: StudentVideosDetail200DataStudent;
  submittedAt: string | null;
};

export type StudentVideosDetail200 = {
  data: StudentVideosDetail200Data;
};

export type StudentVideosComplete200DataExercise = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type StudentVideosComplete200DataStatus = typeof StudentVideosComplete200DataStatus[keyof typeof StudentVideosComplete200DataStatus];


export const StudentVideosComplete200DataStatus = {
  UPLOADING: 'UPLOADING',
  PENDING_REVIEW: 'PENDING_REVIEW',
  REVIEWED: 'REVIEWED',
} as const;

export type StudentVideosComplete200DataStudent = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type StudentVideosComplete200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  durationSeconds: number;
  exercise: StudentVideosComplete200DataExercise;
  /** @nullable */
  feedback: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @nullable */
  note: string | null;
  /** Só no detalhe de vídeo enviado; vale 1 hora e aceita Range */
  playbackUrl: string | null;
  reviewedAt: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
  status: StudentVideosComplete200DataStatus;
  student: StudentVideosComplete200DataStudent;
  submittedAt: string | null;
};

export type StudentVideosComplete200 = {
  data: StudentVideosComplete200Data;
};

export type StudentVideosResume200DataPartsItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  partNumber: number;
  url: string;
};

export type StudentVideosResume200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  expiresAt: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  partSizeBytes: number;
  parts: StudentVideosResume200DataPartsItem[];
  /**
     * @items.minimum -9007199254740991
     * @items.maximum 9007199254740991
     */
  receivedParts: number[];
};

export type StudentVideosResume200 = {
  data: StudentVideosResume200Data;
};

export type StudentWorkoutsListParams = {
  /** @maxLength 100 */
  search?: string;
};

export type StudentWorkoutsList200DataItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  exerciseCount: number;
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  /** @nullable */
  subtitle: string | null;
};

export type StudentWorkoutsList200 = {
  data: StudentWorkoutsList200DataItem[];
};

export type StudentSessionsTodayWorkout200DataActiveSession = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  sessionId: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  startedAt: string;
} | null;

export type StudentSessionsTodayWorkout200DataGamification = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  currentStreak: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  goalDays: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  trainedDaysThisWeek: number;
};

export type StudentSessionsTodayWorkout200DataWeekFrequencyItemWeekday = typeof StudentSessionsTodayWorkout200DataWeekFrequencyItemWeekday[keyof typeof StudentSessionsTodayWorkout200DataWeekFrequencyItemWeekday];


export const StudentSessionsTodayWorkout200DataWeekFrequencyItemWeekday = {
  MON: 'MON',
  TUE: 'TUE',
  WED: 'WED',
  THU: 'THU',
  FRI: 'FRI',
  SAT: 'SAT',
  SUN: 'SUN',
} as const;

export type StudentSessionsTodayWorkout200DataWeekFrequencyItem = {
  isToday: boolean;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  localDate: string;
  trained: boolean;
  weekday: StudentSessionsTodayWorkout200DataWeekFrequencyItemWeekday;
};

export type StudentSessionsTodayWorkout200DataWorkoutItemsItemExercise = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  thumbnailUrl: string | null;
} | null;

export type StudentSessionsTodayWorkout200DataWorkoutItemsItemGroupType = typeof StudentSessionsTodayWorkout200DataWorkoutItemsItemGroupType[keyof typeof StudentSessionsTodayWorkout200DataWorkoutItemsItemGroupType];


export const StudentSessionsTodayWorkout200DataWorkoutItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type StudentSessionsTodayWorkout200DataWorkoutItemsItemGroup = {
  key: string;
  type: StudentSessionsTodayWorkout200DataWorkoutItemsItemGroupType;
} | null;

export type StudentSessionsTodayWorkout200DataWorkoutItemsItemPreviousSetsItem = {
  loadKg: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  reps: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  setNumber: number;
};

export type StudentSessionsTodayWorkout200DataWorkoutItemsItem = {
  /** @nullable */
  cadence: string | null;
  canSubstitute: boolean;
  exercise: StudentSessionsTodayWorkout200DataWorkoutItemsItemExercise;
  group: StudentSessionsTodayWorkout200DataWorkoutItemsItemGroup;
  /** @nullable */
  note: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedItemId: string;
  previousSets: StudentSessionsTodayWorkout200DataWorkoutItemsItemPreviousSetsItem[];
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

/**
 * null sem ficha ativa
 */
export type StudentSessionsTodayWorkout200DataWorkout = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  exerciseCount: number;
  items: StudentSessionsTodayWorkout200DataWorkoutItemsItem[];
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  mesocycleId: string;
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  /** @nullable */
  subtitle: string | null;
} | null;

export type StudentSessionsTodayWorkout200Data = {
  activeSession: StudentSessionsTodayWorkout200DataActiveSession;
  gamification: StudentSessionsTodayWorkout200DataGamification;
  greetingName: string;
  /**
     * Preenchido a partir da Sprint 6
     * @nullable
     */
  lastTrainerMessage: null;
  weekFrequency: StudentSessionsTodayWorkout200DataWeekFrequencyItem[];
  /** null sem ficha ativa */
  workout: StudentSessionsTodayWorkout200DataWorkout;
};

export type StudentSessionsTodayWorkout200 = {
  data: StudentSessionsTodayWorkout200Data;
};

export type StudentWorkoutsDetail200DataItemsItemExerciseEquipment = {
  key: string;
  label: string;
};

export type StudentWorkoutsDetail200DataItemsItemExerciseMuscleGroup = {
  key: string;
  label: string;
};

export type StudentWorkoutsDetail200DataItemsItemExercise = {
  equipment: StudentWorkoutsDetail200DataItemsItemExerciseEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: StudentWorkoutsDetail200DataItemsItemExerciseMuscleGroup;
  name: string;
  thumbnailUrl: string | null;
} | null;

export type StudentWorkoutsDetail200DataItemsItemGroupType = typeof StudentWorkoutsDetail200DataItemsItemGroupType[keyof typeof StudentWorkoutsDetail200DataItemsItemGroupType];


export const StudentWorkoutsDetail200DataItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type StudentWorkoutsDetail200DataItemsItemGroup = {
  key: string;
  type: StudentWorkoutsDetail200DataItemsItemGroupType;
} | null;

export type StudentWorkoutsDetail200DataItemsItem = {
  /** @nullable */
  cadence: string | null;
  exercise: StudentWorkoutsDetail200DataItemsItemExercise;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group: StudentWorkoutsDetail200DataItemsItemGroup;
  /** @nullable */
  note: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedItemId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type StudentWorkoutsDetail200Data = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  exerciseCount: number;
  items: StudentWorkoutsDetail200DataItemsItem[];
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  mesocycleId: string;
  mesocycleName: string;
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  /** @nullable */
  subtitle: string | null;
};

export type StudentWorkoutsDetail200 = {
  data: StudentWorkoutsDetail200Data;
};

export type MesocyclesListParams = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId?: string;
  status?: MesocyclesListStatus;
};

export type MesocyclesListStatus = typeof MesocyclesListStatus[keyof typeof MesocyclesListStatus];


export const MesocyclesListStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
} as const;

export type MesocyclesList200DataItemStatus = typeof MesocyclesList200DataItemStatus[keyof typeof MesocyclesList200DataItemStatus];


export const MesocyclesList200DataItemStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
} as const;

export type MesocyclesList200DataItem = {
  activatedAt: string | null;
  archivedAt: string | null;
  clonedFromId: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  endsOn: string | null;
  /** @nullable */
  focus: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  itemCount: number;
  name: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  ownerId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sessionCount: number;
  startsOn: string | null;
  status: MesocyclesList200DataItemStatus;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  /**
     * Envie de volta no PUT (controle otimista)
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
};

export type MesocyclesList200 = {
  data: MesocyclesList200DataItem[];
};

export type MesocyclesCreateBodySessionsItemItemsItemGroupType = typeof MesocyclesCreateBodySessionsItemItemsItemGroupType[keyof typeof MesocyclesCreateBodySessionsItemItemsItemGroupType];


export const MesocyclesCreateBodySessionsItemItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type MesocyclesCreateBodySessionsItemItemsItemGroup = {
  /**
     * @minLength 1
     * @maxLength 20
     */
  key: string;
  type: MesocyclesCreateBodySessionsItemItemsItemGroupType;
} | null;

export type MesocyclesCreateBodySessionsItemItemsItem = {
  cadence?: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group?: MesocyclesCreateBodySessionsItemItemsItemGroup;
  note?: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds?: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type MesocyclesCreateBodySessionsItem = {
  /** @maxItems 100 */
  items?: MesocyclesCreateBodySessionsItemItemsItem[];
  /** @maxLength 200 */
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  subtitle?: string | null;
};

export type MesocyclesCreateBody = {
  endsOn?: string | null;
  focus?: string | null;
  /** @maxLength 500 */
  name: string;
  /** @maxItems 20 */
  sessions?: MesocyclesCreateBodySessionsItem[];
  startsOn?: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId?: string;
};

export type MesocyclesCreate201DataSessionsItemItemsItemExerciseEquipment = {
  key: string;
  label: string;
};

export type MesocyclesCreate201DataSessionsItemItemsItemExerciseMuscleGroup = {
  key: string;
  label: string;
};

export type MesocyclesCreate201DataSessionsItemItemsItemExercise = {
  equipment: MesocyclesCreate201DataSessionsItemItemsItemExerciseEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: MesocyclesCreate201DataSessionsItemItemsItemExerciseMuscleGroup;
  name: string;
  thumbnailUrl: string | null;
} | null;

export type MesocyclesCreate201DataSessionsItemItemsItemGroupType = typeof MesocyclesCreate201DataSessionsItemItemsItemGroupType[keyof typeof MesocyclesCreate201DataSessionsItemItemsItemGroupType];


export const MesocyclesCreate201DataSessionsItemItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type MesocyclesCreate201DataSessionsItemItemsItemGroup = {
  key: string;
  type: MesocyclesCreate201DataSessionsItemItemsItemGroupType;
} | null;

export type MesocyclesCreate201DataSessionsItemItemsItem = {
  /** @nullable */
  cadence: string | null;
  exercise: MesocyclesCreate201DataSessionsItemItemsItemExercise;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group: MesocyclesCreate201DataSessionsItemItemsItemGroup;
  /** @nullable */
  note: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedItemId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type MesocyclesCreate201DataSessionsItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  items: MesocyclesCreate201DataSessionsItemItemsItem[];
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  /** @nullable */
  subtitle: string | null;
};

export type MesocyclesCreate201DataStatus = typeof MesocyclesCreate201DataStatus[keyof typeof MesocyclesCreate201DataStatus];


export const MesocyclesCreate201DataStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
} as const;

export type MesocyclesCreate201Data = {
  activatedAt: string | null;
  archivedAt: string | null;
  clonedFromId: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  endsOn: string | null;
  /** @nullable */
  focus: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  ownerId: string;
  sessions: MesocyclesCreate201DataSessionsItem[];
  startsOn: string | null;
  status: MesocyclesCreate201DataStatus;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  /**
     * Envie de volta no PUT (controle otimista)
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
};

export type MesocyclesCreate201 = {
  data: MesocyclesCreate201Data;
};

export type MesocyclesDetail200DataSessionsItemItemsItemExerciseEquipment = {
  key: string;
  label: string;
};

export type MesocyclesDetail200DataSessionsItemItemsItemExerciseMuscleGroup = {
  key: string;
  label: string;
};

export type MesocyclesDetail200DataSessionsItemItemsItemExercise = {
  equipment: MesocyclesDetail200DataSessionsItemItemsItemExerciseEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: MesocyclesDetail200DataSessionsItemItemsItemExerciseMuscleGroup;
  name: string;
  thumbnailUrl: string | null;
} | null;

export type MesocyclesDetail200DataSessionsItemItemsItemGroupType = typeof MesocyclesDetail200DataSessionsItemItemsItemGroupType[keyof typeof MesocyclesDetail200DataSessionsItemItemsItemGroupType];


export const MesocyclesDetail200DataSessionsItemItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type MesocyclesDetail200DataSessionsItemItemsItemGroup = {
  key: string;
  type: MesocyclesDetail200DataSessionsItemItemsItemGroupType;
} | null;

export type MesocyclesDetail200DataSessionsItemItemsItem = {
  /** @nullable */
  cadence: string | null;
  exercise: MesocyclesDetail200DataSessionsItemItemsItemExercise;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group: MesocyclesDetail200DataSessionsItemItemsItemGroup;
  /** @nullable */
  note: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedItemId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type MesocyclesDetail200DataSessionsItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  items: MesocyclesDetail200DataSessionsItemItemsItem[];
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  /** @nullable */
  subtitle: string | null;
};

export type MesocyclesDetail200DataStatus = typeof MesocyclesDetail200DataStatus[keyof typeof MesocyclesDetail200DataStatus];


export const MesocyclesDetail200DataStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
} as const;

export type MesocyclesDetail200Data = {
  activatedAt: string | null;
  archivedAt: string | null;
  clonedFromId: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  endsOn: string | null;
  /** @nullable */
  focus: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  ownerId: string;
  sessions: MesocyclesDetail200DataSessionsItem[];
  startsOn: string | null;
  status: MesocyclesDetail200DataStatus;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  /**
     * Envie de volta no PUT (controle otimista)
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
};

export type MesocyclesDetail200 = {
  data: MesocyclesDetail200Data;
};

export type MesocyclesUpdateBodySessionsItemItemsItemGroupType = typeof MesocyclesUpdateBodySessionsItemItemsItemGroupType[keyof typeof MesocyclesUpdateBodySessionsItemItemsItemGroupType];


export const MesocyclesUpdateBodySessionsItemItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type MesocyclesUpdateBodySessionsItemItemsItemGroup = {
  /**
     * @minLength 1
     * @maxLength 20
     */
  key: string;
  type: MesocyclesUpdateBodySessionsItemItemsItemGroupType;
} | null;

export type MesocyclesUpdateBodySessionsItemItemsItem = {
  cadence?: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group?: MesocyclesUpdateBodySessionsItemItemsItemGroup;
  note?: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds?: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type MesocyclesUpdateBodySessionsItem = {
  /** @maxItems 100 */
  items?: MesocyclesUpdateBodySessionsItemItemsItem[];
  /** @maxLength 200 */
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  subtitle?: string | null;
};

export type MesocyclesUpdateBody = {
  endsOn?: string | null;
  focus?: string | null;
  /** @maxLength 500 */
  name: string;
  /** @maxItems 20 */
  sessions?: MesocyclesUpdateBodySessionsItem[];
  startsOn?: string | null;
  /**
     * @minimum 1
     * @maximum 9007199254740991
     */
  version: number;
};

export type MesocyclesUpdate200DataSessionsItemItemsItemExerciseEquipment = {
  key: string;
  label: string;
};

export type MesocyclesUpdate200DataSessionsItemItemsItemExerciseMuscleGroup = {
  key: string;
  label: string;
};

export type MesocyclesUpdate200DataSessionsItemItemsItemExercise = {
  equipment: MesocyclesUpdate200DataSessionsItemItemsItemExerciseEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: MesocyclesUpdate200DataSessionsItemItemsItemExerciseMuscleGroup;
  name: string;
  thumbnailUrl: string | null;
} | null;

export type MesocyclesUpdate200DataSessionsItemItemsItemGroupType = typeof MesocyclesUpdate200DataSessionsItemItemsItemGroupType[keyof typeof MesocyclesUpdate200DataSessionsItemItemsItemGroupType];


export const MesocyclesUpdate200DataSessionsItemItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type MesocyclesUpdate200DataSessionsItemItemsItemGroup = {
  key: string;
  type: MesocyclesUpdate200DataSessionsItemItemsItemGroupType;
} | null;

export type MesocyclesUpdate200DataSessionsItemItemsItem = {
  /** @nullable */
  cadence: string | null;
  exercise: MesocyclesUpdate200DataSessionsItemItemsItemExercise;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group: MesocyclesUpdate200DataSessionsItemItemsItemGroup;
  /** @nullable */
  note: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedItemId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type MesocyclesUpdate200DataSessionsItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  items: MesocyclesUpdate200DataSessionsItemItemsItem[];
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  /** @nullable */
  subtitle: string | null;
};

export type MesocyclesUpdate200DataStatus = typeof MesocyclesUpdate200DataStatus[keyof typeof MesocyclesUpdate200DataStatus];


export const MesocyclesUpdate200DataStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
} as const;

export type MesocyclesUpdate200Data = {
  activatedAt: string | null;
  archivedAt: string | null;
  clonedFromId: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  endsOn: string | null;
  /** @nullable */
  focus: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  ownerId: string;
  sessions: MesocyclesUpdate200DataSessionsItem[];
  startsOn: string | null;
  status: MesocyclesUpdate200DataStatus;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  /**
     * Envie de volta no PUT (controle otimista)
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
};

export type MesocyclesUpdate200 = {
  data: MesocyclesUpdate200Data;
};

export type MesocyclesActivate200DataSessionsItemItemsItemExerciseEquipment = {
  key: string;
  label: string;
};

export type MesocyclesActivate200DataSessionsItemItemsItemExerciseMuscleGroup = {
  key: string;
  label: string;
};

export type MesocyclesActivate200DataSessionsItemItemsItemExercise = {
  equipment: MesocyclesActivate200DataSessionsItemItemsItemExerciseEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: MesocyclesActivate200DataSessionsItemItemsItemExerciseMuscleGroup;
  name: string;
  thumbnailUrl: string | null;
} | null;

export type MesocyclesActivate200DataSessionsItemItemsItemGroupType = typeof MesocyclesActivate200DataSessionsItemItemsItemGroupType[keyof typeof MesocyclesActivate200DataSessionsItemItemsItemGroupType];


export const MesocyclesActivate200DataSessionsItemItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type MesocyclesActivate200DataSessionsItemItemsItemGroup = {
  key: string;
  type: MesocyclesActivate200DataSessionsItemItemsItemGroupType;
} | null;

export type MesocyclesActivate200DataSessionsItemItemsItem = {
  /** @nullable */
  cadence: string | null;
  exercise: MesocyclesActivate200DataSessionsItemItemsItemExercise;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group: MesocyclesActivate200DataSessionsItemItemsItemGroup;
  /** @nullable */
  note: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedItemId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type MesocyclesActivate200DataSessionsItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  items: MesocyclesActivate200DataSessionsItemItemsItem[];
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  /** @nullable */
  subtitle: string | null;
};

export type MesocyclesActivate200DataStatus = typeof MesocyclesActivate200DataStatus[keyof typeof MesocyclesActivate200DataStatus];


export const MesocyclesActivate200DataStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
} as const;

export type MesocyclesActivate200Data = {
  activatedAt: string | null;
  archivedAt: string | null;
  clonedFromId: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  endsOn: string | null;
  /** @nullable */
  focus: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  ownerId: string;
  sessions: MesocyclesActivate200DataSessionsItem[];
  startsOn: string | null;
  status: MesocyclesActivate200DataStatus;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  /**
     * Envie de volta no PUT (controle otimista)
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
};

export type MesocyclesActivate200 = {
  data: MesocyclesActivate200Data;
};

export type MesocyclesArchive200DataSessionsItemItemsItemExerciseEquipment = {
  key: string;
  label: string;
};

export type MesocyclesArchive200DataSessionsItemItemsItemExerciseMuscleGroup = {
  key: string;
  label: string;
};

export type MesocyclesArchive200DataSessionsItemItemsItemExercise = {
  equipment: MesocyclesArchive200DataSessionsItemItemsItemExerciseEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: MesocyclesArchive200DataSessionsItemItemsItemExerciseMuscleGroup;
  name: string;
  thumbnailUrl: string | null;
} | null;

export type MesocyclesArchive200DataSessionsItemItemsItemGroupType = typeof MesocyclesArchive200DataSessionsItemItemsItemGroupType[keyof typeof MesocyclesArchive200DataSessionsItemItemsItemGroupType];


export const MesocyclesArchive200DataSessionsItemItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type MesocyclesArchive200DataSessionsItemItemsItemGroup = {
  key: string;
  type: MesocyclesArchive200DataSessionsItemItemsItemGroupType;
} | null;

export type MesocyclesArchive200DataSessionsItemItemsItem = {
  /** @nullable */
  cadence: string | null;
  exercise: MesocyclesArchive200DataSessionsItemItemsItemExercise;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group: MesocyclesArchive200DataSessionsItemItemsItemGroup;
  /** @nullable */
  note: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedItemId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type MesocyclesArchive200DataSessionsItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  items: MesocyclesArchive200DataSessionsItemItemsItem[];
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  /** @nullable */
  subtitle: string | null;
};

export type MesocyclesArchive200DataStatus = typeof MesocyclesArchive200DataStatus[keyof typeof MesocyclesArchive200DataStatus];


export const MesocyclesArchive200DataStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
} as const;

export type MesocyclesArchive200Data = {
  activatedAt: string | null;
  archivedAt: string | null;
  clonedFromId: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  endsOn: string | null;
  /** @nullable */
  focus: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  ownerId: string;
  sessions: MesocyclesArchive200DataSessionsItem[];
  startsOn: string | null;
  status: MesocyclesArchive200DataStatus;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  /**
     * Envie de volta no PUT (controle otimista)
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
};

export type MesocyclesArchive200 = {
  data: MesocyclesArchive200Data;
};

export type MesocyclesCloneBody = {
  /**
     * @minLength 1
     * @maxLength 120
     */
  name?: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId?: string;
};

export type MesocyclesClone201DataRemovedItemsItem = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  /** @nullable */
  exerciseName: string | null;
  sessionName: string;
};

export type MesocyclesClone201DataSessionsItemItemsItemExerciseEquipment = {
  key: string;
  label: string;
};

export type MesocyclesClone201DataSessionsItemItemsItemExerciseMuscleGroup = {
  key: string;
  label: string;
};

export type MesocyclesClone201DataSessionsItemItemsItemExercise = {
  equipment: MesocyclesClone201DataSessionsItemItemsItemExerciseEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: MesocyclesClone201DataSessionsItemItemsItemExerciseMuscleGroup;
  name: string;
  thumbnailUrl: string | null;
} | null;

export type MesocyclesClone201DataSessionsItemItemsItemGroupType = typeof MesocyclesClone201DataSessionsItemItemsItemGroupType[keyof typeof MesocyclesClone201DataSessionsItemItemsItemGroupType];


export const MesocyclesClone201DataSessionsItemItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type MesocyclesClone201DataSessionsItemItemsItemGroup = {
  key: string;
  type: MesocyclesClone201DataSessionsItemItemsItemGroupType;
} | null;

export type MesocyclesClone201DataSessionsItemItemsItem = {
  /** @nullable */
  cadence: string | null;
  exercise: MesocyclesClone201DataSessionsItemItemsItemExercise;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group: MesocyclesClone201DataSessionsItemItemsItemGroup;
  /** @nullable */
  note: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedItemId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type MesocyclesClone201DataSessionsItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  items: MesocyclesClone201DataSessionsItemItemsItem[];
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  /** @nullable */
  subtitle: string | null;
};

export type MesocyclesClone201DataStatus = typeof MesocyclesClone201DataStatus[keyof typeof MesocyclesClone201DataStatus];


export const MesocyclesClone201DataStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
} as const;

export type MesocyclesClone201Data = {
  activatedAt: string | null;
  archivedAt: string | null;
  clonedFromId: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  endsOn: string | null;
  /** @nullable */
  focus: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  ownerId: string;
  removedItems: MesocyclesClone201DataRemovedItemsItem[];
  sessions: MesocyclesClone201DataSessionsItem[];
  startsOn: string | null;
  status: MesocyclesClone201DataStatus;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  /**
     * Envie de volta no PUT (controle otimista)
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
};

export type MesocyclesClone201 = {
  data: MesocyclesClone201Data;
};

export type MesocyclesVersions200DataItemStatus = typeof MesocyclesVersions200DataItemStatus[keyof typeof MesocyclesVersions200DataItemStatus];


export const MesocyclesVersions200DataItemStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
} as const;

export type MesocyclesVersions200DataItem = {
  activatedAt: string | null;
  archivedAt: string | null;
  clonedFromId: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  isCurrent: boolean;
  name: string;
  status: MesocyclesVersions200DataItemStatus;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  versionNumber: number;
};

export type MesocyclesVersions200 = {
  data: MesocyclesVersions200DataItem[];
};

export type NotificationsListParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
  unread?: NotificationsListUnread;
};

export type NotificationsListUnread = typeof NotificationsListUnread[keyof typeof NotificationsListUnread];


export const NotificationsListUnread = {
  true: 'true',
  false: 'false',
} as const;

export type NotificationsList200DataItemTargetParams = {[key: string]: string};

export type NotificationsList200DataItemTarget = {
  params: NotificationsList200DataItemTargetParams;
  screen: string;
};

export type NotificationsList200DataItem = {
  /** @nullable */
  body: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  readAt: string | null;
  target: NotificationsList200DataItemTarget;
  title: string;
  type: string;
};

export type NotificationsList200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type NotificationsList200 = {
  data: NotificationsList200DataItem[];
  page: NotificationsList200Page;
};

export type NotificationsMarkReadBody = {
  /**
     * @minItems 1
     * @maxItems 100
     * @items.pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
  ids: string[];
} | {
  all: true;
};

export type NotificationsMarkRead200Data = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  marked: number;
};

export type NotificationsMarkRead200 = {
  data: NotificationsMarkRead200Data;
};

export type NotificationsUnreadCount200Data = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  unread: number;
};

export type NotificationsUnreadCount200 = {
  data: NotificationsUnreadCount200Data;
};

export type TimelineListParams = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId?: string;
  /** @minLength 1 */
  cursor?: string;
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
};

export type TimelineList200DataItemStudent = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type TimelineList200DataItem = {
  durationSeconds: number | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  finishedAt: string;
  hasNotes: boolean;
  hasSubstitutions: boolean;
  /** RPE 9 ou 10 */
  highRpe: boolean;
  /**
     * Dia local do aluno em que a sessão começou
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$
     */
  localDate: string;
  rpe: number | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  sessionId: string;
  student: TimelineList200DataItemStudent;
  /** @nullable */
  volumeKg: number | null;
  workoutName: string;
};

export type TimelineList200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type TimelineList200 = {
  data: TimelineList200DataItem[];
  page: TimelineList200Page;
};

export type StudentsListListParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
  /** @maxLength 100 */
  search?: string;
  status?: StudentsListListStatus;
  sort?: StudentsListListSort;
};

export type StudentsListListStatus = typeof StudentsListListStatus[keyof typeof StudentsListListStatus];


export const StudentsListListStatus = {
  ACTIVE: 'ACTIVE',
  ALERT: 'ALERT',
  INACTIVE: 'INACTIVE',
} as const;

export type StudentsListListSort = typeof StudentsListListSort[keyof typeof StudentsListListSort];


export const StudentsListListSort = {
  name: 'name',
  lastAccessAt: 'lastAccessAt',
  lastWorkoutAt: 'lastWorkoutAt',
  status: 'status',
} as const;

/**
 * ENDED só no filtro de inativos
 */
export type StudentsListList200DataItemLinkStatus = typeof StudentsListList200DataItemLinkStatus[keyof typeof StudentsListList200DataItemLinkStatus];


export const StudentsListList200DataItemLinkStatus = {
  ACTIVE: 'ACTIVE',
  ENDED: 'ENDED',
} as const;

/**
 * Calculado no servidor
 */
export type StudentsListList200DataItemStatus = typeof StudentsListList200DataItemStatus[keyof typeof StudentsListList200DataItemStatus];


export const StudentsListList200DataItemStatus = {
  ACTIVE: 'ACTIVE',
  ALERT: 'ALERT',
  INACTIVE: 'INACTIVE',
} as const;

export type StudentsListList200DataItemStatusReason = typeof StudentsListList200DataItemStatusReason[keyof typeof StudentsListList200DataItemStatusReason] | null;


export const StudentsListList200DataItemStatusReason = {
  HIGH_RPE: 'HIGH_RPE',
  NO_WORKOUT_4_6_DAYS: 'NO_WORKOUT_4_6_DAYS',
  NO_WORKOUT_7_DAYS: 'NO_WORKOUT_7_DAYS',
  LINK_ENDED: 'LINK_ENDED',
} as const;

export type StudentsListList200DataItem = {
  avatarUrl: string | null;
  /** @nullable */
  goal: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  lastAccessAt: string | null;
  lastWorkoutAt: string | null;
  linkEndedAt: string | null;
  /** ENDED só no filtro de inativos */
  linkStatus: StudentsListList200DataItemLinkStatus;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  linkedSince: string;
  name: string;
  /** Calculado no servidor */
  status: StudentsListList200DataItemStatus;
  statusReason: StudentsListList200DataItemStatusReason;
};

export type StudentsListList200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type StudentsListList200 = {
  data: StudentsListList200DataItem[];
  page: StudentsListList200Page;
};

export type StudentProfileSummary200DataAnamnesisSummary = {
  hasAnamnesis: boolean;
  painAlerts: string[];
  updatedAt: string | null;
};

export type StudentProfileSummary200DataLatestMeasurement = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  measuredAt: string;
  weightKg: number;
} | null;

export type StudentProfileSummary200DataLevel = typeof StudentProfileSummary200DataLevel[keyof typeof StudentProfileSummary200DataLevel] | null;


export const StudentProfileSummary200DataLevel = {
  BEGINNER: 'BEGINNER',
  INTERMEDIATE: 'INTERMEDIATE',
  ADVANCED: 'ADVANCED',
} as const;

export type StudentProfileSummary200DataLink = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  since: string;
};

/**
 * Calculado no servidor
 */
export type StudentProfileSummary200DataStatus = typeof StudentProfileSummary200DataStatus[keyof typeof StudentProfileSummary200DataStatus];


export const StudentProfileSummary200DataStatus = {
  ACTIVE: 'ACTIVE',
  ALERT: 'ALERT',
  INACTIVE: 'INACTIVE',
} as const;

export type StudentProfileSummary200DataStatusReason = typeof StudentProfileSummary200DataStatusReason[keyof typeof StudentProfileSummary200DataStatusReason] | null;


export const StudentProfileSummary200DataStatusReason = {
  HIGH_RPE: 'HIGH_RPE',
  NO_WORKOUT_4_6_DAYS: 'NO_WORKOUT_4_6_DAYS',
  NO_WORKOUT_7_DAYS: 'NO_WORKOUT_7_DAYS',
  LINK_ENDED: 'LINK_ENDED',
} as const;

export type StudentProfileSummary200Data = {
  /**
     * Sprint 4 (prescrição)
     * @nullable
     */
  activeMesocycle: null;
  age: number | null;
  anamnesisSummary: StudentProfileSummary200DataAnamnesisSummary;
  /** @nullable */
  goal: string | null;
  heightCm: number | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  lastAccessAt: string | null;
  /**
     * Sprint 5 (execução)
     * @nullable
     */
  lastSession: null;
  lastWorkoutAt: string | null;
  latestMeasurement: StudentProfileSummary200DataLatestMeasurement;
  level: StudentProfileSummary200DataLevel;
  link: StudentProfileSummary200DataLink;
  name: string;
  /** Calculado no servidor */
  status: StudentProfileSummary200DataStatus;
  statusReason: StudentProfileSummary200DataStatusReason;
};

export type StudentProfileSummary200 = {
  data: StudentProfileSummary200Data;
};

export type TrainerHealthAnamnesisOf200DataExperienceLevel = typeof TrainerHealthAnamnesisOf200DataExperienceLevel[keyof typeof TrainerHealthAnamnesisOf200DataExperienceLevel] | null;


export const TrainerHealthAnamnesisOf200DataExperienceLevel = {
  BEGINNER: 'BEGINNER',
  INTERMEDIATE: 'INTERMEDIATE',
  ADVANCED: 'ADVANCED',
} as const;

export type TrainerHealthAnamnesisOf200DataExperience = {
  level: TrainerHealthAnamnesisOf200DataExperienceLevel;
  yearsTraining: number | null;
};

export type TrainerHealthAnamnesisOf200DataHealthCurrentPainsItem = {
  /**
     * @minLength 1
     * @maxLength 200
     */
  area: string;
  /** @maxLength 500 */
  description: string;
  /**
     * @minimum 0
     * @maximum 10
     */
  severity: number;
};

export type TrainerHealthAnamnesisOf200DataHealth = {
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  conditions: string[];
  /** @maxItems 20 */
  currentPains: TrainerHealthAnamnesisOf200DataHealthCurrentPainsItem[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  familyHistory: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  injuries: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  medications: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  restrictions: string[];
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  surgeries: string[];
};

export type TrainerHealthAnamnesisOf200DataLifestyle = {
  routine: string | null;
  sleepHours: number | null;
  /**
     * @maxItems 30
     * @items.minLength 1
     * @items.maxLength 200
     */
  supplements: string[];
  waterLitersPerDay: number | null;
};

export type TrainerHealthAnamnesisOf200DataObjective = {
  desiredFrequencyPerWeek: number | null;
  goal: string | null;
};

export type TrainerHealthAnamnesisOf200DataUpdatedByRole = typeof TrainerHealthAnamnesisOf200DataUpdatedByRole[keyof typeof TrainerHealthAnamnesisOf200DataUpdatedByRole];


export const TrainerHealthAnamnesisOf200DataUpdatedByRole = {
  TRAINER: 'TRAINER',
  STUDENT: 'STUDENT',
} as const;

export type TrainerHealthAnamnesisOf200DataUpdatedBy = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  role: TrainerHealthAnamnesisOf200DataUpdatedByRole;
};

export type TrainerHealthAnamnesisOf200Data = {
  experience: TrainerHealthAnamnesisOf200DataExperience;
  health: TrainerHealthAnamnesisOf200DataHealth;
  lifestyle: TrainerHealthAnamnesisOf200DataLifestyle;
  objective: TrainerHealthAnamnesisOf200DataObjective;
  /** Dores atuais, para o destaque */
  painAlerts: string[];
  previousTraining: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  updatedBy: TrainerHealthAnamnesisOf200DataUpdatedBy;
  /**
     * Cada salvamento cria uma versão nova
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
} | null;

export type TrainerHealthAnamnesisOf200 = {
  data: TrainerHealthAnamnesisOf200Data;
};

export type StudentFilesListForTrainer200DataItem = {
  contentType: string;
  fileName: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
  title: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  uploadedAt: string;
};

export type StudentFilesListForTrainer200 = {
  data: StudentFilesListForTrainer200DataItem[];
};

export type StudentFilesDownloadForTrainer200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  expiresAt: string;
  url: string;
};

export type StudentFilesDownloadForTrainer200 = {
  data: StudentFilesDownloadForTrainer200Data;
};

export type TrainerGamificationBadgesParams = {
  category?: TrainerGamificationBadgesCategory;
  state?: TrainerGamificationBadgesState;
};

export type TrainerGamificationBadgesCategory = typeof TrainerGamificationBadgesCategory[keyof typeof TrainerGamificationBadgesCategory];


export const TrainerGamificationBadgesCategory = {
  CONSISTENCY: 'CONSISTENCY',
  VOLUME: 'VOLUME',
  STRENGTH: 'STRENGTH',
} as const;

export type TrainerGamificationBadgesState = typeof TrainerGamificationBadgesState[keyof typeof TrainerGamificationBadgesState];


export const TrainerGamificationBadgesState = {
  LOCKED: 'LOCKED',
  IN_PROGRESS: 'IN_PROGRESS',
  UNLOCKED: 'UNLOCKED',
} as const;

export type TrainerGamificationBadges200DataItemCategory = typeof TrainerGamificationBadges200DataItemCategory[keyof typeof TrainerGamificationBadges200DataItemCategory];


export const TrainerGamificationBadges200DataItemCategory = {
  CONSISTENCY: 'CONSISTENCY',
  VOLUME: 'VOLUME',
  STRENGTH: 'STRENGTH',
} as const;

export type TrainerGamificationBadges200DataItemOrigin = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  sessionId: string;
  type: 'SESSION';
} | {
  type: 'WEEK';
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekStart: string;
} | null;

export type TrainerGamificationBadges200DataItemProgressUnit = typeof TrainerGamificationBadges200DataItemProgressUnit[keyof typeof TrainerGamificationBadges200DataItemProgressUnit];


export const TrainerGamificationBadges200DataItemProgressUnit = {
  SESSIONS: 'SESSIONS',
  WEEKS: 'WEEKS',
  KG: 'KG',
} as const;

export type TrainerGamificationBadges200DataItemProgress = {
  current: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  percent: number;
  target: number;
  unit: TrainerGamificationBadges200DataItemProgressUnit;
};

export type TrainerGamificationBadges200DataItemState = typeof TrainerGamificationBadges200DataItemState[keyof typeof TrainerGamificationBadges200DataItemState];


export const TrainerGamificationBadges200DataItemState = {
  LOCKED: 'LOCKED',
  IN_PROGRESS: 'IN_PROGRESS',
  UNLOCKED: 'UNLOCKED',
} as const;

export type TrainerGamificationBadges200DataItem = {
  category: TrainerGamificationBadges200DataItemCategory;
  description: string;
  icon: string;
  key: string;
  name: string;
  origin: TrainerGamificationBadges200DataItemOrigin;
  progress: TrainerGamificationBadges200DataItemProgress;
  state: TrainerGamificationBadges200DataItemState;
  unlockedAt: string | null;
};

export type TrainerGamificationBadges200 = {
  data: TrainerGamificationBadges200DataItem[];
};

export type BodyMeasurementsListForTrainerParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$ */
  from?: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$ */
  to?: string;
};

export type BodyMeasurementsListForTrainer200DataItem = {
  /** @nullable */
  armCm: number | null;
  /** @nullable */
  bodyFatPercent: number | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  measuredAt: string;
  /** @nullable */
  thighCm: number | null;
  /** @nullable */
  waistCm: number | null;
  weightKg: number;
};

export type BodyMeasurementsListForTrainer200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type BodyMeasurementsListForTrainer200 = {
  data: BodyMeasurementsListForTrainer200DataItem[];
  page: BodyMeasurementsListForTrainer200Page;
};

export type TrainerGamificationStudent200DataLatestBadgesItem = {
  key: string;
  name: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  unlockedAt: string;
};

export type TrainerGamificationStudent200Data = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  bestStreak: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  completedWeeks: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  currentStreak: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  goalDays: number;
  latestBadges: TrainerGamificationStudent200DataLatestBadgesItem[];
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  trainedDaysThisWeek: number;
};

export type TrainerGamificationStudent200 = {
  data: TrainerGamificationStudent200Data;
};

export type TrainerGamificationWeeksParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
};

export type TrainerGamificationWeeks200DataItem = {
  closed: boolean;
  completed: boolean;
  completedAt: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  goalDays: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  trainedDays: number;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekEnd: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekStart: string;
};

export type TrainerGamificationWeeks200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type TrainerGamificationWeeks200 = {
  data: TrainerGamificationWeeks200DataItem[];
  page: TrainerGamificationWeeks200Page;
};

export type StudentProfileListNotesParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
};

export type StudentProfileListNotes200DataItem = {
  content: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
};

export type StudentProfileListNotes200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type StudentProfileListNotes200 = {
  data: StudentProfileListNotes200DataItem[];
  page: StudentProfileListNotes200Page;
};

export type StudentProfileCreateNoteBody = {
  /**
     * @minLength 1
     * @maxLength 5000
     */
  content: string;
};

export type StudentProfileCreateNote201Data = {
  content: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
};

export type StudentProfileCreateNote201 = {
  data: StudentProfileCreateNote201Data;
};

export type StudentProfileUpdateNoteBody = {
  /**
     * @minLength 1
     * @maxLength 5000
     */
  content: string;
};

export type StudentProfileUpdateNote200Data = {
  content: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
};

export type StudentProfileUpdateNote200 = {
  data: StudentProfileUpdateNote200Data;
};

export type ProgressOfStudentParams = {
  metric?: ProgressOfStudentMetric;
  period?: ProgressOfStudentPeriod;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId?: string;
  /**
   * @minLength 1
   * @maxLength 40
   */
  muscleGroup?: string;
};

export type ProgressOfStudentMetric = typeof ProgressOfStudentMetric[keyof typeof ProgressOfStudentMetric];


export const ProgressOfStudentMetric = {
  VOLUME: 'VOLUME',
  LOAD: 'LOAD',
  ONE_RM: 'ONE_RM',
} as const;

export type ProgressOfStudentPeriod = typeof ProgressOfStudentPeriod[keyof typeof ProgressOfStudentPeriod];


export const ProgressOfStudentPeriod = {
  '4W': '4W',
  '3M': '3M',
  '6M': '6M',
  ALL: 'ALL',
} as const;

export type ProgressOfStudent200DataAvailableExercisesItem = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type ProgressOfStudent200DataCardsOneRmItemReason = typeof ProgressOfStudent200DataCardsOneRmItemReason[keyof typeof ProgressOfStudent200DataCardsOneRmItemReason] | null;


export const ProgressOfStudent200DataCardsOneRmItemReason = {
  INSUFFICIENT_DATA: 'INSUFFICIENT_DATA',
} as const;

export type ProgressOfStudent200DataCardsOneRmItem = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  exerciseName: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  missingExecutions: number;
  reason: ProgressOfStudent200DataCardsOneRmItemReason;
  /** @nullable */
  valueKg: number | null;
};

export type ProgressOfStudent200DataCards = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  completedSessionsThisMonth: number;
  oneRm: ProgressOfStudent200DataCardsOneRmItem[];
};

export type ProgressOfStudent200DataEstimatedOneRepMaxBasedOn = {
  loadKg: number;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  localDate: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  reps: number;
} | null;

export type ProgressOfStudent200DataEstimatedOneRepMaxReason = typeof ProgressOfStudent200DataEstimatedOneRepMaxReason[keyof typeof ProgressOfStudent200DataEstimatedOneRepMaxReason] | null;


export const ProgressOfStudent200DataEstimatedOneRepMaxReason = {
  INSUFFICIENT_DATA: 'INSUFFICIENT_DATA',
} as const;

/**
 * Só com exerciseId (LOAD ou ONE_RM)
 */
export type ProgressOfStudent200DataEstimatedOneRepMax = {
  basedOn: ProgressOfStudent200DataEstimatedOneRepMaxBasedOn;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  missingExecutions: number;
  reason: ProgressOfStudent200DataEstimatedOneRepMaxReason;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  requiredExecutions: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  validExecutions: number;
  /**
     * Estimativa (Epley); null sem base mínima
     * @nullable
     */
  valueKg: number | null;
} | null;

export type ProgressOfStudent200DataMetric = typeof ProgressOfStudent200DataMetric[keyof typeof ProgressOfStudent200DataMetric];


export const ProgressOfStudent200DataMetric = {
  VOLUME: 'VOLUME',
  LOAD: 'LOAD',
  ONE_RM: 'ONE_RM',
} as const;

export type ProgressOfStudent200DataPeriod = typeof ProgressOfStudent200DataPeriod[keyof typeof ProgressOfStudent200DataPeriod];


export const ProgressOfStudent200DataPeriod = {
  '4W': '4W',
  '3M': '3M',
  '6M': '6M',
  ALL: 'ALL',
} as const;

export type ProgressOfStudent200DataPointsItem = {
  label: string;
  /**
     * null: semana sem dado (carga)
     * @nullable
     */
  value: number | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$ */
  weekStart: string;
};

export type ProgressOfStudent200Data = {
  availableExercises: ProgressOfStudent200DataAvailableExercisesItem[];
  cards: ProgressOfStudent200DataCards;
  /** Só com exerciseId (LOAD ou ONE_RM) */
  estimatedOneRepMax: ProgressOfStudent200DataEstimatedOneRepMax;
  metric: ProgressOfStudent200DataMetric;
  period: ProgressOfStudent200DataPeriod;
  points: ProgressOfStudent200DataPointsItem[];
  unit: 'KG';
  variationComparedTo: 'PREVIOUS_PERIOD';
  /** @nullable */
  variationPercent: number | null;
};

export type ProgressOfStudent200 = {
  data: ProgressOfStudent200Data;
};

export type SyncPullChangesParams = {
  /** @minLength 1 */
  cursor?: string;
};

export type SyncPullChanges200DataActiveMesocycle = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
} | null;

export type SyncPullChanges200DataGamification = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  bestStreak: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  completedWeeks: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  currentStreak: number;
};

export type SyncPullChanges200DataLinkStatus = typeof SyncPullChanges200DataLinkStatus[keyof typeof SyncPullChanges200DataLinkStatus];


export const SyncPullChanges200DataLinkStatus = {
  ACTIVE: 'ACTIVE',
  NONE: 'NONE',
} as const;

export type SyncPullChanges200DataLink = {
  status: SyncPullChanges200DataLinkStatus;
  trainerId: string | null;
};

export type SyncPullChanges200DataSessionChangesItemClosedBy = typeof SyncPullChanges200DataSessionChangesItemClosedBy[keyof typeof SyncPullChanges200DataSessionChangesItemClosedBy] | null;


export const SyncPullChanges200DataSessionChangesItemClosedBy = {
  STUDENT: 'STUDENT',
  SYSTEM: 'SYSTEM',
} as const;

export type SyncPullChanges200DataSessionChangesItemStatus = typeof SyncPullChanges200DataSessionChangesItemStatus[keyof typeof SyncPullChanges200DataSessionChangesItemStatus];


export const SyncPullChanges200DataSessionChangesItemStatus = {
  IN_PROGRESS: 'IN_PROGRESS',
  FINISHED: 'FINISHED',
} as const;

export type SyncPullChanges200DataSessionChangesItem = {
  closedBy: SyncPullChanges200DataSessionChangesItemClosedBy;
  deleted: boolean;
  finishedAt: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  sessionId: string;
  status: SyncPullChanges200DataSessionChangesItemStatus;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
};

export type SyncPullChanges200Data = {
  activeMesocycle: SyncPullChanges200DataActiveMesocycle;
  gamification: SyncPullChanges200DataGamification;
  hasMore: boolean;
  link: SyncPullChanges200DataLink;
  mesocycleChanged: boolean;
  /**
     * Preenchido a partir das mensagens
     * @nullable
     */
  newMessages: null;
  nextPullCursor: string;
  sessionChanges: SyncPullChanges200DataSessionChangesItem[];
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  unreadNotifications: number;
};

export type SyncPullChanges200 = {
  data: SyncPullChanges200Data;
};

export type SyncPushMutationsBodyMutationsItemPayload = {[key: string]: unknown};

export type SyncPushMutationsBodyMutationsItemType = typeof SyncPushMutationsBodyMutationsItemType[keyof typeof SyncPushMutationsBodyMutationsItemType];


export const SyncPushMutationsBodyMutationsItemType = {
  SESSION_START: 'SESSION_START',
  SET_UPSERT: 'SET_UPSERT',
  SET_DELETE: 'SET_DELETE',
  EXERCISE_NOTE: 'EXERCISE_NOTE',
  EXERCISE_SUBSTITUTE: 'EXERCISE_SUBSTITUTE',
  EXERCISE_SKIP: 'EXERCISE_SKIP',
  SESSION_FINISH: 'SESSION_FINISH',
  SESSION_DELETE: 'SESSION_DELETE',
  BODY_MEASUREMENT_ADD: 'BODY_MEASUREMENT_ADD',
  MESSAGE_SEND: 'MESSAGE_SEND',
} as const;

export type SyncPushMutationsBodyMutationsItem = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  clientMutationId: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  occurredAt: string;
  payload: SyncPushMutationsBodyMutationsItemPayload;
  type: SyncPushMutationsBodyMutationsItemType;
};

export type SyncPushMutationsBody = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  deviceId: string;
  /**
     * @minItems 1
     * @maxItems 100
     */
  mutations: SyncPushMutationsBodyMutationsItem[];
};

export type SyncPushMutations200DataResultsItemError = {
  code: string;
  details: unknown[];
  message: string;
};

export type SyncPushMutations200DataResultsItemSessionSummaryNotCountedReason = typeof SyncPushMutations200DataResultsItemSessionSummaryNotCountedReason[keyof typeof SyncPushMutations200DataResultsItemSessionSummaryNotCountedReason] | null;


export const SyncPushMutations200DataResultsItemSessionSummaryNotCountedReason = {
  NO_PRESCRIBED_SETS: 'NO_PRESCRIBED_SETS',
  LESS_THAN_50_PERCENT_SETS: 'LESS_THAN_50_PERCENT_SETS',
  SHORTER_THAN_15_MINUTES: 'SHORTER_THAN_15_MINUTES',
  LATE_SYNC_WINDOW_EXPIRED: 'LATE_SYNC_WINDOW_EXPIRED',
} as const;

export type SyncPushMutations200DataResultsItemSessionSummaryPersonalRecordsItem = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  type: 'LOAD';
  valueKg: number;
};

export type SyncPushMutations200DataResultsItemSessionSummaryUnlockedBadgesItem = {
  icon: string;
  key: string;
  name: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  unlockedAt: string;
};

export type SyncPushMutations200DataResultsItemSessionSummary = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  completedSets: number;
  /**
     * null quando a gamificação não avaliou (o worker recalcula depois)
     * @nullable
     */
  countedForGamification: boolean | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  durationSeconds: number;
  /**
     * Sessão recebida depois da semana dela: true se ainda contou (até lateSyncWindowDays), false se ficou fora; null se chegou a tempo
     * @nullable
     */
  lateAccepted: boolean | null;
  notCountedReason: SyncPushMutations200DataResultsItemSessionSummaryNotCountedReason;
  pendingConfirmations: unknown[];
  personalRecords: SyncPushMutations200DataResultsItemSessionSummaryPersonalRecordsItem[];
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  prescribedSets: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  sessionId: string;
  unlockedBadges: SyncPushMutations200DataResultsItemSessionSummaryUnlockedBadgesItem[];
  volumeKg: number;
};

export type SyncPushMutations200DataResultsItemStatus = typeof SyncPushMutations200DataResultsItemStatus[keyof typeof SyncPushMutations200DataResultsItemStatus];


export const SyncPushMutations200DataResultsItemStatus = {
  APPLIED: 'APPLIED',
  DUPLICATE: 'DUPLICATE',
  REJECTED: 'REJECTED',
  DEFERRED: 'DEFERRED',
} as const;

export type SyncPushMutations200DataResultsItem = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  clientMutationId: string;
  error?: SyncPushMutations200DataResultsItemError;
  sessionSummary?: SyncPushMutations200DataResultsItemSessionSummary;
  status: SyncPushMutations200DataResultsItemStatus;
};

export type SyncPushMutations200Data = {
  results: SyncPushMutations200DataResultsItem[];
};

export type SyncPushMutations200 = {
  data: SyncPushMutations200Data;
};

export type TemplatesList200DataItem = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** @nullable */
  description: string | null;
  /** @nullable */
  focus: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  itemCount: number;
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sessionCount: number;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  /** Duração da ficha de origem */
  weeks: number | null;
};

export type TemplatesList200 = {
  data: TemplatesList200DataItem[];
};

export type TemplatesCreateBody = {
  description?: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  fromMesocycleId: string;
  /** @maxLength 500 */
  name: string;
};

export type TemplatesCreate201DataSessionsItemItemsItemExerciseEquipment = {
  key: string;
  label: string;
};

export type TemplatesCreate201DataSessionsItemItemsItemExerciseMuscleGroup = {
  key: string;
  label: string;
};

export type TemplatesCreate201DataSessionsItemItemsItemExercise = {
  equipment: TemplatesCreate201DataSessionsItemItemsItemExerciseEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: TemplatesCreate201DataSessionsItemItemsItemExerciseMuscleGroup;
  name: string;
  thumbnailUrl: string | null;
} | null;

export type TemplatesCreate201DataSessionsItemItemsItemGroupType = typeof TemplatesCreate201DataSessionsItemItemsItemGroupType[keyof typeof TemplatesCreate201DataSessionsItemItemsItemGroupType];


export const TemplatesCreate201DataSessionsItemItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type TemplatesCreate201DataSessionsItemItemsItemGroup = {
  key: string;
  type: TemplatesCreate201DataSessionsItemItemsItemGroupType;
} | null;

export type TemplatesCreate201DataSessionsItemItemsItem = {
  /** @nullable */
  cadence: string | null;
  exercise: TemplatesCreate201DataSessionsItemItemsItemExercise;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group: TemplatesCreate201DataSessionsItemItemsItemGroup;
  /** @nullable */
  note: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type TemplatesCreate201DataSessionsItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  items: TemplatesCreate201DataSessionsItemItemsItem[];
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @nullable */
  subtitle: string | null;
};

export type TemplatesCreate201Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** @nullable */
  description: string | null;
  /** @nullable */
  focus: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  itemCount: number;
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sessionCount: number;
  sessions: TemplatesCreate201DataSessionsItem[];
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  /** Duração da ficha de origem */
  weeks: number | null;
};

export type TemplatesCreate201 = {
  data: TemplatesCreate201Data;
};

export type TemplatesDetail200DataSessionsItemItemsItemExerciseEquipment = {
  key: string;
  label: string;
};

export type TemplatesDetail200DataSessionsItemItemsItemExerciseMuscleGroup = {
  key: string;
  label: string;
};

export type TemplatesDetail200DataSessionsItemItemsItemExercise = {
  equipment: TemplatesDetail200DataSessionsItemItemsItemExerciseEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: TemplatesDetail200DataSessionsItemItemsItemExerciseMuscleGroup;
  name: string;
  thumbnailUrl: string | null;
} | null;

export type TemplatesDetail200DataSessionsItemItemsItemGroupType = typeof TemplatesDetail200DataSessionsItemItemsItemGroupType[keyof typeof TemplatesDetail200DataSessionsItemItemsItemGroupType];


export const TemplatesDetail200DataSessionsItemItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type TemplatesDetail200DataSessionsItemItemsItemGroup = {
  key: string;
  type: TemplatesDetail200DataSessionsItemItemsItemGroupType;
} | null;

export type TemplatesDetail200DataSessionsItemItemsItem = {
  /** @nullable */
  cadence: string | null;
  exercise: TemplatesDetail200DataSessionsItemItemsItemExercise;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group: TemplatesDetail200DataSessionsItemItemsItemGroup;
  /** @nullable */
  note: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type TemplatesDetail200DataSessionsItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  items: TemplatesDetail200DataSessionsItemItemsItem[];
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @nullable */
  subtitle: string | null;
};

export type TemplatesDetail200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /** @nullable */
  description: string | null;
  /** @nullable */
  focus: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  itemCount: number;
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sessionCount: number;
  sessions: TemplatesDetail200DataSessionsItem[];
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  /** Duração da ficha de origem */
  weeks: number | null;
};

export type TemplatesDetail200 = {
  data: TemplatesDetail200Data;
};

export type TemplatesInstantiateBody = {
  /**
     * @minLength 1
     * @maxLength 120
     */
  name?: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId: string;
};

export type TemplatesInstantiate201DataRemovedItemsItem = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  /** @nullable */
  exerciseName: string | null;
  sessionName: string;
};

export type TemplatesInstantiate201DataSessionsItemItemsItemExerciseEquipment = {
  key: string;
  label: string;
};

export type TemplatesInstantiate201DataSessionsItemItemsItemExerciseMuscleGroup = {
  key: string;
  label: string;
};

export type TemplatesInstantiate201DataSessionsItemItemsItemExercise = {
  equipment: TemplatesInstantiate201DataSessionsItemItemsItemExerciseEquipment;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  muscleGroup: TemplatesInstantiate201DataSessionsItemItemsItemExerciseMuscleGroup;
  name: string;
  thumbnailUrl: string | null;
} | null;

export type TemplatesInstantiate201DataSessionsItemItemsItemGroupType = typeof TemplatesInstantiate201DataSessionsItemItemsItemGroupType[keyof typeof TemplatesInstantiate201DataSessionsItemItemsItemGroupType];


export const TemplatesInstantiate201DataSessionsItemItemsItemGroupType = {
  BISET: 'BISET',
  SUPERSET: 'SUPERSET',
  CIRCUIT: 'CIRCUIT',
} as const;

export type TemplatesInstantiate201DataSessionsItemItemsItemGroup = {
  key: string;
  type: TemplatesInstantiate201DataSessionsItemItemsItemGroupType;
} | null;

export type TemplatesInstantiate201DataSessionsItemItemsItem = {
  /** @nullable */
  cadence: string | null;
  exercise: TemplatesInstantiate201DataSessionsItemItemsItemExercise;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId: string;
  group: TemplatesInstantiate201DataSessionsItemItemsItemGroup;
  /** @nullable */
  note: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedItemId: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMax: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  repsMin: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  restSeconds: number;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sets: number;
};

export type TemplatesInstantiate201DataSessionsItem = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  estimatedMinutes: number;
  items: TemplatesInstantiate201DataSessionsItemItemsItem[];
  name: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  order: number;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  prescribedSessionId: string;
  /** @nullable */
  subtitle: string | null;
};

export type TemplatesInstantiate201DataStatus = typeof TemplatesInstantiate201DataStatus[keyof typeof TemplatesInstantiate201DataStatus];


export const TemplatesInstantiate201DataStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
} as const;

export type TemplatesInstantiate201Data = {
  activatedAt: string | null;
  archivedAt: string | null;
  clonedFromId: string | null;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  endsOn: string | null;
  /** @nullable */
  focus: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  ownerId: string;
  removedItems: TemplatesInstantiate201DataRemovedItemsItem[];
  sessions: TemplatesInstantiate201DataSessionsItem[];
  startsOn: string | null;
  status: TemplatesInstantiate201DataStatus;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId: string;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  updatedAt: string;
  /**
     * Envie de volta no PUT (controle otimista)
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  version: number;
};

export type TemplatesInstantiate201 = {
  data: TemplatesInstantiate201Data;
};

export type TrainerVideosListParams = {
  /**
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** @minLength 1 */
  cursor?: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  exerciseId?: string;
  /** @pattern ^\d{4}-(0[1-9]|1[0-2])$ */
  month?: string;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  studentId?: string;
  status?: TrainerVideosListStatus;
};

export type TrainerVideosListStatus = typeof TrainerVideosListStatus[keyof typeof TrainerVideosListStatus];


export const TrainerVideosListStatus = {
  PENDING_REVIEW: 'PENDING_REVIEW',
  REVIEWED: 'REVIEWED',
} as const;

export type TrainerVideosList200DataItemExercise = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type TrainerVideosList200DataItemStatus = typeof TrainerVideosList200DataItemStatus[keyof typeof TrainerVideosList200DataItemStatus];


export const TrainerVideosList200DataItemStatus = {
  UPLOADING: 'UPLOADING',
  PENDING_REVIEW: 'PENDING_REVIEW',
  REVIEWED: 'REVIEWED',
} as const;

export type TrainerVideosList200DataItemStudent = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type TrainerVideosList200DataItem = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  durationSeconds: number;
  exercise: TrainerVideosList200DataItemExercise;
  /** @nullable */
  feedback: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @nullable */
  note: string | null;
  /** Só no detalhe de vídeo enviado; vale 1 hora e aceita Range */
  playbackUrl: string | null;
  reviewedAt: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
  status: TrainerVideosList200DataItemStatus;
  student: TrainerVideosList200DataItemStudent;
  submittedAt: string | null;
};

export type TrainerVideosList200Page = {
  hasMore: boolean;
  limit: number;
  /**
     * Opaco; envie em ?cursor=
     * @nullable
     */
  nextCursor: string | null;
};

export type TrainerVideosList200 = {
  data: TrainerVideosList200DataItem[];
  page: TrainerVideosList200Page;
};

export type TrainerVideosPendingCount200Data = {
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  pending: number;
};

export type TrainerVideosPendingCount200 = {
  data: TrainerVideosPendingCount200Data;
};

export type TrainerVideosDetail200DataExercise = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type TrainerVideosDetail200DataStatus = typeof TrainerVideosDetail200DataStatus[keyof typeof TrainerVideosDetail200DataStatus];


export const TrainerVideosDetail200DataStatus = {
  UPLOADING: 'UPLOADING',
  PENDING_REVIEW: 'PENDING_REVIEW',
  REVIEWED: 'REVIEWED',
} as const;

export type TrainerVideosDetail200DataStudent = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type TrainerVideosDetail200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  durationSeconds: number;
  exercise: TrainerVideosDetail200DataExercise;
  /** @nullable */
  feedback: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @nullable */
  note: string | null;
  /** Só no detalhe de vídeo enviado; vale 1 hora e aceita Range */
  playbackUrl: string | null;
  reviewedAt: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
  status: TrainerVideosDetail200DataStatus;
  student: TrainerVideosDetail200DataStudent;
  submittedAt: string | null;
};

export type TrainerVideosDetail200 = {
  data: TrainerVideosDetail200Data;
};

export type TrainerVideosReviewBody = {
  /** @maxLength 2000 */
  feedback?: string;
};

export type TrainerVideosReview200DataExercise = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type TrainerVideosReview200DataStatus = typeof TrainerVideosReview200DataStatus[keyof typeof TrainerVideosReview200DataStatus];


export const TrainerVideosReview200DataStatus = {
  UPLOADING: 'UPLOADING',
  PENDING_REVIEW: 'PENDING_REVIEW',
  REVIEWED: 'REVIEWED',
} as const;

export type TrainerVideosReview200DataStudent = {
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  name: string;
};

export type TrainerVideosReview200Data = {
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  createdAt: string;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  durationSeconds: number;
  exercise: TrainerVideosReview200DataExercise;
  /** @nullable */
  feedback: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  /** @nullable */
  note: string | null;
  /** Só no detalhe de vídeo enviado; vale 1 hora e aceita Range */
  playbackUrl: string | null;
  reviewedAt: string | null;
  /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
  sizeBytes: number;
  status: TrainerVideosReview200DataStatus;
  student: TrainerVideosReview200DataStudent;
  submittedAt: string | null;
};

export type TrainerVideosReview200 = {
  data: TrainerVideosReview200Data;
};

const getHeaders = (...sources: (RequestInit['headers'] | Record<string, string | undefined>)[]) => {
  const seen = new Set<string>();
  const layers: [string, string | readonly string[]][][] = [];
  for (const source of sources.reverse()) {
    if (!source) continue;
    const entries = source instanceof Headers
      ? source.entries()
      : Symbol.iterator in source
        ? Array.from(source as Iterable<Iterable<string>>, (entry) => Array.from(entry) as [string, string])
        : Object.entries<string | readonly string[] | undefined>(source);
    const layer: [string, string | readonly string[]][] = [];
    for (const [name, value] of entries) {
      if (value !== undefined && !seen.has(name.toLowerCase())) layer.push([name, value]);
    }
    for (const [name] of layer) seen.add(name.toLowerCase());
    layers.push(layer);
  }
  return Object.fromEntries(layers.reverse().flat()) as Extract<RequestInit['headers'], Record<string, unknown>>;
};

export const getAuthForgotPasswordUrl = () => {




  return `/auth/forgot-password`
}

/**
 * @summary Envia link de redefinição de senha (sempre 204)
 */
export const authForgotPassword = async (authForgotPasswordBody: AuthForgotPasswordBody, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getAuthForgotPasswordUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(authForgotPasswordBody)
  }
);}



export const getAuthLoginUrl = () => {




  return `/auth/login`
}

/**
 * @summary Login com e-mail e senha; abre uma sessão
 */
export const authLogin = async (authLoginBody: AuthLoginBody, options?: Parameters<typeof apiFetch>[1]): Promise<AuthLogin200> => {

  return apiFetch<AuthLogin200>(getAuthLoginUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(authLoginBody)
  }
);}



export const getAuthLogoutUrl = () => {




  return `/auth/logout`
}

/**
 * @summary Encerra a sessão atual
 */
export const authLogout = async ( options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getAuthLogoutUrl(),
  {
    ...options,
    method: 'POST'


  }
);}



export const getAuthLogoutAllUrl = () => {




  return `/auth/logout-all`
}

/**
 * @summary Encerra todas as sessões do usuário
 */
export const authLogoutAll = async ( options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getAuthLogoutAllUrl(),
  {
    ...options,
    method: 'POST'


  }
);}



export const getAuthRefreshUrl = () => {




  return `/auth/refresh`
}

/**
 * Mobile: refreshToken no corpo. Web: corpo vazio, cookie ft_refresh e cabeçalho X-CSRF-Protection: 1 (403 sem ele ou com outra origem).
 * @summary Troca o refresh por um par novo (rotação)
 */
export const authRefresh = async (authRefreshBody: AuthRefreshBody, options?: Parameters<typeof apiFetch>[1]): Promise<AuthRefresh200> => {

  return apiFetch<AuthRefresh200>(getAuthRefreshUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(authRefreshBody)
  }
);}



export const getStudentRegistrationRegisterUrl = () => {




  return `/auth/register/student`
}

/**
 * Convite inválido recusa o cadastro inteiro e nenhuma conta é criada.
 * @summary Cadastro de aluno; com inviteToken, já vinculado ao treinador
 */
export const studentRegistrationRegister = async (studentRegistrationRegisterBody: StudentRegistrationRegisterBody, options?: Parameters<typeof apiFetch>[1]): Promise<StudentRegistrationRegister201> => {

  return apiFetch<StudentRegistrationRegister201>(getStudentRegistrationRegisterUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(studentRegistrationRegisterBody)
  }
);}



export const getAuthRegisterTrainerUrl = () => {




  return `/auth/register/trainer`
}

/**
 * @summary Cadastro de treinador (com CREF)
 */
export const authRegisterTrainer = async (authRegisterTrainerBody: AuthRegisterTrainerBody, options?: Parameters<typeof apiFetch>[1]): Promise<AuthRegisterTrainer201> => {

  return apiFetch<AuthRegisterTrainer201>(getAuthRegisterTrainerUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(authRegisterTrainerBody)
  }
);}



export const getAuthResendVerificationUrl = () => {




  return `/auth/resend-verification`
}

/**
 * @summary Reenvia o link de verificação (sempre 204)
 */
export const authResendVerification = async (authResendVerificationBody: AuthResendVerificationBody, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getAuthResendVerificationUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(authResendVerificationBody)
  }
);}



export const getAuthResetPasswordUrl = () => {




  return `/auth/reset-password`
}

/**
 * @summary Redefine a senha com o token do link; encerra todas as sessões
 */
export const authResetPassword = async (authResetPasswordBody: AuthResetPasswordBody, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getAuthResetPasswordUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(authResetPasswordBody)
  }
);}



export const getAuthListSessionsUrl = () => {




  return `/auth/sessions`
}

/**
 * @summary Sessões de login abertas, com a atual marcada
 */
export const authListSessions = async ( options?: Parameters<typeof apiFetch>[1]): Promise<AuthListSessions200> => {

  return apiFetch<AuthListSessions200>(getAuthListSessionsUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getAuthRevokeSessionUrl = (sessionId: string,) => {




  return `/auth/sessions/${sessionId}`
}

/**
 * @summary Encerra uma sessão do próprio usuário
 */
export const authRevokeSession = async (sessionId: string, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getAuthRevokeSessionUrl(sessionId),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getAuthVerifyEmailUrl = () => {




  return `/auth/verify-email`
}

/**
 * @summary Confirma o e-mail com o token do link
 */
export const authVerifyEmail = async (authVerifyEmailBody: AuthVerifyEmailBody, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getAuthVerifyEmailUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(authVerifyEmailBody)
  }
);}



export const getCatalogEquipmentUrl = () => {




  return `/catalog/equipment`
}

/**
 * @summary Equipamentos (chave e rótulo), na ordem de exibição
 */
export const catalogEquipment = async ( options?: Parameters<typeof apiFetch>[1]): Promise<CatalogEquipment200> => {

  return apiFetch<CatalogEquipment200>(getCatalogEquipmentUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getCatalogMuscleGroupsUrl = () => {




  return `/catalog/muscle-groups`
}

/**
 * @summary Grupamentos musculares (chave e rótulo), na ordem de exibição
 */
export const catalogMuscleGroups = async ( options?: Parameters<typeof apiFetch>[1]): Promise<CatalogMuscleGroups200> => {

  return apiFetch<CatalogMuscleGroups200>(getCatalogMuscleGroupsUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getConfigGetUrl = () => {




  return `/config`
}

/**
 * @summary Parâmetros públicos (meta semanal, limiares, versão mínima)
 */
export const configGet = async ( options?: Parameters<typeof apiFetch>[1]): Promise<ConfigGet200> => {

  return apiFetch<ConfigGet200>(getConfigGetUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getMessagingListUrl = () => {




  return `/conversations`
}

/**
 * @summary Conversas do usuário com a última mensagem e as não lidas
 */
export const messagingList = async ( options?: Parameters<typeof apiFetch>[1]): Promise<MessagingList200> => {

  return apiFetch<MessagingList200>(getMessagingListUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getMessagingHistoryUrl = (conversationId: string,
    params?: MessagingHistoryParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/conversations/${conversationId}/messages?${stringifiedParams}` : `/conversations/${conversationId}/messages`
}

/**
 * @summary Histórico da conversa, mais recentes primeiro
 */
export const messagingHistory = async (conversationId: string,
    params?: MessagingHistoryParams, options?: Parameters<typeof apiFetch>[1]): Promise<MessagingHistory200> => {

  return apiFetch<MessagingHistory200>(getMessagingHistoryUrl(conversationId,params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getMessagingSendUrl = (conversationId: string,) => {




  return `/conversations/${conversationId}/messages`
}

/**
 * @summary Envia mensagem (messageId do cliente é a chave de idempotência)
 */
export const messagingSend = async (conversationId: string,
    messagingSendBody: MessagingSendBody, options?: Parameters<typeof apiFetch>[1]): Promise<MessagingSend201> => {

  return apiFetch<MessagingSend201>(getMessagingSendUrl(conversationId),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(messagingSendBody)
  }
);}



export const getMessagingAttachmentUrlUrl = (conversationId: string,
    messageId: string,) => {




  return `/conversations/${conversationId}/messages/${messageId}/attachment-url`
}

/**
 * @summary URL assinada do anexo de uma mensagem (só participantes)
 */
export const messagingAttachmentUrl = async (conversationId: string,
    messageId: string, options?: Parameters<typeof apiFetch>[1]): Promise<MessagingAttachmentUrl200> => {

  return apiFetch<MessagingAttachmentUrl200>(getMessagingAttachmentUrlUrl(conversationId,messageId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getMessagingReadUrl = (conversationId: string,) => {




  return `/conversations/${conversationId}/read`
}

/**
 * @summary Marca como lidas as mensagens recebidas até a indicada
 */
export const messagingRead = async (conversationId: string,
    messagingReadBody: MessagingReadBody, options?: Parameters<typeof apiFetch>[1]): Promise<MessagingRead200> => {

  return apiFetch<MessagingRead200>(getMessagingReadUrl(conversationId),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(messagingReadBody)
  }
);}



export const getDashboardGetUrl = () => {




  return `/dashboard`
}

/**
 * Só para: TRAINER.
 * @summary Painel do treinador: cartões, alertas, agenda e atividades recentes
 */
export const dashboardGet = async ( options?: Parameters<typeof apiFetch>[1]): Promise<DashboardGet200> => {

  return apiFetch<DashboardGet200>(getDashboardGetUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getExercisesListUrl = (params?: ExercisesListParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/exercises?${stringifiedParams}` : `/exercises`
}

/**
 * @summary Exercícios base e do próprio usuário, com busca e filtros
 */
export const exercisesList = async (params?: ExercisesListParams, options?: Parameters<typeof apiFetch>[1]): Promise<ExercisesList200> => {

  return apiFetch<ExercisesList200>(getExercisesListUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getExercisesCreateUrl = () => {




  return `/exercises`
}

/**
 * @summary Cria exercício personalizado (nunca com badgeKey)
 */
export const exercisesCreate = async (exercisesCreateBody: ExercisesCreateBody, options?: Parameters<typeof apiFetch>[1]): Promise<ExercisesCreate201> => {

  return apiFetch<ExercisesCreate201>(getExercisesCreateUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(exercisesCreateBody)
  }
);}



export const getExercisesArchiveUrl = (exerciseId: string,) => {




  return `/exercises/${exerciseId}`
}

/**
 * @summary Arquiva exercício personalizado (exclusão lógica)
 */
export const exercisesArchive = async (exerciseId: string, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getExercisesArchiveUrl(exerciseId),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getExercisesDetailUrl = (exerciseId: string,) => {




  return `/exercises/${exerciseId}`
}

/**
 * @summary Detalhe do exercício com instruções, mídia e alternativas
 */
export const exercisesDetail = async (exerciseId: string, options?: Parameters<typeof apiFetch>[1]): Promise<ExercisesDetail200> => {

  return apiFetch<ExercisesDetail200>(getExercisesDetailUrl(exerciseId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getExercisesUpdateUrl = (exerciseId: string,) => {




  return `/exercises/${exerciseId}`
}

/**
 * @summary Edita exercício personalizado (base é somente leitura)
 */
export const exercisesUpdate = async (exerciseId: string,
    exercisesUpdateBody: ExercisesUpdateBody, options?: Parameters<typeof apiFetch>[1]): Promise<ExercisesUpdate200> => {

  return apiFetch<ExercisesUpdate200>(getExercisesUpdateUrl(exerciseId),
  {
    ...options,
    method: 'PATCH',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(exercisesUpdateBody)
  }
);}



export const getExercisesListAlternativesUrl = (exerciseId: string,) => {




  return `/exercises/${exerciseId}/alternatives`
}

/**
 * @summary Alternativas pré-aprovadas do exercício
 */
export const exercisesListAlternatives = async (exerciseId: string, options?: Parameters<typeof apiFetch>[1]): Promise<ExercisesListAlternatives200> => {

  return apiFetch<ExercisesListAlternatives200>(getExercisesListAlternativesUrl(exerciseId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getExercisesReplaceAlternativesUrl = (exerciseId: string,) => {




  return `/exercises/${exerciseId}/alternatives`
}

/**
 * Só para: TRAINER.
 * @summary Define as alternativas aprovadas pelo treinador (lista ordenada)
 */
export const exercisesReplaceAlternatives = async (exerciseId: string,
    exercisesReplaceAlternativesBody: ExercisesReplaceAlternativesBody, options?: Parameters<typeof apiFetch>[1]): Promise<ExercisesReplaceAlternatives200> => {

  return apiFetch<ExercisesReplaceAlternatives200>(getExercisesReplaceAlternativesUrl(exerciseId),
  {
    ...options,
    method: 'PUT',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(exercisesReplaceAlternativesBody)
  }
);}



export const getFeedbackSendUrl = () => {




  return `/feedback`
}

/**
 * @summary Envia feedback do beta (problema, sugestão ou dúvida)
 */
export const feedbackSend = async (feedbackSendBody: FeedbackSendBody, options?: Parameters<typeof apiFetch>[1]): Promise<FeedbackSend201> => {

  return apiFetch<FeedbackSend201>(getFeedbackSendUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(feedbackSendBody)
  }
);}



export const getFilesRequestUploadUrl = () => {




  return `/files/uploads`
}

/**
 * @summary Pede a URL assinada de envio (tipo e tamanho declarados)
 */
export const filesRequestUpload = async (filesRequestUploadBody: FilesRequestUploadBody, options?: Parameters<typeof apiFetch>[1]): Promise<FilesRequestUpload201> => {

  return apiFetch<FilesRequestUpload201>(getFilesRequestUploadUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(filesRequestUploadBody)
  }
);}



export const getFilesCompleteUrl = (fileId: string,) => {




  return `/files/${fileId}/complete`
}

/**
 * @summary Confirma o envio: confere tipo real (conteúdo) e tamanho
 */
export const filesComplete = async (fileId: string, options?: Parameters<typeof apiFetch>[1]): Promise<FilesComplete200> => {

  return apiFetch<FilesComplete200>(getFilesCompleteUrl(fileId),
  {
    ...options,
    method: 'POST'


  }
);}



export const getFilesDownloadUrlUrl = (fileId: string,) => {




  return `/files/${fileId}/download-url`
}

/**
 * @summary URL assinada de download (dono ou vínculo ativo com o dono)
 */
export const filesDownloadUrl = async (fileId: string, options?: Parameters<typeof apiFetch>[1]): Promise<FilesDownloadUrl200> => {

  return apiFetch<FilesDownloadUrl200>(getFilesDownloadUrlUrl(fileId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getTrainerGamificationPortfolioUrl = (params?: TrainerGamificationPortfolioParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/gamification/portfolio?${stringifiedParams}` : `/gamification/portfolio`
}

/**
 * Só para: TRAINER.
 * @summary Carteira: sequência e último badge de cada aluno (sem ranking)
 */
export const trainerGamificationPortfolio = async (params?: TrainerGamificationPortfolioParams, options?: Parameters<typeof apiFetch>[1]): Promise<TrainerGamificationPortfolio200> => {

  return apiFetch<TrainerGamificationPortfolio200>(getTrainerGamificationPortfolioUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getHealthCheckUrl = () => {




  return `/health`
}

/**
 * @summary Saúde do serviço (para monitoramento)
 */
export const healthCheck = async ( options?: Parameters<typeof apiFetch>[1]): Promise<HealthCheck200> => {

  return apiFetch<HealthCheck200>(getHealthCheckUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getHealthLiveUrl = () => {




  return `/health/live`
}

/**
 * @summary Vivacidade: o processo responde
 */
export const healthLive = async ( options?: Parameters<typeof apiFetch>[1]): Promise<HealthLive200> => {

  return apiFetch<HealthLive200>(getHealthLiveUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getHealthReadyUrl = () => {




  return `/health/ready`
}

/**
 * @summary Prontidão: o serviço e o banco respondem
 */
export const healthReady = async ( options?: Parameters<typeof apiFetch>[1]): Promise<HealthReady200> => {

  return apiFetch<HealthReady200>(getHealthReadyUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getInvitesListUrl = (params?: InvitesListParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/invites?${stringifiedParams}` : `/invites`
}

/**
 * Só para: TRAINER.
 * @summary Convites do treinador, mais novos primeiro
 */
export const invitesList = async (params?: InvitesListParams, options?: Parameters<typeof apiFetch>[1]): Promise<InvitesList200> => {

  return apiFetch<InvitesList200>(getInvitesListUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getInvitesCreateUrl = () => {




  return `/invites`
}

/**
 * Só para: TRAINER.
 * @summary Cria convite (link, código e QR); com email, envia por e-mail
 */
export const invitesCreate = async (invitesCreateBody: InvitesCreateBody, options?: Parameters<typeof apiFetch>[1]): Promise<InvitesCreate201> => {

  return apiFetch<InvitesCreate201>(getInvitesCreateUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(invitesCreateBody)
  }
);}



export const getInviteAcceptanceAcceptUrl = () => {




  return `/invites/accept`
}

/**
 * Só para: STUDENT.
 * @summary Aluno aceita o convite e o vínculo é criado
 */
export const inviteAcceptanceAccept = async (inviteAcceptanceAcceptBody: InviteAcceptanceAcceptBody, options?: Parameters<typeof apiFetch>[1]): Promise<InviteAcceptanceAccept201> => {

  return apiFetch<InviteAcceptanceAccept201>(getInviteAcceptanceAcceptUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(inviteAcceptanceAcceptBody)
  }
);}



export const getInviteLookupResolveUrl = (params?: InviteLookupResolveParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/invites/resolve?${stringifiedParams}` : `/invites/resolve`
}

/**
 * @summary Quem convidou, antes do cadastro ou do aceite (público)
 */
export const inviteLookupResolve = async (params?: InviteLookupResolveParams, options?: Parameters<typeof apiFetch>[1]): Promise<InviteLookupResolve200> => {

  return apiFetch<InviteLookupResolve200>(getInviteLookupResolveUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getInvitesRevokeUrl = (inviteId: string,) => {




  return `/invites/${inviteId}`
}

/**
 * Só para: TRAINER.
 * @summary Revoga convite pendente (repetir também responde 204)
 */
export const invitesRevoke = async (inviteId: string, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getInvitesRevokeUrl(inviteId),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getAccountDeletionScheduleUrl = () => {




  return `/me`
}

/**
 * @summary Pede a exclusão da conta (LGPD); encerra as sessões e apaga depois do prazo
 */
export const accountDeletionSchedule = async (accountDeletionScheduleBody: AccountDeletionScheduleBody, options?: Parameters<typeof apiFetch>[1]): Promise<AccountDeletionSchedule202> => {

  return apiFetch<AccountDeletionSchedule202>(getAccountDeletionScheduleUrl(),
  {
    ...options,
    method: 'DELETE',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(accountDeletionScheduleBody)
  }
);}



export const getProfileGetUrl = () => {




  return `/me`
}

/**
 * @summary Usuário atual com perfil e estado do vínculo
 */
export const profileGet = async ( options?: Parameters<typeof apiFetch>[1]): Promise<ProfileGet200> => {

  return apiFetch<ProfileGet200>(getProfileGetUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getProfileUpdateUrl = () => {




  return `/me`
}

/**
 * @summary Atualiza nome, fuso e unidade de carga (só o que vier)
 */
export const profileUpdate = async (profileUpdateBody: ProfileUpdateBody, options?: Parameters<typeof apiFetch>[1]): Promise<ProfileUpdate200> => {

  return apiFetch<ProfileUpdate200>(getProfileUpdateUrl(),
  {
    ...options,
    method: 'PATCH',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(profileUpdateBody)
  }
);}



export const getAnamnesisCurrentUrl = () => {




  return `/me/anamnesis`
}

/**
 * Só para: STUDENT.
 * @summary Anamnese atual do aluno (null se ainda não preencheu)
 */
export const anamnesisCurrent = async ( options?: Parameters<typeof apiFetch>[1]): Promise<AnamnesisCurrent200> => {

  return apiFetch<AnamnesisCurrent200>(getAnamnesisCurrentUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getAnamnesisSaveUrl = () => {




  return `/me/anamnesis`
}

/**
 * Só para: STUDENT.
 * @summary Preenche ou atualiza a anamnese (gera nova versão)
 */
export const anamnesisSave = async (anamnesisSaveBody: AnamnesisSaveBody, options?: Parameters<typeof apiFetch>[1]): Promise<AnamnesisSave200> => {

  return apiFetch<AnamnesisSave200>(getAnamnesisSaveUrl(),
  {
    ...options,
    method: 'PUT',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(anamnesisSaveBody)
  }
);}



export const getStudentFilesListMineUrl = () => {




  return `/me/attachments`
}

/**
 * Só para: STUDENT.
 * @summary Arquivos que o aluno anexou, mais recentes primeiro
 */
export const studentFilesListMine = async ( options?: Parameters<typeof apiFetch>[1]): Promise<StudentFilesListMine200> => {

  return apiFetch<StudentFilesListMine200>(getStudentFilesListMineUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentFilesAttachUrl = () => {




  return `/me/attachments`
}

/**
 * Só para: STUDENT.
 * @summary Anexa um arquivo enviado pelo aluno (exame, foto) ao perfil dele
 */
export const studentFilesAttach = async (studentFilesAttachBody: StudentFilesAttachBody, options?: Parameters<typeof apiFetch>[1]): Promise<StudentFilesAttach201> => {

  return apiFetch<StudentFilesAttach201>(getStudentFilesAttachUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(studentFilesAttachBody)
  }
);}



export const getStudentFilesRemoveUrl = (attachmentId: string,) => {




  return `/me/attachments/${attachmentId}`
}

/**
 * Só para: STUDENT.
 * @summary Remove um arquivo anexado pelo aluno
 */
export const studentFilesRemove = async (attachmentId: string, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getStudentFilesRemoveUrl(attachmentId),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getStudentFilesDownloadMineUrl = (attachmentId: string,) => {




  return `/me/attachments/${attachmentId}/download-url`
}

/**
 * Só para: STUDENT.
 * @summary URL assinada para o aluno baixar o próprio arquivo
 */
export const studentFilesDownloadMine = async (attachmentId: string, options?: Parameters<typeof apiFetch>[1]): Promise<StudentFilesDownloadMine200> => {

  return apiFetch<StudentFilesDownloadMine200>(getStudentFilesDownloadMineUrl(attachmentId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentGamificationBadgesUrl = (params?: StudentGamificationBadgesParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/me/badges?${stringifiedParams}` : `/me/badges`
}

/**
 * Só para: STUDENT.
 * @summary Catálogo de badges com o estado e o progresso do aluno
 */
export const studentGamificationBadges = async (params?: StudentGamificationBadgesParams, options?: Parameters<typeof apiFetch>[1]): Promise<StudentGamificationBadges200> => {

  return apiFetch<StudentGamificationBadges200>(getStudentGamificationBadgesUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentGamificationBadgeUrl = (badgeKey: string,) => {




  return `/me/badges/${badgeKey}`
}

/**
 * Só para: STUDENT.
 * @summary Detalhe de um badge
 */
export const studentGamificationBadge = async (badgeKey: string, options?: Parameters<typeof apiFetch>[1]): Promise<StudentGamificationBadge200> => {

  return apiFetch<StudentGamificationBadge200>(getStudentGamificationBadgeUrl(badgeKey),
  {
    ...options,
    method: 'GET'


  }
);}



export const getBodyMeasurementsListMineUrl = (params?: BodyMeasurementsListMineParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/me/body-measurements?${stringifiedParams}` : `/me/body-measurements`
}

/**
 * Só para: STUDENT.
 * @summary Histórico de medidas do aluno, mais recentes primeiro
 */
export const bodyMeasurementsListMine = async (params?: BodyMeasurementsListMineParams, options?: Parameters<typeof apiFetch>[1]): Promise<BodyMeasurementsListMine200> => {

  return apiFetch<BodyMeasurementsListMine200>(getBodyMeasurementsListMineUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getBodyMeasurementsCreateUrl = () => {




  return `/me/body-measurements`
}

/**
 * Só para: STUDENT.
 * @summary Registra peso e medidas do aluno
 */
export const bodyMeasurementsCreate = async (bodyMeasurementsCreateBody: BodyMeasurementsCreateBody, options?: Parameters<typeof apiFetch>[1]): Promise<BodyMeasurementsCreate201> => {

  return apiFetch<BodyMeasurementsCreate201>(getBodyMeasurementsCreateUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(bodyMeasurementsCreateBody)
  }
);}



export const getBodyMeasurementsRemoveUrl = (measurementId: string,) => {




  return `/me/body-measurements/${measurementId}`
}

/**
 * Só para: STUDENT.
 * @summary Apaga uma medida do próprio aluno
 */
export const bodyMeasurementsRemove = async (measurementId: string, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getBodyMeasurementsRemoveUrl(measurementId),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getConsentsStatusUrl = () => {




  return `/me/consents`
}

/**
 * @summary Consentimentos, versões vigentes e o que falta aceitar de novo
 */
export const consentsStatus = async ( options?: Parameters<typeof apiFetch>[1]): Promise<ConsentsStatus200> => {

  return apiFetch<ConsentsStatus200>(getConsentsStatusUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getConsentsGrantUrl = () => {




  return `/me/consents`
}

/**
 * @summary Registra o aceite da versão vigente de um documento
 */
export const consentsGrant = async (consentsGrantBody: ConsentsGrantBody, options?: Parameters<typeof apiFetch>[1]): Promise<ConsentsGrant200> => {

  return apiFetch<ConsentsGrant200>(getConsentsGrantUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(consentsGrantBody)
  }
);}



export const getConsentsRevokeUrl = (type: 'TERMS_OF_USE' | 'PRIVACY_POLICY' | 'HEALTH_DATA' | 'COMMUNICATION',) => {




  return `/me/consents/${type}`
}

/**
 * @summary Retira o consentimento de dados de saúde ou de comunicação
 */
export const consentsRevoke = async (type: 'TERMS_OF_USE' | 'PRIVACY_POLICY' | 'HEALTH_DATA' | 'COMMUNICATION', options?: Parameters<typeof apiFetch>[1]): Promise<ConsentsRevoke200> => {

  return apiFetch<ConsentsRevoke200>(getConsentsRevokeUrl(type),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getDataExportLatestUrl = () => {




  return `/me/data-export`
}

/**
 * @summary Última exportação pedida, com o link de download quando pronta
 */
export const dataExportLatest = async ( options?: Parameters<typeof apiFetch>[1]): Promise<DataExportLatest200> => {

  return apiFetch<DataExportLatest200>(getDataExportLatestUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getDataExportRequestUrl = () => {




  return `/me/data-export`
}

/**
 * @summary Pede a exportação dos próprios dados (LGPD); o arquivo é montado em segundo plano
 */
export const dataExportRequest = async (dataExportRequestBody: DataExportRequestBody, options?: Parameters<typeof apiFetch>[1]): Promise<DataExportRequest202> => {

  return apiFetch<DataExportRequest202>(getDataExportRequestUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(dataExportRequestBody)
  }
);}



export const getAccountDeletionCancelUrl = () => {




  return `/me/deletion`
}

/**
 * @summary Cancela a exclusão dentro do prazo de arrependimento
 */
export const accountDeletionCancel = async ( options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getAccountDeletionCancelUrl(),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getAccountDeletionStatusUrl = () => {




  return `/me/deletion`
}

/**
 * @summary Exclusão agendada da conta, se houver
 */
export const accountDeletionStatus = async ( options?: Parameters<typeof apiFetch>[1]): Promise<AccountDeletionStatus200> => {

  return apiFetch<AccountDeletionStatus200>(getAccountDeletionStatusUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getDevicesRegisterUrl = () => {




  return `/me/devices`
}

/**
 * @summary Registra o token de push deste aparelho
 */
export const devicesRegister = async (devicesRegisterBody: DevicesRegisterBody, options?: Parameters<typeof apiFetch>[1]): Promise<DevicesRegister201> => {

  return apiFetch<DevicesRegister201>(getDevicesRegisterUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(devicesRegisterBody)
  }
);}



export const getDevicesRemoveUrl = (deviceId: string,) => {




  return `/me/devices/${deviceId}`
}

/**
 * @summary Remove o aparelho (sair da conta ou desligar a push)
 */
export const devicesRemove = async (deviceId: string, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getDevicesRemoveUrl(deviceId),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getStudentGamificationOverviewUrl = () => {




  return `/me/gamification`
}

/**
 * Só para: STUDENT.
 * @summary Semana atual, meta, sequência, trilha e badges recentes
 */
export const studentGamificationOverview = async ( options?: Parameters<typeof apiFetch>[1]): Promise<StudentGamificationOverview200> => {

  return apiFetch<StudentGamificationOverview200>(getStudentGamificationOverviewUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentGamificationWeeksUrl = (params?: StudentGamificationWeeksParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/me/gamification/weeks?${stringifiedParams}` : `/me/gamification/weeks`
}

/**
 * Só para: STUDENT.
 * @summary Histórico de semanas, da mais recente para a mais antiga
 */
export const studentGamificationWeeks = async (params?: StudentGamificationWeeksParams, options?: Parameters<typeof apiFetch>[1]): Promise<StudentGamificationWeeks200> => {

  return apiFetch<StudentGamificationWeeks200>(getStudentGamificationWeeksUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentGamificationWeekUrl = (weekStart: string,) => {




  return `/me/gamification/weeks/${weekStart}`
}

/**
 * Só para: STUDENT.
 * @summary Dias treinados de uma semana (weekStart é a segunda-feira)
 */
export const studentGamificationWeek = async (weekStart: string, options?: Parameters<typeof apiFetch>[1]): Promise<StudentGamificationWeek200> => {

  return apiFetch<StudentGamificationWeek200>(getStudentGamificationWeekUrl(weekStart),
  {
    ...options,
    method: 'GET'


  }
);}



export const getLinksLeaveUrl = () => {




  return `/me/link`
}

/**
 * Só para: STUDENT.
 * @summary Aluno encerra o vínculo (histórico mantido)
 */
export const linksLeave = async ( options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getLinksLeaveUrl(),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getStudentWorkoutsActiveUrl = () => {




  return `/me/mesocycle/active`
}

/**
 * Só para: STUDENT.
 * @summary Ficha ativa do aluno, completa (null sem ficha ativa)
 */
export const studentWorkoutsActive = async ( options?: Parameters<typeof apiFetch>[1]): Promise<StudentWorkoutsActive200> => {

  return apiFetch<StudentWorkoutsActive200>(getStudentWorkoutsActiveUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getPreferencesGetUrl = () => {




  return `/me/preferences`
}

/**
 * @summary Categorias de notificação, lembrete de treino e horário silencioso
 */
export const preferencesGet = async ( options?: Parameters<typeof apiFetch>[1]): Promise<PreferencesGet200> => {

  return apiFetch<PreferencesGet200>(getPreferencesGetUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getPreferencesUpdateUrl = () => {




  return `/me/preferences`
}

/**
 * @summary Altera as preferências enviadas (as demais ficam como estão)
 */
export const preferencesUpdate = async (preferencesUpdateBody: PreferencesUpdateBody, options?: Parameters<typeof apiFetch>[1]): Promise<PreferencesUpdate200> => {

  return apiFetch<PreferencesUpdate200>(getPreferencesUpdateUrl(),
  {
    ...options,
    method: 'PATCH',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(preferencesUpdateBody)
  }
);}



export const getPrivacyAccessLogUrl = (params?: PrivacyAccessLogParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/me/privacy/access-log?${stringifiedParams}` : `/me/privacy/access-log`
}

/**
 * Só para: STUDENT.
 * @summary Quem leu meus dados de saúde (anamnese, medidas), mais recentes antes
 */
export const privacyAccessLog = async (params?: PrivacyAccessLogParams, options?: Parameters<typeof apiFetch>[1]): Promise<PrivacyAccessLog200> => {

  return apiFetch<PrivacyAccessLog200>(getPrivacyAccessLogUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getProgressMineUrl = (params?: ProgressMineParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/me/progress?${stringifiedParams}` : `/me/progress`
}

/**
 * Só para: STUDENT.
 * @summary Evolução do aluno: pontos semanais de volume ou carga e cartões
 */
export const progressMine = async (params?: ProgressMineParams, options?: Parameters<typeof apiFetch>[1]): Promise<ProgressMine200> => {

  return apiFetch<ProgressMine200>(getProgressMineUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentSessionsListUrl = (params?: StudentSessionsListParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/me/sessions?${stringifiedParams}` : `/me/sessions`
}

/**
 * Só para: STUDENT.
 * @summary Histórico de sessões finalizadas, mais recentes primeiro
 */
export const studentSessionsList = async (params?: StudentSessionsListParams, options?: Parameters<typeof apiFetch>[1]): Promise<StudentSessionsList200> => {

  return apiFetch<StudentSessionsList200>(getStudentSessionsListUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentSessionsActiveUrl = () => {




  return `/me/sessions/active`
}

/**
 * Só para: STUDENT.
 * @summary Sessão em andamento, série a série (null se não há)
 */
export const studentSessionsActive = async ( options?: Parameters<typeof apiFetch>[1]): Promise<StudentSessionsActive200> => {

  return apiFetch<StudentSessionsActive200>(getStudentSessionsActiveUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentSessionsDetailUrl = (sessionId: string,) => {




  return `/me/sessions/${sessionId}`
}

/**
 * Só para: STUDENT.
 * @summary Detalhe série a série de uma sessão
 */
export const studentSessionsDetail = async (sessionId: string, options?: Parameters<typeof apiFetch>[1]): Promise<StudentSessionsDetail200> => {

  return apiFetch<StudentSessionsDetail200>(getStudentSessionsDetailUrl(sessionId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentVideosListUrl = (params?: StudentVideosListParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/me/videos?${stringifiedParams}` : `/me/videos`
}

/**
 * Só para: STUDENT.
 * @summary Histórico de vídeos do aluno, mais recentes primeiro
 */
export const studentVideosList = async (params?: StudentVideosListParams, options?: Parameters<typeof apiFetch>[1]): Promise<StudentVideosList200> => {

  return apiFetch<StudentVideosList200>(getStudentVideosListUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentVideosStartUrl = () => {




  return `/me/videos`
}

/**
 * Só para: STUDENT.
 * @summary Inicia o envio de um vídeo de técnica (URLs das partes)
 */
export const studentVideosStart = async (studentVideosStartBody: StudentVideosStartBody, options?: Parameters<typeof apiFetch>[1]): Promise<StudentVideosStart201> => {

  return apiFetch<StudentVideosStart201>(getStudentVideosStartUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(studentVideosStartBody)
  }
);}



export const getStudentVideosRemoveUrl = (videoId: string,) => {




  return `/me/videos/${videoId}`
}

/**
 * Só para: STUDENT.
 * @summary Cancela o envio ou apaga o vídeo
 */
export const studentVideosRemove = async (videoId: string, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getStudentVideosRemoveUrl(videoId),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getStudentVideosDetailUrl = (videoId: string,) => {




  return `/me/videos/${videoId}`
}

/**
 * Só para: STUDENT.
 * @summary Detalhe do vídeo, com a URL para assistir e o comentário
 */
export const studentVideosDetail = async (videoId: string, options?: Parameters<typeof apiFetch>[1]): Promise<StudentVideosDetail200> => {

  return apiFetch<StudentVideosDetail200>(getStudentVideosDetailUrl(videoId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentVideosCompleteUrl = (videoId: string,) => {




  return `/me/videos/${videoId}/complete`
}

/**
 * Só para: STUDENT.
 * @summary Fecha o envio: confere tamanho e formato e avisa o treinador
 */
export const studentVideosComplete = async (videoId: string, options?: Parameters<typeof apiFetch>[1]): Promise<StudentVideosComplete200> => {

  return apiFetch<StudentVideosComplete200>(getStudentVideosCompleteUrl(videoId),
  {
    ...options,
    method: 'POST'


  }
);}



export const getStudentVideosResumeUrl = (videoId: string,) => {




  return `/me/videos/${videoId}/upload`
}

/**
 * Só para: STUDENT.
 * @summary URLs novas e partes já recebidas, para retomar o envio
 */
export const studentVideosResume = async (videoId: string, options?: Parameters<typeof apiFetch>[1]): Promise<StudentVideosResume200> => {

  return apiFetch<StudentVideosResume200>(getStudentVideosResumeUrl(videoId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentWorkoutsListUrl = (params?: StudentWorkoutsListParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/me/workouts?${stringifiedParams}` : `/me/workouts`
}

/**
 * Só para: STUDENT.
 * @summary Meus treinos: as sessões da ficha ativa (vazio sem ficha ativa)
 */
export const studentWorkoutsList = async (params?: StudentWorkoutsListParams, options?: Parameters<typeof apiFetch>[1]): Promise<StudentWorkoutsList200> => {

  return apiFetch<StudentWorkoutsList200>(getStudentWorkoutsListUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentSessionsTodayWorkoutUrl = () => {




  return `/me/workouts/today`
}

/**
 * Só para: STUDENT.
 * @summary Tela inicial: o treino da vez, a semana e a sessão em andamento
 */
export const studentSessionsTodayWorkout = async ( options?: Parameters<typeof apiFetch>[1]): Promise<StudentSessionsTodayWorkout200> => {

  return apiFetch<StudentSessionsTodayWorkout200>(getStudentSessionsTodayWorkoutUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentWorkoutsDetailUrl = (prescribedSessionId: string,) => {




  return `/me/workouts/${prescribedSessionId}`
}

/**
 * Só para: STUDENT.
 * @summary Prévia da sessão prescrita (sem iniciar o treino)
 */
export const studentWorkoutsDetail = async (prescribedSessionId: string, options?: Parameters<typeof apiFetch>[1]): Promise<StudentWorkoutsDetail200> => {

  return apiFetch<StudentWorkoutsDetail200>(getStudentWorkoutsDetailUrl(prescribedSessionId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getMesocyclesListUrl = (params?: MesocyclesListParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/mesocycles?${stringifiedParams}` : `/mesocycles`
}

/**
 * @summary Fichas do aluno (todas as versões), mais novas primeiro
 */
export const mesocyclesList = async (params?: MesocyclesListParams, options?: Parameters<typeof apiFetch>[1]): Promise<MesocyclesList200> => {

  return apiFetch<MesocyclesList200>(getMesocyclesListUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getMesocyclesCreateUrl = () => {




  return `/mesocycles`
}

/**
 * @summary Cria uma ficha em rascunho (pode estar incompleta)
 */
export const mesocyclesCreate = async (mesocyclesCreateBody: MesocyclesCreateBody, options?: Parameters<typeof apiFetch>[1]): Promise<MesocyclesCreate201> => {

  return apiFetch<MesocyclesCreate201>(getMesocyclesCreateUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(mesocyclesCreateBody)
  }
);}



export const getMesocyclesRemoveUrl = (mesocycleId: string,) => {




  return `/mesocycles/${mesocycleId}`
}

/**
 * @summary Exclui um rascunho
 */
export const mesocyclesRemove = async (mesocycleId: string, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getMesocyclesRemoveUrl(mesocycleId),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getMesocyclesDetailUrl = (mesocycleId: string,) => {




  return `/mesocycles/${mesocycleId}`
}

/**
 * @summary Ficha completa (somente leitura se não for rascunho)
 */
export const mesocyclesDetail = async (mesocycleId: string, options?: Parameters<typeof apiFetch>[1]): Promise<MesocyclesDetail200> => {

  return apiFetch<MesocyclesDetail200>(getMesocyclesDetailUrl(mesocycleId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getMesocyclesUpdateUrl = (mesocycleId: string,) => {




  return `/mesocycles/${mesocycleId}`
}

/**
 * @summary Substitui o conteúdo do rascunho (salvamento automático)
 */
export const mesocyclesUpdate = async (mesocycleId: string,
    mesocyclesUpdateBody: MesocyclesUpdateBody, options?: Parameters<typeof apiFetch>[1]): Promise<MesocyclesUpdate200> => {

  return apiFetch<MesocyclesUpdate200>(getMesocyclesUpdateUrl(mesocycleId),
  {
    ...options,
    method: 'PUT',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(mesocyclesUpdateBody)
  }
);}



export const getMesocyclesActivateUrl = (mesocycleId: string,) => {




  return `/mesocycles/${mesocycleId}/activate`
}

/**
 * @summary Ativa a ficha para o aluno (arquiva a ativa anterior; notifica o aluno)
 */
export const mesocyclesActivate = async (mesocycleId: string, options?: Parameters<typeof apiFetch>[1]): Promise<MesocyclesActivate200> => {

  return apiFetch<MesocyclesActivate200>(getMesocyclesActivateUrl(mesocycleId),
  {
    ...options,
    method: 'POST'


  }
);}



export const getMesocyclesArchiveUrl = (mesocycleId: string,) => {




  return `/mesocycles/${mesocycleId}/archive`
}

/**
 * @summary Arquiva a ficha ativa (o aluno fica sem treino ativo)
 */
export const mesocyclesArchive = async (mesocycleId: string, options?: Parameters<typeof apiFetch>[1]): Promise<MesocyclesArchive200> => {

  return apiFetch<MesocyclesArchive200>(getMesocyclesArchiveUrl(mesocycleId),
  {
    ...options,
    method: 'POST'


  }
);}



export const getMesocyclesCloneUrl = (mesocycleId: string,) => {




  return `/mesocycles/${mesocycleId}/clone`
}

/**
 * @summary Cria rascunho a partir de qualquer ficha (mesmo aluno = nova versão, ou outro aluno)
 */
export const mesocyclesClone = async (mesocycleId: string,
    mesocyclesCloneBody: MesocyclesCloneBody, options?: Parameters<typeof apiFetch>[1]): Promise<MesocyclesClone201> => {

  return apiFetch<MesocyclesClone201>(getMesocyclesCloneUrl(mesocycleId),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(mesocyclesCloneBody)
  }
);}



export const getMesocyclesVersionsUrl = (mesocycleId: string,) => {




  return `/mesocycles/${mesocycleId}/versions`
}

/**
 * @summary Versões da ficha para o mesmo aluno, da primeira à mais nova
 */
export const mesocyclesVersions = async (mesocycleId: string, options?: Parameters<typeof apiFetch>[1]): Promise<MesocyclesVersions200> => {

  return apiFetch<MesocyclesVersions200>(getMesocyclesVersionsUrl(mesocycleId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getNotificationsListUrl = (params?: NotificationsListParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/notifications?${stringifiedParams}` : `/notifications`
}

/**
 * @summary Notificações do usuário (sino), mais recentes primeiro
 */
export const notificationsList = async (params?: NotificationsListParams, options?: Parameters<typeof apiFetch>[1]): Promise<NotificationsList200> => {

  return apiFetch<NotificationsList200>(getNotificationsListUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getNotificationsMarkReadUrl = () => {




  return `/notifications/read`
}

/**
 * @summary Marca notificações como lidas (as indicadas ou todas)
 */
export const notificationsMarkRead = async (notificationsMarkReadBody: NotificationsMarkReadBody, options?: Parameters<typeof apiFetch>[1]): Promise<NotificationsMarkRead200> => {

  return apiFetch<NotificationsMarkRead200>(getNotificationsMarkReadUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(notificationsMarkReadBody)
  }
);}



export const getNotificationsUnreadCountUrl = () => {




  return `/notifications/unread-count`
}

/**
 * @summary Quantas notificações não lidas (indicador do sino)
 */
export const notificationsUnreadCount = async ( options?: Parameters<typeof apiFetch>[1]): Promise<NotificationsUnreadCount200> => {

  return apiFetch<NotificationsUnreadCount200>(getNotificationsUnreadCountUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getTimelineListUrl = (params?: TimelineListParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/sessions/timeline?${stringifiedParams}` : `/sessions/timeline`
}

/**
 * Só para: TRAINER.
 * @summary Feed de sessões concluídas da carteira (ou de um aluno)
 */
export const timelineList = async (params?: TimelineListParams, options?: Parameters<typeof apiFetch>[1]): Promise<TimelineList200> => {

  return apiFetch<TimelineList200>(getTimelineListUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentsListListUrl = (params?: StudentsListListParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/students?${stringifiedParams}` : `/students`
}

/**
 * Só para: TRAINER.
 * @summary Alunos com vínculo ativo do treinador (busca, status, ordenação)
 */
export const studentsListList = async (params?: StudentsListListParams, options?: Parameters<typeof apiFetch>[1]): Promise<StudentsListList200> => {

  return apiFetch<StudentsListList200>(getStudentsListListUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentProfileSummaryUrl = (studentId: string,) => {




  return `/students/${studentId}`
}

/**
 * Só para: TRAINER.
 * @summary Resumo do aluno (cabeçalho e Visão geral)
 */
export const studentProfileSummary = async (studentId: string, options?: Parameters<typeof apiFetch>[1]): Promise<StudentProfileSummary200> => {

  return apiFetch<StudentProfileSummary200>(getStudentProfileSummaryUrl(studentId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getTrainerHealthAnamnesisOfUrl = (studentId: string,) => {




  return `/students/${studentId}/anamnesis`
}

/**
 * Só para: TRAINER.
 * @summary Anamnese atual do aluno (leitura registrada em auditoria)
 */
export const trainerHealthAnamnesisOf = async (studentId: string, options?: Parameters<typeof apiFetch>[1]): Promise<TrainerHealthAnamnesisOf200> => {

  return apiFetch<TrainerHealthAnamnesisOf200>(getTrainerHealthAnamnesisOfUrl(studentId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentFilesListForTrainerUrl = (studentId: string,) => {




  return `/students/${studentId}/attachments`
}

/**
 * Só para: TRAINER.
 * @summary Arquivos do aluno vinculado (a leitura fica registrada para o aluno)
 */
export const studentFilesListForTrainer = async (studentId: string, options?: Parameters<typeof apiFetch>[1]): Promise<StudentFilesListForTrainer200> => {

  return apiFetch<StudentFilesListForTrainer200>(getStudentFilesListForTrainerUrl(studentId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentFilesDownloadForTrainerUrl = (studentId: string,
    attachmentId: string,) => {




  return `/students/${studentId}/attachments/${attachmentId}/download-url`
}

/**
 * Só para: TRAINER.
 * @summary URL assinada de um arquivo do aluno vinculado (leitura registrada)
 */
export const studentFilesDownloadForTrainer = async (studentId: string,
    attachmentId: string, options?: Parameters<typeof apiFetch>[1]): Promise<StudentFilesDownloadForTrainer200> => {

  return apiFetch<StudentFilesDownloadForTrainer200>(getStudentFilesDownloadForTrainerUrl(studentId,attachmentId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getTrainerGamificationBadgesUrl = (studentId: string,
    params?: TrainerGamificationBadgesParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/students/${studentId}/badges?${stringifiedParams}` : `/students/${studentId}/badges`
}

/**
 * Só para: TRAINER.
 * @summary Badges do aluno (estado e progresso), como o aluno vê
 */
export const trainerGamificationBadges = async (studentId: string,
    params?: TrainerGamificationBadgesParams, options?: Parameters<typeof apiFetch>[1]): Promise<TrainerGamificationBadges200> => {

  return apiFetch<TrainerGamificationBadges200>(getTrainerGamificationBadgesUrl(studentId,params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getBodyMeasurementsListForTrainerUrl = (studentId: string,
    params?: BodyMeasurementsListForTrainerParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/students/${studentId}/body-measurements?${stringifiedParams}` : `/students/${studentId}/body-measurements`
}

/**
 * Só para: TRAINER.
 * @summary Medidas do aluno para o treinador (leitura registrada em auditoria)
 */
export const bodyMeasurementsListForTrainer = async (studentId: string,
    params?: BodyMeasurementsListForTrainerParams, options?: Parameters<typeof apiFetch>[1]): Promise<BodyMeasurementsListForTrainer200> => {

  return apiFetch<BodyMeasurementsListForTrainer200>(getBodyMeasurementsListForTrainerUrl(studentId,params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getTrainerGamificationStudentUrl = (studentId: string,) => {




  return `/students/${studentId}/gamification`
}

/**
 * Só para: TRAINER.
 * @summary Cartão de gamificação de um aluno do treinador
 */
export const trainerGamificationStudent = async (studentId: string, options?: Parameters<typeof apiFetch>[1]): Promise<TrainerGamificationStudent200> => {

  return apiFetch<TrainerGamificationStudent200>(getTrainerGamificationStudentUrl(studentId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getTrainerGamificationWeeksUrl = (studentId: string,
    params?: TrainerGamificationWeeksParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/students/${studentId}/gamification/weeks?${stringifiedParams}` : `/students/${studentId}/gamification/weeks`
}

/**
 * Só para: TRAINER.
 * @summary Histórico de semanas do aluno, da mais recente para a mais antiga
 */
export const trainerGamificationWeeks = async (studentId: string,
    params?: TrainerGamificationWeeksParams, options?: Parameters<typeof apiFetch>[1]): Promise<TrainerGamificationWeeks200> => {

  return apiFetch<TrainerGamificationWeeks200>(getTrainerGamificationWeeksUrl(studentId,params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getLinksRemoveUrl = (studentId: string,) => {




  return `/students/${studentId}/link`
}

/**
 * Só para: TRAINER.
 * @summary Treinador remove o aluno da carteira (histórico mantido)
 */
export const linksRemove = async (studentId: string, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getLinksRemoveUrl(studentId),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getStudentProfileListNotesUrl = (studentId: string,
    params?: StudentProfileListNotesParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/students/${studentId}/notes?${stringifiedParams}` : `/students/${studentId}/notes`
}

/**
 * Só para: TRAINER.
 * @summary Anotações privadas do treinador sobre o aluno, mais recentes antes
 */
export const studentProfileListNotes = async (studentId: string,
    params?: StudentProfileListNotesParams, options?: Parameters<typeof apiFetch>[1]): Promise<StudentProfileListNotes200> => {

  return apiFetch<StudentProfileListNotes200>(getStudentProfileListNotesUrl(studentId,params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getStudentProfileCreateNoteUrl = (studentId: string,) => {




  return `/students/${studentId}/notes`
}

/**
 * Só para: TRAINER.
 * @summary Nova anotação privada (o aluno nunca vê)
 */
export const studentProfileCreateNote = async (studentId: string,
    studentProfileCreateNoteBody: StudentProfileCreateNoteBody, options?: Parameters<typeof apiFetch>[1]): Promise<StudentProfileCreateNote201> => {

  return apiFetch<StudentProfileCreateNote201>(getStudentProfileCreateNoteUrl(studentId),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(studentProfileCreateNoteBody)
  }
);}



export const getStudentProfileDeleteNoteUrl = (studentId: string,
    noteId: string,) => {




  return `/students/${studentId}/notes/${noteId}`
}

/**
 * Só para: TRAINER.
 * @summary Apaga uma anotação privada
 */
export const studentProfileDeleteNote = async (studentId: string,
    noteId: string, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getStudentProfileDeleteNoteUrl(studentId,noteId),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getStudentProfileUpdateNoteUrl = (studentId: string,
    noteId: string,) => {




  return `/students/${studentId}/notes/${noteId}`
}

/**
 * Só para: TRAINER.
 * @summary Edita uma anotação privada
 */
export const studentProfileUpdateNote = async (studentId: string,
    noteId: string,
    studentProfileUpdateNoteBody: StudentProfileUpdateNoteBody, options?: Parameters<typeof apiFetch>[1]): Promise<StudentProfileUpdateNote200> => {

  return apiFetch<StudentProfileUpdateNote200>(getStudentProfileUpdateNoteUrl(studentId,noteId),
  {
    ...options,
    method: 'PATCH',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(studentProfileUpdateNoteBody)
  }
);}



export const getProgressOfStudentUrl = (studentId: string,
    params?: ProgressOfStudentParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/students/${studentId}/progress?${stringifiedParams}` : `/students/${studentId}/progress`
}

/**
 * Só para: TRAINER.
 * @summary Evolução de um aluno do treinador (mesmo contrato do aluno)
 */
export const progressOfStudent = async (studentId: string,
    params?: ProgressOfStudentParams, options?: Parameters<typeof apiFetch>[1]): Promise<ProgressOfStudent200> => {

  return apiFetch<ProgressOfStudent200>(getProgressOfStudentUrl(studentId,params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getSyncPullChangesUrl = (params?: SyncPullChangesParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/sync/pull?${stringifiedParams}` : `/sync/pull`
}

/**
 * Só para: STUDENT.
 * @summary Mudanças do servidor desde o cursor (sem cursor: estado inicial)
 */
export const syncPullChanges = async (params?: SyncPullChangesParams, options?: Parameters<typeof apiFetch>[1]): Promise<SyncPullChanges200> => {

  return apiFetch<SyncPullChanges200>(getSyncPullChangesUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getSyncPushMutationsUrl = () => {




  return `/sync/push`
}

/**
 * Só para: STUDENT.
 * @summary Envia mutações da execução em lote (idempotente por clientMutationId)
 */
export const syncPushMutations = async (syncPushMutationsBody: SyncPushMutationsBody, options?: Parameters<typeof apiFetch>[1]): Promise<SyncPushMutations200> => {

  return apiFetch<SyncPushMutations200>(getSyncPushMutationsUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(syncPushMutationsBody)
  }
);}



export const getTemplatesListUrl = () => {




  return `/templates`
}

/**
 * Só para: TRAINER.
 * @summary Templates do treinador, mais novos primeiro
 */
export const templatesList = async ( options?: Parameters<typeof apiFetch>[1]): Promise<TemplatesList200> => {

  return apiFetch<TemplatesList200>(getTemplatesListUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getTemplatesCreateUrl = () => {




  return `/templates`
}

/**
 * Só para: TRAINER.
 * @summary Salva a estrutura de uma ficha como template (sem dados do aluno)
 */
export const templatesCreate = async (templatesCreateBody: TemplatesCreateBody, options?: Parameters<typeof apiFetch>[1]): Promise<TemplatesCreate201> => {

  return apiFetch<TemplatesCreate201>(getTemplatesCreateUrl(),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(templatesCreateBody)
  }
);}



export const getTemplatesRemoveUrl = (templateId: string,) => {




  return `/templates/${templateId}`
}

/**
 * Só para: TRAINER.
 * @summary Exclui o template (as fichas criadas a partir dele não mudam)
 */
export const templatesRemove = async (templateId: string, options?: Parameters<typeof apiFetch>[1]): Promise<void> => {

  return apiFetch<void>(getTemplatesRemoveUrl(templateId),
  {
    ...options,
    method: 'DELETE'


  }
);}



export const getTemplatesDetailUrl = (templateId: string,) => {




  return `/templates/${templateId}`
}

/**
 * Só para: TRAINER.
 * @summary Estrutura do template
 */
export const templatesDetail = async (templateId: string, options?: Parameters<typeof apiFetch>[1]): Promise<TemplatesDetail200> => {

  return apiFetch<TemplatesDetail200>(getTemplatesDetailUrl(templateId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getTemplatesInstantiateUrl = (templateId: string,) => {




  return `/templates/${templateId}/instantiate`
}

/**
 * Só para: TRAINER.
 * @summary Cria um rascunho independente para um aluno a partir do template
 */
export const templatesInstantiate = async (templateId: string,
    templatesInstantiateBody: TemplatesInstantiateBody, options?: Parameters<typeof apiFetch>[1]): Promise<TemplatesInstantiate201> => {

  return apiFetch<TemplatesInstantiate201>(getTemplatesInstantiateUrl(templateId),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(templatesInstantiateBody)
  }
);}



export const getTrainerVideosListUrl = (params?: TrainerVideosListParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {

    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : String(value))
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/videos?${stringifiedParams}` : `/videos`
}

/**
 * Só para: TRAINER.
 * @summary Vídeos recebidos dos alunos vinculados, mais recentes primeiro
 */
export const trainerVideosList = async (params?: TrainerVideosListParams, options?: Parameters<typeof apiFetch>[1]): Promise<TrainerVideosList200> => {

  return apiFetch<TrainerVideosList200>(getTrainerVideosListUrl(params),
  {
    ...options,
    method: 'GET'


  }
);}



export const getTrainerVideosPendingCountUrl = () => {




  return `/videos/pending-count`
}

/**
 * Só para: TRAINER.
 * @summary Quantos vídeos aguardam revisão (indicador da aba)
 */
export const trainerVideosPendingCount = async ( options?: Parameters<typeof apiFetch>[1]): Promise<TrainerVideosPendingCount200> => {

  return apiFetch<TrainerVideosPendingCount200>(getTrainerVideosPendingCountUrl(),
  {
    ...options,
    method: 'GET'


  }
);}



export const getTrainerVideosDetailUrl = (videoId: string,) => {




  return `/videos/${videoId}`
}

/**
 * Só para: TRAINER.
 * @summary Detalhe do vídeo, com a URL para assistir
 */
export const trainerVideosDetail = async (videoId: string, options?: Parameters<typeof apiFetch>[1]): Promise<TrainerVideosDetail200> => {

  return apiFetch<TrainerVideosDetail200>(getTrainerVideosDetailUrl(videoId),
  {
    ...options,
    method: 'GET'


  }
);}



export const getTrainerVideosReviewUrl = (videoId: string,) => {




  return `/videos/${videoId}/review`
}

/**
 * Só para: TRAINER.
 * @summary Marca como revisado, com comentário opcional para o aluno
 */
export const trainerVideosReview = async (videoId: string,
    trainerVideosReviewBody: TrainerVideosReviewBody, options?: Parameters<typeof apiFetch>[1]): Promise<TrainerVideosReview200> => {

  return apiFetch<TrainerVideosReview200>(getTrainerVideosReviewUrl(videoId),
  {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(trainerVideosReviewBody)
  }
);}
