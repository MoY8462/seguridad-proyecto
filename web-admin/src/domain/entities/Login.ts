export interface LoginInput {
  email: string;
  password: string;
  captchaToken?: string;
}

export interface LoginResultado {
  usuarioId: string;
  email: string;
  otpExpiraEn: number;
}
