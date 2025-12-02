import { AuthResult, BearerTokenConfig } from '../types.js';
import { BaseAuthAdapter } from './base.js';

/**
 * Adaptador para Bearer Token estático
 * Útil cuando tienes un token que no expira o se gestiona externamente
 */
export class BearerTokenAdapter extends BaseAuthAdapter<BearerTokenConfig> {
  readonly type = 'bearer-token' as const;

  async applyAuth(): Promise<AuthResult> {
    return {
      headers: {
        'Authorization': `Bearer ${this.config.token}`
      }
    };
  }
}
