/**
 * Cliente da FitTrack Pro API 0.1.0, a partir do openapi.json.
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
  /**
     * @maximum 9007199254740991
     * @exclusiveMinimum 0
     */
  inviteExpiresInDays: number;
  /** @pattern ^\d+\.\d+\.\d+$ */
  minAppVersion: string;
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
     * @maximum 7
     * @exclusiveMinimum 0
     */
  weeklyGoalDays: number;
};

export type ConfigGet200 = {
  data: ConfigGet200Data;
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

export type FilesRequestUploadBodyPurpose = typeof FilesRequestUploadBodyPurpose[keyof typeof FilesRequestUploadBodyPurpose];


export const FilesRequestUploadBodyPurpose = {
  EXERCISE_MEDIA: 'EXERCISE_MEDIA',
  STUDENT_DOCUMENT: 'STUDENT_DOCUMENT',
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
  INACTIVE: 'INACTIVE',
} as const;

export type StudentsListListSort = typeof StudentsListListSort[keyof typeof StudentsListListSort];


export const StudentsListListSort = {
  name: 'name',
  lastAccessAt: 'lastAccessAt',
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
 * Provisório até a Sprint 6
 */
export type StudentsListList200DataItemStatus = typeof StudentsListList200DataItemStatus[keyof typeof StudentsListList200DataItemStatus];


export const StudentsListList200DataItemStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
} as const;

export type StudentsListList200DataItem = {
  avatarUrl: string | null;
  /** @nullable */
  goal: string | null;
  /** @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$ */
  id: string;
  lastAccessAt: string | null;
  linkEndedAt: string | null;
  /** ENDED só no filtro de inativos */
  linkStatus: StudentsListList200DataItemLinkStatus;
  /** @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$ */
  linkedSince: string;
  name: string;
  /** Provisório até a Sprint 6 */
  status: StudentsListList200DataItemStatus;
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
 * Provisório até a Sprint 6
 */
export type StudentProfileSummary200DataStatus = typeof StudentProfileSummary200DataStatus[keyof typeof StudentProfileSummary200DataStatus];


export const StudentProfileSummary200DataStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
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
  latestMeasurement: StudentProfileSummary200DataLatestMeasurement;
  level: StudentProfileSummary200DataLevel;
  link: StudentProfileSummary200DataLink;
  name: string;
  /** Provisório até a Sprint 6 */
  status: StudentProfileSummary200DataStatus;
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
