import { AuthResult, NoAuthConfig } from '../types.js';
import { BaseAuthAdapter } from './base.js';

/**
 * Adaptador para APIs sin autenticación
 */
export class NoAuthAdapter extends BaseAuthAdapter<NoAuthConfig> {
  readonly type = 'none' as const;

  async applyAuth(): Promise<AuthResult> {
    return {};
  }
}
