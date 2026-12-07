import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type App = {
  /** The application's name. */
  appName: string;
  /**
   * The IP protocol name or number. The name can be one of tcp, udp, or icmp. For information on
   * possible numbers, see Protocol Numbers.
   */
  protocol: string;
  /** The application's port number, for example 80. */
  port: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appSchema: Schema<App> = s.object<App>(
  {
    appName: s.string(),
    protocol: s.string(),
    port: s.int(),
    _keysMap: {
      appName: "AppName",
      protocol: "Protocol",
      port: "Port",
    },
  },
  { additionalProperties: s.json() },
);
