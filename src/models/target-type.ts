import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of target for the route. */
export const TargetType = {
  Gateway: "GATEWAY",
  CarrierGateway: "CARRIER_GATEWAY",
  Instance: "INSTANCE",
  LocalGateway: "LOCAL_GATEWAY",
  NatGateway: "NAT_GATEWAY",
  NetworkInterface: "NETWORK_INTERFACE",
  VpcEndpoint: "VPC_ENDPOINT",
  VpcPeeringConnection: "VPC_PEERING_CONNECTION",
  EgressOnlyInternetGateway: "EGRESS_ONLY_INTERNET_GATEWAY",
  TransitGateway: "TRANSIT_GATEWAY",
} as const;
export type TargetType = (typeof TargetType)[keyof typeof TargetType] | (string & {});

export const targetTypeSchema: EnumSchema<TargetType> = s.enumOf<TargetType>(TargetType);
