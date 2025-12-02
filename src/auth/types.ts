/**
 * Tipos e interfaces para el sistema de autenticación
 */

/**
 * Tipos de autenticación soportados
 */
export type AuthType = 
  | 'none'           // Sin autenticación
  | 'basic'          // HTTP Basic Auth
  | 'api-key'        // API Key (header, query o cookie)
  | 'bearer-token'   // Bearer Token estático
  | 'bearer-endpoint'// Bearer Token obtenido de un endpoint
  | 'oauth2-client-credentials'; // OAuth2 Client Credentials

/**
 * Interfaz base para todas las configuraciones de autenticación
 */
export interface AuthConfig {
  type: AuthType;
}

/**
 * Configuración para autenticación sin auth
 */
export interface NoAuthConfig extends AuthConfig {
  type: 'none';
}

/**
 * Configuración para HTTP Basic Auth
 */
export interface BasicAuthConfig extends AuthConfig {
  type: 'basic';
  username: string;
  password: string;
}

/**
 * Dónde se envía el API Key
 */
export type ApiKeyLocation = 'header' | 'query' | 'cookie';

/**
 * Configuración para API Key Auth
 */
export interface ApiKeyAuthConfig extends AuthConfig {
  type: 'api-key';
  /** Nombre del header, query param o cookie */
  keyName: string;
  /** Valor del API Key */
  keyValue: string;
  /** Dónde enviar el API Key */
  location: ApiKeyLocation;
  /** Prefijo opcional (ej: "Api-Key ", "Bearer ") */
  prefix?: string;
}

/**
 * Configuración para Bearer Token estático
 */
export interface BearerTokenConfig extends AuthConfig {
  type: 'bearer-token';
  /** Token estático */
  token: string;
}

/**
 * Configuración para Bearer Token obtenido de un endpoint
 */
export interface BearerEndpointConfig extends AuthConfig {
  type: 'bearer-endpoint';
  /** URL del endpoint de autenticación (relativa a API_URL o absoluta) */
  endpoint: string;
  /** Método HTTP (normalmente POST) */
  method?: 'GET' | 'POST';
  /** Cuerpo de la petición - puede contener placeholders como ${API_KEY} */
  body?: Record<string, any>;
  /** Headers adicionales para la petición de auth */
  headers?: Record<string, string>;
  /** Path en la respuesta donde está el token (ej: "data.token" o "access_token") */
  tokenPath: string;
  /** Tiempo de expiración en segundos (opcional, para refresh) */
  expiresIn?: number;
  /** Path en la respuesta donde está el tiempo de expiración */
  expiresInPath?: string;
}

/**
 * Configuración para OAuth2 Client Credentials
 */
export interface OAuth2ClientCredentialsConfig extends AuthConfig {
  type: 'oauth2-client-credentials';
  /** URL del token endpoint */
  tokenUrl: string;
  /** Client ID */
  clientId: string;
  /** Client Secret */
  clientSecret: string;
  /** Scopes opcionales */
  scopes?: string[];
  /** Enviar credenciales en body o como Basic Auth header */
  credentialsInBody?: boolean;
}

/**
 * Unión de todas las configuraciones de autenticación
 */
export type AnyAuthConfig = 
  | NoAuthConfig
  | BasicAuthConfig
  | ApiKeyAuthConfig
  | BearerTokenConfig
  | BearerEndpointConfig
  | OAuth2ClientCredentialsConfig;

/**
 * Headers HTTP
 */
export type HttpHeaders = Record<string, string>;

/**
 * Parámetros de query
 */
export type QueryParams = Record<string, string>;

/**
 * Resultado de aplicar autenticación a una petición
 */
export interface AuthResult {
  /** Headers a añadir a la petición */
  headers?: HttpHeaders;
  /** Query params a añadir a la petición */
  queryParams?: QueryParams;
  /** Cookies a añadir */
  cookies?: Record<string, string>;
}

/**
 * Interfaz que deben implementar todos los adaptadores de autenticación
 */
export interface AuthAdapter<T extends AuthConfig = AuthConfig> {
  /**
   * Tipo de autenticación que maneja este adaptador
   */
  readonly type: AuthType;

  /**
   * Inicializa el adaptador con la configuración
   * Puede realizar operaciones asíncronas como obtener tokens
   */
  initialize(config: T, baseUrl: string): Promise<void>;

  /**
   * Aplica la autenticación y devuelve los headers/params necesarios
   */
  applyAuth(): Promise<AuthResult>;

  /**
   * Indica si la autenticación necesita ser refrescada
   */
  needsRefresh(): boolean;

  /**
   * Refresca la autenticación si es necesario
   */
  refresh(): Promise<void>;

  /**
   * Limpia recursos (tokens, etc)
   */
  cleanup(): void;
}
