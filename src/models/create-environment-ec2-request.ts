import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionTypeSchema, type ConnectionType } from "./connection-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateEnvironmentEc2Request = {
  /**
   * The name of the environment to create. This name is visible to other IAM users in the same
   * Amazon Web Services account.
   */
  name: string;
  /** The description of the environment to create. */
  description?: string;
  /**
   * A unique, case-sensitive string that helps Cloud9 to ensure this operation completes no more
   * than one time. For more information, see Client Tokens in the Amazon EC2 API Reference.
   */
  clientRequestToken?: string;
  /** The type of instance to connect to the environment (for example, t2.micro). */
  instanceType: string;
  /**
   * The ID of the subnet in Amazon VPC that Cloud9 will use to communicate with the Amazon EC2
   * instance.
   */
  subnetId?: string;
  /**
   * The identifier for the Amazon Machine Image (AMI) that's used to create the EC2 instance. To
   * choose an AMI for the instance, you must specify a valid AMI alias or a valid Amazon EC2
   * Systems Manager (SSM) path. We recommend using Amazon Linux 2023 as the AMI to create your
   * environment as it is fully supported. From December 16, 2024, Ubuntu 18.04 will be removed from
   * the list of available imageIds for Cloud9. This change is necessary as Ubuntu 18.04 has ended
   * standard support on May 31, 2023. This change will only affect direct API consumers, and not
   * Cloud9 console users. Since Ubuntu 18.04 has
   */
  imageId: string;
  /**
   * The number of minutes until the running instance is shut down after the environment has last
   * been used.
   */
  automaticStopTimeMinutes?: number;
  /**
   * The Amazon Resource Name (ARN) of the environment owner. This ARN can be the ARN of any IAM
   * principal. If this value is not specified, the ARN defaults to this environment's creator.
   */
  ownerArn?: string;
  /**
   * An array of key-value pairs that will be associated with the new Cloud9 development
   * environment.
   */
  tags?: Tag[];
  /**
   * The connection type used for connecting to an Amazon EC2 environment. Valid values are
   * CONNECT_SSH (default) and CONNECT_SSM (connected through Amazon EC2 Systems Manager). For more
   * information, see Accessing no-ingress EC2 instances with Amazon EC2 Systems Manager in the
   * Cloud9 User Guide.
   */
  connectionType?: ConnectionType;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEnvironmentEc2RequestSchema: Schema<CreateEnvironmentEc2Request> =
  s.object<CreateEnvironmentEc2Request>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      clientRequestToken: s.optional(s.string()),
      instanceType: s.string(),
      subnetId: s.optional(s.string()),
      imageId: s.string(),
      automaticStopTimeMinutes: s.optional(s.int()),
      ownerArn: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      connectionType: s.optional(s.lazy(() => connectionTypeSchema)),
      dryRun: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
