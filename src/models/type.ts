import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of environment. Valid values include the following: ec2: An Amazon Elastic Compute Cloud
 * (Amazon EC2) instance connects to the environment. ssh: Your own server connects to the
 * environment.
 */
export const Type = {
  Ssh: "ssh",
  Ec2: "ec2",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
