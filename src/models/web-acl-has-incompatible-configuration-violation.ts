import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebAclHasIncompatibleConfigurationViolation = {
  /** The Amazon Resource Name (ARN) of the web ACL. */
  webAclArn?: string;
  /**
   * Information about the problems that Firewall Manager encountered with the web ACL
   * configuration.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webAclHasIncompatibleConfigurationViolationSchema: Schema<WebAclHasIncompatibleConfigurationViolation> =
  s.object<WebAclHasIncompatibleConfigurationViolation>(
    {
      webAclArn: s.optional(s.string()),
      description: s.optional(s.string()),
      _keysMap: {
        webAclArn: "WebACLArn",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
