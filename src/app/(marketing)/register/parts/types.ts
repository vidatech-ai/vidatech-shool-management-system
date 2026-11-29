export type RegisterData = {
  schoolName: string;
  code: string;
  slug: string;
  type: string;
  schoolEmail: string;
  phone: string;
  address: string;
  county: string;
  subCounty: string;
  stages: string[];
  firstName: string;
  lastName: string;
  adminEmail: string;
  adminPhone: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
};

export type Errors = Partial<Record<keyof RegisterData, string>>;

export type SetField = <K extends keyof RegisterData>(key: K, value: RegisterData[K]) => void;

export const EMPTY: RegisterData = {
  schoolName: "",
  code: "",
  slug: "",
  type: "",
  schoolEmail: "",
  phone: "",
  address: "",
  county: "",
  subCounty: "",
  stages: [],
  firstName: "",
  lastName: "",
  adminEmail: "",
  adminPhone: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
};
