// Domain Entity: User
export type UserRole = 'student' | 'parent';

export interface UserEntity {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatarUrl?: string;
  avatarSource?: 'google' | 'default' | 'custom';
  googleId?: string;
  createdAt: string;
  updatedAt: string;
}




