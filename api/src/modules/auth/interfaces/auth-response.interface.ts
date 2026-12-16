import { UserRole } from '../../users/enums/user-role.enum';

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  cpf: string;
  role: UserRole;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthenticatedUser;
}
