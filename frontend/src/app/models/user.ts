export interface UserProfile {
  readonly fullName: string;
  readonly email: string;
  readonly role: string;
  readonly location: string;
}

export interface UpdateProfileRequest {
  readonly fullName: string;
  readonly email: string;
  readonly location: string;
}
