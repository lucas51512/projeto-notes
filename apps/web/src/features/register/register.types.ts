export type TRegisterForm = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
};

export type TRegisterErrors = Partial<
  Record<keyof TRegisterForm, string>
>;

export type TRegisterTestimonial = {
  quote: string;
  author: string;
  role: string;
  avatarColor?: string;
};
