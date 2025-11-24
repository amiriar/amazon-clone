import { UserRole } from '../../../../../shared/src/types/common.types';

export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly passwordHash: string,
    public readonly roles: UserRole[],
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  hasRole(role: UserRole): boolean {
    return this.roles.includes(role);
  }

  hasAnyRole(roles: UserRole[]): boolean {
    return roles.some((role) => this.roles.includes(role));
  }
}

