import { Session } from '../entities/session.entity';

export interface ISessionRepository {
  create(session: Omit<Session, 'id' | 'createdAt'>): Promise<Session>;
  findByToken(token: string): Promise<Session | null>;
  revoke(token: string): Promise<void>;
  revokeAll(userId: string): Promise<void>;
  findByUserId(userId: string): Promise<Session[]>;
}

