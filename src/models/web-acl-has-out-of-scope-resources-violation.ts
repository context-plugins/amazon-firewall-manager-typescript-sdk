import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebAclHasOutOfScopeResourcesViolation = {
  /** The Amazon Resource Name (ARN) of the web ACL. */
  webAclArn?: string;
  /**
   * An array of Amazon Resource Name (ARN) for the resources that are out of scope of the policy
   * and are associated with the web ACL.
   */
  outOfScopeResourceList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webAclHasOutOfScopeResourcesViolationSchema: Schema<WebAclHasOutOfScopeResourcesViolation> =
  s.object<WebAclHasOutOfScopeResourcesViolation>(
    {
      webAclArn: s.optional(s.string()),
      outOfScopeResourceList: s.optional(s.array(s.string())),
      _keysMap: {
        webAclArn: "WebACLArn",
        outOfScopeResourceList: "OutOfScopeResourceList",
      },
    },
    { additionalProperties: s.json() },
  );
