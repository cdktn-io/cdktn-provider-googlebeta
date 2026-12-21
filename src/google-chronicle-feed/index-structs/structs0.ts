/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToTerraform,
googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToHclTerraform,
GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference,
googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToTerraform,
googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToHclTerraform,
GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference,
googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform,
googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform,
GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference } from './structs400';
export interface GoogleChronicleFeedDetailsAmazonKinesisFirehoseSettings {
}

export function googleChronicleFeedDetailsAmazonKinesisFirehoseSettingsToTerraform(struct?: GoogleChronicleFeedDetailsWebhookSettingsOutputReference | GoogleChronicleFeedDetailsAmazonKinesisFirehoseSettings): any {
  return googleChronicleFeedDetailsWebhookSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsAmazonKinesisFirehoseSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsWebhookSettingsOutputReference | GoogleChronicleFeedDetailsAmazonKinesisFirehoseSettings): any {
  return googleChronicleFeedDetailsWebhookSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAmazonS3SettingsAuthentication {
  /**
  * Access key ID. Used when using access key auth.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#access_key_id GoogleChronicleFeed#access_key_id}
  */
  readonly accessKeyId?: string;
  /**
  * Client ID. Used when using OAuth auth.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret. Used when using OAuth auth.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Refresh URI. Used when using OAuth auth.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#refresh_uri GoogleChronicleFeed#refresh_uri}
  */
  readonly refreshUri?: string;
  /**
  * Possible values:
  * US_EAST_1
  * US_EAST_2
  * US_WEST_1
  * US_WEST_2
  * US_GOV_CLOUD
  * US_GOV_EAST_1
  * EU_WEST_1
  * EU_WEST_2
  * EU_WEST_3
  * EU_CENTRAL_1
  * EU_NORTH_1
  * EU_SOUTH_1
  * AP_SOUTH_1
  * AP_SOUTHEAST_1
  * AP_SOUTHEAST_2
  * AP_SOUTHEAST_3
  * AP_NORTHEAST_1
  * AP_NORTHEAST_2
  * AP_NORTHEAST_3
  * AP_EAST_1
  * SA_EAST_1
  * CN_NORTH_1
  * CN_NORTHWEST_1
  * CA_CENTRAL_1
  * AF_SOUTH_1
  * ME_SOUTH_1
  * AP_SOUTH_2
  * AP_SOUTHEAST_4
  * CA_WEST_1
  * EU_SOUTH_2
  * EU_CENTRAL_2
  * IL_CENTRAL_1
  * ME_CENTRAL_1
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#region GoogleChronicleFeed#region}
  */
  readonly region: string;
  /**
  * Secret access key. Used when using access key auth.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret_access_key GoogleChronicleFeed#secret_access_key}
  */
  readonly secretAccessKey?: string;
}

export function googleChronicleFeedDetailsAmazonS3SettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3SettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAmazonS3SettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    access_key_id: cdktn.stringToTerraform(struct!.accessKeyId),
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    refresh_uri: cdktn.stringToTerraform(struct!.refreshUri),
    region: cdktn.stringToTerraform(struct!.region),
    secret_access_key: cdktn.stringToTerraform(struct!.secretAccessKey),
  }
}


export function googleChronicleFeedDetailsAmazonS3SettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3SettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAmazonS3SettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    access_key_id: {
      value: cdktn.stringToHclTerraform(struct!.accessKeyId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    refresh_uri: {
      value: cdktn.stringToHclTerraform(struct!.refreshUri),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    region: {
      value: cdktn.stringToHclTerraform(struct!.region),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_access_key: {
      value: cdktn.stringToHclTerraform(struct!.secretAccessKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAmazonS3SettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAmazonS3SettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accessKeyId !== undefined) {
      hasAnyValues = true;
      internalValueResult.accessKeyId = this._accessKeyId;
    }
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._refreshUri !== undefined) {
      hasAnyValues = true;
      internalValueResult.refreshUri = this._refreshUri;
    }
    if (this._region !== undefined) {
      hasAnyValues = true;
      internalValueResult.region = this._region;
    }
    if (this._secretAccessKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretAccessKey = this._secretAccessKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAmazonS3SettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._accessKeyId = undefined;
      this._clientId = undefined;
      this._clientSecret = undefined;
      this._refreshUri = undefined;
      this._region = undefined;
      this._secretAccessKey = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._accessKeyId = value.accessKeyId;
      this._clientId = value.clientId;
      this._clientSecret = value.clientSecret;
      this._refreshUri = value.refreshUri;
      this._region = value.region;
      this._secretAccessKey = value.secretAccessKey;
    }
  }

  // access_key_id - computed: false, optional: true, required: false
  private _accessKeyId?: string; 
  public get accessKeyId() {
    return this.getStringAttribute('access_key_id');
  }
  public set accessKeyId(value: string) {
    this._accessKeyId = value;
  }
  public resetAccessKeyId() {
    this._accessKeyId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accessKeyIdInput() {
    return this._accessKeyId;
  }

  // client_id - computed: false, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: false, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // refresh_uri - computed: false, optional: true, required: false
  private _refreshUri?: string; 
  public get refreshUri() {
    return this.getStringAttribute('refresh_uri');
  }
  public set refreshUri(value: string) {
    this._refreshUri = value;
  }
  public resetRefreshUri() {
    this._refreshUri = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get refreshUriInput() {
    return this._refreshUri;
  }

  // region - computed: false, optional: false, required: true
  private _region?: string; 
  public get region() {
    return this.getStringAttribute('region');
  }
  public set region(value: string) {
    this._region = value;
  }
  // Temporarily expose input value. Use with caution.
  public get regionInput() {
    return this._region;
  }

  // secret_access_key - computed: false, optional: true, required: false
  private _secretAccessKey?: string; 
  public get secretAccessKey() {
    return this.getStringAttribute('secret_access_key');
  }
  public set secretAccessKey(value: string) {
    this._secretAccessKey = value;
  }
  public resetSecretAccessKey() {
    this._secretAccessKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretAccessKeyInput() {
    return this._secretAccessKey;
  }
}
export interface GoogleChronicleFeedDetailsAmazonS3Settings {
  /**
  * S3 URI.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#s3_uri GoogleChronicleFeed#s3_uri}
  */
  readonly s3Uri: string;
  /**
  * Possible values:
  * SOURCE_DELETION_NEVER
  * SOURCE_DELETION_ON_SUCCESS
  * SOURCE_DELETION_ON_SUCCESS_FILES_ONLY
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_deletion_option GoogleChronicleFeed#source_deletion_option}
  */
  readonly sourceDeletionOption: string;
  /**
  * Possible values:
  * FILES
  * FOLDERS
  * FOLDERS_RECURSIVE
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_type GoogleChronicleFeed#source_type}
  */
  readonly sourceType: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsAmazonS3SettingsAuthentication;
}

export function googleChronicleFeedDetailsAmazonS3SettingsToTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3SettingsOutputReference | GoogleChronicleFeedDetailsAmazonS3Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    s3_uri: cdktn.stringToTerraform(struct!.s3Uri),
    source_deletion_option: cdktn.stringToTerraform(struct!.sourceDeletionOption),
    source_type: cdktn.stringToTerraform(struct!.sourceType),
    authentication: googleChronicleFeedDetailsAmazonS3SettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsAmazonS3SettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3SettingsOutputReference | GoogleChronicleFeedDetailsAmazonS3Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    s3_uri: {
      value: cdktn.stringToHclTerraform(struct!.s3Uri),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_deletion_option: {
      value: cdktn.stringToHclTerraform(struct!.sourceDeletionOption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_type: {
      value: cdktn.stringToHclTerraform(struct!.sourceType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAmazonS3SettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonS3SettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAmazonS3SettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAmazonS3Settings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._s3Uri !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3Uri = this._s3Uri;
    }
    if (this._sourceDeletionOption !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceDeletionOption = this._sourceDeletionOption;
    }
    if (this._sourceType !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceType = this._sourceType;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAmazonS3Settings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._s3Uri = undefined;
      this._sourceDeletionOption = undefined;
      this._sourceType = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._s3Uri = value.s3Uri;
      this._sourceDeletionOption = value.sourceDeletionOption;
      this._sourceType = value.sourceType;
      this._authentication.internalValue = value.authentication;
    }
  }

  // s3_uri - computed: false, optional: false, required: true
  private _s3Uri?: string; 
  public get s3Uri() {
    return this.getStringAttribute('s3_uri');
  }
  public set s3Uri(value: string) {
    this._s3Uri = value;
  }
  // Temporarily expose input value. Use with caution.
  public get s3UriInput() {
    return this._s3Uri;
  }

  // source_deletion_option - computed: false, optional: false, required: true
  private _sourceDeletionOption?: string; 
  public get sourceDeletionOption() {
    return this.getStringAttribute('source_deletion_option');
  }
  public set sourceDeletionOption(value: string) {
    this._sourceDeletionOption = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceDeletionOptionInput() {
    return this._sourceDeletionOption;
  }

  // source_type - computed: false, optional: false, required: true
  private _sourceType?: string; 
  public get sourceType() {
    return this.getStringAttribute('source_type');
  }
  public set sourceType(value: string) {
    this._sourceType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceTypeInput() {
    return this._sourceType;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAmazonS3SettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsAmazonS3SettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuth {
  /**
  * Access Key ID for an AWS account (a 20-character, alphanumeric string).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#access_key_id GoogleChronicleFeed#access_key_id}
  */
  readonly accessKeyId: string;
  /**
  * Secret Access Key for an AWS account (a 40-character string).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret_access_key GoogleChronicleFeed#secret_access_key}
  */
  readonly secretAccessKey: string;
}

export function googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuthToTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuthOutputReference | GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuth): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    access_key_id: cdktn.stringToTerraform(struct!.accessKeyId),
    secret_access_key: cdktn.stringToTerraform(struct!.secretAccessKey),
  }
}


export function googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuthToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuthOutputReference | GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuth): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    access_key_id: {
      value: cdktn.stringToHclTerraform(struct!.accessKeyId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_access_key: {
      value: cdktn.stringToHclTerraform(struct!.secretAccessKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuthOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuth | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accessKeyId !== undefined) {
      hasAnyValues = true;
      internalValueResult.accessKeyId = this._accessKeyId;
    }
    if (this._secretAccessKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretAccessKey = this._secretAccessKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuth | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._accessKeyId = undefined;
      this._secretAccessKey = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._accessKeyId = value.accessKeyId;
      this._secretAccessKey = value.secretAccessKey;
    }
  }

  // access_key_id - computed: false, optional: false, required: true
  private _accessKeyId?: string; 
  public get accessKeyId() {
    return this.getStringAttribute('access_key_id');
  }
  public set accessKeyId(value: string) {
    this._accessKeyId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get accessKeyIdInput() {
    return this._accessKeyId;
  }

  // secret_access_key - computed: false, optional: false, required: true
  private _secretAccessKey?: string; 
  public get secretAccessKey() {
    return this.getStringAttribute('secret_access_key');
  }
  public set secretAccessKey(value: string) {
    this._secretAccessKey = value;
  }
  // Temporarily expose input value. Use with caution.
  public get secretAccessKeyInput() {
    return this._secretAccessKey;
  }
}
export interface GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuth {
  /**
  * AWS IAM Role for Identity Federation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#aws_iam_role_arn GoogleChronicleFeed#aws_iam_role_arn}
  */
  readonly awsIamRoleArn?: string;
  /**
  * Subject ID to use for S3.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#subject_id GoogleChronicleFeed#subject_id}
  */
  readonly subjectId?: string;
}

export function googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthToTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthOutputReference | GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuth): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    aws_iam_role_arn: cdktn.stringToTerraform(struct!.awsIamRoleArn),
    subject_id: cdktn.stringToTerraform(struct!.subjectId),
  }
}


export function googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthOutputReference | GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuth): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    aws_iam_role_arn: {
      value: cdktn.stringToHclTerraform(struct!.awsIamRoleArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    subject_id: {
      value: cdktn.stringToHclTerraform(struct!.subjectId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuth | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._awsIamRoleArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.awsIamRoleArn = this._awsIamRoleArn;
    }
    if (this._subjectId !== undefined) {
      hasAnyValues = true;
      internalValueResult.subjectId = this._subjectId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuth | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._awsIamRoleArn = undefined;
      this._subjectId = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._awsIamRoleArn = value.awsIamRoleArn;
      this._subjectId = value.subjectId;
    }
  }

  // aws_iam_role_arn - computed: false, optional: true, required: false
  private _awsIamRoleArn?: string; 
  public get awsIamRoleArn() {
    return this.getStringAttribute('aws_iam_role_arn');
  }
  public set awsIamRoleArn(value: string) {
    this._awsIamRoleArn = value;
  }
  public resetAwsIamRoleArn() {
    this._awsIamRoleArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get awsIamRoleArnInput() {
    return this._awsIamRoleArn;
  }

  // subject_id - computed: false, optional: true, required: false
  private _subjectId?: string; 
  public get subjectId() {
    return this.getStringAttribute('subject_id');
  }
  public set subjectId(value: string) {
    this._subjectId = value;
  }
  public resetSubjectId() {
    this._subjectId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subjectIdInput() {
    return this._subjectId;
  }
}
export interface GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthentication {
  /**
  * access_key_secret_auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#access_key_secret_auth GoogleChronicleFeed#access_key_secret_auth}
  */
  readonly accessKeySecretAuth?: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuth;
  /**
  * aws_iam_role_auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#aws_iam_role_auth GoogleChronicleFeed#aws_iam_role_auth}
  */
  readonly awsIamRoleAuth?: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuth;
}

export function googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    access_key_secret_auth: googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuthToTerraform(struct!.accessKeySecretAuth),
    aws_iam_role_auth: googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthToTerraform(struct!.awsIamRoleAuth),
  }
}


export function googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    access_key_secret_auth: {
      value: googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuthToHclTerraform(struct!.accessKeySecretAuth),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuthList",
    },
    aws_iam_role_auth: {
      value: googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthToHclTerraform(struct!.awsIamRoleAuth),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accessKeySecretAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.accessKeySecretAuth = this._accessKeySecretAuth?.internalValue;
    }
    if (this._awsIamRoleAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.awsIamRoleAuth = this._awsIamRoleAuth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._accessKeySecretAuth.internalValue = undefined;
      this._awsIamRoleAuth.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._accessKeySecretAuth.internalValue = value.accessKeySecretAuth;
      this._awsIamRoleAuth.internalValue = value.awsIamRoleAuth;
    }
  }

  // access_key_secret_auth - computed: false, optional: true, required: false
  private _accessKeySecretAuth = new GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuthOutputReference(this, "access_key_secret_auth");
  public get accessKeySecretAuth() {
    return this._accessKeySecretAuth;
  }
  public putAccessKeySecretAuth(value: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAccessKeySecretAuth) {
    this._accessKeySecretAuth.internalValue = value;
  }
  public resetAccessKeySecretAuth() {
    this._accessKeySecretAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accessKeySecretAuthInput() {
    return this._accessKeySecretAuth.internalValue;
  }

  // aws_iam_role_auth - computed: false, optional: true, required: false
  private _awsIamRoleAuth = new GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthOutputReference(this, "aws_iam_role_auth");
  public get awsIamRoleAuth() {
    return this._awsIamRoleAuth;
  }
  public putAwsIamRoleAuth(value: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuth) {
    this._awsIamRoleAuth.internalValue = value;
  }
  public resetAwsIamRoleAuth() {
    this._awsIamRoleAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get awsIamRoleAuthInput() {
    return this._awsIamRoleAuth.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAmazonS3V2Settings {
  /**
  * Maximum File Age to ingest in days.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#max_lookback_days GoogleChronicleFeed#max_lookback_days}
  */
  readonly maxLookbackDays?: number;
  /**
  * S3 URI.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#s3_uri GoogleChronicleFeed#s3_uri}
  */
  readonly s3Uri: string;
  /**
  * Possible values:
  * NEVER
  * ON_SUCCESS
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_deletion_option GoogleChronicleFeed#source_deletion_option}
  */
  readonly sourceDeletionOption?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthentication;
}

export function googleChronicleFeedDetailsAmazonS3V2SettingsToTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3V2SettingsOutputReference | GoogleChronicleFeedDetailsAmazonS3V2Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    max_lookback_days: cdktn.numberToTerraform(struct!.maxLookbackDays),
    s3_uri: cdktn.stringToTerraform(struct!.s3Uri),
    source_deletion_option: cdktn.stringToTerraform(struct!.sourceDeletionOption),
    authentication: googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsAmazonS3V2SettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3V2SettingsOutputReference | GoogleChronicleFeedDetailsAmazonS3V2Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    max_lookback_days: {
      value: cdktn.numberToHclTerraform(struct!.maxLookbackDays),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    s3_uri: {
      value: cdktn.stringToHclTerraform(struct!.s3Uri),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_deletion_option: {
      value: cdktn.stringToHclTerraform(struct!.sourceDeletionOption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAmazonS3V2SettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAmazonS3V2Settings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._maxLookbackDays !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxLookbackDays = this._maxLookbackDays;
    }
    if (this._s3Uri !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3Uri = this._s3Uri;
    }
    if (this._sourceDeletionOption !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceDeletionOption = this._sourceDeletionOption;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAmazonS3V2Settings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._maxLookbackDays = undefined;
      this._s3Uri = undefined;
      this._sourceDeletionOption = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._maxLookbackDays = value.maxLookbackDays;
      this._s3Uri = value.s3Uri;
      this._sourceDeletionOption = value.sourceDeletionOption;
      this._authentication.internalValue = value.authentication;
    }
  }

  // chronicle_service_account - computed: true, optional: false, required: false
  public get chronicleServiceAccount() {
    return this.getStringAttribute('chronicle_service_account');
  }

  // max_lookback_days - computed: false, optional: true, required: false
  private _maxLookbackDays?: number; 
  public get maxLookbackDays() {
    return this.getNumberAttribute('max_lookback_days');
  }
  public set maxLookbackDays(value: number) {
    this._maxLookbackDays = value;
  }
  public resetMaxLookbackDays() {
    this._maxLookbackDays = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxLookbackDaysInput() {
    return this._maxLookbackDays;
  }

  // s3_uri - computed: false, optional: false, required: true
  private _s3Uri?: string; 
  public get s3Uri() {
    return this.getStringAttribute('s3_uri');
  }
  public set s3Uri(value: string) {
    this._s3Uri = value;
  }
  // Temporarily expose input value. Use with caution.
  public get s3UriInput() {
    return this._s3Uri;
  }

  // source_deletion_option - computed: false, optional: true, required: false
  private _sourceDeletionOption?: string; 
  public get sourceDeletionOption() {
    return this.getStringAttribute('source_deletion_option');
  }
  public set sourceDeletionOption(value: string) {
    this._sourceDeletionOption = value;
  }
  public resetSourceDeletionOption() {
    this._sourceDeletionOption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceDeletionOptionInput() {
    return this._sourceDeletionOption;
  }

  // authentication - computed: false, optional: false, required: true
  private _authentication = new GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationAdditionalS3AccessKeySecretAuth {
  /**
  * Access key ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#access_key_id GoogleChronicleFeed#access_key_id}
  */
  readonly accessKeyId?: string;
  /**
  * Secret access key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret_access_key GoogleChronicleFeed#secret_access_key}
  */
  readonly secretAccessKey?: string;
}

export function googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationAdditionalS3AccessKeySecretAuthToTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthOutputReference | GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationAdditionalS3AccessKeySecretAuth): any {
  return googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthToTerraform(struct);
}

export function googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationAdditionalS3AccessKeySecretAuthToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthOutputReference | GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationAdditionalS3AccessKeySecretAuth): any {
  return googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuth {
  /**
  * Access key ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#access_key_id GoogleChronicleFeed#access_key_id}
  */
  readonly accessKeyId?: string;
  /**
  * Secret access key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret_access_key GoogleChronicleFeed#secret_access_key}
  */
  readonly secretAccessKey?: string;
}

export function googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthToTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthOutputReference | GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuth): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    access_key_id: cdktn.stringToTerraform(struct!.accessKeyId),
    secret_access_key: cdktn.stringToTerraform(struct!.secretAccessKey),
  }
}


export function googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthOutputReference | GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuth): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    access_key_id: {
      value: cdktn.stringToHclTerraform(struct!.accessKeyId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_access_key: {
      value: cdktn.stringToHclTerraform(struct!.secretAccessKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuth | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accessKeyId !== undefined) {
      hasAnyValues = true;
      internalValueResult.accessKeyId = this._accessKeyId;
    }
    if (this._secretAccessKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretAccessKey = this._secretAccessKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuth | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._accessKeyId = undefined;
      this._secretAccessKey = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._accessKeyId = value.accessKeyId;
      this._secretAccessKey = value.secretAccessKey;
    }
  }

  // access_key_id - computed: false, optional: true, required: false
  private _accessKeyId?: string; 
  public get accessKeyId() {
    return this.getStringAttribute('access_key_id');
  }
  public set accessKeyId(value: string) {
    this._accessKeyId = value;
  }
  public resetAccessKeyId() {
    this._accessKeyId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accessKeyIdInput() {
    return this._accessKeyId;
  }

  // secret_access_key - computed: false, optional: true, required: false
  private _secretAccessKey?: string; 
  public get secretAccessKey() {
    return this.getStringAttribute('secret_access_key');
  }
  public set secretAccessKey(value: string) {
    this._secretAccessKey = value;
  }
  public resetSecretAccessKey() {
    this._secretAccessKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretAccessKeyInput() {
    return this._secretAccessKey;
  }
}
export interface GoogleChronicleFeedDetailsAmazonSqsSettingsAuthentication {
  /**
  * additional_s3_access_key_secret_auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#additional_s3_access_key_secret_auth GoogleChronicleFeed#additional_s3_access_key_secret_auth}
  */
  readonly additionalS3AccessKeySecretAuth?: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationAdditionalS3AccessKeySecretAuth;
  /**
  * sqs_access_key_secret_auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#sqs_access_key_secret_auth GoogleChronicleFeed#sqs_access_key_secret_auth}
  */
  readonly sqsAccessKeySecretAuth?: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuth;
}

export function googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAmazonSqsSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    additional_s3_access_key_secret_auth: googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthToTerraform(struct!.additionalS3AccessKeySecretAuth),
    sqs_access_key_secret_auth: googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthToTerraform(struct!.sqsAccessKeySecretAuth),
  }
}


export function googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAmazonSqsSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    additional_s3_access_key_secret_auth: {
      value: googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthToHclTerraform(struct!.additionalS3AccessKeySecretAuth),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthList",
    },
    sqs_access_key_secret_auth: {
      value: googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthToHclTerraform(struct!.sqsAccessKeySecretAuth),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAmazonSqsSettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._additionalS3AccessKeySecretAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.additionalS3AccessKeySecretAuth = this._additionalS3AccessKeySecretAuth?.internalValue;
    }
    if (this._sqsAccessKeySecretAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sqsAccessKeySecretAuth = this._sqsAccessKeySecretAuth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._additionalS3AccessKeySecretAuth.internalValue = undefined;
      this._sqsAccessKeySecretAuth.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._additionalS3AccessKeySecretAuth.internalValue = value.additionalS3AccessKeySecretAuth;
      this._sqsAccessKeySecretAuth.internalValue = value.sqsAccessKeySecretAuth;
    }
  }

  // additional_s3_access_key_secret_auth - computed: false, optional: true, required: false
  private _additionalS3AccessKeySecretAuth = new GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthOutputReference(this, "additional_s3_access_key_secret_auth");
  public get additionalS3AccessKeySecretAuth() {
    return this._additionalS3AccessKeySecretAuth;
  }
  public putAdditionalS3AccessKeySecretAuth(value: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationAdditionalS3AccessKeySecretAuth) {
    this._additionalS3AccessKeySecretAuth.internalValue = value;
  }
  public resetAdditionalS3AccessKeySecretAuth() {
    this._additionalS3AccessKeySecretAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get additionalS3AccessKeySecretAuthInput(): GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationAdditionalS3AccessKeySecretAuth | undefined {
    return this._additionalS3AccessKeySecretAuth.internalValue;
  }

  // sqs_access_key_secret_auth - computed: false, optional: true, required: false
  private _sqsAccessKeySecretAuth = new GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthOutputReference(this, "sqs_access_key_secret_auth");
  public get sqsAccessKeySecretAuth() {
    return this._sqsAccessKeySecretAuth;
  }
  public putSqsAccessKeySecretAuth(value: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuth) {
    this._sqsAccessKeySecretAuth.internalValue = value;
  }
  public resetSqsAccessKeySecretAuth() {
    this._sqsAccessKeySecretAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sqsAccessKeySecretAuthInput() {
    return this._sqsAccessKeySecretAuth.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAmazonSqsSettings {
  /**
  * Account number of the owner of the queue.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#account_number GoogleChronicleFeed#account_number}
  */
  readonly accountNumber?: string;
  /**
  * Name of the queue.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#queue GoogleChronicleFeed#queue}
  */
  readonly queue?: string;
  /**
  * Possible values:
  * US_EAST_1
  * US_EAST_2
  * US_WEST_1
  * US_WEST_2
  * US_GOV_CLOUD
  * US_GOV_EAST_1
  * EU_WEST_1
  * EU_WEST_2
  * EU_WEST_3
  * EU_CENTRAL_1
  * EU_NORTH_1
  * EU_SOUTH_1
  * AP_SOUTH_1
  * AP_SOUTHEAST_1
  * AP_SOUTHEAST_2
  * AP_SOUTHEAST_3
  * AP_NORTHEAST_1
  * AP_NORTHEAST_2
  * AP_NORTHEAST_3
  * AP_EAST_1
  * SA_EAST_1
  * CN_NORTH_1
  * CN_NORTHWEST_1
  * CA_CENTRAL_1
  * AF_SOUTH_1
  * ME_SOUTH_1
  * AP_SOUTH_2
  * AP_SOUTHEAST_4
  * CA_WEST_1
  * EU_SOUTH_2
  * EU_CENTRAL_2
  * IL_CENTRAL_1
  * ME_CENTRAL_1
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#region GoogleChronicleFeed#region}
  */
  readonly region?: string;
  /**
  * Possible values:
  * SOURCE_DELETION_NEVER
  * SOURCE_DELETION_ON_SUCCESS
  * SOURCE_DELETION_ON_SUCCESS_FILES_ONLY
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_deletion_option GoogleChronicleFeed#source_deletion_option}
  */
  readonly sourceDeletionOption?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthentication;
}

export function googleChronicleFeedDetailsAmazonSqsSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsSettingsOutputReference | GoogleChronicleFeedDetailsAmazonSqsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    account_number: cdktn.stringToTerraform(struct!.accountNumber),
    queue: cdktn.stringToTerraform(struct!.queue),
    region: cdktn.stringToTerraform(struct!.region),
    source_deletion_option: cdktn.stringToTerraform(struct!.sourceDeletionOption),
    authentication: googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsAmazonSqsSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsSettingsOutputReference | GoogleChronicleFeedDetailsAmazonSqsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    account_number: {
      value: cdktn.stringToHclTerraform(struct!.accountNumber),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    queue: {
      value: cdktn.stringToHclTerraform(struct!.queue),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    region: {
      value: cdktn.stringToHclTerraform(struct!.region),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_deletion_option: {
      value: cdktn.stringToHclTerraform(struct!.sourceDeletionOption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAmazonSqsSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAmazonSqsSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accountNumber !== undefined) {
      hasAnyValues = true;
      internalValueResult.accountNumber = this._accountNumber;
    }
    if (this._queue !== undefined) {
      hasAnyValues = true;
      internalValueResult.queue = this._queue;
    }
    if (this._region !== undefined) {
      hasAnyValues = true;
      internalValueResult.region = this._region;
    }
    if (this._sourceDeletionOption !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceDeletionOption = this._sourceDeletionOption;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAmazonSqsSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._accountNumber = undefined;
      this._queue = undefined;
      this._region = undefined;
      this._sourceDeletionOption = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._accountNumber = value.accountNumber;
      this._queue = value.queue;
      this._region = value.region;
      this._sourceDeletionOption = value.sourceDeletionOption;
      this._authentication.internalValue = value.authentication;
    }
  }

  // account_number - computed: false, optional: true, required: false
  private _accountNumber?: string; 
  public get accountNumber() {
    return this.getStringAttribute('account_number');
  }
  public set accountNumber(value: string) {
    this._accountNumber = value;
  }
  public resetAccountNumber() {
    this._accountNumber = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accountNumberInput() {
    return this._accountNumber;
  }

  // queue - computed: false, optional: true, required: false
  private _queue?: string; 
  public get queue() {
    return this.getStringAttribute('queue');
  }
  public set queue(value: string) {
    this._queue = value;
  }
  public resetQueue() {
    this._queue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queueInput() {
    return this._queue;
  }

  // region - computed: false, optional: true, required: false
  private _region?: string; 
  public get region() {
    return this.getStringAttribute('region');
  }
  public set region(value: string) {
    this._region = value;
  }
  public resetRegion() {
    this._region = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get regionInput() {
    return this._region;
  }

  // source_deletion_option - computed: false, optional: true, required: false
  private _sourceDeletionOption?: string; 
  public get sourceDeletionOption() {
    return this.getStringAttribute('source_deletion_option');
  }
  public set sourceDeletionOption(value: string) {
    this._sourceDeletionOption = value;
  }
  public resetSourceDeletionOption() {
    this._sourceDeletionOption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceDeletionOptionInput() {
    return this._sourceDeletionOption;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationAwsIamRoleAuth {
  /**
  * AWS IAM Role for Identity Federation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#aws_iam_role_arn GoogleChronicleFeed#aws_iam_role_arn}
  */
  readonly awsIamRoleArn?: string;
  /**
  * Subject ID to use for SQS.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#subject_id GoogleChronicleFeed#subject_id}
  */
  readonly subjectId?: string;
}

export function googleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationAwsIamRoleAuthToTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthOutputReference | GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationAwsIamRoleAuth): any {
  return googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthToTerraform(struct);
}

export function googleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationAwsIamRoleAuthToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthOutputReference | GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationAwsIamRoleAuth): any {
  return googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationSqsV2AccessKeySecretAuth {
  /**
  * Access key ID of the S3 bucket.  Ex: AKIABCDEFGHIJKL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#access_key_id GoogleChronicleFeed#access_key_id}
  */
  readonly accessKeyId?: string;
  /**
  * Secret access key to access the S3 bucket.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret_access_key GoogleChronicleFeed#secret_access_key}
  */
  readonly secretAccessKey?: string;
}

export function googleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationSqsV2AccessKeySecretAuthToTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthOutputReference | GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationSqsV2AccessKeySecretAuth): any {
  return googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthToTerraform(struct);
}

export function googleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationSqsV2AccessKeySecretAuthToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthOutputReference | GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationSqsV2AccessKeySecretAuth): any {
  return googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthentication {
  /**
  * aws_iam_role_auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#aws_iam_role_auth GoogleChronicleFeed#aws_iam_role_auth}
  */
  readonly awsIamRoleAuth: GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationAwsIamRoleAuth;
  /**
  * sqs_v2_access_key_secret_auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#sqs_v2_access_key_secret_auth GoogleChronicleFeed#sqs_v2_access_key_secret_auth}
  */
  readonly sqsV2AccessKeySecretAuth: GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationSqsV2AccessKeySecretAuth;
}

export function googleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    aws_iam_role_auth: googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthToTerraform(struct!.awsIamRoleAuth),
    sqs_v2_access_key_secret_auth: googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthToTerraform(struct!.sqsV2AccessKeySecretAuth),
  }
}


export function googleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    aws_iam_role_auth: {
      value: googleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthToHclTerraform(struct!.awsIamRoleAuth),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthList",
    },
    sqs_v2_access_key_secret_auth: {
      value: googleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthToHclTerraform(struct!.sqsV2AccessKeySecretAuth),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._awsIamRoleAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.awsIamRoleAuth = this._awsIamRoleAuth?.internalValue;
    }
    if (this._sqsV2AccessKeySecretAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sqsV2AccessKeySecretAuth = this._sqsV2AccessKeySecretAuth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._awsIamRoleAuth.internalValue = undefined;
      this._sqsV2AccessKeySecretAuth.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._awsIamRoleAuth.internalValue = value.awsIamRoleAuth;
      this._sqsV2AccessKeySecretAuth.internalValue = value.sqsV2AccessKeySecretAuth;
    }
  }

  // aws_iam_role_auth - computed: false, optional: false, required: true
  private _awsIamRoleAuth = new GoogleChronicleFeedDetailsAmazonS3V2SettingsAuthenticationAwsIamRoleAuthOutputReference(this, "aws_iam_role_auth");
  public get awsIamRoleAuth() {
    return this._awsIamRoleAuth;
  }
  public putAwsIamRoleAuth(value: GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationAwsIamRoleAuth) {
    this._awsIamRoleAuth.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get awsIamRoleAuthInput(): GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationAwsIamRoleAuth | undefined {
    return this._awsIamRoleAuth.internalValue;
  }

  // sqs_v2_access_key_secret_auth - computed: false, optional: false, required: true
  private _sqsV2AccessKeySecretAuth = new GoogleChronicleFeedDetailsAmazonSqsSettingsAuthenticationSqsAccessKeySecretAuthOutputReference(this, "sqs_v2_access_key_secret_auth");
  public get sqsV2AccessKeySecretAuth() {
    return this._sqsV2AccessKeySecretAuth;
  }
  public putSqsV2AccessKeySecretAuth(value: GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationSqsV2AccessKeySecretAuth) {
    this._sqsV2AccessKeySecretAuth.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sqsV2AccessKeySecretAuthInput(): GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationSqsV2AccessKeySecretAuth | undefined {
    return this._sqsV2AccessKeySecretAuth.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAmazonSqsV2Settings {
  /**
  * Maximum File Age to ingest in days.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#max_lookback_days GoogleChronicleFeed#max_lookback_days}
  */
  readonly maxLookbackDays?: number;
  /**
  * Amazon Resource Name(ARN) of the queue.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#queue GoogleChronicleFeed#queue}
  */
  readonly queue: string;
  /**
  * S3 URI.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#s3_uri GoogleChronicleFeed#s3_uri}
  */
  readonly s3Uri: string;
  /**
  * Possible values:
  * NEVER
  * ON_SUCCESS
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_deletion_option GoogleChronicleFeed#source_deletion_option}
  */
  readonly sourceDeletionOption?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication: GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthentication;
}

export function googleChronicleFeedDetailsAmazonSqsV2SettingsToTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsV2SettingsOutputReference | GoogleChronicleFeedDetailsAmazonSqsV2Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    max_lookback_days: cdktn.numberToTerraform(struct!.maxLookbackDays),
    queue: cdktn.stringToTerraform(struct!.queue),
    s3_uri: cdktn.stringToTerraform(struct!.s3Uri),
    source_deletion_option: cdktn.stringToTerraform(struct!.sourceDeletionOption),
    authentication: googleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsAmazonSqsV2SettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAmazonSqsV2SettingsOutputReference | GoogleChronicleFeedDetailsAmazonSqsV2Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    max_lookback_days: {
      value: cdktn.numberToHclTerraform(struct!.maxLookbackDays),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    queue: {
      value: cdktn.stringToHclTerraform(struct!.queue),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    s3_uri: {
      value: cdktn.stringToHclTerraform(struct!.s3Uri),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_deletion_option: {
      value: cdktn.stringToHclTerraform(struct!.sourceDeletionOption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAmazonSqsV2SettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAmazonSqsV2Settings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._maxLookbackDays !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxLookbackDays = this._maxLookbackDays;
    }
    if (this._queue !== undefined) {
      hasAnyValues = true;
      internalValueResult.queue = this._queue;
    }
    if (this._s3Uri !== undefined) {
      hasAnyValues = true;
      internalValueResult.s3Uri = this._s3Uri;
    }
    if (this._sourceDeletionOption !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceDeletionOption = this._sourceDeletionOption;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAmazonSqsV2Settings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._maxLookbackDays = undefined;
      this._queue = undefined;
      this._s3Uri = undefined;
      this._sourceDeletionOption = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._maxLookbackDays = value.maxLookbackDays;
      this._queue = value.queue;
      this._s3Uri = value.s3Uri;
      this._sourceDeletionOption = value.sourceDeletionOption;
      this._authentication.internalValue = value.authentication;
    }
  }

  // chronicle_service_account - computed: true, optional: false, required: false
  public get chronicleServiceAccount() {
    return this.getStringAttribute('chronicle_service_account');
  }

  // max_lookback_days - computed: false, optional: true, required: false
  private _maxLookbackDays?: number; 
  public get maxLookbackDays() {
    return this.getNumberAttribute('max_lookback_days');
  }
  public set maxLookbackDays(value: number) {
    this._maxLookbackDays = value;
  }
  public resetMaxLookbackDays() {
    this._maxLookbackDays = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxLookbackDaysInput() {
    return this._maxLookbackDays;
  }

  // queue - computed: false, optional: false, required: true
  private _queue?: string; 
  public get queue() {
    return this.getStringAttribute('queue');
  }
  public set queue(value: string) {
    this._queue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queueInput() {
    return this._queue;
  }

  // s3_uri - computed: false, optional: false, required: true
  private _s3Uri?: string; 
  public get s3Uri() {
    return this.getStringAttribute('s3_uri');
  }
  public set s3Uri(value: string) {
    this._s3Uri = value;
  }
  // Temporarily expose input value. Use with caution.
  public get s3UriInput() {
    return this._s3Uri;
  }

  // source_deletion_option - computed: false, optional: true, required: false
  private _sourceDeletionOption?: string; 
  public get sourceDeletionOption() {
    return this.getStringAttribute('source_deletion_option');
  }
  public set sourceDeletionOption(value: string) {
    this._sourceDeletionOption = value;
  }
  public resetSourceDeletionOption() {
    this._sourceDeletionOption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceDeletionOptionInput() {
    return this._sourceDeletionOption;
  }

  // authentication - computed: false, optional: false, required: true
  private _authentication = new GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsAmazonSqsV2SettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAnomaliSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsAnomaliSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAnomaliSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsAnomaliSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAnomaliSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAnomaliSettings {
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsAnomaliSettingsAuthentication;
}

export function googleChronicleFeedDetailsAnomaliSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAnomaliSettingsOutputReference | GoogleChronicleFeedDetailsAnomaliSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    authentication: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsAnomaliSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAnomaliSettingsOutputReference | GoogleChronicleFeedDetailsAnomaliSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    authentication: {
      value: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAnomaliSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAnomaliSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAnomaliSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._authentication.internalValue = value.authentication;
    }
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsAnomaliSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsAnomaliSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAwsEc2HostsSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsAwsEc2HostsSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAwsEc2HostsSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsAwsEc2HostsSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAwsEc2HostsSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAwsEc2HostsSettings {
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsAwsEc2HostsSettingsAuthentication;
}

export function googleChronicleFeedDetailsAwsEc2HostsSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAnomaliSettingsOutputReference | GoogleChronicleFeedDetailsAwsEc2HostsSettings): any {
  return googleChronicleFeedDetailsAnomaliSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsAwsEc2HostsSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAnomaliSettingsOutputReference | GoogleChronicleFeedDetailsAwsEc2HostsSettings): any {
  return googleChronicleFeedDetailsAnomaliSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAwsEc2InstancesSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsAwsEc2InstancesSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAwsEc2InstancesSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsAwsEc2InstancesSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAwsEc2InstancesSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAwsEc2InstancesSettings {
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsAwsEc2InstancesSettingsAuthentication;
}

export function googleChronicleFeedDetailsAwsEc2InstancesSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAnomaliSettingsOutputReference | GoogleChronicleFeedDetailsAwsEc2InstancesSettings): any {
  return googleChronicleFeedDetailsAnomaliSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsAwsEc2InstancesSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAnomaliSettingsOutputReference | GoogleChronicleFeedDetailsAwsEc2InstancesSettings): any {
  return googleChronicleFeedDetailsAnomaliSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAwsEc2VpcsSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsAwsEc2VpcsSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAwsEc2VpcsSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsAwsEc2VpcsSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAwsEc2VpcsSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAwsEc2VpcsSettings {
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsAwsEc2VpcsSettingsAuthentication;
}

export function googleChronicleFeedDetailsAwsEc2VpcsSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAnomaliSettingsOutputReference | GoogleChronicleFeedDetailsAwsEc2VpcsSettings): any {
  return googleChronicleFeedDetailsAnomaliSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsAwsEc2VpcsSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAnomaliSettingsOutputReference | GoogleChronicleFeedDetailsAwsEc2VpcsSettings): any {
  return googleChronicleFeedDetailsAnomaliSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAwsIamSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAwsIamSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    secret: cdktn.stringToTerraform(struct!.secret),
    user: cdktn.stringToTerraform(struct!.user),
  }
}


export function googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAwsIamSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    secret: {
      value: cdktn.stringToHclTerraform(struct!.secret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user: {
      value: cdktn.stringToHclTerraform(struct!.user),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAwsIamSettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._secret !== undefined) {
      hasAnyValues = true;
      internalValueResult.secret = this._secret;
    }
    if (this._user !== undefined) {
      hasAnyValues = true;
      internalValueResult.user = this._user;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAwsIamSettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._secret = undefined;
      this._user = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._secret = value.secret;
      this._user = value.user;
    }
  }

  // secret - computed: false, optional: true, required: false
  private _secret?: string; 
  public get secret() {
    return this.getStringAttribute('secret');
  }
  public set secret(value: string) {
    this._secret = value;
  }
  public resetSecret() {
    this._secret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretInput() {
    return this._secret;
  }

  // user - computed: false, optional: true, required: false
  private _user?: string; 
  public get user() {
    return this.getStringAttribute('user');
  }
  public set user(value: string) {
    this._user = value;
  }
  public resetUser() {
    this._user = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userInput() {
    return this._user;
  }
}
export interface GoogleChronicleFeedDetailsAwsIamSettings {
  /**
  * Supported AWS IAM api type.
  * Possible values:
  * USERS
  * ROLES
  * GROUPS
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#api_type GoogleChronicleFeed#api_type}
  */
  readonly apiType?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsAwsIamSettingsAuthentication;
}

export function googleChronicleFeedDetailsAwsIamSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsOutputReference | GoogleChronicleFeedDetailsAwsIamSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    api_type: cdktn.stringToTerraform(struct!.apiType),
    authentication: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsAwsIamSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsOutputReference | GoogleChronicleFeedDetailsAwsIamSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    api_type: {
      value: cdktn.stringToHclTerraform(struct!.apiType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAwsIamSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAwsIamSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apiType !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiType = this._apiType;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAwsIamSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._apiType = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._apiType = value.apiType;
      this._authentication.internalValue = value.authentication;
    }
  }

  // api_type - computed: false, optional: true, required: false
  private _apiType?: string; 
  public get apiType() {
    return this.getStringAttribute('api_type');
  }
  public set apiType(value: string) {
    this._apiType = value;
  }
  public resetApiType() {
    this._apiType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiTypeInput() {
    return this._apiType;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsAwsIamSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAzureAdAuditSettingsAuthentication {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
}

export function googleChronicleFeedDetailsAzureAdAuditSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAzureAdAuditSettingsAuthentication): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsAzureAdAuditSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAzureAdAuditSettingsAuthentication): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAzureAdAuditSettings {
  /**
  * API Auth Endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#auth_endpoint GoogleChronicleFeed#auth_endpoint}
  */
  readonly authEndpoint?: string;
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * Tenant ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#tenant_id GoogleChronicleFeed#tenant_id}
  */
  readonly tenantId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsAzureAdAuditSettingsAuthentication;
}

export function googleChronicleFeedDetailsAzureAdAuditSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsOutputReference | GoogleChronicleFeedDetailsAzureAdAuditSettings): any {
  return googleChronicleFeedDetailsAzureAdSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsAzureAdAuditSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsOutputReference | GoogleChronicleFeedDetailsAzureAdAuditSettings): any {
  return googleChronicleFeedDetailsAzureAdSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAzureAdContextSettingsAuthentication {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
}

export function googleChronicleFeedDetailsAzureAdContextSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAzureAdContextSettingsAuthentication): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsAzureAdContextSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAzureAdContextSettingsAuthentication): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAzureAdContextSettings {
  /**
  * API Auth Endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#auth_endpoint GoogleChronicleFeed#auth_endpoint}
  */
  readonly authEndpoint?: string;
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * Whether to retrieve device information in user context.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#retrieve_devices GoogleChronicleFeed#retrieve_devices}
  */
  readonly retrieveDevices?: boolean | cdktn.IResolvable;
  /**
  * Whether to retrieve group information in user context.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#retrieve_groups GoogleChronicleFeed#retrieve_groups}
  */
  readonly retrieveGroups?: boolean | cdktn.IResolvable;
  /**
  * Tenant ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#tenant_id GoogleChronicleFeed#tenant_id}
  */
  readonly tenantId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsAzureAdContextSettingsAuthentication;
}

export function googleChronicleFeedDetailsAzureAdContextSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdContextSettingsOutputReference | GoogleChronicleFeedDetailsAzureAdContextSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auth_endpoint: cdktn.stringToTerraform(struct!.authEndpoint),
    hostname: cdktn.stringToTerraform(struct!.hostname),
    retrieve_devices: cdktn.booleanToTerraform(struct!.retrieveDevices),
    retrieve_groups: cdktn.booleanToTerraform(struct!.retrieveGroups),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
    authentication: googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsAzureAdContextSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdContextSettingsOutputReference | GoogleChronicleFeedDetailsAzureAdContextSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auth_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.authEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    retrieve_devices: {
      value: cdktn.booleanToHclTerraform(struct!.retrieveDevices),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    retrieve_groups: {
      value: cdktn.booleanToHclTerraform(struct!.retrieveGroups),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAzureAdContextSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAzureAdContextSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.authEndpoint = this._authEndpoint;
    }
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._retrieveDevices !== undefined) {
      hasAnyValues = true;
      internalValueResult.retrieveDevices = this._retrieveDevices;
    }
    if (this._retrieveGroups !== undefined) {
      hasAnyValues = true;
      internalValueResult.retrieveGroups = this._retrieveGroups;
    }
    if (this._tenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantId = this._tenantId;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAzureAdContextSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._authEndpoint = undefined;
      this._hostname = undefined;
      this._retrieveDevices = undefined;
      this._retrieveGroups = undefined;
      this._tenantId = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._authEndpoint = value.authEndpoint;
      this._hostname = value.hostname;
      this._retrieveDevices = value.retrieveDevices;
      this._retrieveGroups = value.retrieveGroups;
      this._tenantId = value.tenantId;
      this._authentication.internalValue = value.authentication;
    }
  }

  // auth_endpoint - computed: false, optional: true, required: false
  private _authEndpoint?: string; 
  public get authEndpoint() {
    return this.getStringAttribute('auth_endpoint');
  }
  public set authEndpoint(value: string) {
    this._authEndpoint = value;
  }
  public resetAuthEndpoint() {
    this._authEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authEndpointInput() {
    return this._authEndpoint;
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // retrieve_devices - computed: false, optional: true, required: false
  private _retrieveDevices?: boolean | cdktn.IResolvable; 
  public get retrieveDevices() {
    return this.getBooleanAttribute('retrieve_devices');
  }
  public set retrieveDevices(value: boolean | cdktn.IResolvable) {
    this._retrieveDevices = value;
  }
  public resetRetrieveDevices() {
    this._retrieveDevices = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get retrieveDevicesInput() {
    return this._retrieveDevices;
  }

  // retrieve_groups - computed: false, optional: true, required: false
  private _retrieveGroups?: boolean | cdktn.IResolvable; 
  public get retrieveGroups() {
    return this.getBooleanAttribute('retrieve_groups');
  }
  public set retrieveGroups(value: boolean | cdktn.IResolvable) {
    this._retrieveGroups = value;
  }
  public resetRetrieveGroups() {
    this._retrieveGroups = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get retrieveGroupsInput() {
    return this._retrieveGroups;
  }

  // tenant_id - computed: false, optional: true, required: false
  private _tenantId?: string; 
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
  public set tenantId(value: string) {
    this._tenantId = value;
  }
  public resetTenantId() {
    this._tenantId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdInput() {
    return this._tenantId;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsAzureAdContextSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsAzureAdContextSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAzureAdSettingsAuthentication {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
}

export function googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAzureAdSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
  }
}


export function googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAzureAdSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAzureAdSettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAzureAdSettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._clientId = undefined;
      this._clientSecret = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._clientId = value.clientId;
      this._clientSecret = value.clientSecret;
    }
  }

  // client_id - computed: false, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: false, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }
}
export interface GoogleChronicleFeedDetailsAzureAdSettings {
  /**
  * API Auth Endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#auth_endpoint GoogleChronicleFeed#auth_endpoint}
  */
  readonly authEndpoint?: string;
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * Tenant ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#tenant_id GoogleChronicleFeed#tenant_id}
  */
  readonly tenantId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsAzureAdSettingsAuthentication;
}

export function googleChronicleFeedDetailsAzureAdSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsOutputReference | GoogleChronicleFeedDetailsAzureAdSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auth_endpoint: cdktn.stringToTerraform(struct!.authEndpoint),
    hostname: cdktn.stringToTerraform(struct!.hostname),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
    authentication: googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsAzureAdSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsOutputReference | GoogleChronicleFeedDetailsAzureAdSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auth_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.authEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAzureAdSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAzureAdSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.authEndpoint = this._authEndpoint;
    }
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._tenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantId = this._tenantId;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAzureAdSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._authEndpoint = undefined;
      this._hostname = undefined;
      this._tenantId = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._authEndpoint = value.authEndpoint;
      this._hostname = value.hostname;
      this._tenantId = value.tenantId;
      this._authentication.internalValue = value.authentication;
    }
  }

  // auth_endpoint - computed: false, optional: true, required: false
  private _authEndpoint?: string; 
  public get authEndpoint() {
    return this.getStringAttribute('auth_endpoint');
  }
  public set authEndpoint(value: string) {
    this._authEndpoint = value;
  }
  public resetAuthEndpoint() {
    this._authEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authEndpointInput() {
    return this._authEndpoint;
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // tenant_id - computed: false, optional: true, required: false
  private _tenantId?: string; 
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
  public set tenantId(value: string) {
    this._tenantId = value;
  }
  public resetTenantId() {
    this._tenantId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdInput() {
    return this._tenantId;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsAzureAdSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAzureBlobStoreSettingsAuthentication {
  /**
  * SAS Token.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#sas_token GoogleChronicleFeed#sas_token}
  */
  readonly sasToken?: string;
  /**
  * Shared Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#shared_key GoogleChronicleFeed#shared_key}
  */
  readonly sharedKey?: string;
}

export function googleChronicleFeedDetailsAzureBlobStoreSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAzureBlobStoreSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAzureBlobStoreSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    sas_token: cdktn.stringToTerraform(struct!.sasToken),
    shared_key: cdktn.stringToTerraform(struct!.sharedKey),
  }
}


export function googleChronicleFeedDetailsAzureBlobStoreSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureBlobStoreSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAzureBlobStoreSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    sas_token: {
      value: cdktn.stringToHclTerraform(struct!.sasToken),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    shared_key: {
      value: cdktn.stringToHclTerraform(struct!.sharedKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAzureBlobStoreSettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAzureBlobStoreSettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._sasToken !== undefined) {
      hasAnyValues = true;
      internalValueResult.sasToken = this._sasToken;
    }
    if (this._sharedKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.sharedKey = this._sharedKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAzureBlobStoreSettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._sasToken = undefined;
      this._sharedKey = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._sasToken = value.sasToken;
      this._sharedKey = value.sharedKey;
    }
  }

  // sas_token - computed: false, optional: true, required: false
  private _sasToken?: string; 
  public get sasToken() {
    return this.getStringAttribute('sas_token');
  }
  public set sasToken(value: string) {
    this._sasToken = value;
  }
  public resetSasToken() {
    this._sasToken = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sasTokenInput() {
    return this._sasToken;
  }

  // shared_key - computed: false, optional: true, required: false
  private _sharedKey?: string; 
  public get sharedKey() {
    return this.getStringAttribute('shared_key');
  }
  public set sharedKey(value: string) {
    this._sharedKey = value;
  }
  public resetSharedKey() {
    this._sharedKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sharedKeyInput() {
    return this._sharedKey;
  }
}
export interface GoogleChronicleFeedDetailsAzureBlobStoreSettings {
  /**
  * Azure URI.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_uri GoogleChronicleFeed#azure_uri}
  */
  readonly azureUri?: string;
  /**
  * Possible values:
  * SOURCE_DELETION_NEVER
  * SOURCE_DELETION_ON_SUCCESS
  * SOURCE_DELETION_ON_SUCCESS_FILES_ONLY
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_deletion_option GoogleChronicleFeed#source_deletion_option}
  */
  readonly sourceDeletionOption?: string;
  /**
  * Possible values:
  * FILES
  * FOLDERS
  * FOLDERS_RECURSIVE
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_type GoogleChronicleFeed#source_type}
  */
  readonly sourceType?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsAzureBlobStoreSettingsAuthentication;
}

export function googleChronicleFeedDetailsAzureBlobStoreSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAzureBlobStoreSettingsOutputReference | GoogleChronicleFeedDetailsAzureBlobStoreSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    azure_uri: cdktn.stringToTerraform(struct!.azureUri),
    source_deletion_option: cdktn.stringToTerraform(struct!.sourceDeletionOption),
    source_type: cdktn.stringToTerraform(struct!.sourceType),
    authentication: googleChronicleFeedDetailsAzureBlobStoreSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsAzureBlobStoreSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureBlobStoreSettingsOutputReference | GoogleChronicleFeedDetailsAzureBlobStoreSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    azure_uri: {
      value: cdktn.stringToHclTerraform(struct!.azureUri),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_deletion_option: {
      value: cdktn.stringToHclTerraform(struct!.sourceDeletionOption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_type: {
      value: cdktn.stringToHclTerraform(struct!.sourceType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAzureBlobStoreSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureBlobStoreSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAzureBlobStoreSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAzureBlobStoreSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._azureUri !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureUri = this._azureUri;
    }
    if (this._sourceDeletionOption !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceDeletionOption = this._sourceDeletionOption;
    }
    if (this._sourceType !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceType = this._sourceType;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAzureBlobStoreSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._azureUri = undefined;
      this._sourceDeletionOption = undefined;
      this._sourceType = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._azureUri = value.azureUri;
      this._sourceDeletionOption = value.sourceDeletionOption;
      this._sourceType = value.sourceType;
      this._authentication.internalValue = value.authentication;
    }
  }

  // azure_uri - computed: false, optional: true, required: false
  private _azureUri?: string; 
  public get azureUri() {
    return this.getStringAttribute('azure_uri');
  }
  public set azureUri(value: string) {
    this._azureUri = value;
  }
  public resetAzureUri() {
    this._azureUri = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureUriInput() {
    return this._azureUri;
  }

  // source_deletion_option - computed: false, optional: true, required: false
  private _sourceDeletionOption?: string; 
  public get sourceDeletionOption() {
    return this.getStringAttribute('source_deletion_option');
  }
  public set sourceDeletionOption(value: string) {
    this._sourceDeletionOption = value;
  }
  public resetSourceDeletionOption() {
    this._sourceDeletionOption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceDeletionOptionInput() {
    return this._sourceDeletionOption;
  }

  // source_type - computed: false, optional: true, required: false
  private _sourceType?: string; 
  public get sourceType() {
    return this.getStringAttribute('source_type');
  }
  public set sourceType(value: string) {
    this._sourceType = value;
  }
  public resetSourceType() {
    this._sourceType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceTypeInput() {
    return this._sourceType;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAzureBlobStoreSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsAzureBlobStoreSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederation {
  /**
  * OAuth client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId: string;
  /**
  * Subject ID of the Azure subscription.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#subject_id GoogleChronicleFeed#subject_id}
  */
  readonly subjectId: string;
  /**
  * Tenant ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#tenant_id GoogleChronicleFeed#tenant_id}
  */
  readonly tenantId: string;
}

export function googleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederationToTerraform(struct?: GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederationOutputReference | GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederation): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_id: cdktn.stringToTerraform(struct!.clientId),
    subject_id: cdktn.stringToTerraform(struct!.subjectId),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
  }
}


export function googleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederationToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederationOutputReference | GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederation): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    subject_id: {
      value: cdktn.stringToHclTerraform(struct!.subjectId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederation | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._subjectId !== undefined) {
      hasAnyValues = true;
      internalValueResult.subjectId = this._subjectId;
    }
    if (this._tenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantId = this._tenantId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederation | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._clientId = undefined;
      this._subjectId = undefined;
      this._tenantId = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._clientId = value.clientId;
      this._subjectId = value.subjectId;
      this._tenantId = value.tenantId;
    }
  }

  // client_id - computed: false, optional: false, required: true
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // subject_id - computed: false, optional: false, required: true
  private _subjectId?: string; 
  public get subjectId() {
    return this.getStringAttribute('subject_id');
  }
  public set subjectId(value: string) {
    this._subjectId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get subjectIdInput() {
    return this._subjectId;
  }

  // tenant_id - computed: false, optional: false, required: true
  private _tenantId?: string; 
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
  public set tenantId(value: string) {
    this._tenantId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdInput() {
    return this._tenantId;
  }
}
export interface GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthentication {
  /**
  * Access Key also known as shared key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#access_key GoogleChronicleFeed#access_key}
  */
  readonly accessKey: string;
  /**
  * SAS Token.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#sas_token GoogleChronicleFeed#sas_token}
  */
  readonly sasToken: string;
  /**
  * azure_v2_workload_identity_federation block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_v2_workload_identity_federation GoogleChronicleFeed#azure_v2_workload_identity_federation}
  */
  readonly azureV2WorkloadIdentityFederation: GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederation;
}

export function googleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    access_key: cdktn.stringToTerraform(struct!.accessKey),
    sas_token: cdktn.stringToTerraform(struct!.sasToken),
    azure_v2_workload_identity_federation: googleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederationToTerraform(struct!.azureV2WorkloadIdentityFederation),
  }
}


export function googleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    access_key: {
      value: cdktn.stringToHclTerraform(struct!.accessKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sas_token: {
      value: cdktn.stringToHclTerraform(struct!.sasToken),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    azure_v2_workload_identity_federation: {
      value: googleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederationToHclTerraform(struct!.azureV2WorkloadIdentityFederation),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accessKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.accessKey = this._accessKey;
    }
    if (this._sasToken !== undefined) {
      hasAnyValues = true;
      internalValueResult.sasToken = this._sasToken;
    }
    if (this._azureV2WorkloadIdentityFederation?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureV2WorkloadIdentityFederation = this._azureV2WorkloadIdentityFederation?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._accessKey = undefined;
      this._sasToken = undefined;
      this._azureV2WorkloadIdentityFederation.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._accessKey = value.accessKey;
      this._sasToken = value.sasToken;
      this._azureV2WorkloadIdentityFederation.internalValue = value.azureV2WorkloadIdentityFederation;
    }
  }

  // access_key - computed: false, optional: false, required: true
  private _accessKey?: string; 
  public get accessKey() {
    return this.getStringAttribute('access_key');
  }
  public set accessKey(value: string) {
    this._accessKey = value;
  }
  // Temporarily expose input value. Use with caution.
  public get accessKeyInput() {
    return this._accessKey;
  }

  // sas_token - computed: false, optional: false, required: true
  private _sasToken?: string; 
  public get sasToken() {
    return this.getStringAttribute('sas_token');
  }
  public set sasToken(value: string) {
    this._sasToken = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sasTokenInput() {
    return this._sasToken;
  }

  // azure_v2_workload_identity_federation - computed: false, optional: false, required: true
  private _azureV2WorkloadIdentityFederation = new GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederationOutputReference(this, "azure_v2_workload_identity_federation");
  public get azureV2WorkloadIdentityFederation() {
    return this._azureV2WorkloadIdentityFederation;
  }
  public putAzureV2WorkloadIdentityFederation(value: GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationAzureV2WorkloadIdentityFederation) {
    this._azureV2WorkloadIdentityFederation.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get azureV2WorkloadIdentityFederationInput() {
    return this._azureV2WorkloadIdentityFederation.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAzureBlobStoreV2Settings {
  /**
  * Azure URI.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_uri GoogleChronicleFeed#azure_uri}
  */
  readonly azureUri: string;
  /**
  * Maximum File Age to ingest in days.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#max_lookback_days GoogleChronicleFeed#max_lookback_days}
  */
  readonly maxLookbackDays?: number;
  /**
  * Possible values:
  * NEVER
  * ON_SUCCESS
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_deletion_option GoogleChronicleFeed#source_deletion_option}
  */
  readonly sourceDeletionOption?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication: GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthentication;
}

export function googleChronicleFeedDetailsAzureBlobStoreV2SettingsToTerraform(struct?: GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsOutputReference | GoogleChronicleFeedDetailsAzureBlobStoreV2Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    azure_uri: cdktn.stringToTerraform(struct!.azureUri),
    max_lookback_days: cdktn.numberToTerraform(struct!.maxLookbackDays),
    source_deletion_option: cdktn.stringToTerraform(struct!.sourceDeletionOption),
    authentication: googleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsAzureBlobStoreV2SettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsOutputReference | GoogleChronicleFeedDetailsAzureBlobStoreV2Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    azure_uri: {
      value: cdktn.stringToHclTerraform(struct!.azureUri),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    max_lookback_days: {
      value: cdktn.numberToHclTerraform(struct!.maxLookbackDays),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    source_deletion_option: {
      value: cdktn.stringToHclTerraform(struct!.sourceDeletionOption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAzureBlobStoreV2Settings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._azureUri !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureUri = this._azureUri;
    }
    if (this._maxLookbackDays !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxLookbackDays = this._maxLookbackDays;
    }
    if (this._sourceDeletionOption !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceDeletionOption = this._sourceDeletionOption;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAzureBlobStoreV2Settings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._azureUri = undefined;
      this._maxLookbackDays = undefined;
      this._sourceDeletionOption = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._azureUri = value.azureUri;
      this._maxLookbackDays = value.maxLookbackDays;
      this._sourceDeletionOption = value.sourceDeletionOption;
      this._authentication.internalValue = value.authentication;
    }
  }

  // azure_uri - computed: false, optional: false, required: true
  private _azureUri?: string; 
  public get azureUri() {
    return this.getStringAttribute('azure_uri');
  }
  public set azureUri(value: string) {
    this._azureUri = value;
  }
  // Temporarily expose input value. Use with caution.
  public get azureUriInput() {
    return this._azureUri;
  }

  // chronicle_service_account - computed: true, optional: false, required: false
  public get chronicleServiceAccount() {
    return this.getStringAttribute('chronicle_service_account');
  }

  // max_lookback_days - computed: false, optional: true, required: false
  private _maxLookbackDays?: number; 
  public get maxLookbackDays() {
    return this.getNumberAttribute('max_lookback_days');
  }
  public set maxLookbackDays(value: number) {
    this._maxLookbackDays = value;
  }
  public resetMaxLookbackDays() {
    this._maxLookbackDays = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxLookbackDaysInput() {
    return this._maxLookbackDays;
  }

  // source_deletion_option - computed: false, optional: true, required: false
  private _sourceDeletionOption?: string; 
  public get sourceDeletionOption() {
    return this.getStringAttribute('source_deletion_option');
  }
  public set sourceDeletionOption(value: string) {
    this._sourceDeletionOption = value;
  }
  public resetSourceDeletionOption() {
    this._sourceDeletionOption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceDeletionOptionInput() {
    return this._sourceDeletionOption;
  }

  // authentication - computed: false, optional: false, required: true
  private _authentication = new GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsAzureEventHubSettings {
  /**
  * SAS token
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_sas_token GoogleChronicleFeed#azure_sas_token}
  */
  readonly azureSasToken?: string;
  /**
  * Blob store connection string for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_storage_connection_string GoogleChronicleFeed#azure_storage_connection_string}
  */
  readonly azureStorageConnectionString?: string;
  /**
  * Blob storage container name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_storage_container GoogleChronicleFeed#azure_storage_container}
  */
  readonly azureStorageContainer?: string;
  /**
  * Event hub consumer group to read from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#consumer_group GoogleChronicleFeed#consumer_group}
  */
  readonly consumerGroup: string;
  /**
  * Event hub connection string for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#event_hub_connection_string GoogleChronicleFeed#event_hub_connection_string}
  */
  readonly eventHubConnectionString: string;
  /**
  * Event hub to read from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#name GoogleChronicleFeed#name}
  */
  readonly name: string;
}

export function googleChronicleFeedDetailsAzureEventHubSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAzureEventHubSettingsOutputReference | GoogleChronicleFeedDetailsAzureEventHubSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    azure_sas_token: cdktn.stringToTerraform(struct!.azureSasToken),
    azure_storage_connection_string: cdktn.stringToTerraform(struct!.azureStorageConnectionString),
    azure_storage_container: cdktn.stringToTerraform(struct!.azureStorageContainer),
    consumer_group: cdktn.stringToTerraform(struct!.consumerGroup),
    event_hub_connection_string: cdktn.stringToTerraform(struct!.eventHubConnectionString),
    name: cdktn.stringToTerraform(struct!.name),
  }
}


export function googleChronicleFeedDetailsAzureEventHubSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureEventHubSettingsOutputReference | GoogleChronicleFeedDetailsAzureEventHubSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    azure_sas_token: {
      value: cdktn.stringToHclTerraform(struct!.azureSasToken),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    azure_storage_connection_string: {
      value: cdktn.stringToHclTerraform(struct!.azureStorageConnectionString),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    azure_storage_container: {
      value: cdktn.stringToHclTerraform(struct!.azureStorageContainer),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    consumer_group: {
      value: cdktn.stringToHclTerraform(struct!.consumerGroup),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    event_hub_connection_string: {
      value: cdktn.stringToHclTerraform(struct!.eventHubConnectionString),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsAzureEventHubSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsAzureEventHubSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._azureSasToken !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureSasToken = this._azureSasToken;
    }
    if (this._azureStorageConnectionString !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureStorageConnectionString = this._azureStorageConnectionString;
    }
    if (this._azureStorageContainer !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureStorageContainer = this._azureStorageContainer;
    }
    if (this._consumerGroup !== undefined) {
      hasAnyValues = true;
      internalValueResult.consumerGroup = this._consumerGroup;
    }
    if (this._eventHubConnectionString !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventHubConnectionString = this._eventHubConnectionString;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsAzureEventHubSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._azureSasToken = undefined;
      this._azureStorageConnectionString = undefined;
      this._azureStorageContainer = undefined;
      this._consumerGroup = undefined;
      this._eventHubConnectionString = undefined;
      this._name = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._azureSasToken = value.azureSasToken;
      this._azureStorageConnectionString = value.azureStorageConnectionString;
      this._azureStorageContainer = value.azureStorageContainer;
      this._consumerGroup = value.consumerGroup;
      this._eventHubConnectionString = value.eventHubConnectionString;
      this._name = value.name;
    }
  }

  // azure_sas_token - computed: false, optional: true, required: false
  private _azureSasToken?: string; 
  public get azureSasToken() {
    return this.getStringAttribute('azure_sas_token');
  }
  public set azureSasToken(value: string) {
    this._azureSasToken = value;
  }
  public resetAzureSasToken() {
    this._azureSasToken = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureSasTokenInput() {
    return this._azureSasToken;
  }

  // azure_storage_connection_string - computed: false, optional: true, required: false
  private _azureStorageConnectionString?: string; 
  public get azureStorageConnectionString() {
    return this.getStringAttribute('azure_storage_connection_string');
  }
  public set azureStorageConnectionString(value: string) {
    this._azureStorageConnectionString = value;
  }
  public resetAzureStorageConnectionString() {
    this._azureStorageConnectionString = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureStorageConnectionStringInput() {
    return this._azureStorageConnectionString;
  }

  // azure_storage_container - computed: false, optional: true, required: false
  private _azureStorageContainer?: string; 
  public get azureStorageContainer() {
    return this.getStringAttribute('azure_storage_container');
  }
  public set azureStorageContainer(value: string) {
    this._azureStorageContainer = value;
  }
  public resetAzureStorageContainer() {
    this._azureStorageContainer = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureStorageContainerInput() {
    return this._azureStorageContainer;
  }

  // consumer_group - computed: false, optional: false, required: true
  private _consumerGroup?: string; 
  public get consumerGroup() {
    return this.getStringAttribute('consumer_group');
  }
  public set consumerGroup(value: string) {
    this._consumerGroup = value;
  }
  // Temporarily expose input value. Use with caution.
  public get consumerGroupInput() {
    return this._consumerGroup;
  }

  // event_hub_connection_string - computed: false, optional: false, required: true
  private _eventHubConnectionString?: string; 
  public get eventHubConnectionString() {
    return this.getStringAttribute('event_hub_connection_string');
  }
  public set eventHubConnectionString(value: string) {
    this._eventHubConnectionString = value;
  }
  // Temporarily expose input value. Use with caution.
  public get eventHubConnectionStringInput() {
    return this._eventHubConnectionString;
  }

  // event_hub_namespace - computed: true, optional: false, required: false
  public get eventHubNamespace() {
    return this.getStringAttribute('event_hub_namespace');
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }
}
export interface GoogleChronicleFeedDetailsAzureMdmIntuneSettingsAuthentication {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
}

export function googleChronicleFeedDetailsAzureMdmIntuneSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAzureMdmIntuneSettingsAuthentication): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsAzureMdmIntuneSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsAzureMdmIntuneSettingsAuthentication): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsAzureMdmIntuneSettings {
  /**
  * API Auth Endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#auth_endpoint GoogleChronicleFeed#auth_endpoint}
  */
  readonly authEndpoint?: string;
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * Tenant ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#tenant_id GoogleChronicleFeed#tenant_id}
  */
  readonly tenantId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsAzureMdmIntuneSettingsAuthentication;
}

export function googleChronicleFeedDetailsAzureMdmIntuneSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsOutputReference | GoogleChronicleFeedDetailsAzureMdmIntuneSettings): any {
  return googleChronicleFeedDetailsAzureAdSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsAzureMdmIntuneSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsOutputReference | GoogleChronicleFeedDetailsAzureMdmIntuneSettings): any {
  return googleChronicleFeedDetailsAzureAdSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsCloudPassageSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsCloudPassageSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsCloudPassageSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsCloudPassageSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsCloudPassageSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsCloudPassageSettings {
  /**
  * Event types filter for the events API.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#event_types GoogleChronicleFeed#event_types}
  */
  readonly eventTypes?: string[];
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsCloudPassageSettingsAuthentication;
}

export function googleChronicleFeedDetailsCloudPassageSettingsToTerraform(struct?: GoogleChronicleFeedDetailsCloudPassageSettingsOutputReference | GoogleChronicleFeedDetailsCloudPassageSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    event_types: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.eventTypes),
    authentication: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsCloudPassageSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsCloudPassageSettingsOutputReference | GoogleChronicleFeedDetailsCloudPassageSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    event_types: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.eventTypes),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    authentication: {
      value: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsCloudPassageSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsCloudPassageSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._eventTypes !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventTypes = this._eventTypes;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsCloudPassageSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._eventTypes = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._eventTypes = value.eventTypes;
      this._authentication.internalValue = value.authentication;
    }
  }

  // event_types - computed: false, optional: true, required: false
  private _eventTypes?: string[]; 
  public get eventTypes() {
    return this.getListAttribute('event_types');
  }
  public set eventTypes(value: string[]) {
    this._eventTypes = value;
  }
  public resetEventTypes() {
    this._eventTypes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventTypesInput() {
    return this._eventTypes;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsCloudPassageSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsCloudPassageSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsCortexXdrSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsCortexXdrSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsCortexXdrSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsCortexXdrSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsCortexXdrSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsCortexXdrSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsCortexXdrSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsCortexXdrSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsCortexXdrSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsCortexXdrSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsCortexXdrSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsCortexXdrSettings {
  /**
  * API Endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#endpoint GoogleChronicleFeed#endpoint}
  */
  readonly endpoint?: string;
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsCortexXdrSettingsAuthentication;
}

export function googleChronicleFeedDetailsCortexXdrSettingsToTerraform(struct?: GoogleChronicleFeedDetailsCortexXdrSettingsOutputReference | GoogleChronicleFeedDetailsCortexXdrSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    endpoint: cdktn.stringToTerraform(struct!.endpoint),
    hostname: cdktn.stringToTerraform(struct!.hostname),
    authentication: googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsCortexXdrSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsCortexXdrSettingsOutputReference | GoogleChronicleFeedDetailsCortexXdrSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    endpoint: {
      value: cdktn.stringToHclTerraform(struct!.endpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsCortexXdrSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsCortexXdrSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._endpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpoint = this._endpoint;
    }
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsCortexXdrSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._endpoint = undefined;
      this._hostname = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._endpoint = value.endpoint;
      this._hostname = value.hostname;
      this._authentication.internalValue = value.authentication;
    }
  }

  // endpoint - computed: false, optional: true, required: false
  private _endpoint?: string; 
  public get endpoint() {
    return this.getStringAttribute('endpoint');
  }
  public set endpoint(value: string) {
    this._endpoint = value;
  }
  public resetEndpoint() {
    this._endpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointInput() {
    return this._endpoint;
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsCortexXdrSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsCortexXdrSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsCrowdstrikeAlertsSettingsAuthentication {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Token endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#token_endpoint GoogleChronicleFeed#token_endpoint}
  */
  readonly tokenEndpoint?: string;
}

export function googleChronicleFeedDetailsCrowdstrikeAlertsSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsCrowdstrikeAlertsSettingsAuthentication): any {
  return googleChronicleFeedDetailsRhIsacIocSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsCrowdstrikeAlertsSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsCrowdstrikeAlertsSettingsAuthentication): any {
  return googleChronicleFeedDetailsRhIsacIocSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsCrowdstrikeAlertsSettings {
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname: string;
  /**
  * Ingestion Type.
  * Possible values:
  * BRING_ALL_ALERTS
  * BRING_ONLY_NEW_ALERTS
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#ingestion_type GoogleChronicleFeed#ingestion_type}
  */
  readonly ingestionType?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication: GoogleChronicleFeedDetailsCrowdstrikeAlertsSettingsAuthentication;
}

export function googleChronicleFeedDetailsCrowdstrikeAlertsSettingsToTerraform(struct?: GoogleChronicleFeedDetailsCrowdstrikeAlertsSettingsOutputReference | GoogleChronicleFeedDetailsCrowdstrikeAlertsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    hostname: cdktn.stringToTerraform(struct!.hostname),
    ingestion_type: cdktn.stringToTerraform(struct!.ingestionType),
    authentication: googleChronicleFeedDetailsRhIsacIocSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsCrowdstrikeAlertsSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsCrowdstrikeAlertsSettingsOutputReference | GoogleChronicleFeedDetailsCrowdstrikeAlertsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    ingestion_type: {
      value: cdktn.stringToHclTerraform(struct!.ingestionType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsRhIsacIocSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsCrowdstrikeAlertsSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsCrowdstrikeAlertsSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._ingestionType !== undefined) {
      hasAnyValues = true;
      internalValueResult.ingestionType = this._ingestionType;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsCrowdstrikeAlertsSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._hostname = undefined;
      this._ingestionType = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._hostname = value.hostname;
      this._ingestionType = value.ingestionType;
      this._authentication.internalValue = value.authentication;
    }
  }

  // hostname - computed: false, optional: false, required: true
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // ingestion_type - computed: false, optional: true, required: false
  private _ingestionType?: string; 
  public get ingestionType() {
    return this.getStringAttribute('ingestion_type');
  }
  public set ingestionType(value: string) {
    this._ingestionType = value;
  }
  public resetIngestionType() {
    this._ingestionType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ingestionTypeInput() {
    return this._ingestionType;
  }

  // authentication - computed: false, optional: false, required: true
  private _authentication = new GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsCrowdstrikeAlertsSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsCrowdstrikeAlertsSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsCrowdstrikeDetectsSettingsAuthentication {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Token endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#token_endpoint GoogleChronicleFeed#token_endpoint}
  */
  readonly tokenEndpoint?: string;
}

export function googleChronicleFeedDetailsCrowdstrikeDetectsSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsCrowdstrikeDetectsSettingsAuthentication): any {
  return googleChronicleFeedDetailsRhIsacIocSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsCrowdstrikeDetectsSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsCrowdstrikeDetectsSettingsAuthentication): any {
  return googleChronicleFeedDetailsRhIsacIocSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsCrowdstrikeDetectsSettings {
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * Ingestion Type.
  * Possible values:
  * BRING_ONLY_NEW_DETECTIONS
  * BRING_ALL_DETECTIONS
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#ingestion_type GoogleChronicleFeed#ingestion_type}
  */
  readonly ingestionType?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsCrowdstrikeDetectsSettingsAuthentication;
}

export function googleChronicleFeedDetailsCrowdstrikeDetectsSettingsToTerraform(struct?: GoogleChronicleFeedDetailsCrowdstrikeDetectsSettingsOutputReference | GoogleChronicleFeedDetailsCrowdstrikeDetectsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    hostname: cdktn.stringToTerraform(struct!.hostname),
    ingestion_type: cdktn.stringToTerraform(struct!.ingestionType),
    authentication: googleChronicleFeedDetailsRhIsacIocSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsCrowdstrikeDetectsSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsCrowdstrikeDetectsSettingsOutputReference | GoogleChronicleFeedDetailsCrowdstrikeDetectsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    ingestion_type: {
      value: cdktn.stringToHclTerraform(struct!.ingestionType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsRhIsacIocSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsCrowdstrikeDetectsSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsCrowdstrikeDetectsSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._ingestionType !== undefined) {
      hasAnyValues = true;
      internalValueResult.ingestionType = this._ingestionType;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsCrowdstrikeDetectsSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._hostname = undefined;
      this._ingestionType = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._hostname = value.hostname;
      this._ingestionType = value.ingestionType;
      this._authentication.internalValue = value.authentication;
    }
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // ingestion_type - computed: false, optional: true, required: false
  private _ingestionType?: string; 
  public get ingestionType() {
    return this.getStringAttribute('ingestion_type');
  }
  public set ingestionType(value: string) {
    this._ingestionType = value;
  }
  public resetIngestionType() {
    this._ingestionType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ingestionTypeInput() {
    return this._ingestionType;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsCrowdstrikeDetectsSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsCrowdstrikeDetectsSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsDummyLogTypeSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsDummyLogTypeSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsDummyLogTypeSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsDummyLogTypeSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsDummyLogTypeSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsDummyLogTypeSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsDummyLogTypeSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsDummyLogTypeSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsDummyLogTypeSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsDummyLogTypeSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsDummyLogTypeSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsDummyLogTypeSettings {
  /**
  * Full API Endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#api_endpoint GoogleChronicleFeed#api_endpoint}
  */
  readonly apiEndpoint?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsDummyLogTypeSettingsAuthentication;
}

export function googleChronicleFeedDetailsDummyLogTypeSettingsToTerraform(struct?: GoogleChronicleFeedDetailsDummyLogTypeSettingsOutputReference | GoogleChronicleFeedDetailsDummyLogTypeSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    api_endpoint: cdktn.stringToTerraform(struct!.apiEndpoint),
    authentication: googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsDummyLogTypeSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsDummyLogTypeSettingsOutputReference | GoogleChronicleFeedDetailsDummyLogTypeSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    api_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.apiEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsDummyLogTypeSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsDummyLogTypeSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apiEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiEndpoint = this._apiEndpoint;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsDummyLogTypeSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._apiEndpoint = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._apiEndpoint = value.apiEndpoint;
      this._authentication.internalValue = value.authentication;
    }
  }

  // api_endpoint - computed: false, optional: true, required: false
  private _apiEndpoint?: string; 
  public get apiEndpoint() {
    return this.getStringAttribute('api_endpoint');
  }
  public set apiEndpoint(value: string) {
    this._apiEndpoint = value;
  }
  public resetApiEndpoint() {
    this._apiEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiEndpointInput() {
    return this._apiEndpoint;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsDummyLogTypeSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsDummyLogTypeSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsDuoAuthSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsDuoAuthSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsDuoAuthSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsDuoAuthSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsDuoAuthSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsDuoAuthSettings {
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsDuoAuthSettingsAuthentication;
}

export function googleChronicleFeedDetailsDuoAuthSettingsToTerraform(struct?: GoogleChronicleFeedDetailsDuoAuthSettingsOutputReference | GoogleChronicleFeedDetailsDuoAuthSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    hostname: cdktn.stringToTerraform(struct!.hostname),
    authentication: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsDuoAuthSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsDuoAuthSettingsOutputReference | GoogleChronicleFeedDetailsDuoAuthSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsDuoAuthSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsDuoAuthSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsDuoAuthSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._hostname = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._hostname = value.hostname;
      this._authentication.internalValue = value.authentication;
    }
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsDuoAuthSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsDuoAuthSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsDuoUserContextSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsDuoUserContextSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsDuoUserContextSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsDuoUserContextSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsDuoUserContextSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsDuoUserContextSettings {
  /**
  * API hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsDuoUserContextSettingsAuthentication;
}

export function googleChronicleFeedDetailsDuoUserContextSettingsToTerraform(struct?: GoogleChronicleFeedDetailsDuoAuthSettingsOutputReference | GoogleChronicleFeedDetailsDuoUserContextSettings): any {
  return googleChronicleFeedDetailsDuoAuthSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsDuoUserContextSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsDuoAuthSettingsOutputReference | GoogleChronicleFeedDetailsDuoUserContextSettings): any {
  return googleChronicleFeedDetailsDuoAuthSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsFoxItStixSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsFoxItStixSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsFoxItStixSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsFoxItStixSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsFoxItStixSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsFoxItStixSettingsSsl {
  /**
  * The encoded private key. The string should be a private key in PEM format,
  * and should include the begin header and end footer lines. It may also
  * include newlines.
  * 
  * Example:
  * -----BEGIN RSA PRIVATE KEY-----
  * Proc-Type: 4,ENCRYPTED
  * DEK-Info: DES-EDE3-CBC,F23074E02CF47304
  * 
  * -----END RSA PRIVATE KEY-----
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#encoded_private_key GoogleChronicleFeed#encoded_private_key}
  */
  readonly encodedPrivateKey?: string;
  /**
  * The encoded SSL certificate. The string should be an SSL certificate in
  * PEM format, and should include the begin header and end footer lines. It
  * may also include newlines.
  * 
  * Example:
  * -----BEGIN CERTIFICATE-----
  * 
  * -----END CERTIFICATE-----
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#ssl_certificate GoogleChronicleFeed#ssl_certificate}
  */
  readonly sslCertificate?: string;
}

export function googleChronicleFeedDetailsFoxItStixSettingsSslToTerraform(struct?: GoogleChronicleFeedDetailsFoxItStixSettingsSslOutputReference | GoogleChronicleFeedDetailsFoxItStixSettingsSsl): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    encoded_private_key: cdktn.stringToTerraform(struct!.encodedPrivateKey),
    ssl_certificate: cdktn.stringToTerraform(struct!.sslCertificate),
  }
}


export function googleChronicleFeedDetailsFoxItStixSettingsSslToHclTerraform(struct?: GoogleChronicleFeedDetailsFoxItStixSettingsSslOutputReference | GoogleChronicleFeedDetailsFoxItStixSettingsSsl): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    encoded_private_key: {
      value: cdktn.stringToHclTerraform(struct!.encodedPrivateKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    ssl_certificate: {
      value: cdktn.stringToHclTerraform(struct!.sslCertificate),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsFoxItStixSettingsSslOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsFoxItStixSettingsSsl | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._encodedPrivateKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.encodedPrivateKey = this._encodedPrivateKey;
    }
    if (this._sslCertificate !== undefined) {
      hasAnyValues = true;
      internalValueResult.sslCertificate = this._sslCertificate;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsFoxItStixSettingsSsl | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._encodedPrivateKey = undefined;
      this._sslCertificate = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._encodedPrivateKey = value.encodedPrivateKey;
      this._sslCertificate = value.sslCertificate;
    }
  }

  // encoded_private_key - computed: false, optional: true, required: false
  private _encodedPrivateKey?: string; 
  public get encodedPrivateKey() {
    return this.getStringAttribute('encoded_private_key');
  }
  public set encodedPrivateKey(value: string) {
    this._encodedPrivateKey = value;
  }
  public resetEncodedPrivateKey() {
    this._encodedPrivateKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get encodedPrivateKeyInput() {
    return this._encodedPrivateKey;
  }

  // ssl_certificate - computed: false, optional: true, required: false
  private _sslCertificate?: string; 
  public get sslCertificate() {
    return this.getStringAttribute('ssl_certificate');
  }
  public set sslCertificate(value: string) {
    this._sslCertificate = value;
  }
  public resetSslCertificate() {
    this._sslCertificate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sslCertificateInput() {
    return this._sslCertificate;
  }
}
export interface GoogleChronicleFeedDetailsFoxItStixSettings {
  /**
  * Collection available at the poll service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#collection GoogleChronicleFeed#collection}
  */
  readonly collection?: string;
  /**
  * TAXII poll service URI.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#poll_service_uri GoogleChronicleFeed#poll_service_uri}
  */
  readonly pollServiceUri?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsFoxItStixSettingsAuthentication;
  /**
  * ssl block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#ssl GoogleChronicleFeed#ssl}
  */
  readonly ssl?: GoogleChronicleFeedDetailsFoxItStixSettingsSsl;
}

export function googleChronicleFeedDetailsFoxItStixSettingsToTerraform(struct?: GoogleChronicleFeedDetailsFoxItStixSettingsOutputReference | GoogleChronicleFeedDetailsFoxItStixSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    collection: cdktn.stringToTerraform(struct!.collection),
    poll_service_uri: cdktn.stringToTerraform(struct!.pollServiceUri),
    authentication: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct!.authentication),
    ssl: googleChronicleFeedDetailsFoxItStixSettingsSslToTerraform(struct!.ssl),
  }
}


export function googleChronicleFeedDetailsFoxItStixSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsFoxItStixSettingsOutputReference | GoogleChronicleFeedDetailsFoxItStixSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    collection: {
      value: cdktn.stringToHclTerraform(struct!.collection),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    poll_service_uri: {
      value: cdktn.stringToHclTerraform(struct!.pollServiceUri),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationList",
    },
    ssl: {
      value: googleChronicleFeedDetailsFoxItStixSettingsSslToHclTerraform(struct!.ssl),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsFoxItStixSettingsSslList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsFoxItStixSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsFoxItStixSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._collection !== undefined) {
      hasAnyValues = true;
      internalValueResult.collection = this._collection;
    }
    if (this._pollServiceUri !== undefined) {
      hasAnyValues = true;
      internalValueResult.pollServiceUri = this._pollServiceUri;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    if (this._ssl?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.ssl = this._ssl?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsFoxItStixSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._collection = undefined;
      this._pollServiceUri = undefined;
      this._authentication.internalValue = undefined;
      this._ssl.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._collection = value.collection;
      this._pollServiceUri = value.pollServiceUri;
      this._authentication.internalValue = value.authentication;
      this._ssl.internalValue = value.ssl;
    }
  }

  // collection - computed: false, optional: true, required: false
  private _collection?: string; 
  public get collection() {
    return this.getStringAttribute('collection');
  }
  public set collection(value: string) {
    this._collection = value;
  }
  public resetCollection() {
    this._collection = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get collectionInput() {
    return this._collection;
  }

  // poll_service_uri - computed: false, optional: true, required: false
  private _pollServiceUri?: string; 
  public get pollServiceUri() {
    return this.getStringAttribute('poll_service_uri');
  }
  public set pollServiceUri(value: string) {
    this._pollServiceUri = value;
  }
  public resetPollServiceUri() {
    this._pollServiceUri = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get pollServiceUriInput() {
    return this._pollServiceUri;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsFoxItStixSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsFoxItStixSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }

  // ssl - computed: false, optional: true, required: false
  private _ssl = new GoogleChronicleFeedDetailsFoxItStixSettingsSslOutputReference(this, "ssl");
  public get ssl() {
    return this._ssl;
  }
  public putSsl(value: GoogleChronicleFeedDetailsFoxItStixSettingsSsl) {
    this._ssl.internalValue = value;
  }
  public resetSsl() {
    this._ssl.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sslInput() {
    return this._ssl.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsGcsSettings {
  /**
  * Bucket URI.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#bucket_uri GoogleChronicleFeed#bucket_uri}
  */
  readonly bucketUri?: string;
  /**
  * Possible values:
  * SOURCE_DELETION_NEVER
  * SOURCE_DELETION_ON_SUCCESS
  * SOURCE_DELETION_ON_SUCCESS_FILES_ONLY
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_deletion_option GoogleChronicleFeed#source_deletion_option}
  */
  readonly sourceDeletionOption?: string;
  /**
  * Possible values:
  * FILES
  * FOLDERS
  * FOLDERS_RECURSIVE
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_type GoogleChronicleFeed#source_type}
  */
  readonly sourceType?: string;
}

export function googleChronicleFeedDetailsGcsSettingsToTerraform(struct?: GoogleChronicleFeedDetailsGcsSettingsOutputReference | GoogleChronicleFeedDetailsGcsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket_uri: cdktn.stringToTerraform(struct!.bucketUri),
    source_deletion_option: cdktn.stringToTerraform(struct!.sourceDeletionOption),
    source_type: cdktn.stringToTerraform(struct!.sourceType),
  }
}


export function googleChronicleFeedDetailsGcsSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsGcsSettingsOutputReference | GoogleChronicleFeedDetailsGcsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bucket_uri: {
      value: cdktn.stringToHclTerraform(struct!.bucketUri),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_deletion_option: {
      value: cdktn.stringToHclTerraform(struct!.sourceDeletionOption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_type: {
      value: cdktn.stringToHclTerraform(struct!.sourceType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsGcsSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsGcsSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucketUri !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketUri = this._bucketUri;
    }
    if (this._sourceDeletionOption !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceDeletionOption = this._sourceDeletionOption;
    }
    if (this._sourceType !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceType = this._sourceType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsGcsSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._bucketUri = undefined;
      this._sourceDeletionOption = undefined;
      this._sourceType = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._bucketUri = value.bucketUri;
      this._sourceDeletionOption = value.sourceDeletionOption;
      this._sourceType = value.sourceType;
    }
  }

  // bucket_uri - computed: false, optional: true, required: false
  private _bucketUri?: string; 
  public get bucketUri() {
    return this.getStringAttribute('bucket_uri');
  }
  public set bucketUri(value: string) {
    this._bucketUri = value;
  }
  public resetBucketUri() {
    this._bucketUri = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketUriInput() {
    return this._bucketUri;
  }

  // chronicle_service_account - computed: true, optional: false, required: false
  public get chronicleServiceAccount() {
    return this.getStringAttribute('chronicle_service_account');
  }

  // source_deletion_option - computed: false, optional: true, required: false
  private _sourceDeletionOption?: string; 
  public get sourceDeletionOption() {
    return this.getStringAttribute('source_deletion_option');
  }
  public set sourceDeletionOption(value: string) {
    this._sourceDeletionOption = value;
  }
  public resetSourceDeletionOption() {
    this._sourceDeletionOption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceDeletionOptionInput() {
    return this._sourceDeletionOption;
  }

  // source_type - computed: false, optional: true, required: false
  private _sourceType?: string; 
  public get sourceType() {
    return this.getStringAttribute('source_type');
  }
  public set sourceType(value: string) {
    this._sourceType = value;
  }
  public resetSourceType() {
    this._sourceType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceTypeInput() {
    return this._sourceType;
  }
}
export interface GoogleChronicleFeedDetailsGcsV2Settings {
  /**
  * Google Cloud Storage Bucket URI for the feed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#bucket_uri GoogleChronicleFeed#bucket_uri}
  */
  readonly bucketUri: string;
  /**
  * Maximum File Age to ingest in days.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#max_lookback_days GoogleChronicleFeed#max_lookback_days}
  */
  readonly maxLookbackDays?: number;
  /**
  * Possible values:
  * NEVER
  * ON_SUCCESS
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_deletion_option GoogleChronicleFeed#source_deletion_option}
  */
  readonly sourceDeletionOption?: string;
}

export function googleChronicleFeedDetailsGcsV2SettingsToTerraform(struct?: GoogleChronicleFeedDetailsGcsV2SettingsOutputReference | GoogleChronicleFeedDetailsGcsV2Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket_uri: cdktn.stringToTerraform(struct!.bucketUri),
    max_lookback_days: cdktn.numberToTerraform(struct!.maxLookbackDays),
    source_deletion_option: cdktn.stringToTerraform(struct!.sourceDeletionOption),
  }
}


export function googleChronicleFeedDetailsGcsV2SettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsGcsV2SettingsOutputReference | GoogleChronicleFeedDetailsGcsV2Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bucket_uri: {
      value: cdktn.stringToHclTerraform(struct!.bucketUri),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    max_lookback_days: {
      value: cdktn.numberToHclTerraform(struct!.maxLookbackDays),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    source_deletion_option: {
      value: cdktn.stringToHclTerraform(struct!.sourceDeletionOption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsGcsV2SettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsGcsV2Settings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucketUri !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketUri = this._bucketUri;
    }
    if (this._maxLookbackDays !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxLookbackDays = this._maxLookbackDays;
    }
    if (this._sourceDeletionOption !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceDeletionOption = this._sourceDeletionOption;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsGcsV2Settings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._bucketUri = undefined;
      this._maxLookbackDays = undefined;
      this._sourceDeletionOption = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._bucketUri = value.bucketUri;
      this._maxLookbackDays = value.maxLookbackDays;
      this._sourceDeletionOption = value.sourceDeletionOption;
    }
  }

  // bucket_uri - computed: false, optional: false, required: true
  private _bucketUri?: string; 
  public get bucketUri() {
    return this.getStringAttribute('bucket_uri');
  }
  public set bucketUri(value: string) {
    this._bucketUri = value;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketUriInput() {
    return this._bucketUri;
  }

  // chronicle_service_account - computed: true, optional: false, required: false
  public get chronicleServiceAccount() {
    return this.getStringAttribute('chronicle_service_account');
  }

  // max_lookback_days - computed: false, optional: true, required: false
  private _maxLookbackDays?: number; 
  public get maxLookbackDays() {
    return this.getNumberAttribute('max_lookback_days');
  }
  public set maxLookbackDays(value: number) {
    this._maxLookbackDays = value;
  }
  public resetMaxLookbackDays() {
    this._maxLookbackDays = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxLookbackDaysInput() {
    return this._maxLookbackDays;
  }

  // source_deletion_option - computed: false, optional: true, required: false
  private _sourceDeletionOption?: string; 
  public get sourceDeletionOption() {
    return this.getStringAttribute('source_deletion_option');
  }
  public set sourceDeletionOption(value: string) {
    this._sourceDeletionOption = value;
  }
  public resetSourceDeletionOption() {
    this._sourceDeletionOption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceDeletionOptionInput() {
    return this._sourceDeletionOption;
  }
}
export interface GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationClaims {
  /**
  * Audience.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#audience GoogleChronicleFeed#audience}
  */
  readonly audience?: string;
  /**
  * Issuer. Usually the client_id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#issuer GoogleChronicleFeed#issuer}
  */
  readonly issuer?: string;
  /**
  * Subject. Usually the email.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#subject GoogleChronicleFeed#subject}
  */
  readonly subject?: string;
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationClaimsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToTerraform(struct);
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationClaimsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationRsCredentials {
  /**
  * Private key in PEM format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#private_key GoogleChronicleFeed#private_key}
  */
  readonly privateKey?: string;
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationRsCredentialsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToTerraform(struct);
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationRsCredentialsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthentication {
  /**
  * Token endpoint to get the OAuth token from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#token_endpoint GoogleChronicleFeed#token_endpoint}
  */
  readonly tokenEndpoint?: string;
  /**
  * claims block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#claims GoogleChronicleFeed#claims}
  */
  readonly claims?: GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationClaims;
  /**
  * rs_credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#rs_credentials GoogleChronicleFeed#rs_credentials}
  */
  readonly rsCredentials?: GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationRsCredentials;
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettings {
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthentication;
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsToTerraform(struct?: GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    authentication: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    authentication: {
      value: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._authentication.internalValue = value.authentication;
    }
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationClaims {
  /**
  * Audience.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#audience GoogleChronicleFeed#audience}
  */
  readonly audience?: string;
  /**
  * Issuer. Usually the client_id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#issuer GoogleChronicleFeed#issuer}
  */
  readonly issuer?: string;
  /**
  * Subject. Usually the email.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#subject GoogleChronicleFeed#subject}
  */
  readonly subject?: string;
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationClaimsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToTerraform(struct);
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationClaimsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationRsCredentials {
  /**
  * Private key in PEM format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#private_key GoogleChronicleFeed#private_key}
  */
  readonly privateKey?: string;
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationRsCredentialsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToTerraform(struct);
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationRsCredentialsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthentication {
  /**
  * Token endpoint to get the OAuth token from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#token_endpoint GoogleChronicleFeed#token_endpoint}
  */
  readonly tokenEndpoint?: string;
  /**
  * claims block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#claims GoogleChronicleFeed#claims}
  */
  readonly claims?: GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationClaims;
  /**
  * rs_credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#rs_credentials GoogleChronicleFeed#rs_credentials}
  */
  readonly rsCredentials?: GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationRsCredentials;
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettings {
  /**
  * API Version
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#api_version GoogleChronicleFeed#api_version}
  */
  readonly apiVersion?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthentication;
}

export function googleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsToTerraform(struct?: GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    api_version: cdktn.stringToTerraform(struct!.apiVersion),
    authentication: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsOutputReference | GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    api_version: {
      value: cdktn.stringToHclTerraform(struct!.apiVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apiVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiVersion = this._apiVersion;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._apiVersion = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._apiVersion = value.apiVersion;
      this._authentication.internalValue = value.authentication;
    }
  }

  // api_version - computed: false, optional: true, required: false
  private _apiVersion?: string; 
  public get apiVersion() {
    return this.getStringAttribute('api_version');
  }
  public set apiVersion(value: string) {
    this._apiVersion = value;
  }
  public resetApiVersion() {
    this._apiVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiVersionInput() {
    return this._apiVersion;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettings {
  /**
  * Google Cloud Storage Bucket URI for the feed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#bucket_uri GoogleChronicleFeed#bucket_uri}
  */
  readonly bucketUri: string;
  /**
  * Maximum File Age to ingest in days.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#max_lookback_days GoogleChronicleFeed#max_lookback_days}
  */
  readonly maxLookbackDays?: number;
  /**
  * Subscription name for pubsub topic.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#pubsub_subscription GoogleChronicleFeed#pubsub_subscription}
  */
  readonly pubsubSubscription: string;
  /**
  * Possible values:
  * NEVER
  * ON_SUCCESS
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_deletion_option GoogleChronicleFeed#source_deletion_option}
  */
  readonly sourceDeletionOption?: string;
}

export function googleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettingsToTerraform(struct?: GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettingsOutputReference | GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    bucket_uri: cdktn.stringToTerraform(struct!.bucketUri),
    max_lookback_days: cdktn.numberToTerraform(struct!.maxLookbackDays),
    pubsub_subscription: cdktn.stringToTerraform(struct!.pubsubSubscription),
    source_deletion_option: cdktn.stringToTerraform(struct!.sourceDeletionOption),
  }
}


export function googleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettingsOutputReference | GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    bucket_uri: {
      value: cdktn.stringToHclTerraform(struct!.bucketUri),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    max_lookback_days: {
      value: cdktn.numberToHclTerraform(struct!.maxLookbackDays),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    pubsub_subscription: {
      value: cdktn.stringToHclTerraform(struct!.pubsubSubscription),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_deletion_option: {
      value: cdktn.stringToHclTerraform(struct!.sourceDeletionOption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._bucketUri !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketUri = this._bucketUri;
    }
    if (this._maxLookbackDays !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxLookbackDays = this._maxLookbackDays;
    }
    if (this._pubsubSubscription !== undefined) {
      hasAnyValues = true;
      internalValueResult.pubsubSubscription = this._pubsubSubscription;
    }
    if (this._sourceDeletionOption !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceDeletionOption = this._sourceDeletionOption;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._bucketUri = undefined;
      this._maxLookbackDays = undefined;
      this._pubsubSubscription = undefined;
      this._sourceDeletionOption = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._bucketUri = value.bucketUri;
      this._maxLookbackDays = value.maxLookbackDays;
      this._pubsubSubscription = value.pubsubSubscription;
      this._sourceDeletionOption = value.sourceDeletionOption;
    }
  }

  // bucket_uri - computed: false, optional: false, required: true
  private _bucketUri?: string; 
  public get bucketUri() {
    return this.getStringAttribute('bucket_uri');
  }
  public set bucketUri(value: string) {
    this._bucketUri = value;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketUriInput() {
    return this._bucketUri;
  }

  // chronicle_service_account - computed: true, optional: false, required: false
  public get chronicleServiceAccount() {
    return this.getStringAttribute('chronicle_service_account');
  }

  // max_lookback_days - computed: false, optional: true, required: false
  private _maxLookbackDays?: number; 
  public get maxLookbackDays() {
    return this.getNumberAttribute('max_lookback_days');
  }
  public set maxLookbackDays(value: number) {
    this._maxLookbackDays = value;
  }
  public resetMaxLookbackDays() {
    this._maxLookbackDays = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxLookbackDaysInput() {
    return this._maxLookbackDays;
  }

  // pubsub_subscription - computed: false, optional: false, required: true
  private _pubsubSubscription?: string; 
  public get pubsubSubscription() {
    return this.getStringAttribute('pubsub_subscription');
  }
  public set pubsubSubscription(value: string) {
    this._pubsubSubscription = value;
  }
  // Temporarily expose input value. Use with caution.
  public get pubsubSubscriptionInput() {
    return this._pubsubSubscription;
  }

  // source_deletion_option - computed: false, optional: true, required: false
  private _sourceDeletionOption?: string; 
  public get sourceDeletionOption() {
    return this.getStringAttribute('source_deletion_option');
  }
  public set sourceDeletionOption(value: string) {
    this._sourceDeletionOption = value;
  }
  public resetSourceDeletionOption() {
    this._sourceDeletionOption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceDeletionOptionInput() {
    return this._sourceDeletionOption;
  }
}
export interface GoogleChronicleFeedDetailsHttpSettings {
  /**
  * Possible values:
  * SOURCE_DELETION_NEVER
  * SOURCE_DELETION_ON_SUCCESS
  * SOURCE_DELETION_ON_SUCCESS_FILES_ONLY
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_deletion_option GoogleChronicleFeed#source_deletion_option}
  */
  readonly sourceDeletionOption?: string;
  /**
  * Possible values:
  * FILES
  * FOLDERS
  * FOLDERS_RECURSIVE
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_type GoogleChronicleFeed#source_type}
  */
  readonly sourceType?: string;
  /**
  * HTTP URI.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#uri GoogleChronicleFeed#uri}
  */
  readonly uri?: string;
}

export function googleChronicleFeedDetailsHttpSettingsToTerraform(struct?: GoogleChronicleFeedDetailsHttpSettingsOutputReference | GoogleChronicleFeedDetailsHttpSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    source_deletion_option: cdktn.stringToTerraform(struct!.sourceDeletionOption),
    source_type: cdktn.stringToTerraform(struct!.sourceType),
    uri: cdktn.stringToTerraform(struct!.uri),
  }
}


export function googleChronicleFeedDetailsHttpSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsHttpSettingsOutputReference | GoogleChronicleFeedDetailsHttpSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    source_deletion_option: {
      value: cdktn.stringToHclTerraform(struct!.sourceDeletionOption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_type: {
      value: cdktn.stringToHclTerraform(struct!.sourceType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    uri: {
      value: cdktn.stringToHclTerraform(struct!.uri),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsHttpSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsHttpSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._sourceDeletionOption !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceDeletionOption = this._sourceDeletionOption;
    }
    if (this._sourceType !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceType = this._sourceType;
    }
    if (this._uri !== undefined) {
      hasAnyValues = true;
      internalValueResult.uri = this._uri;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsHttpSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._sourceDeletionOption = undefined;
      this._sourceType = undefined;
      this._uri = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._sourceDeletionOption = value.sourceDeletionOption;
      this._sourceType = value.sourceType;
      this._uri = value.uri;
    }
  }

  // source_deletion_option - computed: false, optional: true, required: false
  private _sourceDeletionOption?: string; 
  public get sourceDeletionOption() {
    return this.getStringAttribute('source_deletion_option');
  }
  public set sourceDeletionOption(value: string) {
    this._sourceDeletionOption = value;
  }
  public resetSourceDeletionOption() {
    this._sourceDeletionOption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceDeletionOptionInput() {
    return this._sourceDeletionOption;
  }

  // source_type - computed: false, optional: true, required: false
  private _sourceType?: string; 
  public get sourceType() {
    return this.getStringAttribute('source_type');
  }
  public set sourceType(value: string) {
    this._sourceType = value;
  }
  public resetSourceType() {
    this._sourceType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceTypeInput() {
    return this._sourceType;
  }

  // uri - computed: false, optional: true, required: false
  private _uri?: string; 
  public get uri() {
    return this.getStringAttribute('uri');
  }
  public set uri(value: string) {
    this._uri = value;
  }
  public resetUri() {
    this._uri = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get uriInput() {
    return this._uri;
  }
}
export interface GoogleChronicleFeedDetailsHttpsPushAmazonKinesisFirehoseSettings {
  /**
  * Delimiter to split on for the feed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#split_delimiter GoogleChronicleFeed#split_delimiter}
  */
  readonly splitDelimiter?: string;
}

export function googleChronicleFeedDetailsHttpsPushAmazonKinesisFirehoseSettingsToTerraform(struct?: GoogleChronicleFeedDetailsHttpsPushWebhookSettingsOutputReference | GoogleChronicleFeedDetailsHttpsPushAmazonKinesisFirehoseSettings): any {
  return googleChronicleFeedDetailsHttpsPushWebhookSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsHttpsPushAmazonKinesisFirehoseSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsHttpsPushWebhookSettingsOutputReference | GoogleChronicleFeedDetailsHttpsPushAmazonKinesisFirehoseSettings): any {
  return googleChronicleFeedDetailsHttpsPushWebhookSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsHttpsPushGoogleCloudPubsubSettings {
  /**
  * Delimiter to split on for the feed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#split_delimiter GoogleChronicleFeed#split_delimiter}
  */
  readonly splitDelimiter?: string;
}

export function googleChronicleFeedDetailsHttpsPushGoogleCloudPubsubSettingsToTerraform(struct?: GoogleChronicleFeedDetailsHttpsPushWebhookSettingsOutputReference | GoogleChronicleFeedDetailsHttpsPushGoogleCloudPubsubSettings): any {
  return googleChronicleFeedDetailsHttpsPushWebhookSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsHttpsPushGoogleCloudPubsubSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsHttpsPushWebhookSettingsOutputReference | GoogleChronicleFeedDetailsHttpsPushGoogleCloudPubsubSettings): any {
  return googleChronicleFeedDetailsHttpsPushWebhookSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsHttpsPushWebhookSettings {
  /**
  * Delimiter to split on for the feed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#split_delimiter GoogleChronicleFeed#split_delimiter}
  */
  readonly splitDelimiter?: string;
}

export function googleChronicleFeedDetailsHttpsPushWebhookSettingsToTerraform(struct?: GoogleChronicleFeedDetailsHttpsPushWebhookSettingsOutputReference | GoogleChronicleFeedDetailsHttpsPushWebhookSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    split_delimiter: cdktn.stringToTerraform(struct!.splitDelimiter),
  }
}


export function googleChronicleFeedDetailsHttpsPushWebhookSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsHttpsPushWebhookSettingsOutputReference | GoogleChronicleFeedDetailsHttpsPushWebhookSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    split_delimiter: {
      value: cdktn.stringToHclTerraform(struct!.splitDelimiter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsHttpsPushWebhookSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsHttpsPushWebhookSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._splitDelimiter !== undefined) {
      hasAnyValues = true;
      internalValueResult.splitDelimiter = this._splitDelimiter;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsHttpsPushWebhookSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._splitDelimiter = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._splitDelimiter = value.splitDelimiter;
    }
  }

  // split_delimiter - computed: false, optional: true, required: false
  private _splitDelimiter?: string; 
  public get splitDelimiter() {
    return this.getStringAttribute('split_delimiter');
  }
  public set splitDelimiter(value: string) {
    this._splitDelimiter = value;
  }
  public resetSplitDelimiter() {
    this._splitDelimiter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get splitDelimiterInput() {
    return this._splitDelimiter;
  }
}
export interface GoogleChronicleFeedDetailsImpervaWafSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsImpervaWafSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsImpervaWafSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsImpervaWafSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsImpervaWafSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsImpervaWafSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsImpervaWafSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsImpervaWafSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsImpervaWafSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsImpervaWafSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsImpervaWafSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsImpervaWafSettings {
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsImpervaWafSettingsAuthentication;
}

export function googleChronicleFeedDetailsImpervaWafSettingsToTerraform(struct?: GoogleChronicleFeedDetailsImpervaWafSettingsOutputReference | GoogleChronicleFeedDetailsImpervaWafSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    authentication: googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsImpervaWafSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsImpervaWafSettingsOutputReference | GoogleChronicleFeedDetailsImpervaWafSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    authentication: {
      value: googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsImpervaWafSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsImpervaWafSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsImpervaWafSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._authentication.internalValue = value.authentication;
    }
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsImpervaWafSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsImpervaWafSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsMandiantIocSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsMandiantIocSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsMandiantIocSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsMandiantIocSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsMandiantIocSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsMandiantIocSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsMandiantIocSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsMandiantIocSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsMandiantIocSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsMandiantIocSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsMandiantIocSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsMandiantIocSettings {
  /**
  * time since when to start fetching the IOCs
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#start_time GoogleChronicleFeed#start_time}
  */
  readonly startTime?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsMandiantIocSettingsAuthentication;
}

export function googleChronicleFeedDetailsMandiantIocSettingsToTerraform(struct?: GoogleChronicleFeedDetailsMandiantIocSettingsOutputReference | GoogleChronicleFeedDetailsMandiantIocSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    start_time: cdktn.stringToTerraform(struct!.startTime),
    authentication: googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsMandiantIocSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsMandiantIocSettingsOutputReference | GoogleChronicleFeedDetailsMandiantIocSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    start_time: {
      value: cdktn.stringToHclTerraform(struct!.startTime),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsMandiantIocSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsMandiantIocSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._startTime !== undefined) {
      hasAnyValues = true;
      internalValueResult.startTime = this._startTime;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsMandiantIocSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._startTime = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._startTime = value.startTime;
      this._authentication.internalValue = value.authentication;
    }
  }

  // start_time - computed: false, optional: true, required: false
  private _startTime?: string; 
  public get startTime() {
    return this.getStringAttribute('start_time');
  }
  public set startTime(value: string) {
    this._startTime = value;
  }
  public resetStartTime() {
    this._startTime = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get startTimeInput() {
    return this._startTime;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsMandiantIocSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsMandiantIocSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsMicrosoftGraphAlertSettingsAuthentication {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
}

export function googleChronicleFeedDetailsMicrosoftGraphAlertSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsMicrosoftGraphAlertSettingsAuthentication): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsMicrosoftGraphAlertSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsMicrosoftGraphAlertSettingsAuthentication): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsMicrosoftGraphAlertSettings {
  /**
  * API Auth Endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#auth_endpoint GoogleChronicleFeed#auth_endpoint}
  */
  readonly authEndpoint?: string;
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * Tenant ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#tenant_id GoogleChronicleFeed#tenant_id}
  */
  readonly tenantId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsMicrosoftGraphAlertSettingsAuthentication;
}

export function googleChronicleFeedDetailsMicrosoftGraphAlertSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsOutputReference | GoogleChronicleFeedDetailsMicrosoftGraphAlertSettings): any {
  return googleChronicleFeedDetailsAzureAdSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsMicrosoftGraphAlertSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsOutputReference | GoogleChronicleFeedDetailsMicrosoftGraphAlertSettings): any {
  return googleChronicleFeedDetailsAzureAdSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsAuthentication {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
}

export function googleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsAuthentication): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsAuthentication): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettings {
  /**
  * API Auth Endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#auth_endpoint GoogleChronicleFeed#auth_endpoint}
  */
  readonly authEndpoint?: string;
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * Subscription ID of the Microsoft security center alert settings alert.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#subscription_id GoogleChronicleFeed#subscription_id}
  */
  readonly subscriptionId?: string;
  /**
  * Tenant ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#tenant_id GoogleChronicleFeed#tenant_id}
  */
  readonly tenantId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsAuthentication;
}

export function googleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsToTerraform(struct?: GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsOutputReference | GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auth_endpoint: cdktn.stringToTerraform(struct!.authEndpoint),
    hostname: cdktn.stringToTerraform(struct!.hostname),
    subscription_id: cdktn.stringToTerraform(struct!.subscriptionId),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
    authentication: googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsOutputReference | GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auth_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.authEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    subscription_id: {
      value: cdktn.stringToHclTerraform(struct!.subscriptionId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.authEndpoint = this._authEndpoint;
    }
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._subscriptionId !== undefined) {
      hasAnyValues = true;
      internalValueResult.subscriptionId = this._subscriptionId;
    }
    if (this._tenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantId = this._tenantId;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._authEndpoint = undefined;
      this._hostname = undefined;
      this._subscriptionId = undefined;
      this._tenantId = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._authEndpoint = value.authEndpoint;
      this._hostname = value.hostname;
      this._subscriptionId = value.subscriptionId;
      this._tenantId = value.tenantId;
      this._authentication.internalValue = value.authentication;
    }
  }

  // auth_endpoint - computed: false, optional: true, required: false
  private _authEndpoint?: string; 
  public get authEndpoint() {
    return this.getStringAttribute('auth_endpoint');
  }
  public set authEndpoint(value: string) {
    this._authEndpoint = value;
  }
  public resetAuthEndpoint() {
    this._authEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authEndpointInput() {
    return this._authEndpoint;
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // subscription_id - computed: false, optional: true, required: false
  private _subscriptionId?: string; 
  public get subscriptionId() {
    return this.getStringAttribute('subscription_id');
  }
  public set subscriptionId(value: string) {
    this._subscriptionId = value;
  }
  public resetSubscriptionId() {
    this._subscriptionId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subscriptionIdInput() {
    return this._subscriptionId;
  }

  // tenant_id - computed: false, optional: true, required: false
  private _tenantId?: string; 
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
  public set tenantId(value: string) {
    this._tenantId = value;
  }
  public resetTenantId() {
    this._tenantId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdInput() {
    return this._tenantId;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsMimecastMailSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsMimecastMailSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsMimecastMailSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsMimecastMailSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsMimecastMailSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsMimecastMailSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsMimecastMailSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsMimecastMailSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsMimecastMailSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsMimecastMailSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsMimecastMailSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsMimecastMailSettings {
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsMimecastMailSettingsAuthentication;
}

export function googleChronicleFeedDetailsMimecastMailSettingsToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsOutputReference | GoogleChronicleFeedDetailsMimecastMailSettings): any {
  return googleChronicleFeedDetailsOktaSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsMimecastMailSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsOutputReference | GoogleChronicleFeedDetailsMimecastMailSettings): any {
  return googleChronicleFeedDetailsOktaSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsMimecastMailV2SettingsAuthCredentials {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client Secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
}

export function googleChronicleFeedDetailsMimecastMailV2SettingsAuthCredentialsToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsMimecastMailV2SettingsAuthCredentials): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsMimecastMailV2SettingsAuthCredentialsToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsMimecastMailV2SettingsAuthCredentials): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsMimecastMailV2Settings {
  /**
  * auth_credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#auth_credentials GoogleChronicleFeed#auth_credentials}
  */
  readonly authCredentials?: GoogleChronicleFeedDetailsMimecastMailV2SettingsAuthCredentials;
}

export function googleChronicleFeedDetailsMimecastMailV2SettingsToTerraform(struct?: GoogleChronicleFeedDetailsMimecastMailV2SettingsOutputReference | GoogleChronicleFeedDetailsMimecastMailV2Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auth_credentials: googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct!.authCredentials),
  }
}


export function googleChronicleFeedDetailsMimecastMailV2SettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsMimecastMailV2SettingsOutputReference | GoogleChronicleFeedDetailsMimecastMailV2Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auth_credentials: {
      value: googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct!.authCredentials),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsMimecastMailV2SettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsMimecastMailV2Settings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authCredentials?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authCredentials = this._authCredentials?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsMimecastMailV2Settings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._authCredentials.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._authCredentials.internalValue = value.authCredentials;
    }
  }

  // auth_credentials - computed: false, optional: true, required: false
  private _authCredentials = new GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference(this, "auth_credentials");
  public get authCredentials() {
    return this._authCredentials;
  }
  public putAuthCredentials(value: GoogleChronicleFeedDetailsMimecastMailV2SettingsAuthCredentials) {
    this._authCredentials.internalValue = value;
  }
  public resetAuthCredentials() {
    this._authCredentials.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authCredentialsInput(): GoogleChronicleFeedDetailsMimecastMailV2SettingsAuthCredentials | undefined {
    return this._authCredentials.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsNetskopeAlertSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsNetskopeAlertSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsNetskopeAlertSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsNetskopeAlertSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsNetskopeAlertSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsNetskopeAlertSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsNetskopeAlertSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsNetskopeAlertSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsNetskopeAlertSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsNetskopeAlertSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsNetskopeAlertSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsNetskopeAlertSettings {
  /**
  * Content type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#content_type GoogleChronicleFeed#content_type}
  */
  readonly contentType?: string;
  /**
  * Feedname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#feedname GoogleChronicleFeed#feedname}
  */
  readonly feedname?: string;
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsNetskopeAlertSettingsAuthentication;
}

export function googleChronicleFeedDetailsNetskopeAlertSettingsToTerraform(struct?: GoogleChronicleFeedDetailsNetskopeAlertSettingsOutputReference | GoogleChronicleFeedDetailsNetskopeAlertSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    content_type: cdktn.stringToTerraform(struct!.contentType),
    feedname: cdktn.stringToTerraform(struct!.feedname),
    hostname: cdktn.stringToTerraform(struct!.hostname),
    authentication: googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsNetskopeAlertSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsNetskopeAlertSettingsOutputReference | GoogleChronicleFeedDetailsNetskopeAlertSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    content_type: {
      value: cdktn.stringToHclTerraform(struct!.contentType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    feedname: {
      value: cdktn.stringToHclTerraform(struct!.feedname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsNetskopeAlertSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsNetskopeAlertSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._contentType !== undefined) {
      hasAnyValues = true;
      internalValueResult.contentType = this._contentType;
    }
    if (this._feedname !== undefined) {
      hasAnyValues = true;
      internalValueResult.feedname = this._feedname;
    }
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsNetskopeAlertSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._contentType = undefined;
      this._feedname = undefined;
      this._hostname = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._contentType = value.contentType;
      this._feedname = value.feedname;
      this._hostname = value.hostname;
      this._authentication.internalValue = value.authentication;
    }
  }

  // content_type - computed: false, optional: true, required: false
  private _contentType?: string; 
  public get contentType() {
    return this.getStringAttribute('content_type');
  }
  public set contentType(value: string) {
    this._contentType = value;
  }
  public resetContentType() {
    this._contentType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contentTypeInput() {
    return this._contentType;
  }

  // feedname - computed: false, optional: true, required: false
  private _feedname?: string; 
  public get feedname() {
    return this.getStringAttribute('feedname');
  }
  public set feedname(value: string) {
    this._feedname = value;
  }
  public resetFeedname() {
    this._feedname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get feednameInput() {
    return this._feedname;
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsNetskopeAlertSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsNetskopeAlertSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsNetskopeAlertV2SettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsNetskopeAlertV2SettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsNetskopeAlertV2SettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsNetskopeAlertV2SettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsNetskopeAlertV2SettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsNetskopeAlertV2SettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsNetskopeAlertV2SettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsNetskopeAlertV2SettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsNetskopeAlertV2SettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsNetskopeAlertV2SettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsNetskopeAlertV2SettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsNetskopeAlertV2Settings {
  /**
  * Content Category.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#content_category GoogleChronicleFeed#content_category}
  */
  readonly contentCategory?: string;
  /**
  * Content type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#content_types GoogleChronicleFeed#content_types}
  */
  readonly contentTypes?: string[];
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsNetskopeAlertV2SettingsAuthentication;
}

export function googleChronicleFeedDetailsNetskopeAlertV2SettingsToTerraform(struct?: GoogleChronicleFeedDetailsNetskopeAlertV2SettingsOutputReference | GoogleChronicleFeedDetailsNetskopeAlertV2Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    content_category: cdktn.stringToTerraform(struct!.contentCategory),
    content_types: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.contentTypes),
    hostname: cdktn.stringToTerraform(struct!.hostname),
    authentication: googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsNetskopeAlertV2SettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsNetskopeAlertV2SettingsOutputReference | GoogleChronicleFeedDetailsNetskopeAlertV2Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    content_category: {
      value: cdktn.stringToHclTerraform(struct!.contentCategory),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    content_types: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.contentTypes),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsNetskopeAlertV2SettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsNetskopeAlertV2Settings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._contentCategory !== undefined) {
      hasAnyValues = true;
      internalValueResult.contentCategory = this._contentCategory;
    }
    if (this._contentTypes !== undefined) {
      hasAnyValues = true;
      internalValueResult.contentTypes = this._contentTypes;
    }
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsNetskopeAlertV2Settings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._contentCategory = undefined;
      this._contentTypes = undefined;
      this._hostname = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._contentCategory = value.contentCategory;
      this._contentTypes = value.contentTypes;
      this._hostname = value.hostname;
      this._authentication.internalValue = value.authentication;
    }
  }

  // content_category - computed: false, optional: true, required: false
  private _contentCategory?: string; 
  public get contentCategory() {
    return this.getStringAttribute('content_category');
  }
  public set contentCategory(value: string) {
    this._contentCategory = value;
  }
  public resetContentCategory() {
    this._contentCategory = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contentCategoryInput() {
    return this._contentCategory;
  }

  // content_types - computed: false, optional: true, required: false
  private _contentTypes?: string[]; 
  public get contentTypes() {
    return this.getListAttribute('content_types');
  }
  public set contentTypes(value: string[]) {
    this._contentTypes = value;
  }
  public resetContentTypes() {
    this._contentTypes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contentTypesInput() {
    return this._contentTypes;
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsNetskopeAlertV2SettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsNetskopeAlertV2SettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsOffice365SettingsAuthentication {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
}

export function googleChronicleFeedDetailsOffice365SettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsOffice365SettingsAuthentication): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsOffice365SettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsOffice365SettingsAuthentication): any {
  return googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsOffice365Settings {
  /**
  * API Auth Endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#auth_endpoint GoogleChronicleFeed#auth_endpoint}
  */
  readonly authEndpoint?: string;
  /**
  * Supported office 365 content type.
  * Possible values:
  * AUDIT_AZURE_ACTIVE_DIRECTORY
  * AUDIT_EXCHANGE
  * AUDIT_SHARE_POINT
  * AUDIT_GENERAL
  * DLP_ALL
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#content_type GoogleChronicleFeed#content_type}
  */
  readonly contentType?: string;
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * Tenant ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#tenant_id GoogleChronicleFeed#tenant_id}
  */
  readonly tenantId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsOffice365SettingsAuthentication;
}

export function googleChronicleFeedDetailsOffice365SettingsToTerraform(struct?: GoogleChronicleFeedDetailsOffice365SettingsOutputReference | GoogleChronicleFeedDetailsOffice365Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auth_endpoint: cdktn.stringToTerraform(struct!.authEndpoint),
    content_type: cdktn.stringToTerraform(struct!.contentType),
    hostname: cdktn.stringToTerraform(struct!.hostname),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
    authentication: googleChronicleFeedDetailsAzureAdSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsOffice365SettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsOffice365SettingsOutputReference | GoogleChronicleFeedDetailsOffice365Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auth_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.authEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    content_type: {
      value: cdktn.stringToHclTerraform(struct!.contentType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAzureAdSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsOffice365SettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsOffice365Settings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.authEndpoint = this._authEndpoint;
    }
    if (this._contentType !== undefined) {
      hasAnyValues = true;
      internalValueResult.contentType = this._contentType;
    }
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._tenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantId = this._tenantId;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsOffice365Settings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._authEndpoint = undefined;
      this._contentType = undefined;
      this._hostname = undefined;
      this._tenantId = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._authEndpoint = value.authEndpoint;
      this._contentType = value.contentType;
      this._hostname = value.hostname;
      this._tenantId = value.tenantId;
      this._authentication.internalValue = value.authentication;
    }
  }

  // auth_endpoint - computed: false, optional: true, required: false
  private _authEndpoint?: string; 
  public get authEndpoint() {
    return this.getStringAttribute('auth_endpoint');
  }
  public set authEndpoint(value: string) {
    this._authEndpoint = value;
  }
  public resetAuthEndpoint() {
    this._authEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authEndpointInput() {
    return this._authEndpoint;
  }

  // content_type - computed: false, optional: true, required: false
  private _contentType?: string; 
  public get contentType() {
    return this.getStringAttribute('content_type');
  }
  public set contentType(value: string) {
    this._contentType = value;
  }
  public resetContentType() {
    this._contentType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contentTypeInput() {
    return this._contentType;
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // tenant_id - computed: false, optional: true, required: false
  private _tenantId?: string; 
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
  public set tenantId(value: string) {
    this._tenantId = value;
  }
  public resetTenantId() {
    this._tenantId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdInput() {
    return this._tenantId;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAzureAdSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsOffice365SettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsOffice365SettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    key: cdktn.stringToTerraform(struct!.key),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    key: {
      value: cdktn.stringToHclTerraform(struct!.key),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktn.stringToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._key !== undefined) {
      hasAnyValues = true;
      internalValueResult.key = this._key;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._key = undefined;
      this._value = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._key = value.key;
      this._value = value.value;
    }
  }

  // key - computed: false, optional: true, required: false
  private _key?: string; 
  public get key() {
    return this.getStringAttribute('key');
  }
  public set key(value: string) {
    this._key = value;
  }
  public resetKey() {
    this._key = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyInput() {
    return this._key;
  }

  // value - computed: false, optional: true, required: false
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  public resetValue() {
    this._value = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}

export class GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesList extends cdktn.ComplexList {
  public internalValue? : GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesOutputReference {
    return new GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface GoogleChronicleFeedDetailsOktaSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsOktaSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    header_key_values: cdktn.listMapper(googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform, true)(struct!.headerKeyValues),
  }
}


export function googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsOktaSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    header_key_values: {
      value: cdktn.listMapperHcl(googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform, true)(struct!.headerKeyValues),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsOktaSettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._headerKeyValues?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.headerKeyValues = this._headerKeyValues?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsOktaSettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._headerKeyValues.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._headerKeyValues.internalValue = value.headerKeyValues;
    }
  }

  // header_key_values - computed: false, optional: true, required: false
  private _headerKeyValues = new GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesList(this, "header_key_values", false);
  public get headerKeyValues() {
    return this._headerKeyValues;
  }
  public putHeaderKeyValues(value: GoogleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable) {
    this._headerKeyValues.internalValue = value;
  }
  public resetHeaderKeyValues() {
    this._headerKeyValues.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get headerKeyValuesInput() {
    return this._headerKeyValues.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsOktaSettings {
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsOktaSettingsAuthentication;
}

export function googleChronicleFeedDetailsOktaSettingsToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsOutputReference | GoogleChronicleFeedDetailsOktaSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    hostname: cdktn.stringToTerraform(struct!.hostname),
    authentication: googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsOktaSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsOutputReference | GoogleChronicleFeedDetailsOktaSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsOktaSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsOktaSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsOktaSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._hostname = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._hostname = value.hostname;
      this._authentication.internalValue = value.authentication;
    }
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsOktaSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsOktaUserContextSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsOktaUserContextSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsOktaUserContextSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsOktaUserContextSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaUserContextSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsOktaUserContextSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsOktaUserContextSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsOktaUserContextSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsOktaUserContextSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsOktaUserContextSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsOktaUserContextSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsOktaUserContextSettings {
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * Manager id reference field.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#manager_id_reference_field GoogleChronicleFeed#manager_id_reference_field}
  */
  readonly managerIdReferenceField?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsOktaUserContextSettingsAuthentication;
}

export function googleChronicleFeedDetailsOktaUserContextSettingsToTerraform(struct?: GoogleChronicleFeedDetailsOktaUserContextSettingsOutputReference | GoogleChronicleFeedDetailsOktaUserContextSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    hostname: cdktn.stringToTerraform(struct!.hostname),
    manager_id_reference_field: cdktn.stringToTerraform(struct!.managerIdReferenceField),
    authentication: googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsOktaUserContextSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaUserContextSettingsOutputReference | GoogleChronicleFeedDetailsOktaUserContextSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    manager_id_reference_field: {
      value: cdktn.stringToHclTerraform(struct!.managerIdReferenceField),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsOktaUserContextSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsOktaUserContextSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._managerIdReferenceField !== undefined) {
      hasAnyValues = true;
      internalValueResult.managerIdReferenceField = this._managerIdReferenceField;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsOktaUserContextSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._hostname = undefined;
      this._managerIdReferenceField = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._hostname = value.hostname;
      this._managerIdReferenceField = value.managerIdReferenceField;
      this._authentication.internalValue = value.authentication;
    }
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // manager_id_reference_field - computed: false, optional: true, required: false
  private _managerIdReferenceField?: string; 
  public get managerIdReferenceField() {
    return this.getStringAttribute('manager_id_reference_field');
  }
  public set managerIdReferenceField(value: string) {
    this._managerIdReferenceField = value;
  }
  public resetManagerIdReferenceField() {
    this._managerIdReferenceField = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get managerIdReferenceFieldInput() {
    return this._managerIdReferenceField;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsOktaUserContextSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsOktaUserContextSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsPanIocSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsPanIocSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsPanIocSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsPanIocSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsPanIocSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsPanIocSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsPanIocSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsPanIocSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsPanIocSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsPanIocSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsPanIocSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsPanIocSettings {
  /**
  * PAN IOC feed name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#feed GoogleChronicleFeed#feed}
  */
  readonly feed?: string;
  /**
  * PAN IOC feed ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#feed_id GoogleChronicleFeed#feed_id}
  */
  readonly feedId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsPanIocSettingsAuthentication;
}

export function googleChronicleFeedDetailsPanIocSettingsToTerraform(struct?: GoogleChronicleFeedDetailsPanIocSettingsOutputReference | GoogleChronicleFeedDetailsPanIocSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    feed: cdktn.stringToTerraform(struct!.feed),
    feed_id: cdktn.stringToTerraform(struct!.feedId),
    authentication: googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsPanIocSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsPanIocSettingsOutputReference | GoogleChronicleFeedDetailsPanIocSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    feed: {
      value: cdktn.stringToHclTerraform(struct!.feed),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    feed_id: {
      value: cdktn.stringToHclTerraform(struct!.feedId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsPanIocSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsPanIocSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._feed !== undefined) {
      hasAnyValues = true;
      internalValueResult.feed = this._feed;
    }
    if (this._feedId !== undefined) {
      hasAnyValues = true;
      internalValueResult.feedId = this._feedId;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsPanIocSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._feed = undefined;
      this._feedId = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._feed = value.feed;
      this._feedId = value.feedId;
      this._authentication.internalValue = value.authentication;
    }
  }

  // feed - computed: false, optional: true, required: false
  private _feed?: string; 
  public get feed() {
    return this.getStringAttribute('feed');
  }
  public set feed(value: string) {
    this._feed = value;
  }
  public resetFeed() {
    this._feed = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get feedInput() {
    return this._feed;
  }

  // feed_id - computed: false, optional: true, required: false
  private _feedId?: string; 
  public get feedId() {
    return this.getStringAttribute('feed_id');
  }
  public set feedId(value: string) {
    this._feedId = value;
  }
  public resetFeedId() {
    this._feedId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get feedIdInput() {
    return this._feedId;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsPanIocSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsPanIocSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsPanPrismaCloudSettingsAuthentication {
  /**
  * Password.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#password GoogleChronicleFeed#password}
  */
  readonly password?: string;
  /**
  * Username.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsPanPrismaCloudSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsPanPrismaCloudSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsPanPrismaCloudSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    password: cdktn.stringToTerraform(struct!.password),
    user: cdktn.stringToTerraform(struct!.user),
  }
}


export function googleChronicleFeedDetailsPanPrismaCloudSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsPanPrismaCloudSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsPanPrismaCloudSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    password: {
      value: cdktn.stringToHclTerraform(struct!.password),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user: {
      value: cdktn.stringToHclTerraform(struct!.user),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsPanPrismaCloudSettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsPanPrismaCloudSettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._user !== undefined) {
      hasAnyValues = true;
      internalValueResult.user = this._user;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsPanPrismaCloudSettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._password = undefined;
      this._user = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._password = value.password;
      this._user = value.user;
    }
  }

  // password - computed: false, optional: true, required: false
  private _password?: string; 
  public get password() {
    return this.getStringAttribute('password');
  }
  public set password(value: string) {
    this._password = value;
  }
  public resetPassword() {
    this._password = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordInput() {
    return this._password;
  }

  // user - computed: false, optional: true, required: false
  private _user?: string; 
  public get user() {
    return this.getStringAttribute('user');
  }
  public set user(value: string) {
    this._user = value;
  }
  public resetUser() {
    this._user = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userInput() {
    return this._user;
  }
}
export interface GoogleChronicleFeedDetailsPanPrismaCloudSettings {
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsPanPrismaCloudSettingsAuthentication;
}

export function googleChronicleFeedDetailsPanPrismaCloudSettingsToTerraform(struct?: GoogleChronicleFeedDetailsPanPrismaCloudSettingsOutputReference | GoogleChronicleFeedDetailsPanPrismaCloudSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    hostname: cdktn.stringToTerraform(struct!.hostname),
    authentication: googleChronicleFeedDetailsPanPrismaCloudSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsPanPrismaCloudSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsPanPrismaCloudSettingsOutputReference | GoogleChronicleFeedDetailsPanPrismaCloudSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsPanPrismaCloudSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsPanPrismaCloudSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsPanPrismaCloudSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsPanPrismaCloudSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsPanPrismaCloudSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._hostname = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._hostname = value.hostname;
      this._authentication.internalValue = value.authentication;
    }
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsPanPrismaCloudSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsPanPrismaCloudSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsProofpointMailSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsProofpointMailSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsProofpointMailSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsProofpointMailSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsProofpointMailSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsProofpointMailSettings {
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsProofpointMailSettingsAuthentication;
}

export function googleChronicleFeedDetailsProofpointMailSettingsToTerraform(struct?: GoogleChronicleFeedDetailsAnomaliSettingsOutputReference | GoogleChronicleFeedDetailsProofpointMailSettings): any {
  return googleChronicleFeedDetailsAnomaliSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsProofpointMailSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsAnomaliSettingsOutputReference | GoogleChronicleFeedDetailsProofpointMailSettings): any {
  return googleChronicleFeedDetailsAnomaliSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsProofpointOnDemandSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsProofpointOnDemandSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsProofpointOnDemandSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsProofpointOnDemandSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsProofpointOnDemandSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsProofpointOnDemandSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsProofpointOnDemandSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsProofpointOnDemandSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsProofpointOnDemandSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsProofpointOnDemandSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsProofpointOnDemandSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsProofpointOnDemandSettings {
  /**
  * Cluster ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#cluster_id GoogleChronicleFeed#cluster_id}
  */
  readonly clusterId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsProofpointOnDemandSettingsAuthentication;
}

export function googleChronicleFeedDetailsProofpointOnDemandSettingsToTerraform(struct?: GoogleChronicleFeedDetailsProofpointOnDemandSettingsOutputReference | GoogleChronicleFeedDetailsProofpointOnDemandSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cluster_id: cdktn.stringToTerraform(struct!.clusterId),
    authentication: googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsProofpointOnDemandSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsProofpointOnDemandSettingsOutputReference | GoogleChronicleFeedDetailsProofpointOnDemandSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cluster_id: {
      value: cdktn.stringToHclTerraform(struct!.clusterId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsProofpointOnDemandSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsProofpointOnDemandSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clusterId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clusterId = this._clusterId;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsProofpointOnDemandSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._clusterId = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._clusterId = value.clusterId;
      this._authentication.internalValue = value.authentication;
    }
  }

  // cluster_id - computed: false, optional: true, required: false
  private _clusterId?: string; 
  public get clusterId() {
    return this.getStringAttribute('cluster_id');
  }
  public set clusterId(value: string) {
    this._clusterId = value;
  }
  public resetClusterId() {
    this._clusterId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clusterIdInput() {
    return this._clusterId;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsProofpointOnDemandSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsProofpointOnDemandSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsPubsubSettings {
  /**
  * Google Service Account Email.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#google_service_account_email GoogleChronicleFeed#google_service_account_email}
  */
  readonly googleServiceAccountEmail?: string;
}

export function googleChronicleFeedDetailsPubsubSettingsToTerraform(struct?: GoogleChronicleFeedDetailsPubsubSettingsOutputReference | GoogleChronicleFeedDetailsPubsubSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    google_service_account_email: cdktn.stringToTerraform(struct!.googleServiceAccountEmail),
  }
}


export function googleChronicleFeedDetailsPubsubSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsPubsubSettingsOutputReference | GoogleChronicleFeedDetailsPubsubSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    google_service_account_email: {
      value: cdktn.stringToHclTerraform(struct!.googleServiceAccountEmail),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsPubsubSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsPubsubSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._googleServiceAccountEmail !== undefined) {
      hasAnyValues = true;
      internalValueResult.googleServiceAccountEmail = this._googleServiceAccountEmail;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsPubsubSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._googleServiceAccountEmail = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._googleServiceAccountEmail = value.googleServiceAccountEmail;
    }
  }

  // google_service_account_email - computed: false, optional: true, required: false
  private _googleServiceAccountEmail?: string; 
  public get googleServiceAccountEmail() {
    return this.getStringAttribute('google_service_account_email');
  }
  public set googleServiceAccountEmail(value: string) {
    this._googleServiceAccountEmail = value;
  }
  public resetGoogleServiceAccountEmail() {
    this._googleServiceAccountEmail = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get googleServiceAccountEmailInput() {
    return this._googleServiceAccountEmail;
  }
}
export interface GoogleChronicleFeedDetailsQualysScanSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsQualysScanSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsQualysScanSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsQualysScanSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsQualysScanSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsQualysScanSettings {
  /**
  * Supported Qualys Scan api type.
  * Possible values:
  * SCAN_SUMMARY_OUTPUT
  * SCAN_COMPLIANCE_OUTPUT
  * SCAN_COMPLIANCE_CONTROL_OUTPUT
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#api_type GoogleChronicleFeed#api_type}
  */
  readonly apiType?: string;
  /**
  * Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsQualysScanSettingsAuthentication;
}

export function googleChronicleFeedDetailsQualysScanSettingsToTerraform(struct?: GoogleChronicleFeedDetailsQualysScanSettingsOutputReference | GoogleChronicleFeedDetailsQualysScanSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    api_type: cdktn.stringToTerraform(struct!.apiType),
    hostname: cdktn.stringToTerraform(struct!.hostname),
    authentication: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsQualysScanSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsQualysScanSettingsOutputReference | GoogleChronicleFeedDetailsQualysScanSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    api_type: {
      value: cdktn.stringToHclTerraform(struct!.apiType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsQualysScanSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsQualysScanSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apiType !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiType = this._apiType;
    }
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsQualysScanSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._apiType = undefined;
      this._hostname = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._apiType = value.apiType;
      this._hostname = value.hostname;
      this._authentication.internalValue = value.authentication;
    }
  }

  // api_type - computed: false, optional: true, required: false
  private _apiType?: string; 
  public get apiType() {
    return this.getStringAttribute('api_type');
  }
  public set apiType(value: string) {
    this._apiType = value;
  }
  public resetApiType() {
    this._apiType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiTypeInput() {
    return this._apiType;
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsQualysScanSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsQualysScanSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsQualysVmSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsQualysVmSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsQualysVmSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsQualysVmSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsQualysVmSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsQualysVmSettings {
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsQualysVmSettingsAuthentication;
}

export function googleChronicleFeedDetailsQualysVmSettingsToTerraform(struct?: GoogleChronicleFeedDetailsDuoAuthSettingsOutputReference | GoogleChronicleFeedDetailsQualysVmSettings): any {
  return googleChronicleFeedDetailsDuoAuthSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsQualysVmSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsDuoAuthSettingsOutputReference | GoogleChronicleFeedDetailsQualysVmSettings): any {
  return googleChronicleFeedDetailsDuoAuthSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsRapid7InsightSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsRapid7InsightSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsRapid7InsightSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsRapid7InsightSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsRapid7InsightSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsRapid7InsightSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsRapid7InsightSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsRapid7InsightSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsRapid7InsightSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsRapid7InsightSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsRapid7InsightSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsRapid7InsightSettings {
  /**
  * Rapid7 API endpoint. Should be "vulnerabilities" or "assets".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#endpoint GoogleChronicleFeed#endpoint}
  */
  readonly endpoint?: string;
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsRapid7InsightSettingsAuthentication;
}

export function googleChronicleFeedDetailsRapid7InsightSettingsToTerraform(struct?: GoogleChronicleFeedDetailsCortexXdrSettingsOutputReference | GoogleChronicleFeedDetailsRapid7InsightSettings): any {
  return googleChronicleFeedDetailsCortexXdrSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsRapid7InsightSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsCortexXdrSettingsOutputReference | GoogleChronicleFeedDetailsRapid7InsightSettings): any {
  return googleChronicleFeedDetailsCortexXdrSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsRecordedFutureIocSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsRecordedFutureIocSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsRecordedFutureIocSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsRecordedFutureIocSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsRecordedFutureIocSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsRecordedFutureIocSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsRecordedFutureIocSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsRecordedFutureIocSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsRecordedFutureIocSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsRecordedFutureIocSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsRecordedFutureIocSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsRecordedFutureIocSettings {
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsRecordedFutureIocSettingsAuthentication;
}

export function googleChronicleFeedDetailsRecordedFutureIocSettingsToTerraform(struct?: GoogleChronicleFeedDetailsImpervaWafSettingsOutputReference | GoogleChronicleFeedDetailsRecordedFutureIocSettings): any {
  return googleChronicleFeedDetailsImpervaWafSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsRecordedFutureIocSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsImpervaWafSettingsOutputReference | GoogleChronicleFeedDetailsRecordedFutureIocSettings): any {
  return googleChronicleFeedDetailsImpervaWafSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsRhIsacIocSettingsAuthentication {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Token endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#token_endpoint GoogleChronicleFeed#token_endpoint}
  */
  readonly tokenEndpoint?: string;
}

export function googleChronicleFeedDetailsRhIsacIocSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsRhIsacIocSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    token_endpoint: cdktn.stringToTerraform(struct!.tokenEndpoint),
  }
}


export function googleChronicleFeedDetailsRhIsacIocSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsRhIsacIocSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.tokenEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsRhIsacIocSettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._tokenEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenEndpoint = this._tokenEndpoint;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsRhIsacIocSettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._clientId = undefined;
      this._clientSecret = undefined;
      this._tokenEndpoint = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._clientId = value.clientId;
      this._clientSecret = value.clientSecret;
      this._tokenEndpoint = value.tokenEndpoint;
    }
  }

  // client_id - computed: false, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: false, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // token_endpoint - computed: false, optional: true, required: false
  private _tokenEndpoint?: string; 
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
  public set tokenEndpoint(value: string) {
    this._tokenEndpoint = value;
  }
  public resetTokenEndpoint() {
    this._tokenEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenEndpointInput() {
    return this._tokenEndpoint;
  }
}
export interface GoogleChronicleFeedDetailsRhIsacIocSettings {
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsRhIsacIocSettingsAuthentication;
}

export function googleChronicleFeedDetailsRhIsacIocSettingsToTerraform(struct?: GoogleChronicleFeedDetailsRhIsacIocSettingsOutputReference | GoogleChronicleFeedDetailsRhIsacIocSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    authentication: googleChronicleFeedDetailsRhIsacIocSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsRhIsacIocSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsRhIsacIocSettingsOutputReference | GoogleChronicleFeedDetailsRhIsacIocSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    authentication: {
      value: googleChronicleFeedDetailsRhIsacIocSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsRhIsacIocSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsRhIsacIocSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsRhIsacIocSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._authentication.internalValue = value.authentication;
    }
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsRhIsacIocSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsRhIsacIocSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsClaims {
  /**
  * Audience.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#audience GoogleChronicleFeed#audience}
  */
  readonly audience?: string;
  /**
  * Issuer. Usually the client_id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#issuer GoogleChronicleFeed#issuer}
  */
  readonly issuer?: string;
  /**
  * Subject. Usually the email.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#subject GoogleChronicleFeed#subject}
  */
  readonly subject?: string;
}

export function googleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsClaimsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToTerraform(struct);
}

export function googleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsClaimsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsRsCredentials {
  /**
  * Private key in PEM format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#private_key GoogleChronicleFeed#private_key}
  */
  readonly privateKey?: string;
}

export function googleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsRsCredentialsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToTerraform(struct);
}

export function googleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsRsCredentialsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentials {
  /**
  * Token endpoint to get the OAuth token from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#token_endpoint GoogleChronicleFeed#token_endpoint}
  */
  readonly tokenEndpoint?: string;
  /**
  * claims block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#claims GoogleChronicleFeed#claims}
  */
  readonly claims?: GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsClaims;
  /**
  * rs_credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#rs_credentials GoogleChronicleFeed#rs_credentials}
  */
  readonly rsCredentials?: GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsRsCredentials;
}

export function googleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentialsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuth {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Password.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#password GoogleChronicleFeed#password}
  */
  readonly password?: string;
  /**
  * Token endpoint to get the OAuth token from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#token_endpoint GoogleChronicleFeed#token_endpoint}
  */
  readonly tokenEndpoint?: string;
  /**
  * Username.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuthToTerraform(struct?: GoogleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuthOutputReference | GoogleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuth): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    password: cdktn.stringToTerraform(struct!.password),
    token_endpoint: cdktn.stringToTerraform(struct!.tokenEndpoint),
    user: cdktn.stringToTerraform(struct!.user),
  }
}


export function googleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuthToHclTerraform(struct?: GoogleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuthOutputReference | GoogleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuth): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    password: {
      value: cdktn.stringToHclTerraform(struct!.password),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.tokenEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user: {
      value: cdktn.stringToHclTerraform(struct!.user),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuthOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuth | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._tokenEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenEndpoint = this._tokenEndpoint;
    }
    if (this._user !== undefined) {
      hasAnyValues = true;
      internalValueResult.user = this._user;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuth | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._clientId = undefined;
      this._clientSecret = undefined;
      this._password = undefined;
      this._tokenEndpoint = undefined;
      this._user = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._clientId = value.clientId;
      this._clientSecret = value.clientSecret;
      this._password = value.password;
      this._tokenEndpoint = value.tokenEndpoint;
      this._user = value.user;
    }
  }

  // client_id - computed: false, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: false, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // password - computed: false, optional: true, required: false
  private _password?: string; 
  public get password() {
    return this.getStringAttribute('password');
  }
  public set password(value: string) {
    this._password = value;
  }
  public resetPassword() {
    this._password = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordInput() {
    return this._password;
  }

  // token_endpoint - computed: false, optional: true, required: false
  private _tokenEndpoint?: string; 
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
  public set tokenEndpoint(value: string) {
    this._tokenEndpoint = value;
  }
  public resetTokenEndpoint() {
    this._tokenEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenEndpointInput() {
    return this._tokenEndpoint;
  }

  // user - computed: false, optional: true, required: false
  private _user?: string; 
  public get user() {
    return this.getStringAttribute('user');
  }
  public set user(value: string) {
    this._user = value;
  }
  public resetUser() {
    this._user = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userInput() {
    return this._user;
  }
}
export interface GoogleChronicleFeedDetailsSalesforceSettings {
  /**
  * API hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * oauth_jwt_credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#oauth_jwt_credentials GoogleChronicleFeed#oauth_jwt_credentials}
  */
  readonly oauthJwtCredentials?: GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentials;
  /**
  * oauth_password_grant_auth block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#oauth_password_grant_auth GoogleChronicleFeed#oauth_password_grant_auth}
  */
  readonly oauthPasswordGrantAuth?: GoogleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuth;
}

export function googleChronicleFeedDetailsSalesforceSettingsToTerraform(struct?: GoogleChronicleFeedDetailsSalesforceSettingsOutputReference | GoogleChronicleFeedDetailsSalesforceSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    hostname: cdktn.stringToTerraform(struct!.hostname),
    oauth_jwt_credentials: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct!.oauthJwtCredentials),
    oauth_password_grant_auth: googleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuthToTerraform(struct!.oauthPasswordGrantAuth),
  }
}


export function googleChronicleFeedDetailsSalesforceSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsSalesforceSettingsOutputReference | GoogleChronicleFeedDetailsSalesforceSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    oauth_jwt_credentials: {
      value: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct!.oauthJwtCredentials),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationList",
    },
    oauth_password_grant_auth: {
      value: googleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuthToHclTerraform(struct!.oauthPasswordGrantAuth),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuthList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsSalesforceSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsSalesforceSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._oauthJwtCredentials?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthJwtCredentials = this._oauthJwtCredentials?.internalValue;
    }
    if (this._oauthPasswordGrantAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthPasswordGrantAuth = this._oauthPasswordGrantAuth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsSalesforceSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._hostname = undefined;
      this._oauthJwtCredentials.internalValue = undefined;
      this._oauthPasswordGrantAuth.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._hostname = value.hostname;
      this._oauthJwtCredentials.internalValue = value.oauthJwtCredentials;
      this._oauthPasswordGrantAuth.internalValue = value.oauthPasswordGrantAuth;
    }
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // oauth_jwt_credentials - computed: false, optional: true, required: false
  private _oauthJwtCredentials = new GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference(this, "oauth_jwt_credentials");
  public get oauthJwtCredentials() {
    return this._oauthJwtCredentials;
  }
  public putOauthJwtCredentials(value: GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentials) {
    this._oauthJwtCredentials.internalValue = value;
  }
  public resetOauthJwtCredentials() {
    this._oauthJwtCredentials.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthJwtCredentialsInput(): GoogleChronicleFeedDetailsSalesforceSettingsOauthJwtCredentials | undefined {
    return this._oauthJwtCredentials.internalValue;
  }

  // oauth_password_grant_auth - computed: false, optional: true, required: false
  private _oauthPasswordGrantAuth = new GoogleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuthOutputReference(this, "oauth_password_grant_auth");
  public get oauthPasswordGrantAuth() {
    return this._oauthPasswordGrantAuth;
  }
  public putOauthPasswordGrantAuth(value: GoogleChronicleFeedDetailsSalesforceSettingsOauthPasswordGrantAuth) {
    this._oauthPasswordGrantAuth.internalValue = value;
  }
  public resetOauthPasswordGrantAuth() {
    this._oauthPasswordGrantAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthPasswordGrantAuthInput() {
    return this._oauthPasswordGrantAuth.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsSentineloneAlertSettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsSentineloneAlertSettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsSentineloneAlertSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsSentineloneAlertSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsSentineloneAlertSettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsSentineloneAlertSettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsSentineloneAlertSettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsSentineloneAlertSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsSentineloneAlertSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsSentineloneAlertSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsSentineloneAlertSettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsSentineloneAlertSettings {
  /**
  * Hostname of SentinelOne alert settings.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * initialStartTime from when to fetch the alerts
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#initial_start_time GoogleChronicleFeed#initial_start_time}
  */
  readonly initialStartTime?: string;
  /**
  * Is the customer subscribed to Alerts Api
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#is_alert_api_subscribed GoogleChronicleFeed#is_alert_api_subscribed}
  */
  readonly isAlertApiSubscribed?: boolean | cdktn.IResolvable;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsSentineloneAlertSettingsAuthentication;
}

export function googleChronicleFeedDetailsSentineloneAlertSettingsToTerraform(struct?: GoogleChronicleFeedDetailsSentineloneAlertSettingsOutputReference | GoogleChronicleFeedDetailsSentineloneAlertSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    hostname: cdktn.stringToTerraform(struct!.hostname),
    initial_start_time: cdktn.stringToTerraform(struct!.initialStartTime),
    is_alert_api_subscribed: cdktn.booleanToTerraform(struct!.isAlertApiSubscribed),
    authentication: googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsSentineloneAlertSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsSentineloneAlertSettingsOutputReference | GoogleChronicleFeedDetailsSentineloneAlertSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    initial_start_time: {
      value: cdktn.stringToHclTerraform(struct!.initialStartTime),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    is_alert_api_subscribed: {
      value: cdktn.booleanToHclTerraform(struct!.isAlertApiSubscribed),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    authentication: {
      value: googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsSentineloneAlertSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsSentineloneAlertSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._initialStartTime !== undefined) {
      hasAnyValues = true;
      internalValueResult.initialStartTime = this._initialStartTime;
    }
    if (this._isAlertApiSubscribed !== undefined) {
      hasAnyValues = true;
      internalValueResult.isAlertApiSubscribed = this._isAlertApiSubscribed;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsSentineloneAlertSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._hostname = undefined;
      this._initialStartTime = undefined;
      this._isAlertApiSubscribed = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._hostname = value.hostname;
      this._initialStartTime = value.initialStartTime;
      this._isAlertApiSubscribed = value.isAlertApiSubscribed;
      this._authentication.internalValue = value.authentication;
    }
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // initial_start_time - computed: false, optional: true, required: false
  private _initialStartTime?: string; 
  public get initialStartTime() {
    return this.getStringAttribute('initial_start_time');
  }
  public set initialStartTime(value: string) {
    this._initialStartTime = value;
  }
  public resetInitialStartTime() {
    this._initialStartTime = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get initialStartTimeInput() {
    return this._initialStartTime;
  }

  // is_alert_api_subscribed - computed: false, optional: true, required: false
  private _isAlertApiSubscribed?: boolean | cdktn.IResolvable; 
  public get isAlertApiSubscribed() {
    return this.getBooleanAttribute('is_alert_api_subscribed');
  }
  public set isAlertApiSubscribed(value: boolean | cdktn.IResolvable) {
    this._isAlertApiSubscribed = value;
  }
  public resetIsAlertApiSubscribed() {
    this._isAlertApiSubscribed = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isAlertApiSubscribedInput() {
    return this._isAlertApiSubscribed;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsSentineloneAlertSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsSentineloneAlertSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsServiceNowCmdbSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsServiceNowCmdbSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsServiceNowCmdbSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsServiceNowCmdbSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsServiceNowCmdbSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsServiceNowCmdbSettings {
  /**
  * Feedname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#feedname GoogleChronicleFeed#feedname}
  */
  readonly feedname?: string;
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsServiceNowCmdbSettingsAuthentication;
}

export function googleChronicleFeedDetailsServiceNowCmdbSettingsToTerraform(struct?: GoogleChronicleFeedDetailsServiceNowCmdbSettingsOutputReference | GoogleChronicleFeedDetailsServiceNowCmdbSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    feedname: cdktn.stringToTerraform(struct!.feedname),
    hostname: cdktn.stringToTerraform(struct!.hostname),
    authentication: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsServiceNowCmdbSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsServiceNowCmdbSettingsOutputReference | GoogleChronicleFeedDetailsServiceNowCmdbSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    feedname: {
      value: cdktn.stringToHclTerraform(struct!.feedname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsServiceNowCmdbSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsServiceNowCmdbSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._feedname !== undefined) {
      hasAnyValues = true;
      internalValueResult.feedname = this._feedname;
    }
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsServiceNowCmdbSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._feedname = undefined;
      this._hostname = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._feedname = value.feedname;
      this._hostname = value.hostname;
      this._authentication.internalValue = value.authentication;
    }
  }

  // feedname - computed: false, optional: true, required: false
  private _feedname?: string; 
  public get feedname() {
    return this.getStringAttribute('feedname');
  }
  public set feedname(value: string) {
    this._feedname = value;
  }
  public resetFeedname() {
    this._feedname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get feednameInput() {
    return this._feedname;
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsServiceNowCmdbSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsServiceNowCmdbSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsSftpSettingsAuthentication {
  /**
  * Password. Used for username and password authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#password GoogleChronicleFeed#password}
  */
  readonly password?: string;
  /**
  * Private key. Used for private key authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#private_key GoogleChronicleFeed#private_key}
  */
  readonly privateKey?: string;
  /**
  * Private key passphrase. Used for private key authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#private_key_passphrase GoogleChronicleFeed#private_key_passphrase}
  */
  readonly privateKeyPassphrase?: string;
  /**
  * Username. Used for username and password authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#username GoogleChronicleFeed#username}
  */
  readonly username?: string;
}

export function googleChronicleFeedDetailsSftpSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsSftpSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsSftpSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    password: cdktn.stringToTerraform(struct!.password),
    private_key: cdktn.stringToTerraform(struct!.privateKey),
    private_key_passphrase: cdktn.stringToTerraform(struct!.privateKeyPassphrase),
    username: cdktn.stringToTerraform(struct!.username),
  }
}


export function googleChronicleFeedDetailsSftpSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsSftpSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsSftpSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    password: {
      value: cdktn.stringToHclTerraform(struct!.password),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    private_key: {
      value: cdktn.stringToHclTerraform(struct!.privateKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    private_key_passphrase: {
      value: cdktn.stringToHclTerraform(struct!.privateKeyPassphrase),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    username: {
      value: cdktn.stringToHclTerraform(struct!.username),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsSftpSettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsSftpSettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._privateKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.privateKey = this._privateKey;
    }
    if (this._privateKeyPassphrase !== undefined) {
      hasAnyValues = true;
      internalValueResult.privateKeyPassphrase = this._privateKeyPassphrase;
    }
    if (this._username !== undefined) {
      hasAnyValues = true;
      internalValueResult.username = this._username;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsSftpSettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._password = undefined;
      this._privateKey = undefined;
      this._privateKeyPassphrase = undefined;
      this._username = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._password = value.password;
      this._privateKey = value.privateKey;
      this._privateKeyPassphrase = value.privateKeyPassphrase;
      this._username = value.username;
    }
  }

  // password - computed: false, optional: true, required: false
  private _password?: string; 
  public get password() {
    return this.getStringAttribute('password');
  }
  public set password(value: string) {
    this._password = value;
  }
  public resetPassword() {
    this._password = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordInput() {
    return this._password;
  }

  // private_key - computed: false, optional: true, required: false
  private _privateKey?: string; 
  public get privateKey() {
    return this.getStringAttribute('private_key');
  }
  public set privateKey(value: string) {
    this._privateKey = value;
  }
  public resetPrivateKey() {
    this._privateKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get privateKeyInput() {
    return this._privateKey;
  }

  // private_key_passphrase - computed: false, optional: true, required: false
  private _privateKeyPassphrase?: string; 
  public get privateKeyPassphrase() {
    return this.getStringAttribute('private_key_passphrase');
  }
  public set privateKeyPassphrase(value: string) {
    this._privateKeyPassphrase = value;
  }
  public resetPrivateKeyPassphrase() {
    this._privateKeyPassphrase = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get privateKeyPassphraseInput() {
    return this._privateKeyPassphrase;
  }

  // username - computed: false, optional: true, required: false
  private _username?: string; 
  public get username() {
    return this.getStringAttribute('username');
  }
  public set username(value: string) {
    this._username = value;
  }
  public resetUsername() {
    this._username = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameInput() {
    return this._username;
  }
}
export interface GoogleChronicleFeedDetailsSftpSettings {
  /**
  * Possible values:
  * SOURCE_DELETION_NEVER
  * SOURCE_DELETION_ON_SUCCESS
  * SOURCE_DELETION_ON_SUCCESS_FILES_ONLY
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_deletion_option GoogleChronicleFeed#source_deletion_option}
  */
  readonly sourceDeletionOption?: string;
  /**
  * Possible values:
  * FILES
  * FOLDERS
  * FOLDERS_RECURSIVE
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#source_type GoogleChronicleFeed#source_type}
  */
  readonly sourceType?: string;
  /**
  * SFTP URI.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#uri GoogleChronicleFeed#uri}
  */
  readonly uri?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsSftpSettingsAuthentication;
}

export function googleChronicleFeedDetailsSftpSettingsToTerraform(struct?: GoogleChronicleFeedDetailsSftpSettingsOutputReference | GoogleChronicleFeedDetailsSftpSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    source_deletion_option: cdktn.stringToTerraform(struct!.sourceDeletionOption),
    source_type: cdktn.stringToTerraform(struct!.sourceType),
    uri: cdktn.stringToTerraform(struct!.uri),
    authentication: googleChronicleFeedDetailsSftpSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsSftpSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsSftpSettingsOutputReference | GoogleChronicleFeedDetailsSftpSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    source_deletion_option: {
      value: cdktn.stringToHclTerraform(struct!.sourceDeletionOption),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_type: {
      value: cdktn.stringToHclTerraform(struct!.sourceType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    uri: {
      value: cdktn.stringToHclTerraform(struct!.uri),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsSftpSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsSftpSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsSftpSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsSftpSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._sourceDeletionOption !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceDeletionOption = this._sourceDeletionOption;
    }
    if (this._sourceType !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceType = this._sourceType;
    }
    if (this._uri !== undefined) {
      hasAnyValues = true;
      internalValueResult.uri = this._uri;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsSftpSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._sourceDeletionOption = undefined;
      this._sourceType = undefined;
      this._uri = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._sourceDeletionOption = value.sourceDeletionOption;
      this._sourceType = value.sourceType;
      this._uri = value.uri;
      this._authentication.internalValue = value.authentication;
    }
  }

  // source_deletion_option - computed: false, optional: true, required: false
  private _sourceDeletionOption?: string; 
  public get sourceDeletionOption() {
    return this.getStringAttribute('source_deletion_option');
  }
  public set sourceDeletionOption(value: string) {
    this._sourceDeletionOption = value;
  }
  public resetSourceDeletionOption() {
    this._sourceDeletionOption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceDeletionOptionInput() {
    return this._sourceDeletionOption;
  }

  // source_type - computed: false, optional: true, required: false
  private _sourceType?: string; 
  public get sourceType() {
    return this.getStringAttribute('source_type');
  }
  public set sourceType(value: string) {
    this._sourceType = value;
  }
  public resetSourceType() {
    this._sourceType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceTypeInput() {
    return this._sourceType;
  }

  // uri - computed: false, optional: true, required: false
  private _uri?: string; 
  public get uri() {
    return this.getStringAttribute('uri');
  }
  public set uri(value: string) {
    this._uri = value;
  }
  public resetUri() {
    this._uri = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get uriInput() {
    return this._uri;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsSftpSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsSftpSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsSymantecEventExportSettingsAuthentication {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Refresh token.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#refresh_token GoogleChronicleFeed#refresh_token}
  */
  readonly refreshToken?: string;
  /**
  * Token endpoint to get the OAuth token from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#token_endpoint GoogleChronicleFeed#token_endpoint}
  */
  readonly tokenEndpoint?: string;
}

export function googleChronicleFeedDetailsSymantecEventExportSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsSymantecEventExportSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsSymantecEventExportSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    refresh_token: cdktn.stringToTerraform(struct!.refreshToken),
    token_endpoint: cdktn.stringToTerraform(struct!.tokenEndpoint),
  }
}


export function googleChronicleFeedDetailsSymantecEventExportSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsSymantecEventExportSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsSymantecEventExportSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    refresh_token: {
      value: cdktn.stringToHclTerraform(struct!.refreshToken),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.tokenEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsSymantecEventExportSettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsSymantecEventExportSettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._refreshToken !== undefined) {
      hasAnyValues = true;
      internalValueResult.refreshToken = this._refreshToken;
    }
    if (this._tokenEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenEndpoint = this._tokenEndpoint;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsSymantecEventExportSettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._clientId = undefined;
      this._clientSecret = undefined;
      this._refreshToken = undefined;
      this._tokenEndpoint = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._clientId = value.clientId;
      this._clientSecret = value.clientSecret;
      this._refreshToken = value.refreshToken;
      this._tokenEndpoint = value.tokenEndpoint;
    }
  }

  // client_id - computed: false, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: false, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // refresh_token - computed: false, optional: true, required: false
  private _refreshToken?: string; 
  public get refreshToken() {
    return this.getStringAttribute('refresh_token');
  }
  public set refreshToken(value: string) {
    this._refreshToken = value;
  }
  public resetRefreshToken() {
    this._refreshToken = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get refreshTokenInput() {
    return this._refreshToken;
  }

  // token_endpoint - computed: false, optional: true, required: false
  private _tokenEndpoint?: string; 
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
  public set tokenEndpoint(value: string) {
    this._tokenEndpoint = value;
  }
  public resetTokenEndpoint() {
    this._tokenEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenEndpointInput() {
    return this._tokenEndpoint;
  }
}
export interface GoogleChronicleFeedDetailsSymantecEventExportSettings {
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsSymantecEventExportSettingsAuthentication;
}

export function googleChronicleFeedDetailsSymantecEventExportSettingsToTerraform(struct?: GoogleChronicleFeedDetailsSymantecEventExportSettingsOutputReference | GoogleChronicleFeedDetailsSymantecEventExportSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    authentication: googleChronicleFeedDetailsSymantecEventExportSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsSymantecEventExportSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsSymantecEventExportSettingsOutputReference | GoogleChronicleFeedDetailsSymantecEventExportSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    authentication: {
      value: googleChronicleFeedDetailsSymantecEventExportSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsSymantecEventExportSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsSymantecEventExportSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsSymantecEventExportSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsSymantecEventExportSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._authentication.internalValue = value.authentication;
    }
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsSymantecEventExportSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsSymantecEventExportSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsThinkstCanarySettingsAuthenticationHeaderKeyValues {
  /**
  * Key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#key GoogleChronicleFeed#key}
  */
  readonly key?: string;
  /**
  * Value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#value GoogleChronicleFeed#value}
  */
  readonly value?: string;
}

export function googleChronicleFeedDetailsThinkstCanarySettingsAuthenticationHeaderKeyValuesToTerraform(struct?: GoogleChronicleFeedDetailsThinkstCanarySettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToTerraform(struct);
}

export function googleChronicleFeedDetailsThinkstCanarySettingsAuthenticationHeaderKeyValuesToHclTerraform(struct?: GoogleChronicleFeedDetailsThinkstCanarySettingsAuthenticationHeaderKeyValues | cdktn.IResolvable): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationHeaderKeyValuesToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsThinkstCanarySettingsAuthentication {
  /**
  * header_key_values block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#header_key_values GoogleChronicleFeed#header_key_values}
  */
  readonly headerKeyValues?: GoogleChronicleFeedDetailsThinkstCanarySettingsAuthenticationHeaderKeyValues[] | cdktn.IResolvable;
}

export function googleChronicleFeedDetailsThinkstCanarySettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsThinkstCanarySettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsThinkstCanarySettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsThinkstCanarySettingsAuthentication): any {
  return googleChronicleFeedDetailsOktaSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsThinkstCanarySettings {
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsThinkstCanarySettingsAuthentication;
}

export function googleChronicleFeedDetailsThinkstCanarySettingsToTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsOutputReference | GoogleChronicleFeedDetailsThinkstCanarySettings): any {
  return googleChronicleFeedDetailsOktaSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsThinkstCanarySettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsOktaSettingsOutputReference | GoogleChronicleFeedDetailsThinkstCanarySettings): any {
  return googleChronicleFeedDetailsOktaSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsThreatConnectIocSettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsThreatConnectIocSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsThreatConnectIocSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsThreatConnectIocSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsThreatConnectIocSettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsThreatConnectIocSettings {
  /**
  * API Hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * Owners.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#owners GoogleChronicleFeed#owners}
  */
  readonly owners?: string[];
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsThreatConnectIocSettingsAuthentication;
}

export function googleChronicleFeedDetailsThreatConnectIocSettingsToTerraform(struct?: GoogleChronicleFeedDetailsThreatConnectIocSettingsOutputReference | GoogleChronicleFeedDetailsThreatConnectIocSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    hostname: cdktn.stringToTerraform(struct!.hostname),
    owners: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.owners),
    authentication: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsThreatConnectIocSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsThreatConnectIocSettingsOutputReference | GoogleChronicleFeedDetailsThreatConnectIocSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    owners: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.owners),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    authentication: {
      value: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsThreatConnectIocSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsThreatConnectIocSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._owners !== undefined) {
      hasAnyValues = true;
      internalValueResult.owners = this._owners;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsThreatConnectIocSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._hostname = undefined;
      this._owners = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._hostname = value.hostname;
      this._owners = value.owners;
      this._authentication.internalValue = value.authentication;
    }
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // owners - computed: false, optional: true, required: false
  private _owners?: string[]; 
  public get owners() {
    return this.getListAttribute('owners');
  }
  public set owners(value: string[]) {
    this._owners = value;
  }
  public resetOwners() {
    this._owners = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ownersInput() {
    return this._owners;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsThreatConnectIocSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsThreatConnectIocSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsThreatConnectIocV3SettingsAuthentication {
  /**
  * Secret of the account identified by user_name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Username of an identity used for authentication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsThreatConnectIocV3SettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsThreatConnectIocV3SettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsThreatConnectIocV3SettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsThreatConnectIocV3SettingsAuthentication): any {
  return googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsThreatConnectIocV3Settings {
  /**
  * Fields
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#fields GoogleChronicleFeed#fields}
  */
  readonly fields?: string[];
  /**
  * hostname.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#hostname GoogleChronicleFeed#hostname}
  */
  readonly hostname?: string;
  /**
  * Owners.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#owners GoogleChronicleFeed#owners}
  */
  readonly owners?: string[];
  /**
  * Schedule
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#schedule GoogleChronicleFeed#schedule}
  */
  readonly schedule?: number;
  /**
  * ThreatConnect Query Language filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#tql_query GoogleChronicleFeed#tql_query}
  */
  readonly tqlQuery?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsThreatConnectIocV3SettingsAuthentication;
}

export function googleChronicleFeedDetailsThreatConnectIocV3SettingsToTerraform(struct?: GoogleChronicleFeedDetailsThreatConnectIocV3SettingsOutputReference | GoogleChronicleFeedDetailsThreatConnectIocV3Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    fields: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.fields),
    hostname: cdktn.stringToTerraform(struct!.hostname),
    owners: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.owners),
    schedule: cdktn.numberToTerraform(struct!.schedule),
    tql_query: cdktn.stringToTerraform(struct!.tqlQuery),
    authentication: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsThreatConnectIocV3SettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsThreatConnectIocV3SettingsOutputReference | GoogleChronicleFeedDetailsThreatConnectIocV3Settings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    fields: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.fields),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    owners: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.owners),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    schedule: {
      value: cdktn.numberToHclTerraform(struct!.schedule),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    tql_query: {
      value: cdktn.stringToHclTerraform(struct!.tqlQuery),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsAwsIamSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsThreatConnectIocV3SettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsThreatConnectIocV3Settings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._fields !== undefined) {
      hasAnyValues = true;
      internalValueResult.fields = this._fields;
    }
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._owners !== undefined) {
      hasAnyValues = true;
      internalValueResult.owners = this._owners;
    }
    if (this._schedule !== undefined) {
      hasAnyValues = true;
      internalValueResult.schedule = this._schedule;
    }
    if (this._tqlQuery !== undefined) {
      hasAnyValues = true;
      internalValueResult.tqlQuery = this._tqlQuery;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsThreatConnectIocV3Settings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._fields = undefined;
      this._hostname = undefined;
      this._owners = undefined;
      this._schedule = undefined;
      this._tqlQuery = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._fields = value.fields;
      this._hostname = value.hostname;
      this._owners = value.owners;
      this._schedule = value.schedule;
      this._tqlQuery = value.tqlQuery;
      this._authentication.internalValue = value.authentication;
    }
  }

  // fields - computed: false, optional: true, required: false
  private _fields?: string[]; 
  public get fields() {
    return this.getListAttribute('fields');
  }
  public set fields(value: string[]) {
    this._fields = value;
  }
  public resetFields() {
    this._fields = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fieldsInput() {
    return this._fields;
  }

  // hostname - computed: false, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // owners - computed: false, optional: true, required: false
  private _owners?: string[]; 
  public get owners() {
    return this.getListAttribute('owners');
  }
  public set owners(value: string[]) {
    this._owners = value;
  }
  public resetOwners() {
    this._owners = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ownersInput() {
    return this._owners;
  }

  // schedule - computed: false, optional: true, required: false
  private _schedule?: number; 
  public get schedule() {
    return this.getNumberAttribute('schedule');
  }
  public set schedule(value: number) {
    this._schedule = value;
  }
  public resetSchedule() {
    this._schedule = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scheduleInput() {
    return this._schedule;
  }

  // tql_query - computed: false, optional: true, required: false
  private _tqlQuery?: string; 
  public get tqlQuery() {
    return this.getStringAttribute('tql_query');
  }
  public set tqlQuery(value: string) {
    this._tqlQuery = value;
  }
  public resetTqlQuery() {
    this._tqlQuery = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tqlQueryInput() {
    return this._tqlQuery;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsAwsIamSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsThreatConnectIocV3SettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsThreatConnectIocV3SettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMsso {
  /**
  * The login api endpoint url.
  * This must be a valid URL with an http or https scheme. It has no default.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#api_endpoint GoogleChronicleFeed#api_endpoint}
  */
  readonly apiEndpoint?: string;
  /**
  * Password of the account identified by username.
  * There are no restrictions on the format of the password. It has no default,
  * specifically enforced min / max length or character set. The password
  * will have been provided by an MSSO administrator and it is assumed that
  * they have provided a password that is internally consistent with MSSO
  * authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#password GoogleChronicleFeed#password}
  */
  readonly password?: string;
  /**
  * Username for MSSO authentication.
  * There are no restrictions on the format of the username. It has no default,
  * specifically enforced min / max length or character set. The username
  * will have been provided by an MSSO administrator and it is assumed that
  * they have provided a username that is internally consistent with MSSO
  * authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#username GoogleChronicleFeed#username}
  */
  readonly username?: string;
}

export function googleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMssoToTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMssoOutputReference | GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMsso): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    api_endpoint: cdktn.stringToTerraform(struct!.apiEndpoint),
    password: cdktn.stringToTerraform(struct!.password),
    username: cdktn.stringToTerraform(struct!.username),
  }
}


export function googleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMssoToHclTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMssoOutputReference | GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMsso): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    api_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.apiEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    password: {
      value: cdktn.stringToHclTerraform(struct!.password),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    username: {
      value: cdktn.stringToHclTerraform(struct!.username),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMssoOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMsso | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apiEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiEndpoint = this._apiEndpoint;
    }
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._username !== undefined) {
      hasAnyValues = true;
      internalValueResult.username = this._username;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMsso | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._apiEndpoint = undefined;
      this._password = undefined;
      this._username = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._apiEndpoint = value.apiEndpoint;
      this._password = value.password;
      this._username = value.username;
    }
  }

  // api_endpoint - computed: false, optional: true, required: false
  private _apiEndpoint?: string; 
  public get apiEndpoint() {
    return this.getStringAttribute('api_endpoint');
  }
  public set apiEndpoint(value: string) {
    this._apiEndpoint = value;
  }
  public resetApiEndpoint() {
    this._apiEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiEndpointInput() {
    return this._apiEndpoint;
  }

  // password - computed: false, optional: true, required: false
  private _password?: string; 
  public get password() {
    return this.getStringAttribute('password');
  }
  public set password(value: string) {
    this._password = value;
  }
  public resetPassword() {
    this._password = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordInput() {
    return this._password;
  }

  // username - computed: false, optional: true, required: false
  private _username?: string; 
  public get username() {
    return this.getStringAttribute('username');
  }
  public set username(value: string) {
    this._username = value;
  }
  public resetUsername() {
    this._username = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameInput() {
    return this._username;
  }
}
export interface GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIam {
  /**
  * Client ID generated in Trellix IAM.
  * This is a unique identifier for the user that is generated in Trellix IAM.
  * It has no default, specifically enforced min / max length or character set.
  * It is assumed that the Client ID generated in Trellix IAM is internally
  * consistent with Trellix IAM authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Secret associated with the Client ID.
  * This is the secret generated in Trellix IAM for the Client ID. It has no
  * default, specifically enforced min / max length or character set. It is
  * assumed that the secret generated in Trellix IAM is internally
  * consistent with Trellix IAM authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * OAUTH 2 scope to request for the authentication token.
  * This is the OAUTH 2 scope to request for the authentication token. It has
  * no default, specifically enforced min / max length or character set. It is
  * assumed that the scope provided is internally consistent with Trellix IAM
  * authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#scope GoogleChronicleFeed#scope}
  */
  readonly scope?: string;
}

export function googleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIamToTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIamOutputReference | GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIam): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    scope: cdktn.stringToTerraform(struct!.scope),
  }
}


export function googleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIamToHclTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIamOutputReference | GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIam): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    scope: {
      value: cdktn.stringToHclTerraform(struct!.scope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIamOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIam | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIam | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._clientId = undefined;
      this._clientSecret = undefined;
      this._scope = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._clientId = value.clientId;
      this._clientSecret = value.clientSecret;
      this._scope = value.scope;
    }
  }

  // client_id - computed: false, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: false, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // scope - computed: false, optional: true, required: false
  private _scope?: string; 
  public get scope() {
    return this.getStringAttribute('scope');
  }
  public set scope(value: string) {
    this._scope = value;
  }
  public resetScope() {
    this._scope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
  }
}
export interface GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthentication {
  /**
  * msso block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#msso GoogleChronicleFeed#msso}
  */
  readonly msso?: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMsso;
  /**
  * trellix_iam block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#trellix_iam GoogleChronicleFeed#trellix_iam}
  */
  readonly trellixIam?: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIam;
}

export function googleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    msso: googleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMssoToTerraform(struct!.msso),
    trellix_iam: googleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIamToTerraform(struct!.trellixIam),
  }
}


export function googleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    msso: {
      value: googleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMssoToHclTerraform(struct!.msso),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMssoList",
    },
    trellix_iam: {
      value: googleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIamToHclTerraform(struct!.trellixIam),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIamList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._msso?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.msso = this._msso?.internalValue;
    }
    if (this._trellixIam?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.trellixIam = this._trellixIam?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._msso.internalValue = undefined;
      this._trellixIam.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._msso.internalValue = value.msso;
      this._trellixIam.internalValue = value.trellixIam;
    }
  }

  // msso - computed: false, optional: true, required: false
  private _msso = new GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMssoOutputReference(this, "msso");
  public get msso() {
    return this._msso;
  }
  public putMsso(value: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationMsso) {
    this._msso.internalValue = value;
  }
  public resetMsso() {
    this._msso.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mssoInput() {
    return this._msso.internalValue;
  }

  // trellix_iam - computed: false, optional: true, required: false
  private _trellixIam = new GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIamOutputReference(this, "trellix_iam");
  public get trellixIam() {
    return this._trellixIam;
  }
  public putTrellixIam(value: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationTrellixIam) {
    this._trellixIam.internalValue = value;
  }
  public resetTrellixIam() {
    this._trellixIam.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get trellixIamInput() {
    return this._trellixIam.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsTrellixHxAlertsSettings {
  /**
  * Trellix HX Device URL.
  * This must be a valid URL with an http or https scheme. It has no default.
  * Usually a device URL is in the form of either:
  * https://xxx.trellix.com/hx/id//
  * - or -
  * https://htapdeviceproxy.md.mandiant.net/dphb/hx//
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#endpoint GoogleChronicleFeed#endpoint}
  */
  readonly endpoint?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthentication;
}

export function googleChronicleFeedDetailsTrellixHxAlertsSettingsToTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsOutputReference | GoogleChronicleFeedDetailsTrellixHxAlertsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    endpoint: cdktn.stringToTerraform(struct!.endpoint),
    authentication: googleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsTrellixHxAlertsSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsOutputReference | GoogleChronicleFeedDetailsTrellixHxAlertsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    endpoint: {
      value: cdktn.stringToHclTerraform(struct!.endpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsTrellixHxAlertsSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsTrellixHxAlertsSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._endpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpoint = this._endpoint;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsTrellixHxAlertsSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._endpoint = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._endpoint = value.endpoint;
      this._authentication.internalValue = value.authentication;
    }
  }

  // endpoint - computed: false, optional: true, required: false
  private _endpoint?: string; 
  public get endpoint() {
    return this.getStringAttribute('endpoint');
  }
  public set endpoint(value: string) {
    this._endpoint = value;
  }
  public resetEndpoint() {
    this._endpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointInput() {
    return this._endpoint;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsTrellixHxAlertsSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationMsso {
  /**
  * The login api endpoint url.
  * This must be a valid URL with an http or https scheme. It has no default.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#api_endpoint GoogleChronicleFeed#api_endpoint}
  */
  readonly apiEndpoint: string;
  /**
  * Password of the account identified by username.
  * There are no restrictions on the format of the password. It has no default,
  * specifically enforced min / max length or character set. The password
  * will have been provided by an MSSO administrator and it is assumed that
  * they have provided a password that is internally consistent with MSSO
  * authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#password GoogleChronicleFeed#password}
  */
  readonly password: string;
  /**
  * Username for MSSO authentication.
  * There are no restrictions on the format of the username. It has no default,
  * specifically enforced min / max length or character set. The username
  * will have been provided by an MSSO administrator and it is assumed that
  * they have provided a username that is internally consistent with MSSO
  * authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#username GoogleChronicleFeed#username}
  */
  readonly username: string;
}

export function googleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationMssoToTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoOutputReference | GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationMsso): any {
  return googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoToTerraform(struct);
}

export function googleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationMssoToHclTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoOutputReference | GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationMsso): any {
  return googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationTrellixIam {
  /**
  * Client ID generated in Trellix IAM.
  * This is a unique identifier for the user that is generated in Trellix IAM.
  * It has no default, specifically enforced min / max length or character set.
  * It is assumed that the Client ID generated in Trellix IAM is internally
  * consistent with Trellix IAM authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId: string;
  /**
  * Secret associated with the Client ID.
  * This is the secret generated in Trellix IAM for the Client ID. It has no
  * default, specifically enforced min / max length or character set. It is
  * assumed that the secret generated in Trellix IAM is internally
  * consistent with Trellix IAM authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret: string;
  /**
  * OAUTH 2 scope to request for the authentication token.
  * This is the OAUTH 2 scope to request for the authentication token. It has
  * no default, specifically enforced min / max length or character set. It is
  * assumed that the scope provided is internally consistent with Trellix IAM
  * authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#scope GoogleChronicleFeed#scope}
  */
  readonly scope: string;
}

export function googleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationTrellixIamToTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamOutputReference | GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationTrellixIam): any {
  return googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamToTerraform(struct);
}

export function googleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationTrellixIamToHclTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamOutputReference | GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationTrellixIam): any {
  return googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthentication {
  /**
  * msso block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#msso GoogleChronicleFeed#msso}
  */
  readonly msso?: GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationMsso;
  /**
  * trellix_iam block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#trellix_iam GoogleChronicleFeed#trellix_iam}
  */
  readonly trellixIam?: GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationTrellixIam;
}

export function googleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthentication): any {
  return googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthentication): any {
  return googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettings {
  /**
  * Trellix HX Device URL.
  * This must be a valid URL with an http or https scheme. It has no default.
  * Usually a device URL is in the form of either:
  * https://xxx.trellix.com/hx/id//
  * - or -
  * https://htapdeviceproxy.md.mandiant.net/dphb/hx//
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#endpoint GoogleChronicleFeed#endpoint}
  */
  readonly endpoint: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettingsAuthentication;
}

export function googleChronicleFeedDetailsTrellixHxBulkAcqsSettingsToTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsOutputReference | GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettings): any {
  return googleChronicleFeedDetailsTrellixHxHostsSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsTrellixHxBulkAcqsSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsOutputReference | GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettings): any {
  return googleChronicleFeedDetailsTrellixHxHostsSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMsso {
  /**
  * The login api endpoint url.
  * This must be a valid URL with an http or https scheme. It has no default.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#api_endpoint GoogleChronicleFeed#api_endpoint}
  */
  readonly apiEndpoint: string;
  /**
  * Password of the account identified by username.
  * There are no restrictions on the format of the password. It has no default,
  * specifically enforced min / max length or character set. The password
  * will have been provided by an MSSO administrator and it is assumed that
  * they have provided a password that is internally consistent with MSSO
  * authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#password GoogleChronicleFeed#password}
  */
  readonly password: string;
  /**
  * Username for MSSO authentication.
  * There are no restrictions on the format of the username. It has no default,
  * specifically enforced min / max length or character set. The username
  * will have been provided by an MSSO administrator and it is assumed that
  * they have provided a username that is internally consistent with MSSO
  * authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#username GoogleChronicleFeed#username}
  */
  readonly username: string;
}

export function googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoToTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoOutputReference | GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMsso): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    api_endpoint: cdktn.stringToTerraform(struct!.apiEndpoint),
    password: cdktn.stringToTerraform(struct!.password),
    username: cdktn.stringToTerraform(struct!.username),
  }
}


export function googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoToHclTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoOutputReference | GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMsso): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    api_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.apiEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    password: {
      value: cdktn.stringToHclTerraform(struct!.password),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    username: {
      value: cdktn.stringToHclTerraform(struct!.username),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMsso | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apiEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiEndpoint = this._apiEndpoint;
    }
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._username !== undefined) {
      hasAnyValues = true;
      internalValueResult.username = this._username;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMsso | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._apiEndpoint = undefined;
      this._password = undefined;
      this._username = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._apiEndpoint = value.apiEndpoint;
      this._password = value.password;
      this._username = value.username;
    }
  }

  // api_endpoint - computed: false, optional: false, required: true
  private _apiEndpoint?: string; 
  public get apiEndpoint() {
    return this.getStringAttribute('api_endpoint');
  }
  public set apiEndpoint(value: string) {
    this._apiEndpoint = value;
  }
  // Temporarily expose input value. Use with caution.
  public get apiEndpointInput() {
    return this._apiEndpoint;
  }

  // password - computed: false, optional: false, required: true
  private _password?: string; 
  public get password() {
    return this.getStringAttribute('password');
  }
  public set password(value: string) {
    this._password = value;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordInput() {
    return this._password;
  }

  // username - computed: false, optional: false, required: true
  private _username?: string; 
  public get username() {
    return this.getStringAttribute('username');
  }
  public set username(value: string) {
    this._username = value;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameInput() {
    return this._username;
  }
}
export interface GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIam {
  /**
  * Client ID generated in Trellix IAM.
  * This is a unique identifier for the user that is generated in Trellix IAM.
  * It has no default, specifically enforced min / max length or character set.
  * It is assumed that the Client ID generated in Trellix IAM is internally
  * consistent with Trellix IAM authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId: string;
  /**
  * Secret associated with the Client ID.
  * This is the secret generated in Trellix IAM for the Client ID. It has no
  * default, specifically enforced min / max length or character set. It is
  * assumed that the secret generated in Trellix IAM is internally
  * consistent with Trellix IAM authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret: string;
  /**
  * OAUTH 2 scope to request for the authentication token.
  * This is the OAUTH 2 scope to request for the authentication token. It has
  * no default, specifically enforced min / max length or character set. It is
  * assumed that the scope provided is internally consistent with Trellix IAM
  * authentication requirements / validation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#scope GoogleChronicleFeed#scope}
  */
  readonly scope: string;
}

export function googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamToTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamOutputReference | GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIam): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    scope: cdktn.stringToTerraform(struct!.scope),
  }
}


export function googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamToHclTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamOutputReference | GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIam): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    scope: {
      value: cdktn.stringToHclTerraform(struct!.scope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIam | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIam | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._clientId = undefined;
      this._clientSecret = undefined;
      this._scope = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._clientId = value.clientId;
      this._clientSecret = value.clientSecret;
      this._scope = value.scope;
    }
  }

  // client_id - computed: false, optional: false, required: true
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: false, optional: false, required: true
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // scope - computed: false, optional: false, required: true
  private _scope?: string; 
  public get scope() {
    return this.getStringAttribute('scope');
  }
  public set scope(value: string) {
    this._scope = value;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
  }
}
export interface GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthentication {
  /**
  * msso block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#msso GoogleChronicleFeed#msso}
  */
  readonly msso?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMsso;
  /**
  * trellix_iam block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#trellix_iam GoogleChronicleFeed#trellix_iam}
  */
  readonly trellixIam?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIam;
}

export function googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    msso: googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoToTerraform(struct!.msso),
    trellix_iam: googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamToTerraform(struct!.trellixIam),
  }
}


export function googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    msso: {
      value: googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoToHclTerraform(struct!.msso),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoList",
    },
    trellix_iam: {
      value: googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamToHclTerraform(struct!.trellixIam),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._msso?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.msso = this._msso?.internalValue;
    }
    if (this._trellixIam?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.trellixIam = this._trellixIam?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._msso.internalValue = undefined;
      this._trellixIam.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._msso.internalValue = value.msso;
      this._trellixIam.internalValue = value.trellixIam;
    }
  }

  // msso - computed: false, optional: true, required: false
  private _msso = new GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMssoOutputReference(this, "msso");
  public get msso() {
    return this._msso;
  }
  public putMsso(value: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationMsso) {
    this._msso.internalValue = value;
  }
  public resetMsso() {
    this._msso.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mssoInput() {
    return this._msso.internalValue;
  }

  // trellix_iam - computed: false, optional: true, required: false
  private _trellixIam = new GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIamOutputReference(this, "trellix_iam");
  public get trellixIam() {
    return this._trellixIam;
  }
  public putTrellixIam(value: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationTrellixIam) {
    this._trellixIam.internalValue = value;
  }
  public resetTrellixIam() {
    this._trellixIam.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get trellixIamInput() {
    return this._trellixIam.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsTrellixHxHostsSettings {
  /**
  * Trellix HX Device URL.
  * This must be a valid URL with an http or https scheme. It has no default.
  * Usually a device URL is in the form of either:
  * https://xxx.trellix.com/hx/id//
  * - or -
  * https://htapdeviceproxy.md.mandiant.net/dphb/hx//
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#endpoint GoogleChronicleFeed#endpoint}
  */
  readonly endpoint: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthentication;
}

export function googleChronicleFeedDetailsTrellixHxHostsSettingsToTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsOutputReference | GoogleChronicleFeedDetailsTrellixHxHostsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    endpoint: cdktn.stringToTerraform(struct!.endpoint),
    authentication: googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsTrellixHxHostsSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsTrellixHxHostsSettingsOutputReference | GoogleChronicleFeedDetailsTrellixHxHostsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    endpoint: {
      value: cdktn.stringToHclTerraform(struct!.endpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsTrellixHxHostsSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsTrellixHxHostsSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._endpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpoint = this._endpoint;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsTrellixHxHostsSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._endpoint = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._endpoint = value.endpoint;
      this._authentication.internalValue = value.authentication;
    }
  }

  // endpoint - computed: false, optional: false, required: true
  private _endpoint?: string; 
  public get endpoint() {
    return this.getStringAttribute('endpoint');
  }
  public set endpoint(value: string) {
    this._endpoint = value;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointInput() {
    return this._endpoint;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsTrellixHxHostsSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsWebhookSettings {
}

export function googleChronicleFeedDetailsWebhookSettingsToTerraform(struct?: GoogleChronicleFeedDetailsWebhookSettingsOutputReference | GoogleChronicleFeedDetailsWebhookSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function googleChronicleFeedDetailsWebhookSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsWebhookSettingsOutputReference | GoogleChronicleFeedDetailsWebhookSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class GoogleChronicleFeedDetailsWebhookSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsWebhookSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsWebhookSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }
}
export interface GoogleChronicleFeedDetailsWorkdaySettingsAuthentication {
  /**
  * Client ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_id GoogleChronicleFeed#client_id}
  */
  readonly clientId?: string;
  /**
  * Client Secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#client_secret GoogleChronicleFeed#client_secret}
  */
  readonly clientSecret?: string;
  /**
  * Refresh Token.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#refresh_token GoogleChronicleFeed#refresh_token}
  */
  readonly refreshToken?: string;
  /**
  * The access token used to authenticate against Workday. This field is called
  * "secret" to maintain backwards compatibility. Workday was (only) configured
  * using username (which was unused) and secret (which is used as the access
  * token). Either this field or all of the other OAuth fields below must be
  * specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#secret GoogleChronicleFeed#secret}
  */
  readonly secret?: string;
  /**
  * Token endpoint to get the OAuth token from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#token_endpoint GoogleChronicleFeed#token_endpoint}
  */
  readonly tokenEndpoint?: string;
  /**
  * Username. This is unused: Workday feeds were originally configured using a
  * username and secret authentication method, but only the secret field was
  * used, and it was used to supply the OAuth access token.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#user GoogleChronicleFeed#user}
  */
  readonly user?: string;
}

export function googleChronicleFeedDetailsWorkdaySettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsWorkdaySettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkdaySettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_id: cdktn.stringToTerraform(struct!.clientId),
    client_secret: cdktn.stringToTerraform(struct!.clientSecret),
    refresh_token: cdktn.stringToTerraform(struct!.refreshToken),
    secret: cdktn.stringToTerraform(struct!.secret),
    token_endpoint: cdktn.stringToTerraform(struct!.tokenEndpoint),
    user: cdktn.stringToTerraform(struct!.user),
  }
}


export function googleChronicleFeedDetailsWorkdaySettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkdaySettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkdaySettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_id: {
      value: cdktn.stringToHclTerraform(struct!.clientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_secret: {
      value: cdktn.stringToHclTerraform(struct!.clientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    refresh_token: {
      value: cdktn.stringToHclTerraform(struct!.refreshToken),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret: {
      value: cdktn.stringToHclTerraform(struct!.secret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.tokenEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user: {
      value: cdktn.stringToHclTerraform(struct!.user),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsWorkdaySettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsWorkdaySettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientId = this._clientId;
    }
    if (this._clientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientSecret = this._clientSecret;
    }
    if (this._refreshToken !== undefined) {
      hasAnyValues = true;
      internalValueResult.refreshToken = this._refreshToken;
    }
    if (this._secret !== undefined) {
      hasAnyValues = true;
      internalValueResult.secret = this._secret;
    }
    if (this._tokenEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenEndpoint = this._tokenEndpoint;
    }
    if (this._user !== undefined) {
      hasAnyValues = true;
      internalValueResult.user = this._user;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsWorkdaySettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._clientId = undefined;
      this._clientSecret = undefined;
      this._refreshToken = undefined;
      this._secret = undefined;
      this._tokenEndpoint = undefined;
      this._user = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._clientId = value.clientId;
      this._clientSecret = value.clientSecret;
      this._refreshToken = value.refreshToken;
      this._secret = value.secret;
      this._tokenEndpoint = value.tokenEndpoint;
      this._user = value.user;
    }
  }

  // client_id - computed: false, optional: true, required: false
  private _clientId?: string; 
  public get clientId() {
    return this.getStringAttribute('client_id');
  }
  public set clientId(value: string) {
    this._clientId = value;
  }
  public resetClientId() {
    this._clientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientIdInput() {
    return this._clientId;
  }

  // client_secret - computed: false, optional: true, required: false
  private _clientSecret?: string; 
  public get clientSecret() {
    return this.getStringAttribute('client_secret');
  }
  public set clientSecret(value: string) {
    this._clientSecret = value;
  }
  public resetClientSecret() {
    this._clientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientSecretInput() {
    return this._clientSecret;
  }

  // refresh_token - computed: false, optional: true, required: false
  private _refreshToken?: string; 
  public get refreshToken() {
    return this.getStringAttribute('refresh_token');
  }
  public set refreshToken(value: string) {
    this._refreshToken = value;
  }
  public resetRefreshToken() {
    this._refreshToken = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get refreshTokenInput() {
    return this._refreshToken;
  }

  // secret - computed: false, optional: true, required: false
  private _secret?: string; 
  public get secret() {
    return this.getStringAttribute('secret');
  }
  public set secret(value: string) {
    this._secret = value;
  }
  public resetSecret() {
    this._secret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretInput() {
    return this._secret;
  }

  // token_endpoint - computed: false, optional: true, required: false
  private _tokenEndpoint?: string; 
  public get tokenEndpoint() {
    return this.getStringAttribute('token_endpoint');
  }
  public set tokenEndpoint(value: string) {
    this._tokenEndpoint = value;
  }
  public resetTokenEndpoint() {
    this._tokenEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenEndpointInput() {
    return this._tokenEndpoint;
  }

  // user - computed: false, optional: true, required: false
  private _user?: string; 
  public get user() {
    return this.getStringAttribute('user');
  }
  public set user(value: string) {
    this._user = value;
  }
  public resetUser() {
    this._user = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userInput() {
    return this._user;
  }
}
