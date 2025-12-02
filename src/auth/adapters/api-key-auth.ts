import { AuthResult, ApiKeyAuthConfig } from '../types.js';
import { BaseAuthAdapter } from './base.js';

/**
 * Adaptador para autenticación mediante API Key
 * Soporta envío por header, query param o cookie
 */
export class ApiKeyAuthAdapter extends BaseAuthAdapter<ApiKeyAuthConfig> {
  readonly type = 'api-key' as const;

  async applyAuth(): Promise<AuthResult> {
    const value = this.config.prefix 
      ? `${this.config.prefix}${this.config.keyValue}`
      : this.config.keyValue;

    switch (this.config.location) {
      case 'header':
        return {
          headers: {
            [this.config.keyName]: value
          }
        };

      case 'query':
        return {
          queryParams: {
            [this.config.keyName]: value
          }
        };

      case 'cookie':
        return {
          cookies: {
            [this.config.keyName]: value
          }
        };

      default:
        return {};
    }
  }
}
