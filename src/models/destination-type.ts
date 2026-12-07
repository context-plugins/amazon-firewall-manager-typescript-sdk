import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of destination for the route. */
export const DestinationType = {
  Ipv4: "IPV4",
  Ipv6: "IPV6",
  PrefixList: "PREFIX_LIST",
} as const;
export type DestinationType = (typeof DestinationType)[keyof typeof DestinationType] | (string & {});

export const destinationTypeSchema: EnumSchema<DestinationType> = s.enumOf<DestinationType>(DestinationType);
