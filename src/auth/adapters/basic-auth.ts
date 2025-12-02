import { AuthResult, BasicAuthConfig } from '../types.js';
import { BaseAuthAdapter } from './base.js';

/**
 * Adaptador para HTTP Basic Authentication
 */
export class BasicAuthAdapter extends BaseAuthAdapter<BasicAuthConfig> {
  readonly type = 'basic' as const;
  private encodedCredentials: string = '';

  async initialize(config: BasicAuthConfig, baseUrl: string): Promise<void> {
    await super.initialize(config, baseUrl);
    // Encode credentials in Base64
    this.encodedCredentials = Buffer.from(
      `${config.username}:${config.password}`
    ).toString('base64');
  }

  async applyAuth(): Promise<AuthResult> {
    return {
      headers: {
        'Authorization': `Basic ${this.encodedCredentials}`
      }
    };
  }
}
