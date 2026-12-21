/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { GoogleChronicleFeedDetailsWorkdaySettingsAuthentication,
googleChronicleFeedDetailsWorkdaySettingsAuthenticationToTerraform,
googleChronicleFeedDetailsWorkdaySettingsAuthenticationToHclTerraform,
GoogleChronicleFeedDetailsWorkdaySettingsAuthenticationOutputReference,
GoogleChronicleFeedDetailsAmazonKinesisFirehoseSettings,
googleChronicleFeedDetailsWebhookSettingsToTerraform,
googleChronicleFeedDetailsWebhookSettingsToHclTerraform,
GoogleChronicleFeedDetailsWebhookSettingsOutputReference,
GoogleChronicleFeedDetailsAmazonS3Settings,
googleChronicleFeedDetailsAmazonS3SettingsToTerraform,
googleChronicleFeedDetailsAmazonS3SettingsToHclTerraform,
GoogleChronicleFeedDetailsAmazonS3SettingsOutputReference,
GoogleChronicleFeedDetailsAmazonS3V2Settings,
googleChronicleFeedDetailsAmazonS3V2SettingsToTerraform,
googleChronicleFeedDetailsAmazonS3V2SettingsToHclTerraform,
GoogleChronicleFeedDetailsAmazonS3V2SettingsOutputReference,
GoogleChronicleFeedDetailsAmazonSqsSettings,
googleChronicleFeedDetailsAmazonSqsSettingsToTerraform,
googleChronicleFeedDetailsAmazonSqsSettingsToHclTerraform,
GoogleChronicleFeedDetailsAmazonSqsSettingsOutputReference,
GoogleChronicleFeedDetailsAmazonSqsV2Settings,
googleChronicleFeedDetailsAmazonSqsV2SettingsToTerraform,
googleChronicleFeedDetailsAmazonSqsV2SettingsToHclTerraform,
GoogleChronicleFeedDetailsAmazonSqsV2SettingsOutputReference,
GoogleChronicleFeedDetailsAnomaliSettings,
googleChronicleFeedDetailsAnomaliSettingsToTerraform,
googleChronicleFeedDetailsAnomaliSettingsToHclTerraform,
GoogleChronicleFeedDetailsAnomaliSettingsOutputReference,
GoogleChronicleFeedDetailsAwsEc2HostsSettings,
GoogleChronicleFeedDetailsAwsEc2InstancesSettings,
GoogleChronicleFeedDetailsAwsEc2VpcsSettings,
GoogleChronicleFeedDetailsAwsIamSettings,
googleChronicleFeedDetailsAwsIamSettingsToTerraform,
googleChronicleFeedDetailsAwsIamSettingsToHclTerraform,
GoogleChronicleFeedDetailsAwsIamSettingsOutputReference,
GoogleChronicleFeedDetailsAzureAdAuditSettings,
googleChronicleFeedDetailsAzureAdSettingsToTerraform,
googleChronicleFeedDetailsAzureAdSettingsToHclTerraform,
GoogleChronicleFeedDetailsAzureAdSettingsOutputReference,
GoogleChronicleFeedDetailsAzureAdContextSettings,
googleChronicleFeedDetailsAzureAdContextSettingsToTerraform,
googleChronicleFeedDetailsAzureAdContextSettingsToHclTerraform,
GoogleChronicleFeedDetailsAzureAdContextSettingsOutputReference,
GoogleChronicleFeedDetailsAzureAdSettings,
GoogleChronicleFeedDetailsAzureBlobStoreSettings,
googleChronicleFeedDetailsAzureBlobStoreSettingsToTerraform,
googleChronicleFeedDetailsAzureBlobStoreSettingsToHclTerraform,
GoogleChronicleFeedDetailsAzureBlobStoreSettingsOutputReference,
GoogleChronicleFeedDetailsAzureBlobStoreV2Settings,
googleChronicleFeedDetailsAzureBlobStoreV2SettingsToTerraform,
googleChronicleFeedDetailsAzureBlobStoreV2SettingsToHclTerraform,
GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsOutputReference,
GoogleChronicleFeedDetailsAzureEventHubSettings,
googleChronicleFeedDetailsAzureEventHubSettingsToTerraform,
googleChronicleFeedDetailsAzureEventHubSettingsToHclTerraform,
GoogleChronicleFeedDetailsAzureEventHubSettingsOutputReference,
GoogleChronicleFeedDetailsAzureMdmIntuneSettings,
GoogleChronicleFeedDetailsCloudPassageSettings,
googleChronicleFeedDetailsCloudPassageSettingsToTerraform,
googleChronicleFeedDetailsCloudPassageSettingsToHclTerraform,
GoogleChronicleFeedDetailsCloudPassageSettingsOutputReference,
GoogleChronicleFeedDetailsCortexXdrSettings,
googleChronicleFeedDetailsCortexXdrSettingsToTerraform,
googleChronicleFeedDetailsCortexXdrSettingsToHclTerraform,
GoogleChronicleFeedDetailsCortexXdrSettingsOutputReference,
GoogleChronicleFeedDetailsCrowdstrikeAlertsSettings,
googleChronicleFeedDetailsCrowdstrikeAlertsSettingsToTerraform,
googleChronicleFeedDetailsCrowdstrikeAlertsSettingsToHclTerraform,
GoogleChronicleFeedDetailsCrowdstrikeAlertsSettingsOutputReference,
GoogleChronicleFeedDetailsCrowdstrikeDetectsSettings,
googleChronicleFeedDetailsCrowdstrikeDetectsSettingsToTerraform,
googleChronicleFeedDetailsCrowdstrikeDetectsSettingsToHclTerraform,
GoogleChronicleFeedDetailsCrowdstrikeDetectsSettingsOutputReference,
GoogleChronicleFeedDetailsDummyLogTypeSettings,
googleChronicleFeedDetailsDummyLogTypeSettingsToTerraform,
googleChronicleFeedDetailsDummyLogTypeSettingsToHclTerraform,
GoogleChronicleFeedDetailsDummyLogTypeSettingsOutputReference,
GoogleChronicleFeedDetailsDuoAuthSettings,
googleChronicleFeedDetailsDuoAuthSettingsToTerraform,
googleChronicleFeedDetailsDuoAuthSettingsToHclTerraform,
GoogleChronicleFeedDetailsDuoAuthSettingsOutputReference,
GoogleChronicleFeedDetailsDuoUserContextSettings,
GoogleChronicleFeedDetailsFoxItStixSettings,
googleChronicleFeedDetailsFoxItStixSettingsToTerraform,
googleChronicleFeedDetailsFoxItStixSettingsToHclTerraform,
GoogleChronicleFeedDetailsFoxItStixSettingsOutputReference,
GoogleChronicleFeedDetailsGcsSettings,
googleChronicleFeedDetailsGcsSettingsToTerraform,
googleChronicleFeedDetailsGcsSettingsToHclTerraform,
GoogleChronicleFeedDetailsGcsSettingsOutputReference,
GoogleChronicleFeedDetailsGcsV2Settings,
googleChronicleFeedDetailsGcsV2SettingsToTerraform,
googleChronicleFeedDetailsGcsV2SettingsToHclTerraform,
GoogleChronicleFeedDetailsGcsV2SettingsOutputReference,
GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettings,
googleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsToTerraform,
googleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsToHclTerraform,
GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsOutputReference,
GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettings,
googleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsToTerraform,
googleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsToHclTerraform,
GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsOutputReference,
GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettings,
googleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettingsToTerraform,
googleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettingsToHclTerraform,
GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettingsOutputReference,
GoogleChronicleFeedDetailsHttpSettings,
googleChronicleFeedDetailsHttpSettingsToTerraform,
googleChronicleFeedDetailsHttpSettingsToHclTerraform,
GoogleChronicleFeedDetailsHttpSettingsOutputReference,
GoogleChronicleFeedDetailsHttpsPushAmazonKinesisFirehoseSettings,
googleChronicleFeedDetailsHttpsPushWebhookSettingsToTerraform,
googleChronicleFeedDetailsHttpsPushWebhookSettingsToHclTerraform,
GoogleChronicleFeedDetailsHttpsPushWebhookSettingsOutputReference,
GoogleChronicleFeedDetailsHttpsPushGoogleCloudPubsubSettings,
GoogleChronicleFeedDetailsHttpsPushWebhookSettings,
GoogleChronicleFeedDetailsImpervaWafSettings,
googleChronicleFeedDetailsImpervaWafSettingsToTerraform,
googleChronicleFeedDetailsImpervaWafSettingsToHclTerraform,
GoogleChronicleFeedDetailsImpervaWafSettingsOutputReference,
GoogleChronicleFeedDetailsMandiantIocSettings,
googleChronicleFeedDetailsMandiantIocSettingsToTerraform,
googleChronicleFeedDetailsMandiantIocSettingsToHclTerraform,
GoogleChronicleFeedDetailsMandiantIocSettingsOutputReference,
GoogleChronicleFeedDetailsMicrosoftGraphAlertSettings,
GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettings,
googleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsToTerraform,
googleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsToHclTerraform,
GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsOutputReference,
GoogleChronicleFeedDetailsMimecastMailSettings,
googleChronicleFeedDetailsOktaSettingsToTerraform,
googleChronicleFeedDetailsOktaSettingsToHclTerraform,
GoogleChronicleFeedDetailsOktaSettingsOutputReference,
GoogleChronicleFeedDetailsMimecastMailV2Settings,
googleChronicleFeedDetailsMimecastMailV2SettingsToTerraform,
googleChronicleFeedDetailsMimecastMailV2SettingsToHclTerraform,
GoogleChronicleFeedDetailsMimecastMailV2SettingsOutputReference,
GoogleChronicleFeedDetailsNetskopeAlertSettings,
googleChronicleFeedDetailsNetskopeAlertSettingsToTerraform,
googleChronicleFeedDetailsNetskopeAlertSettingsToHclTerraform,
GoogleChronicleFeedDetailsNetskopeAlertSettingsOutputReference,
GoogleChronicleFeedDetailsNetskopeAlertV2Settings,
googleChronicleFeedDetailsNetskopeAlertV2SettingsToTerraform,
googleChronicleFeedDetailsNetskopeAlertV2SettingsToHclTerraform,
GoogleChronicleFeedDetailsNetskopeAlertV2SettingsOutputReference,
GoogleChronicleFeedDetailsOffice365Settings,
googleChronicleFeedDetailsOffice365SettingsToTerraform,
googleChronicleFeedDetailsOffice365SettingsToHclTerraform,
GoogleChronicleFeedDetailsOffice365SettingsOutputReference,
GoogleChronicleFeedDetailsOktaSettings,
GoogleChronicleFeedDetailsOktaUserContextSettings,
googleChronicleFeedDetailsOktaUserContextSettingsToTerraform,
googleChronicleFeedDetailsOktaUserContextSettingsToHclTerraform,
GoogleChronicleFeedDetailsOktaUserContextSettingsOutputReference,
GoogleChronicleFeedDetailsPanIocSettings,
googleChronicleFeedDetailsPanIocSettingsToTerraform,
googleChronicleFeedDetailsPanIocSettingsToHclTerraform,
GoogleChronicleFeedDetailsPanIocSettingsOutputReference,
GoogleChronicleFeedDetailsPanPrismaCloudSettings,
googleChronicleFeedDetailsPanPrismaCloudSettingsToTerraform,
googleChronicleFeedDetailsPanPrismaCloudSettingsToHclTerraform,
GoogleChronicleFeedDetailsPanPrismaCloudSettingsOutputReference,
GoogleChronicleFeedDetailsProofpointMailSettings,
GoogleChronicleFeedDetailsProofpointOnDemandSettings,
googleChronicleFeedDetailsProofpointOnDemandSettingsToTerraform,
googleChronicleFeedDetailsProofpointOnDemandSettingsToHclTerraform,
GoogleChronicleFeedDetailsProofpointOnDemandSettingsOutputReference,
GoogleChronicleFeedDetailsPubsubSettings,
googleChronicleFeedDetailsPubsubSettingsToTerraform,
googleChronicleFeedDetailsPubsubSettingsToHclTerraform,
GoogleChronicleFeedDetailsPubsubSettingsOutputReference,
GoogleChronicleFeedDetailsQualysScanSettings,
googleChronicleFeedDetailsQualysScanSettingsToTerraform,
googleChronicleFeedDetailsQualysScanSettingsToHclTerraform,
GoogleChronicleFeedDetailsQualysScanSettingsOutputReference,
GoogleChronicleFeedDetailsQualysVmSettings,
GoogleChronicleFeedDetailsRapid7InsightSettings,
GoogleChronicleFeedDetailsRecordedFutureIocSettings,
GoogleChronicleFeedDetailsRhIsacIocSettings,
googleChronicleFeedDetailsRhIsacIocSettingsToTerraform,
googleChronicleFeedDetailsRhIsacIocSettingsToHclTerraform,
GoogleChronicleFeedDetailsRhIsacIocSettingsOutputReference,
GoogleChronicleFeedDetailsSalesforceSettings,
googleChronicleFeedDetailsSalesforceSettingsToTerraform,
googleChronicleFeedDetailsSalesforceSettingsToHclTerraform,
GoogleChronicleFeedDetailsSalesforceSettingsOutputReference,
GoogleChronicleFeedDetailsSentineloneAlertSettings,
googleChronicleFeedDetailsSentineloneAlertSettingsToTerraform,
googleChronicleFeedDetailsSentineloneAlertSettingsToHclTerraform,
GoogleChronicleFeedDetailsSentineloneAlertSettingsOutputReference,
GoogleChronicleFeedDetailsServiceNowCmdbSettings,
googleChronicleFeedDetailsServiceNowCmdbSettingsToTerraform,
googleChronicleFeedDetailsServiceNowCmdbSettingsToHclTerraform,
GoogleChronicleFeedDetailsServiceNowCmdbSettingsOutputReference,
GoogleChronicleFeedDetailsSftpSettings,
googleChronicleFeedDetailsSftpSettingsToTerraform,
googleChronicleFeedDetailsSftpSettingsToHclTerraform,
GoogleChronicleFeedDetailsSftpSettingsOutputReference,
GoogleChronicleFeedDetailsSymantecEventExportSettings,
googleChronicleFeedDetailsSymantecEventExportSettingsToTerraform,
googleChronicleFeedDetailsSymantecEventExportSettingsToHclTerraform,
GoogleChronicleFeedDetailsSymantecEventExportSettingsOutputReference,
GoogleChronicleFeedDetailsThinkstCanarySettings,
GoogleChronicleFeedDetailsThreatConnectIocSettings,
googleChronicleFeedDetailsThreatConnectIocSettingsToTerraform,
googleChronicleFeedDetailsThreatConnectIocSettingsToHclTerraform,
GoogleChronicleFeedDetailsThreatConnectIocSettingsOutputReference,
GoogleChronicleFeedDetailsThreatConnectIocV3Settings,
googleChronicleFeedDetailsThreatConnectIocV3SettingsToTerraform,
googleChronicleFeedDetailsThreatConnectIocV3SettingsToHclTerraform,
GoogleChronicleFeedDetailsThreatConnectIocV3SettingsOutputReference,
GoogleChronicleFeedDetailsTrellixHxAlertsSettings,
googleChronicleFeedDetailsTrellixHxAlertsSettingsToTerraform,
googleChronicleFeedDetailsTrellixHxAlertsSettingsToHclTerraform,
GoogleChronicleFeedDetailsTrellixHxAlertsSettingsOutputReference,
GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettings,
googleChronicleFeedDetailsTrellixHxHostsSettingsToTerraform,
googleChronicleFeedDetailsTrellixHxHostsSettingsToHclTerraform,
GoogleChronicleFeedDetailsTrellixHxHostsSettingsOutputReference,
GoogleChronicleFeedDetailsTrellixHxHostsSettings,
GoogleChronicleFeedDetailsWebhookSettings } from './structs0';
export interface GoogleChronicleFeedDetailsWorkdaySettings {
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
  readonly authentication?: GoogleChronicleFeedDetailsWorkdaySettingsAuthentication;
}

export function googleChronicleFeedDetailsWorkdaySettingsToTerraform(struct?: GoogleChronicleFeedDetailsWorkdaySettingsOutputReference | GoogleChronicleFeedDetailsWorkdaySettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    hostname: cdktn.stringToTerraform(struct!.hostname),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
    authentication: googleChronicleFeedDetailsWorkdaySettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsWorkdaySettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkdaySettingsOutputReference | GoogleChronicleFeedDetailsWorkdaySettings): any {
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
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: googleChronicleFeedDetailsWorkdaySettingsAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkdaySettingsAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsWorkdaySettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsWorkdaySettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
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

  public set internalValue(value: GoogleChronicleFeedDetailsWorkdaySettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._hostname = undefined;
      this._tenantId = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._hostname = value.hostname;
      this._tenantId = value.tenantId;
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
  private _authentication = new GoogleChronicleFeedDetailsWorkdaySettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsWorkdaySettingsAuthentication) {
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
export interface GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationClaims {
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

export function googleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationClaimsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationClaimsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationRsCredentials {
  /**
  * Private key in PEM format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#private_key GoogleChronicleFeed#private_key}
  */
  readonly privateKey?: string;
}

export function googleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationRsCredentialsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationRsCredentialsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthentication {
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
  readonly claims?: GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationClaims;
  /**
  * rs_credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#rs_credentials GoogleChronicleFeed#rs_credentials}
  */
  readonly rsCredentials?: GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationRsCredentials;
}

export function googleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceActivitySettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceActivitySettings {
  /**
  * Applications.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#applications GoogleChronicleFeed#applications}
  */
  readonly applications?: string[];
  /**
  * Customer ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_customer_id GoogleChronicleFeed#workspace_customer_id}
  */
  readonly workspaceCustomerId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthentication;
}

export function googleChronicleFeedDetailsWorkspaceActivitySettingsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceActivitySettingsOutputReference | GoogleChronicleFeedDetailsWorkspaceActivitySettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    applications: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.applications),
    workspace_customer_id: cdktn.stringToTerraform(struct!.workspaceCustomerId),
    authentication: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsWorkspaceActivitySettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceActivitySettingsOutputReference | GoogleChronicleFeedDetailsWorkspaceActivitySettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    applications: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.applications),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    workspace_customer_id: {
      value: cdktn.stringToHclTerraform(struct!.workspaceCustomerId),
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

export class GoogleChronicleFeedDetailsWorkspaceActivitySettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsWorkspaceActivitySettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._applications !== undefined) {
      hasAnyValues = true;
      internalValueResult.applications = this._applications;
    }
    if (this._workspaceCustomerId !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspaceCustomerId = this._workspaceCustomerId;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsWorkspaceActivitySettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._applications = undefined;
      this._workspaceCustomerId = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._applications = value.applications;
      this._workspaceCustomerId = value.workspaceCustomerId;
      this._authentication.internalValue = value.authentication;
    }
  }

  // applications - computed: false, optional: true, required: false
  private _applications?: string[]; 
  public get applications() {
    return this.getListAttribute('applications');
  }
  public set applications(value: string[]) {
    this._applications = value;
  }
  public resetApplications() {
    this._applications = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get applicationsInput() {
    return this._applications;
  }

  // workspace_customer_id - computed: false, optional: true, required: false
  private _workspaceCustomerId?: string; 
  public get workspaceCustomerId() {
    return this.getStringAttribute('workspace_customer_id');
  }
  public set workspaceCustomerId(value: string) {
    this._workspaceCustomerId = value;
  }
  public resetWorkspaceCustomerId() {
    this._workspaceCustomerId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceCustomerIdInput() {
    return this._workspaceCustomerId;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsWorkspaceActivitySettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationClaims {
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

export function googleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationClaimsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationClaimsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationRsCredentials {
  /**
  * Private key in PEM format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#private_key GoogleChronicleFeed#private_key}
  */
  readonly privateKey?: string;
}

export function googleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationRsCredentialsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationRsCredentialsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthentication {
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
  readonly claims?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationClaims;
  /**
  * rs_credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#rs_credentials GoogleChronicleFeed#rs_credentials}
  */
  readonly rsCredentials?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationRsCredentials;
}

export function googleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceAlertsSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceAlertsSettings {
  /**
  * Customer ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_customer_id GoogleChronicleFeed#workspace_customer_id}
  */
  readonly workspaceCustomerId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthentication;
}

export function googleChronicleFeedDetailsWorkspaceAlertsSettingsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference | GoogleChronicleFeedDetailsWorkspaceAlertsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workspace_customer_id: cdktn.stringToTerraform(struct!.workspaceCustomerId),
    authentication: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsWorkspaceAlertsSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference | GoogleChronicleFeedDetailsWorkspaceAlertsSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    workspace_customer_id: {
      value: cdktn.stringToHclTerraform(struct!.workspaceCustomerId),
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

export class GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsWorkspaceAlertsSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._workspaceCustomerId !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspaceCustomerId = this._workspaceCustomerId;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsWorkspaceAlertsSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._workspaceCustomerId = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._workspaceCustomerId = value.workspaceCustomerId;
      this._authentication.internalValue = value.authentication;
    }
  }

  // workspace_customer_id - computed: false, optional: true, required: false
  private _workspaceCustomerId?: string; 
  public get workspaceCustomerId() {
    return this.getStringAttribute('workspace_customer_id');
  }
  public set workspaceCustomerId(value: string) {
    this._workspaceCustomerId = value;
  }
  public resetWorkspaceCustomerId() {
    this._workspaceCustomerId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceCustomerIdInput() {
    return this._workspaceCustomerId;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput(): GoogleChronicleFeedDetailsWorkspaceAlertsSettingsAuthentication | undefined {
    return this._authentication.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationClaims {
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

export function googleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationClaimsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationClaimsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationRsCredentials {
  /**
  * Private key in PEM format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#private_key GoogleChronicleFeed#private_key}
  */
  readonly privateKey?: string;
}

export function googleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationRsCredentialsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationRsCredentialsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthentication {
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
  readonly claims?: GoogleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationClaims;
  /**
  * rs_credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#rs_credentials GoogleChronicleFeed#rs_credentials}
  */
  readonly rsCredentials?: GoogleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationRsCredentials;
}

export function googleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceChromeOsSettings {
  /**
  * Customer ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_customer_id GoogleChronicleFeed#workspace_customer_id}
  */
  readonly workspaceCustomerId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsWorkspaceChromeOsSettingsAuthentication;
}

export function googleChronicleFeedDetailsWorkspaceChromeOsSettingsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference | GoogleChronicleFeedDetailsWorkspaceChromeOsSettings): any {
  return googleChronicleFeedDetailsWorkspaceAlertsSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceChromeOsSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference | GoogleChronicleFeedDetailsWorkspaceChromeOsSettings): any {
  return googleChronicleFeedDetailsWorkspaceAlertsSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationClaims {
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

export function googleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationClaimsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationClaimsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationRsCredentials {
  /**
  * Private key in PEM format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#private_key GoogleChronicleFeed#private_key}
  */
  readonly privateKey?: string;
}

export function googleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationRsCredentialsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationRsCredentialsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceGroupsSettingsAuthentication {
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
  readonly claims?: GoogleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationClaims;
  /**
  * rs_credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#rs_credentials GoogleChronicleFeed#rs_credentials}
  */
  readonly rsCredentials?: GoogleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationRsCredentials;
}

export function googleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspaceGroupsSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceGroupsSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspaceGroupsSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceGroupsSettings {
  /**
  * Customer ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_customer_id GoogleChronicleFeed#workspace_customer_id}
  */
  readonly workspaceCustomerId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsWorkspaceGroupsSettingsAuthentication;
}

export function googleChronicleFeedDetailsWorkspaceGroupsSettingsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference | GoogleChronicleFeedDetailsWorkspaceGroupsSettings): any {
  return googleChronicleFeedDetailsWorkspaceAlertsSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceGroupsSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference | GoogleChronicleFeedDetailsWorkspaceGroupsSettings): any {
  return googleChronicleFeedDetailsWorkspaceAlertsSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationClaims {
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

export function googleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationClaimsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationClaimsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationRsCredentials {
  /**
  * Private key in PEM format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#private_key GoogleChronicleFeed#private_key}
  */
  readonly privateKey?: string;
}

export function googleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationRsCredentialsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationRsCredentialsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceMobileSettingsAuthentication {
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
  readonly claims?: GoogleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationClaims;
  /**
  * rs_credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#rs_credentials GoogleChronicleFeed#rs_credentials}
  */
  readonly rsCredentials?: GoogleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationRsCredentials;
}

export function googleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspaceMobileSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceMobileSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspaceMobileSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceMobileSettings {
  /**
  * Customer ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_customer_id GoogleChronicleFeed#workspace_customer_id}
  */
  readonly workspaceCustomerId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsWorkspaceMobileSettingsAuthentication;
}

export function googleChronicleFeedDetailsWorkspaceMobileSettingsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference | GoogleChronicleFeedDetailsWorkspaceMobileSettings): any {
  return googleChronicleFeedDetailsWorkspaceAlertsSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspaceMobileSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference | GoogleChronicleFeedDetailsWorkspaceMobileSettings): any {
  return googleChronicleFeedDetailsWorkspaceAlertsSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationClaims {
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

export function googleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationClaimsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationClaimsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationClaims): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationRsCredentials {
  /**
  * Private key in PEM format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#private_key GoogleChronicleFeed#private_key}
  */
  readonly privateKey?: string;
}

export function googleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationRsCredentialsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationRsCredentialsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationRsCredentials): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthentication {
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
  readonly claims?: GoogleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationClaims;
  /**
  * rs_credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#rs_credentials GoogleChronicleFeed#rs_credentials}
  */
  readonly rsCredentials?: GoogleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationRsCredentials;
}

export function googleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthentication): any {
  return googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspacePrivilegesSettings {
  /**
  * Customer ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_customer_id GoogleChronicleFeed#workspace_customer_id}
  */
  readonly workspaceCustomerId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsWorkspacePrivilegesSettingsAuthentication;
}

export function googleChronicleFeedDetailsWorkspacePrivilegesSettingsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference | GoogleChronicleFeedDetailsWorkspacePrivilegesSettings): any {
  return googleChronicleFeedDetailsWorkspaceAlertsSettingsToTerraform(struct);
}

export function googleChronicleFeedDetailsWorkspacePrivilegesSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference | GoogleChronicleFeedDetailsWorkspacePrivilegesSettings): any {
  return googleChronicleFeedDetailsWorkspaceAlertsSettingsToHclTerraform(struct);
}
export interface GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaims {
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

export function googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaims): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    audience: cdktn.stringToTerraform(struct!.audience),
    issuer: cdktn.stringToTerraform(struct!.issuer),
    subject: cdktn.stringToTerraform(struct!.subject),
  }
}


export function googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference | GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaims): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    audience: {
      value: cdktn.stringToHclTerraform(struct!.audience),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    issuer: {
      value: cdktn.stringToHclTerraform(struct!.issuer),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    subject: {
      value: cdktn.stringToHclTerraform(struct!.subject),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaims | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._audience !== undefined) {
      hasAnyValues = true;
      internalValueResult.audience = this._audience;
    }
    if (this._issuer !== undefined) {
      hasAnyValues = true;
      internalValueResult.issuer = this._issuer;
    }
    if (this._subject !== undefined) {
      hasAnyValues = true;
      internalValueResult.subject = this._subject;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaims | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._audience = undefined;
      this._issuer = undefined;
      this._subject = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._audience = value.audience;
      this._issuer = value.issuer;
      this._subject = value.subject;
    }
  }

  // audience - computed: false, optional: true, required: false
  private _audience?: string; 
  public get audience() {
    return this.getStringAttribute('audience');
  }
  public set audience(value: string) {
    this._audience = value;
  }
  public resetAudience() {
    this._audience = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get audienceInput() {
    return this._audience;
  }

  // issuer - computed: false, optional: true, required: false
  private _issuer?: string; 
  public get issuer() {
    return this.getStringAttribute('issuer');
  }
  public set issuer(value: string) {
    this._issuer = value;
  }
  public resetIssuer() {
    this._issuer = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get issuerInput() {
    return this._issuer;
  }

  // subject - computed: false, optional: true, required: false
  private _subject?: string; 
  public get subject() {
    return this.getStringAttribute('subject');
  }
  public set subject(value: string) {
    this._subject = value;
  }
  public resetSubject() {
    this._subject = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subjectInput() {
    return this._subject;
  }
}
export interface GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentials {
  /**
  * Private key in PEM format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#private_key GoogleChronicleFeed#private_key}
  */
  readonly privateKey?: string;
}

export function googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentials): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    private_key: cdktn.stringToTerraform(struct!.privateKey),
  }
}


export function googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference | GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentials): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    private_key: {
      value: cdktn.stringToHclTerraform(struct!.privateKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentials | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._privateKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.privateKey = this._privateKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentials | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._privateKey = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._privateKey = value.privateKey;
    }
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
}
export interface GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthentication {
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
  readonly claims?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaims;
  /**
  * rs_credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#rs_credentials GoogleChronicleFeed#rs_credentials}
  */
  readonly rsCredentials?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentials;
}

export function googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    token_endpoint: cdktn.stringToTerraform(struct!.tokenEndpoint),
    claims: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToTerraform(struct!.claims),
    rs_credentials: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToTerraform(struct!.rsCredentials),
  }
}


export function googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference | GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    token_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.tokenEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    claims: {
      value: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsToHclTerraform(struct!.claims),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsList",
    },
    rs_credentials: {
      value: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsToHclTerraform(struct!.rsCredentials),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._tokenEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenEndpoint = this._tokenEndpoint;
    }
    if (this._claims?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.claims = this._claims?.internalValue;
    }
    if (this._rsCredentials?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.rsCredentials = this._rsCredentials?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._tokenEndpoint = undefined;
      this._claims.internalValue = undefined;
      this._rsCredentials.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._tokenEndpoint = value.tokenEndpoint;
      this._claims.internalValue = value.claims;
      this._rsCredentials.internalValue = value.rsCredentials;
    }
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

  // claims - computed: false, optional: true, required: false
  private _claims = new GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaimsOutputReference(this, "claims");
  public get claims() {
    return this._claims;
  }
  public putClaims(value: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationClaims) {
    this._claims.internalValue = value;
  }
  public resetClaims() {
    this._claims.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get claimsInput() {
    return this._claims.internalValue;
  }

  // rs_credentials - computed: false, optional: true, required: false
  private _rsCredentials = new GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentialsOutputReference(this, "rs_credentials");
  public get rsCredentials() {
    return this._rsCredentials;
  }
  public putRsCredentials(value: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationRsCredentials) {
    this._rsCredentials.internalValue = value;
  }
  public resetRsCredentials() {
    this._rsCredentials.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rsCredentialsInput() {
    return this._rsCredentials.internalValue;
  }
}
export interface GoogleChronicleFeedDetailsWorkspaceUsersSettings {
  /**
  * Projection Type.
  * Possible values:
  * BASIC_PROJECTION
  * FULL_PROJECTION
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#projection_type GoogleChronicleFeed#projection_type}
  */
  readonly projectionType?: string;
  /**
  * Customer ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_customer_id GoogleChronicleFeed#workspace_customer_id}
  */
  readonly workspaceCustomerId?: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#authentication GoogleChronicleFeed#authentication}
  */
  readonly authentication?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthentication;
}

export function googleChronicleFeedDetailsWorkspaceUsersSettingsToTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsOutputReference | GoogleChronicleFeedDetailsWorkspaceUsersSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    projection_type: cdktn.stringToTerraform(struct!.projectionType),
    workspace_customer_id: cdktn.stringToTerraform(struct!.workspaceCustomerId),
    authentication: googleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationToTerraform(struct!.authentication),
  }
}


export function googleChronicleFeedDetailsWorkspaceUsersSettingsToHclTerraform(struct?: GoogleChronicleFeedDetailsWorkspaceUsersSettingsOutputReference | GoogleChronicleFeedDetailsWorkspaceUsersSettings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    projection_type: {
      value: cdktn.stringToHclTerraform(struct!.projectionType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    workspace_customer_id: {
      value: cdktn.stringToHclTerraform(struct!.workspaceCustomerId),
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

export class GoogleChronicleFeedDetailsWorkspaceUsersSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetailsWorkspaceUsersSettings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._projectionType !== undefined) {
      hasAnyValues = true;
      internalValueResult.projectionType = this._projectionType;
    }
    if (this._workspaceCustomerId !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspaceCustomerId = this._workspaceCustomerId;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetailsWorkspaceUsersSettings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._projectionType = undefined;
      this._workspaceCustomerId = undefined;
      this._authentication.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._projectionType = value.projectionType;
      this._workspaceCustomerId = value.workspaceCustomerId;
      this._authentication.internalValue = value.authentication;
    }
  }

  // projection_type - computed: false, optional: true, required: false
  private _projectionType?: string; 
  public get projectionType() {
    return this.getStringAttribute('projection_type');
  }
  public set projectionType(value: string) {
    this._projectionType = value;
  }
  public resetProjectionType() {
    this._projectionType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get projectionTypeInput() {
    return this._projectionType;
  }

  // workspace_customer_id - computed: false, optional: true, required: false
  private _workspaceCustomerId?: string; 
  public get workspaceCustomerId() {
    return this.getStringAttribute('workspace_customer_id');
  }
  public set workspaceCustomerId(value: string) {
    this._workspaceCustomerId = value;
  }
  public resetWorkspaceCustomerId() {
    this._workspaceCustomerId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceCustomerIdInput() {
    return this._workspaceCustomerId;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: GoogleChronicleFeedDetailsWorkspaceUsersSettingsAuthentication) {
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
export interface GoogleChronicleFeedDetails {
  /**
  * The asset namespace to apply to all logs ingested through this feed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#asset_namespace GoogleChronicleFeed#asset_namespace}
  */
  readonly assetNamespace?: string;
  /**
  * Source Type of the feed.
  * Possible values:
  * GOOGLE_CLOUD_STORAGE
  * HTTP
  * SFTP
  * AMAZON_S3
  * AZURE_BLOBSTORE
  * API
  * AMAZON_SQS
  * PUBSUB
  * AMAZON_KINESIS_FIREHOSE
  * WEBHOOK
  * HTTPS_PUSH_GOOGLE_CLOUD_PUBSUB
  * HTTPS_PUSH_AMAZON_KINESIS_FIREHOSE
  * HTTPS_PUSH_WEBHOOK
  * AZURE_EVENT_HUB
  * GOOGLE_CLOUD_STORAGE_V2
  * AMAZON_S3_V2
  * AMAZON_SQS_V2
  * AZURE_BLOBSTORE_V2
  * GOOGLE_CLOUD_STORAGE_EVENT_DRIVEN Possible values: ["GOOGLE_CLOUD_STORAGE", "HTTP", "SFTP", "AMAZON_S3", "AZURE_BLOBSTORE", "API", "AMAZON_SQS", "PUBSUB", "AMAZON_KINESIS_FIREHOSE", "WEBHOOK", "HTTPS_PUSH_GOOGLE_CLOUD_PUBSUB", "HTTPS_PUSH_AMAZON_KINESIS_FIREHOSE", "HTTPS_PUSH_WEBHOOK", "AZURE_EVENT_HUB", "GOOGLE_CLOUD_STORAGE_V2", "AMAZON_S3_V2", "AMAZON_SQS_V2", "AZURE_BLOBSTORE_V2", "GOOGLE_CLOUD_STORAGE_EVENT_DRIVEN"]
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#feed_source_type GoogleChronicleFeed#feed_source_type}
  */
  readonly feedSourceType?: string;
  /**
  * The ingestion metadata labels to apply to all logs ingested through this
  * feed, and the resulting normalized data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#labels GoogleChronicleFeed#labels}
  */
  readonly labels?: { [key: string]: string };
  /**
  * LogType.
  * Format:
  * projects/{project}/locations/{location}/instances/{instance}/logTypes/{log_type}
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#log_type GoogleChronicleFeed#log_type}
  */
  readonly logType: string;
  /**
  * amazon_kinesis_firehose_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#amazon_kinesis_firehose_settings GoogleChronicleFeed#amazon_kinesis_firehose_settings}
  */
  readonly amazonKinesisFirehoseSettings?: GoogleChronicleFeedDetailsAmazonKinesisFirehoseSettings;
  /**
  * amazon_s3_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#amazon_s3_settings GoogleChronicleFeed#amazon_s3_settings}
  */
  readonly amazonS3Settings?: GoogleChronicleFeedDetailsAmazonS3Settings;
  /**
  * amazon_s3_v2_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#amazon_s3_v2_settings GoogleChronicleFeed#amazon_s3_v2_settings}
  */
  readonly amazonS3V2Settings?: GoogleChronicleFeedDetailsAmazonS3V2Settings;
  /**
  * amazon_sqs_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#amazon_sqs_settings GoogleChronicleFeed#amazon_sqs_settings}
  */
  readonly amazonSqsSettings?: GoogleChronicleFeedDetailsAmazonSqsSettings;
  /**
  * amazon_sqs_v2_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#amazon_sqs_v2_settings GoogleChronicleFeed#amazon_sqs_v2_settings}
  */
  readonly amazonSqsV2Settings?: GoogleChronicleFeedDetailsAmazonSqsV2Settings;
  /**
  * anomali_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#anomali_settings GoogleChronicleFeed#anomali_settings}
  */
  readonly anomaliSettings?: GoogleChronicleFeedDetailsAnomaliSettings;
  /**
  * aws_ec2_hosts_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#aws_ec2_hosts_settings GoogleChronicleFeed#aws_ec2_hosts_settings}
  */
  readonly awsEc2HostsSettings?: GoogleChronicleFeedDetailsAwsEc2HostsSettings;
  /**
  * aws_ec2_instances_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#aws_ec2_instances_settings GoogleChronicleFeed#aws_ec2_instances_settings}
  */
  readonly awsEc2InstancesSettings?: GoogleChronicleFeedDetailsAwsEc2InstancesSettings;
  /**
  * aws_ec2_vpcs_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#aws_ec2_vpcs_settings GoogleChronicleFeed#aws_ec2_vpcs_settings}
  */
  readonly awsEc2VpcsSettings?: GoogleChronicleFeedDetailsAwsEc2VpcsSettings;
  /**
  * aws_iam_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#aws_iam_settings GoogleChronicleFeed#aws_iam_settings}
  */
  readonly awsIamSettings?: GoogleChronicleFeedDetailsAwsIamSettings;
  /**
  * azure_ad_audit_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_ad_audit_settings GoogleChronicleFeed#azure_ad_audit_settings}
  */
  readonly azureAdAuditSettings?: GoogleChronicleFeedDetailsAzureAdAuditSettings;
  /**
  * azure_ad_context_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_ad_context_settings GoogleChronicleFeed#azure_ad_context_settings}
  */
  readonly azureAdContextSettings?: GoogleChronicleFeedDetailsAzureAdContextSettings;
  /**
  * azure_ad_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_ad_settings GoogleChronicleFeed#azure_ad_settings}
  */
  readonly azureAdSettings?: GoogleChronicleFeedDetailsAzureAdSettings;
  /**
  * azure_blob_store_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_blob_store_settings GoogleChronicleFeed#azure_blob_store_settings}
  */
  readonly azureBlobStoreSettings?: GoogleChronicleFeedDetailsAzureBlobStoreSettings;
  /**
  * azure_blob_store_v2_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_blob_store_v2_settings GoogleChronicleFeed#azure_blob_store_v2_settings}
  */
  readonly azureBlobStoreV2Settings?: GoogleChronicleFeedDetailsAzureBlobStoreV2Settings;
  /**
  * azure_event_hub_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_event_hub_settings GoogleChronicleFeed#azure_event_hub_settings}
  */
  readonly azureEventHubSettings?: GoogleChronicleFeedDetailsAzureEventHubSettings;
  /**
  * azure_mdm_intune_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#azure_mdm_intune_settings GoogleChronicleFeed#azure_mdm_intune_settings}
  */
  readonly azureMdmIntuneSettings?: GoogleChronicleFeedDetailsAzureMdmIntuneSettings;
  /**
  * cloud_passage_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#cloud_passage_settings GoogleChronicleFeed#cloud_passage_settings}
  */
  readonly cloudPassageSettings?: GoogleChronicleFeedDetailsCloudPassageSettings;
  /**
  * cortex_xdr_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#cortex_xdr_settings GoogleChronicleFeed#cortex_xdr_settings}
  */
  readonly cortexXdrSettings?: GoogleChronicleFeedDetailsCortexXdrSettings;
  /**
  * crowdstrike_alerts_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#crowdstrike_alerts_settings GoogleChronicleFeed#crowdstrike_alerts_settings}
  */
  readonly crowdstrikeAlertsSettings?: GoogleChronicleFeedDetailsCrowdstrikeAlertsSettings;
  /**
  * crowdstrike_detects_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#crowdstrike_detects_settings GoogleChronicleFeed#crowdstrike_detects_settings}
  */
  readonly crowdstrikeDetectsSettings?: GoogleChronicleFeedDetailsCrowdstrikeDetectsSettings;
  /**
  * dummy_log_type_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#dummy_log_type_settings GoogleChronicleFeed#dummy_log_type_settings}
  */
  readonly dummyLogTypeSettings?: GoogleChronicleFeedDetailsDummyLogTypeSettings;
  /**
  * duo_auth_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#duo_auth_settings GoogleChronicleFeed#duo_auth_settings}
  */
  readonly duoAuthSettings?: GoogleChronicleFeedDetailsDuoAuthSettings;
  /**
  * duo_user_context_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#duo_user_context_settings GoogleChronicleFeed#duo_user_context_settings}
  */
  readonly duoUserContextSettings?: GoogleChronicleFeedDetailsDuoUserContextSettings;
  /**
  * fox_it_stix_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#fox_it_stix_settings GoogleChronicleFeed#fox_it_stix_settings}
  */
  readonly foxItStixSettings?: GoogleChronicleFeedDetailsFoxItStixSettings;
  /**
  * gcs_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#gcs_settings GoogleChronicleFeed#gcs_settings}
  */
  readonly gcsSettings?: GoogleChronicleFeedDetailsGcsSettings;
  /**
  * gcs_v2_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#gcs_v2_settings GoogleChronicleFeed#gcs_v2_settings}
  */
  readonly gcsV2Settings?: GoogleChronicleFeedDetailsGcsV2Settings;
  /**
  * google_cloud_identity_device_users_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#google_cloud_identity_device_users_settings GoogleChronicleFeed#google_cloud_identity_device_users_settings}
  */
  readonly googleCloudIdentityDeviceUsersSettings?: GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettings;
  /**
  * google_cloud_identity_devices_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#google_cloud_identity_devices_settings GoogleChronicleFeed#google_cloud_identity_devices_settings}
  */
  readonly googleCloudIdentityDevicesSettings?: GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettings;
  /**
  * google_cloud_storage_event_driven_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#google_cloud_storage_event_driven_settings GoogleChronicleFeed#google_cloud_storage_event_driven_settings}
  */
  readonly googleCloudStorageEventDrivenSettings?: GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettings;
  /**
  * http_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#http_settings GoogleChronicleFeed#http_settings}
  */
  readonly httpSettings?: GoogleChronicleFeedDetailsHttpSettings;
  /**
  * https_push_amazon_kinesis_firehose_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#https_push_amazon_kinesis_firehose_settings GoogleChronicleFeed#https_push_amazon_kinesis_firehose_settings}
  */
  readonly httpsPushAmazonKinesisFirehoseSettings?: GoogleChronicleFeedDetailsHttpsPushAmazonKinesisFirehoseSettings;
  /**
  * https_push_google_cloud_pubsub_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#https_push_google_cloud_pubsub_settings GoogleChronicleFeed#https_push_google_cloud_pubsub_settings}
  */
  readonly httpsPushGoogleCloudPubsubSettings?: GoogleChronicleFeedDetailsHttpsPushGoogleCloudPubsubSettings;
  /**
  * https_push_webhook_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#https_push_webhook_settings GoogleChronicleFeed#https_push_webhook_settings}
  */
  readonly httpsPushWebhookSettings?: GoogleChronicleFeedDetailsHttpsPushWebhookSettings;
  /**
  * imperva_waf_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#imperva_waf_settings GoogleChronicleFeed#imperva_waf_settings}
  */
  readonly impervaWafSettings?: GoogleChronicleFeedDetailsImpervaWafSettings;
  /**
  * mandiant_ioc_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#mandiant_ioc_settings GoogleChronicleFeed#mandiant_ioc_settings}
  */
  readonly mandiantIocSettings?: GoogleChronicleFeedDetailsMandiantIocSettings;
  /**
  * microsoft_graph_alert_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#microsoft_graph_alert_settings GoogleChronicleFeed#microsoft_graph_alert_settings}
  */
  readonly microsoftGraphAlertSettings?: GoogleChronicleFeedDetailsMicrosoftGraphAlertSettings;
  /**
  * microsoft_security_center_alert_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#microsoft_security_center_alert_settings GoogleChronicleFeed#microsoft_security_center_alert_settings}
  */
  readonly microsoftSecurityCenterAlertSettings?: GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettings;
  /**
  * mimecast_mail_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#mimecast_mail_settings GoogleChronicleFeed#mimecast_mail_settings}
  */
  readonly mimecastMailSettings?: GoogleChronicleFeedDetailsMimecastMailSettings;
  /**
  * mimecast_mail_v2_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#mimecast_mail_v2_settings GoogleChronicleFeed#mimecast_mail_v2_settings}
  */
  readonly mimecastMailV2Settings?: GoogleChronicleFeedDetailsMimecastMailV2Settings;
  /**
  * netskope_alert_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#netskope_alert_settings GoogleChronicleFeed#netskope_alert_settings}
  */
  readonly netskopeAlertSettings?: GoogleChronicleFeedDetailsNetskopeAlertSettings;
  /**
  * netskope_alert_v2_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#netskope_alert_v2_settings GoogleChronicleFeed#netskope_alert_v2_settings}
  */
  readonly netskopeAlertV2Settings?: GoogleChronicleFeedDetailsNetskopeAlertV2Settings;
  /**
  * office365_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#office365_settings GoogleChronicleFeed#office365_settings}
  */
  readonly office365Settings?: GoogleChronicleFeedDetailsOffice365Settings;
  /**
  * okta_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#okta_settings GoogleChronicleFeed#okta_settings}
  */
  readonly oktaSettings?: GoogleChronicleFeedDetailsOktaSettings;
  /**
  * okta_user_context_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#okta_user_context_settings GoogleChronicleFeed#okta_user_context_settings}
  */
  readonly oktaUserContextSettings?: GoogleChronicleFeedDetailsOktaUserContextSettings;
  /**
  * pan_ioc_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#pan_ioc_settings GoogleChronicleFeed#pan_ioc_settings}
  */
  readonly panIocSettings?: GoogleChronicleFeedDetailsPanIocSettings;
  /**
  * pan_prisma_cloud_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#pan_prisma_cloud_settings GoogleChronicleFeed#pan_prisma_cloud_settings}
  */
  readonly panPrismaCloudSettings?: GoogleChronicleFeedDetailsPanPrismaCloudSettings;
  /**
  * proofpoint_mail_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#proofpoint_mail_settings GoogleChronicleFeed#proofpoint_mail_settings}
  */
  readonly proofpointMailSettings?: GoogleChronicleFeedDetailsProofpointMailSettings;
  /**
  * proofpoint_on_demand_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#proofpoint_on_demand_settings GoogleChronicleFeed#proofpoint_on_demand_settings}
  */
  readonly proofpointOnDemandSettings?: GoogleChronicleFeedDetailsProofpointOnDemandSettings;
  /**
  * pubsub_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#pubsub_settings GoogleChronicleFeed#pubsub_settings}
  */
  readonly pubsubSettings?: GoogleChronicleFeedDetailsPubsubSettings;
  /**
  * qualys_scan_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#qualys_scan_settings GoogleChronicleFeed#qualys_scan_settings}
  */
  readonly qualysScanSettings?: GoogleChronicleFeedDetailsQualysScanSettings;
  /**
  * qualys_vm_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#qualys_vm_settings GoogleChronicleFeed#qualys_vm_settings}
  */
  readonly qualysVmSettings?: GoogleChronicleFeedDetailsQualysVmSettings;
  /**
  * rapid7_insight_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#rapid7_insight_settings GoogleChronicleFeed#rapid7_insight_settings}
  */
  readonly rapid7InsightSettings?: GoogleChronicleFeedDetailsRapid7InsightSettings;
  /**
  * recorded_future_ioc_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#recorded_future_ioc_settings GoogleChronicleFeed#recorded_future_ioc_settings}
  */
  readonly recordedFutureIocSettings?: GoogleChronicleFeedDetailsRecordedFutureIocSettings;
  /**
  * rh_isac_ioc_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#rh_isac_ioc_settings GoogleChronicleFeed#rh_isac_ioc_settings}
  */
  readonly rhIsacIocSettings?: GoogleChronicleFeedDetailsRhIsacIocSettings;
  /**
  * salesforce_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#salesforce_settings GoogleChronicleFeed#salesforce_settings}
  */
  readonly salesforceSettings?: GoogleChronicleFeedDetailsSalesforceSettings;
  /**
  * sentinelone_alert_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#sentinelone_alert_settings GoogleChronicleFeed#sentinelone_alert_settings}
  */
  readonly sentineloneAlertSettings?: GoogleChronicleFeedDetailsSentineloneAlertSettings;
  /**
  * service_now_cmdb_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#service_now_cmdb_settings GoogleChronicleFeed#service_now_cmdb_settings}
  */
  readonly serviceNowCmdbSettings?: GoogleChronicleFeedDetailsServiceNowCmdbSettings;
  /**
  * sftp_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#sftp_settings GoogleChronicleFeed#sftp_settings}
  */
  readonly sftpSettings?: GoogleChronicleFeedDetailsSftpSettings;
  /**
  * symantec_event_export_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#symantec_event_export_settings GoogleChronicleFeed#symantec_event_export_settings}
  */
  readonly symantecEventExportSettings?: GoogleChronicleFeedDetailsSymantecEventExportSettings;
  /**
  * thinkst_canary_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#thinkst_canary_settings GoogleChronicleFeed#thinkst_canary_settings}
  */
  readonly thinkstCanarySettings?: GoogleChronicleFeedDetailsThinkstCanarySettings;
  /**
  * threat_connect_ioc_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#threat_connect_ioc_settings GoogleChronicleFeed#threat_connect_ioc_settings}
  */
  readonly threatConnectIocSettings?: GoogleChronicleFeedDetailsThreatConnectIocSettings;
  /**
  * threat_connect_ioc_v3_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#threat_connect_ioc_v3_settings GoogleChronicleFeed#threat_connect_ioc_v3_settings}
  */
  readonly threatConnectIocV3Settings?: GoogleChronicleFeedDetailsThreatConnectIocV3Settings;
  /**
  * trellix_hx_alerts_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#trellix_hx_alerts_settings GoogleChronicleFeed#trellix_hx_alerts_settings}
  */
  readonly trellixHxAlertsSettings?: GoogleChronicleFeedDetailsTrellixHxAlertsSettings;
  /**
  * trellix_hx_bulk_acqs_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#trellix_hx_bulk_acqs_settings GoogleChronicleFeed#trellix_hx_bulk_acqs_settings}
  */
  readonly trellixHxBulkAcqsSettings?: GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettings;
  /**
  * trellix_hx_hosts_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#trellix_hx_hosts_settings GoogleChronicleFeed#trellix_hx_hosts_settings}
  */
  readonly trellixHxHostsSettings?: GoogleChronicleFeedDetailsTrellixHxHostsSettings;
  /**
  * webhook_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#webhook_settings GoogleChronicleFeed#webhook_settings}
  */
  readonly webhookSettings?: GoogleChronicleFeedDetailsWebhookSettings;
  /**
  * workday_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workday_settings GoogleChronicleFeed#workday_settings}
  */
  readonly workdaySettings?: GoogleChronicleFeedDetailsWorkdaySettings;
  /**
  * workspace_activity_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_activity_settings GoogleChronicleFeed#workspace_activity_settings}
  */
  readonly workspaceActivitySettings?: GoogleChronicleFeedDetailsWorkspaceActivitySettings;
  /**
  * workspace_alerts_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_alerts_settings GoogleChronicleFeed#workspace_alerts_settings}
  */
  readonly workspaceAlertsSettings?: GoogleChronicleFeedDetailsWorkspaceAlertsSettings;
  /**
  * workspace_chrome_os_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_chrome_os_settings GoogleChronicleFeed#workspace_chrome_os_settings}
  */
  readonly workspaceChromeOsSettings?: GoogleChronicleFeedDetailsWorkspaceChromeOsSettings;
  /**
  * workspace_groups_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_groups_settings GoogleChronicleFeed#workspace_groups_settings}
  */
  readonly workspaceGroupsSettings?: GoogleChronicleFeedDetailsWorkspaceGroupsSettings;
  /**
  * workspace_mobile_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_mobile_settings GoogleChronicleFeed#workspace_mobile_settings}
  */
  readonly workspaceMobileSettings?: GoogleChronicleFeedDetailsWorkspaceMobileSettings;
  /**
  * workspace_privileges_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_privileges_settings GoogleChronicleFeed#workspace_privileges_settings}
  */
  readonly workspacePrivilegesSettings?: GoogleChronicleFeedDetailsWorkspacePrivilegesSettings;
  /**
  * workspace_users_settings block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#workspace_users_settings GoogleChronicleFeed#workspace_users_settings}
  */
  readonly workspaceUsersSettings?: GoogleChronicleFeedDetailsWorkspaceUsersSettings;
}

export function googleChronicleFeedDetailsToTerraform(struct?: GoogleChronicleFeedDetailsOutputReference | GoogleChronicleFeedDetails): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    asset_namespace: cdktn.stringToTerraform(struct!.assetNamespace),
    feed_source_type: cdktn.stringToTerraform(struct!.feedSourceType),
    labels: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.labels),
    log_type: cdktn.stringToTerraform(struct!.logType),
    amazon_kinesis_firehose_settings: googleChronicleFeedDetailsWebhookSettingsToTerraform(struct!.amazonKinesisFirehoseSettings),
    amazon_s3_settings: googleChronicleFeedDetailsAmazonS3SettingsToTerraform(struct!.amazonS3Settings),
    amazon_s3_v2_settings: googleChronicleFeedDetailsAmazonS3V2SettingsToTerraform(struct!.amazonS3V2Settings),
    amazon_sqs_settings: googleChronicleFeedDetailsAmazonSqsSettingsToTerraform(struct!.amazonSqsSettings),
    amazon_sqs_v2_settings: googleChronicleFeedDetailsAmazonSqsV2SettingsToTerraform(struct!.amazonSqsV2Settings),
    anomali_settings: googleChronicleFeedDetailsAnomaliSettingsToTerraform(struct!.anomaliSettings),
    aws_ec2_hosts_settings: googleChronicleFeedDetailsAnomaliSettingsToTerraform(struct!.awsEc2HostsSettings),
    aws_ec2_instances_settings: googleChronicleFeedDetailsAnomaliSettingsToTerraform(struct!.awsEc2InstancesSettings),
    aws_ec2_vpcs_settings: googleChronicleFeedDetailsAnomaliSettingsToTerraform(struct!.awsEc2VpcsSettings),
    aws_iam_settings: googleChronicleFeedDetailsAwsIamSettingsToTerraform(struct!.awsIamSettings),
    azure_ad_audit_settings: googleChronicleFeedDetailsAzureAdSettingsToTerraform(struct!.azureAdAuditSettings),
    azure_ad_context_settings: googleChronicleFeedDetailsAzureAdContextSettingsToTerraform(struct!.azureAdContextSettings),
    azure_ad_settings: googleChronicleFeedDetailsAzureAdSettingsToTerraform(struct!.azureAdSettings),
    azure_blob_store_settings: googleChronicleFeedDetailsAzureBlobStoreSettingsToTerraform(struct!.azureBlobStoreSettings),
    azure_blob_store_v2_settings: googleChronicleFeedDetailsAzureBlobStoreV2SettingsToTerraform(struct!.azureBlobStoreV2Settings),
    azure_event_hub_settings: googleChronicleFeedDetailsAzureEventHubSettingsToTerraform(struct!.azureEventHubSettings),
    azure_mdm_intune_settings: googleChronicleFeedDetailsAzureAdSettingsToTerraform(struct!.azureMdmIntuneSettings),
    cloud_passage_settings: googleChronicleFeedDetailsCloudPassageSettingsToTerraform(struct!.cloudPassageSettings),
    cortex_xdr_settings: googleChronicleFeedDetailsCortexXdrSettingsToTerraform(struct!.cortexXdrSettings),
    crowdstrike_alerts_settings: googleChronicleFeedDetailsCrowdstrikeAlertsSettingsToTerraform(struct!.crowdstrikeAlertsSettings),
    crowdstrike_detects_settings: googleChronicleFeedDetailsCrowdstrikeDetectsSettingsToTerraform(struct!.crowdstrikeDetectsSettings),
    dummy_log_type_settings: googleChronicleFeedDetailsDummyLogTypeSettingsToTerraform(struct!.dummyLogTypeSettings),
    duo_auth_settings: googleChronicleFeedDetailsDuoAuthSettingsToTerraform(struct!.duoAuthSettings),
    duo_user_context_settings: googleChronicleFeedDetailsDuoAuthSettingsToTerraform(struct!.duoUserContextSettings),
    fox_it_stix_settings: googleChronicleFeedDetailsFoxItStixSettingsToTerraform(struct!.foxItStixSettings),
    gcs_settings: googleChronicleFeedDetailsGcsSettingsToTerraform(struct!.gcsSettings),
    gcs_v2_settings: googleChronicleFeedDetailsGcsV2SettingsToTerraform(struct!.gcsV2Settings),
    google_cloud_identity_device_users_settings: googleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsToTerraform(struct!.googleCloudIdentityDeviceUsersSettings),
    google_cloud_identity_devices_settings: googleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsToTerraform(struct!.googleCloudIdentityDevicesSettings),
    google_cloud_storage_event_driven_settings: googleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettingsToTerraform(struct!.googleCloudStorageEventDrivenSettings),
    http_settings: googleChronicleFeedDetailsHttpSettingsToTerraform(struct!.httpSettings),
    https_push_amazon_kinesis_firehose_settings: googleChronicleFeedDetailsHttpsPushWebhookSettingsToTerraform(struct!.httpsPushAmazonKinesisFirehoseSettings),
    https_push_google_cloud_pubsub_settings: googleChronicleFeedDetailsHttpsPushWebhookSettingsToTerraform(struct!.httpsPushGoogleCloudPubsubSettings),
    https_push_webhook_settings: googleChronicleFeedDetailsHttpsPushWebhookSettingsToTerraform(struct!.httpsPushWebhookSettings),
    imperva_waf_settings: googleChronicleFeedDetailsImpervaWafSettingsToTerraform(struct!.impervaWafSettings),
    mandiant_ioc_settings: googleChronicleFeedDetailsMandiantIocSettingsToTerraform(struct!.mandiantIocSettings),
    microsoft_graph_alert_settings: googleChronicleFeedDetailsAzureAdSettingsToTerraform(struct!.microsoftGraphAlertSettings),
    microsoft_security_center_alert_settings: googleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsToTerraform(struct!.microsoftSecurityCenterAlertSettings),
    mimecast_mail_settings: googleChronicleFeedDetailsOktaSettingsToTerraform(struct!.mimecastMailSettings),
    mimecast_mail_v2_settings: googleChronicleFeedDetailsMimecastMailV2SettingsToTerraform(struct!.mimecastMailV2Settings),
    netskope_alert_settings: googleChronicleFeedDetailsNetskopeAlertSettingsToTerraform(struct!.netskopeAlertSettings),
    netskope_alert_v2_settings: googleChronicleFeedDetailsNetskopeAlertV2SettingsToTerraform(struct!.netskopeAlertV2Settings),
    office365_settings: googleChronicleFeedDetailsOffice365SettingsToTerraform(struct!.office365Settings),
    okta_settings: googleChronicleFeedDetailsOktaSettingsToTerraform(struct!.oktaSettings),
    okta_user_context_settings: googleChronicleFeedDetailsOktaUserContextSettingsToTerraform(struct!.oktaUserContextSettings),
    pan_ioc_settings: googleChronicleFeedDetailsPanIocSettingsToTerraform(struct!.panIocSettings),
    pan_prisma_cloud_settings: googleChronicleFeedDetailsPanPrismaCloudSettingsToTerraform(struct!.panPrismaCloudSettings),
    proofpoint_mail_settings: googleChronicleFeedDetailsAnomaliSettingsToTerraform(struct!.proofpointMailSettings),
    proofpoint_on_demand_settings: googleChronicleFeedDetailsProofpointOnDemandSettingsToTerraform(struct!.proofpointOnDemandSettings),
    pubsub_settings: googleChronicleFeedDetailsPubsubSettingsToTerraform(struct!.pubsubSettings),
    qualys_scan_settings: googleChronicleFeedDetailsQualysScanSettingsToTerraform(struct!.qualysScanSettings),
    qualys_vm_settings: googleChronicleFeedDetailsDuoAuthSettingsToTerraform(struct!.qualysVmSettings),
    rapid7_insight_settings: googleChronicleFeedDetailsCortexXdrSettingsToTerraform(struct!.rapid7InsightSettings),
    recorded_future_ioc_settings: googleChronicleFeedDetailsImpervaWafSettingsToTerraform(struct!.recordedFutureIocSettings),
    rh_isac_ioc_settings: googleChronicleFeedDetailsRhIsacIocSettingsToTerraform(struct!.rhIsacIocSettings),
    salesforce_settings: googleChronicleFeedDetailsSalesforceSettingsToTerraform(struct!.salesforceSettings),
    sentinelone_alert_settings: googleChronicleFeedDetailsSentineloneAlertSettingsToTerraform(struct!.sentineloneAlertSettings),
    service_now_cmdb_settings: googleChronicleFeedDetailsServiceNowCmdbSettingsToTerraform(struct!.serviceNowCmdbSettings),
    sftp_settings: googleChronicleFeedDetailsSftpSettingsToTerraform(struct!.sftpSettings),
    symantec_event_export_settings: googleChronicleFeedDetailsSymantecEventExportSettingsToTerraform(struct!.symantecEventExportSettings),
    thinkst_canary_settings: googleChronicleFeedDetailsOktaSettingsToTerraform(struct!.thinkstCanarySettings),
    threat_connect_ioc_settings: googleChronicleFeedDetailsThreatConnectIocSettingsToTerraform(struct!.threatConnectIocSettings),
    threat_connect_ioc_v3_settings: googleChronicleFeedDetailsThreatConnectIocV3SettingsToTerraform(struct!.threatConnectIocV3Settings),
    trellix_hx_alerts_settings: googleChronicleFeedDetailsTrellixHxAlertsSettingsToTerraform(struct!.trellixHxAlertsSettings),
    trellix_hx_bulk_acqs_settings: googleChronicleFeedDetailsTrellixHxHostsSettingsToTerraform(struct!.trellixHxBulkAcqsSettings),
    trellix_hx_hosts_settings: googleChronicleFeedDetailsTrellixHxHostsSettingsToTerraform(struct!.trellixHxHostsSettings),
    webhook_settings: googleChronicleFeedDetailsWebhookSettingsToTerraform(struct!.webhookSettings),
    workday_settings: googleChronicleFeedDetailsWorkdaySettingsToTerraform(struct!.workdaySettings),
    workspace_activity_settings: googleChronicleFeedDetailsWorkspaceActivitySettingsToTerraform(struct!.workspaceActivitySettings),
    workspace_alerts_settings: googleChronicleFeedDetailsWorkspaceAlertsSettingsToTerraform(struct!.workspaceAlertsSettings),
    workspace_chrome_os_settings: googleChronicleFeedDetailsWorkspaceAlertsSettingsToTerraform(struct!.workspaceChromeOsSettings),
    workspace_groups_settings: googleChronicleFeedDetailsWorkspaceAlertsSettingsToTerraform(struct!.workspaceGroupsSettings),
    workspace_mobile_settings: googleChronicleFeedDetailsWorkspaceAlertsSettingsToTerraform(struct!.workspaceMobileSettings),
    workspace_privileges_settings: googleChronicleFeedDetailsWorkspaceAlertsSettingsToTerraform(struct!.workspacePrivilegesSettings),
    workspace_users_settings: googleChronicleFeedDetailsWorkspaceUsersSettingsToTerraform(struct!.workspaceUsersSettings),
  }
}


export function googleChronicleFeedDetailsToHclTerraform(struct?: GoogleChronicleFeedDetailsOutputReference | GoogleChronicleFeedDetails): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    asset_namespace: {
      value: cdktn.stringToHclTerraform(struct!.assetNamespace),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    feed_source_type: {
      value: cdktn.stringToHclTerraform(struct!.feedSourceType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    labels: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.labels),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    log_type: {
      value: cdktn.stringToHclTerraform(struct!.logType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    amazon_kinesis_firehose_settings: {
      value: googleChronicleFeedDetailsWebhookSettingsToHclTerraform(struct!.amazonKinesisFirehoseSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWebhookSettingsList",
    },
    amazon_s3_settings: {
      value: googleChronicleFeedDetailsAmazonS3SettingsToHclTerraform(struct!.amazonS3Settings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonS3SettingsList",
    },
    amazon_s3_v2_settings: {
      value: googleChronicleFeedDetailsAmazonS3V2SettingsToHclTerraform(struct!.amazonS3V2Settings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonS3V2SettingsList",
    },
    amazon_sqs_settings: {
      value: googleChronicleFeedDetailsAmazonSqsSettingsToHclTerraform(struct!.amazonSqsSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonSqsSettingsList",
    },
    amazon_sqs_v2_settings: {
      value: googleChronicleFeedDetailsAmazonSqsV2SettingsToHclTerraform(struct!.amazonSqsV2Settings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAmazonSqsV2SettingsList",
    },
    anomali_settings: {
      value: googleChronicleFeedDetailsAnomaliSettingsToHclTerraform(struct!.anomaliSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAnomaliSettingsList",
    },
    aws_ec2_hosts_settings: {
      value: googleChronicleFeedDetailsAnomaliSettingsToHclTerraform(struct!.awsEc2HostsSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAnomaliSettingsList",
    },
    aws_ec2_instances_settings: {
      value: googleChronicleFeedDetailsAnomaliSettingsToHclTerraform(struct!.awsEc2InstancesSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAnomaliSettingsList",
    },
    aws_ec2_vpcs_settings: {
      value: googleChronicleFeedDetailsAnomaliSettingsToHclTerraform(struct!.awsEc2VpcsSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAnomaliSettingsList",
    },
    aws_iam_settings: {
      value: googleChronicleFeedDetailsAwsIamSettingsToHclTerraform(struct!.awsIamSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAwsIamSettingsList",
    },
    azure_ad_audit_settings: {
      value: googleChronicleFeedDetailsAzureAdSettingsToHclTerraform(struct!.azureAdAuditSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureAdSettingsList",
    },
    azure_ad_context_settings: {
      value: googleChronicleFeedDetailsAzureAdContextSettingsToHclTerraform(struct!.azureAdContextSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureAdContextSettingsList",
    },
    azure_ad_settings: {
      value: googleChronicleFeedDetailsAzureAdSettingsToHclTerraform(struct!.azureAdSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureAdSettingsList",
    },
    azure_blob_store_settings: {
      value: googleChronicleFeedDetailsAzureBlobStoreSettingsToHclTerraform(struct!.azureBlobStoreSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureBlobStoreSettingsList",
    },
    azure_blob_store_v2_settings: {
      value: googleChronicleFeedDetailsAzureBlobStoreV2SettingsToHclTerraform(struct!.azureBlobStoreV2Settings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsList",
    },
    azure_event_hub_settings: {
      value: googleChronicleFeedDetailsAzureEventHubSettingsToHclTerraform(struct!.azureEventHubSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureEventHubSettingsList",
    },
    azure_mdm_intune_settings: {
      value: googleChronicleFeedDetailsAzureAdSettingsToHclTerraform(struct!.azureMdmIntuneSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureAdSettingsList",
    },
    cloud_passage_settings: {
      value: googleChronicleFeedDetailsCloudPassageSettingsToHclTerraform(struct!.cloudPassageSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsCloudPassageSettingsList",
    },
    cortex_xdr_settings: {
      value: googleChronicleFeedDetailsCortexXdrSettingsToHclTerraform(struct!.cortexXdrSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsCortexXdrSettingsList",
    },
    crowdstrike_alerts_settings: {
      value: googleChronicleFeedDetailsCrowdstrikeAlertsSettingsToHclTerraform(struct!.crowdstrikeAlertsSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsCrowdstrikeAlertsSettingsList",
    },
    crowdstrike_detects_settings: {
      value: googleChronicleFeedDetailsCrowdstrikeDetectsSettingsToHclTerraform(struct!.crowdstrikeDetectsSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsCrowdstrikeDetectsSettingsList",
    },
    dummy_log_type_settings: {
      value: googleChronicleFeedDetailsDummyLogTypeSettingsToHclTerraform(struct!.dummyLogTypeSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsDummyLogTypeSettingsList",
    },
    duo_auth_settings: {
      value: googleChronicleFeedDetailsDuoAuthSettingsToHclTerraform(struct!.duoAuthSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsDuoAuthSettingsList",
    },
    duo_user_context_settings: {
      value: googleChronicleFeedDetailsDuoAuthSettingsToHclTerraform(struct!.duoUserContextSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsDuoAuthSettingsList",
    },
    fox_it_stix_settings: {
      value: googleChronicleFeedDetailsFoxItStixSettingsToHclTerraform(struct!.foxItStixSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsFoxItStixSettingsList",
    },
    gcs_settings: {
      value: googleChronicleFeedDetailsGcsSettingsToHclTerraform(struct!.gcsSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsGcsSettingsList",
    },
    gcs_v2_settings: {
      value: googleChronicleFeedDetailsGcsV2SettingsToHclTerraform(struct!.gcsV2Settings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsGcsV2SettingsList",
    },
    google_cloud_identity_device_users_settings: {
      value: googleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsToHclTerraform(struct!.googleCloudIdentityDeviceUsersSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsList",
    },
    google_cloud_identity_devices_settings: {
      value: googleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsToHclTerraform(struct!.googleCloudIdentityDevicesSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsList",
    },
    google_cloud_storage_event_driven_settings: {
      value: googleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettingsToHclTerraform(struct!.googleCloudStorageEventDrivenSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettingsList",
    },
    http_settings: {
      value: googleChronicleFeedDetailsHttpSettingsToHclTerraform(struct!.httpSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsHttpSettingsList",
    },
    https_push_amazon_kinesis_firehose_settings: {
      value: googleChronicleFeedDetailsHttpsPushWebhookSettingsToHclTerraform(struct!.httpsPushAmazonKinesisFirehoseSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsHttpsPushWebhookSettingsList",
    },
    https_push_google_cloud_pubsub_settings: {
      value: googleChronicleFeedDetailsHttpsPushWebhookSettingsToHclTerraform(struct!.httpsPushGoogleCloudPubsubSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsHttpsPushWebhookSettingsList",
    },
    https_push_webhook_settings: {
      value: googleChronicleFeedDetailsHttpsPushWebhookSettingsToHclTerraform(struct!.httpsPushWebhookSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsHttpsPushWebhookSettingsList",
    },
    imperva_waf_settings: {
      value: googleChronicleFeedDetailsImpervaWafSettingsToHclTerraform(struct!.impervaWafSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsImpervaWafSettingsList",
    },
    mandiant_ioc_settings: {
      value: googleChronicleFeedDetailsMandiantIocSettingsToHclTerraform(struct!.mandiantIocSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsMandiantIocSettingsList",
    },
    microsoft_graph_alert_settings: {
      value: googleChronicleFeedDetailsAzureAdSettingsToHclTerraform(struct!.microsoftGraphAlertSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAzureAdSettingsList",
    },
    microsoft_security_center_alert_settings: {
      value: googleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsToHclTerraform(struct!.microsoftSecurityCenterAlertSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsList",
    },
    mimecast_mail_settings: {
      value: googleChronicleFeedDetailsOktaSettingsToHclTerraform(struct!.mimecastMailSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsList",
    },
    mimecast_mail_v2_settings: {
      value: googleChronicleFeedDetailsMimecastMailV2SettingsToHclTerraform(struct!.mimecastMailV2Settings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsMimecastMailV2SettingsList",
    },
    netskope_alert_settings: {
      value: googleChronicleFeedDetailsNetskopeAlertSettingsToHclTerraform(struct!.netskopeAlertSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsNetskopeAlertSettingsList",
    },
    netskope_alert_v2_settings: {
      value: googleChronicleFeedDetailsNetskopeAlertV2SettingsToHclTerraform(struct!.netskopeAlertV2Settings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsNetskopeAlertV2SettingsList",
    },
    office365_settings: {
      value: googleChronicleFeedDetailsOffice365SettingsToHclTerraform(struct!.office365Settings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOffice365SettingsList",
    },
    okta_settings: {
      value: googleChronicleFeedDetailsOktaSettingsToHclTerraform(struct!.oktaSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsList",
    },
    okta_user_context_settings: {
      value: googleChronicleFeedDetailsOktaUserContextSettingsToHclTerraform(struct!.oktaUserContextSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaUserContextSettingsList",
    },
    pan_ioc_settings: {
      value: googleChronicleFeedDetailsPanIocSettingsToHclTerraform(struct!.panIocSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsPanIocSettingsList",
    },
    pan_prisma_cloud_settings: {
      value: googleChronicleFeedDetailsPanPrismaCloudSettingsToHclTerraform(struct!.panPrismaCloudSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsPanPrismaCloudSettingsList",
    },
    proofpoint_mail_settings: {
      value: googleChronicleFeedDetailsAnomaliSettingsToHclTerraform(struct!.proofpointMailSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsAnomaliSettingsList",
    },
    proofpoint_on_demand_settings: {
      value: googleChronicleFeedDetailsProofpointOnDemandSettingsToHclTerraform(struct!.proofpointOnDemandSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsProofpointOnDemandSettingsList",
    },
    pubsub_settings: {
      value: googleChronicleFeedDetailsPubsubSettingsToHclTerraform(struct!.pubsubSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsPubsubSettingsList",
    },
    qualys_scan_settings: {
      value: googleChronicleFeedDetailsQualysScanSettingsToHclTerraform(struct!.qualysScanSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsQualysScanSettingsList",
    },
    qualys_vm_settings: {
      value: googleChronicleFeedDetailsDuoAuthSettingsToHclTerraform(struct!.qualysVmSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsDuoAuthSettingsList",
    },
    rapid7_insight_settings: {
      value: googleChronicleFeedDetailsCortexXdrSettingsToHclTerraform(struct!.rapid7InsightSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsCortexXdrSettingsList",
    },
    recorded_future_ioc_settings: {
      value: googleChronicleFeedDetailsImpervaWafSettingsToHclTerraform(struct!.recordedFutureIocSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsImpervaWafSettingsList",
    },
    rh_isac_ioc_settings: {
      value: googleChronicleFeedDetailsRhIsacIocSettingsToHclTerraform(struct!.rhIsacIocSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsRhIsacIocSettingsList",
    },
    salesforce_settings: {
      value: googleChronicleFeedDetailsSalesforceSettingsToHclTerraform(struct!.salesforceSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsSalesforceSettingsList",
    },
    sentinelone_alert_settings: {
      value: googleChronicleFeedDetailsSentineloneAlertSettingsToHclTerraform(struct!.sentineloneAlertSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsSentineloneAlertSettingsList",
    },
    service_now_cmdb_settings: {
      value: googleChronicleFeedDetailsServiceNowCmdbSettingsToHclTerraform(struct!.serviceNowCmdbSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsServiceNowCmdbSettingsList",
    },
    sftp_settings: {
      value: googleChronicleFeedDetailsSftpSettingsToHclTerraform(struct!.sftpSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsSftpSettingsList",
    },
    symantec_event_export_settings: {
      value: googleChronicleFeedDetailsSymantecEventExportSettingsToHclTerraform(struct!.symantecEventExportSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsSymantecEventExportSettingsList",
    },
    thinkst_canary_settings: {
      value: googleChronicleFeedDetailsOktaSettingsToHclTerraform(struct!.thinkstCanarySettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsOktaSettingsList",
    },
    threat_connect_ioc_settings: {
      value: googleChronicleFeedDetailsThreatConnectIocSettingsToHclTerraform(struct!.threatConnectIocSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsThreatConnectIocSettingsList",
    },
    threat_connect_ioc_v3_settings: {
      value: googleChronicleFeedDetailsThreatConnectIocV3SettingsToHclTerraform(struct!.threatConnectIocV3Settings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsThreatConnectIocV3SettingsList",
    },
    trellix_hx_alerts_settings: {
      value: googleChronicleFeedDetailsTrellixHxAlertsSettingsToHclTerraform(struct!.trellixHxAlertsSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsTrellixHxAlertsSettingsList",
    },
    trellix_hx_bulk_acqs_settings: {
      value: googleChronicleFeedDetailsTrellixHxHostsSettingsToHclTerraform(struct!.trellixHxBulkAcqsSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsTrellixHxHostsSettingsList",
    },
    trellix_hx_hosts_settings: {
      value: googleChronicleFeedDetailsTrellixHxHostsSettingsToHclTerraform(struct!.trellixHxHostsSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsTrellixHxHostsSettingsList",
    },
    webhook_settings: {
      value: googleChronicleFeedDetailsWebhookSettingsToHclTerraform(struct!.webhookSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWebhookSettingsList",
    },
    workday_settings: {
      value: googleChronicleFeedDetailsWorkdaySettingsToHclTerraform(struct!.workdaySettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkdaySettingsList",
    },
    workspace_activity_settings: {
      value: googleChronicleFeedDetailsWorkspaceActivitySettingsToHclTerraform(struct!.workspaceActivitySettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkspaceActivitySettingsList",
    },
    workspace_alerts_settings: {
      value: googleChronicleFeedDetailsWorkspaceAlertsSettingsToHclTerraform(struct!.workspaceAlertsSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkspaceAlertsSettingsList",
    },
    workspace_chrome_os_settings: {
      value: googleChronicleFeedDetailsWorkspaceAlertsSettingsToHclTerraform(struct!.workspaceChromeOsSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkspaceAlertsSettingsList",
    },
    workspace_groups_settings: {
      value: googleChronicleFeedDetailsWorkspaceAlertsSettingsToHclTerraform(struct!.workspaceGroupsSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkspaceAlertsSettingsList",
    },
    workspace_mobile_settings: {
      value: googleChronicleFeedDetailsWorkspaceAlertsSettingsToHclTerraform(struct!.workspaceMobileSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkspaceAlertsSettingsList",
    },
    workspace_privileges_settings: {
      value: googleChronicleFeedDetailsWorkspaceAlertsSettingsToHclTerraform(struct!.workspacePrivilegesSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkspaceAlertsSettingsList",
    },
    workspace_users_settings: {
      value: googleChronicleFeedDetailsWorkspaceUsersSettingsToHclTerraform(struct!.workspaceUsersSettings),
      isBlock: true,
      type: "list",
      storageClassType: "GoogleChronicleFeedDetailsWorkspaceUsersSettingsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedDetailsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedDetails | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._assetNamespace !== undefined) {
      hasAnyValues = true;
      internalValueResult.assetNamespace = this._assetNamespace;
    }
    if (this._feedSourceType !== undefined) {
      hasAnyValues = true;
      internalValueResult.feedSourceType = this._feedSourceType;
    }
    if (this._labels !== undefined) {
      hasAnyValues = true;
      internalValueResult.labels = this._labels;
    }
    if (this._logType !== undefined) {
      hasAnyValues = true;
      internalValueResult.logType = this._logType;
    }
    if (this._amazonKinesisFirehoseSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.amazonKinesisFirehoseSettings = this._amazonKinesisFirehoseSettings?.internalValue;
    }
    if (this._amazonS3Settings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.amazonS3Settings = this._amazonS3Settings?.internalValue;
    }
    if (this._amazonS3V2Settings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.amazonS3V2Settings = this._amazonS3V2Settings?.internalValue;
    }
    if (this._amazonSqsSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.amazonSqsSettings = this._amazonSqsSettings?.internalValue;
    }
    if (this._amazonSqsV2Settings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.amazonSqsV2Settings = this._amazonSqsV2Settings?.internalValue;
    }
    if (this._anomaliSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.anomaliSettings = this._anomaliSettings?.internalValue;
    }
    if (this._awsEc2HostsSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.awsEc2HostsSettings = this._awsEc2HostsSettings?.internalValue;
    }
    if (this._awsEc2InstancesSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.awsEc2InstancesSettings = this._awsEc2InstancesSettings?.internalValue;
    }
    if (this._awsEc2VpcsSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.awsEc2VpcsSettings = this._awsEc2VpcsSettings?.internalValue;
    }
    if (this._awsIamSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.awsIamSettings = this._awsIamSettings?.internalValue;
    }
    if (this._azureAdAuditSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureAdAuditSettings = this._azureAdAuditSettings?.internalValue;
    }
    if (this._azureAdContextSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureAdContextSettings = this._azureAdContextSettings?.internalValue;
    }
    if (this._azureAdSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureAdSettings = this._azureAdSettings?.internalValue;
    }
    if (this._azureBlobStoreSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureBlobStoreSettings = this._azureBlobStoreSettings?.internalValue;
    }
    if (this._azureBlobStoreV2Settings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureBlobStoreV2Settings = this._azureBlobStoreV2Settings?.internalValue;
    }
    if (this._azureEventHubSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureEventHubSettings = this._azureEventHubSettings?.internalValue;
    }
    if (this._azureMdmIntuneSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureMdmIntuneSettings = this._azureMdmIntuneSettings?.internalValue;
    }
    if (this._cloudPassageSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cloudPassageSettings = this._cloudPassageSettings?.internalValue;
    }
    if (this._cortexXdrSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cortexXdrSettings = this._cortexXdrSettings?.internalValue;
    }
    if (this._crowdstrikeAlertsSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.crowdstrikeAlertsSettings = this._crowdstrikeAlertsSettings?.internalValue;
    }
    if (this._crowdstrikeDetectsSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.crowdstrikeDetectsSettings = this._crowdstrikeDetectsSettings?.internalValue;
    }
    if (this._dummyLogTypeSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dummyLogTypeSettings = this._dummyLogTypeSettings?.internalValue;
    }
    if (this._duoAuthSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.duoAuthSettings = this._duoAuthSettings?.internalValue;
    }
    if (this._duoUserContextSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.duoUserContextSettings = this._duoUserContextSettings?.internalValue;
    }
    if (this._foxItStixSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.foxItStixSettings = this._foxItStixSettings?.internalValue;
    }
    if (this._gcsSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.gcsSettings = this._gcsSettings?.internalValue;
    }
    if (this._gcsV2Settings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.gcsV2Settings = this._gcsV2Settings?.internalValue;
    }
    if (this._googleCloudIdentityDeviceUsersSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.googleCloudIdentityDeviceUsersSettings = this._googleCloudIdentityDeviceUsersSettings?.internalValue;
    }
    if (this._googleCloudIdentityDevicesSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.googleCloudIdentityDevicesSettings = this._googleCloudIdentityDevicesSettings?.internalValue;
    }
    if (this._googleCloudStorageEventDrivenSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.googleCloudStorageEventDrivenSettings = this._googleCloudStorageEventDrivenSettings?.internalValue;
    }
    if (this._httpSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.httpSettings = this._httpSettings?.internalValue;
    }
    if (this._httpsPushAmazonKinesisFirehoseSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.httpsPushAmazonKinesisFirehoseSettings = this._httpsPushAmazonKinesisFirehoseSettings?.internalValue;
    }
    if (this._httpsPushGoogleCloudPubsubSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.httpsPushGoogleCloudPubsubSettings = this._httpsPushGoogleCloudPubsubSettings?.internalValue;
    }
    if (this._httpsPushWebhookSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.httpsPushWebhookSettings = this._httpsPushWebhookSettings?.internalValue;
    }
    if (this._impervaWafSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.impervaWafSettings = this._impervaWafSettings?.internalValue;
    }
    if (this._mandiantIocSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.mandiantIocSettings = this._mandiantIocSettings?.internalValue;
    }
    if (this._microsoftGraphAlertSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.microsoftGraphAlertSettings = this._microsoftGraphAlertSettings?.internalValue;
    }
    if (this._microsoftSecurityCenterAlertSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.microsoftSecurityCenterAlertSettings = this._microsoftSecurityCenterAlertSettings?.internalValue;
    }
    if (this._mimecastMailSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.mimecastMailSettings = this._mimecastMailSettings?.internalValue;
    }
    if (this._mimecastMailV2Settings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.mimecastMailV2Settings = this._mimecastMailV2Settings?.internalValue;
    }
    if (this._netskopeAlertSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.netskopeAlertSettings = this._netskopeAlertSettings?.internalValue;
    }
    if (this._netskopeAlertV2Settings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.netskopeAlertV2Settings = this._netskopeAlertV2Settings?.internalValue;
    }
    if (this._office365Settings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.office365Settings = this._office365Settings?.internalValue;
    }
    if (this._oktaSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.oktaSettings = this._oktaSettings?.internalValue;
    }
    if (this._oktaUserContextSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.oktaUserContextSettings = this._oktaUserContextSettings?.internalValue;
    }
    if (this._panIocSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.panIocSettings = this._panIocSettings?.internalValue;
    }
    if (this._panPrismaCloudSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.panPrismaCloudSettings = this._panPrismaCloudSettings?.internalValue;
    }
    if (this._proofpointMailSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.proofpointMailSettings = this._proofpointMailSettings?.internalValue;
    }
    if (this._proofpointOnDemandSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.proofpointOnDemandSettings = this._proofpointOnDemandSettings?.internalValue;
    }
    if (this._pubsubSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.pubsubSettings = this._pubsubSettings?.internalValue;
    }
    if (this._qualysScanSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.qualysScanSettings = this._qualysScanSettings?.internalValue;
    }
    if (this._qualysVmSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.qualysVmSettings = this._qualysVmSettings?.internalValue;
    }
    if (this._rapid7InsightSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.rapid7InsightSettings = this._rapid7InsightSettings?.internalValue;
    }
    if (this._recordedFutureIocSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.recordedFutureIocSettings = this._recordedFutureIocSettings?.internalValue;
    }
    if (this._rhIsacIocSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.rhIsacIocSettings = this._rhIsacIocSettings?.internalValue;
    }
    if (this._salesforceSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.salesforceSettings = this._salesforceSettings?.internalValue;
    }
    if (this._sentineloneAlertSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sentineloneAlertSettings = this._sentineloneAlertSettings?.internalValue;
    }
    if (this._serviceNowCmdbSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.serviceNowCmdbSettings = this._serviceNowCmdbSettings?.internalValue;
    }
    if (this._sftpSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sftpSettings = this._sftpSettings?.internalValue;
    }
    if (this._symantecEventExportSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.symantecEventExportSettings = this._symantecEventExportSettings?.internalValue;
    }
    if (this._thinkstCanarySettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.thinkstCanarySettings = this._thinkstCanarySettings?.internalValue;
    }
    if (this._threatConnectIocSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.threatConnectIocSettings = this._threatConnectIocSettings?.internalValue;
    }
    if (this._threatConnectIocV3Settings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.threatConnectIocV3Settings = this._threatConnectIocV3Settings?.internalValue;
    }
    if (this._trellixHxAlertsSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.trellixHxAlertsSettings = this._trellixHxAlertsSettings?.internalValue;
    }
    if (this._trellixHxBulkAcqsSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.trellixHxBulkAcqsSettings = this._trellixHxBulkAcqsSettings?.internalValue;
    }
    if (this._trellixHxHostsSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.trellixHxHostsSettings = this._trellixHxHostsSettings?.internalValue;
    }
    if (this._webhookSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.webhookSettings = this._webhookSettings?.internalValue;
    }
    if (this._workdaySettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.workdaySettings = this._workdaySettings?.internalValue;
    }
    if (this._workspaceActivitySettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspaceActivitySettings = this._workspaceActivitySettings?.internalValue;
    }
    if (this._workspaceAlertsSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspaceAlertsSettings = this._workspaceAlertsSettings?.internalValue;
    }
    if (this._workspaceChromeOsSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspaceChromeOsSettings = this._workspaceChromeOsSettings?.internalValue;
    }
    if (this._workspaceGroupsSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspaceGroupsSettings = this._workspaceGroupsSettings?.internalValue;
    }
    if (this._workspaceMobileSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspaceMobileSettings = this._workspaceMobileSettings?.internalValue;
    }
    if (this._workspacePrivilegesSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspacePrivilegesSettings = this._workspacePrivilegesSettings?.internalValue;
    }
    if (this._workspaceUsersSettings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspaceUsersSettings = this._workspaceUsersSettings?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedDetails | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._assetNamespace = undefined;
      this._feedSourceType = undefined;
      this._labels = undefined;
      this._logType = undefined;
      this._amazonKinesisFirehoseSettings.internalValue = undefined;
      this._amazonS3Settings.internalValue = undefined;
      this._amazonS3V2Settings.internalValue = undefined;
      this._amazonSqsSettings.internalValue = undefined;
      this._amazonSqsV2Settings.internalValue = undefined;
      this._anomaliSettings.internalValue = undefined;
      this._awsEc2HostsSettings.internalValue = undefined;
      this._awsEc2InstancesSettings.internalValue = undefined;
      this._awsEc2VpcsSettings.internalValue = undefined;
      this._awsIamSettings.internalValue = undefined;
      this._azureAdAuditSettings.internalValue = undefined;
      this._azureAdContextSettings.internalValue = undefined;
      this._azureAdSettings.internalValue = undefined;
      this._azureBlobStoreSettings.internalValue = undefined;
      this._azureBlobStoreV2Settings.internalValue = undefined;
      this._azureEventHubSettings.internalValue = undefined;
      this._azureMdmIntuneSettings.internalValue = undefined;
      this._cloudPassageSettings.internalValue = undefined;
      this._cortexXdrSettings.internalValue = undefined;
      this._crowdstrikeAlertsSettings.internalValue = undefined;
      this._crowdstrikeDetectsSettings.internalValue = undefined;
      this._dummyLogTypeSettings.internalValue = undefined;
      this._duoAuthSettings.internalValue = undefined;
      this._duoUserContextSettings.internalValue = undefined;
      this._foxItStixSettings.internalValue = undefined;
      this._gcsSettings.internalValue = undefined;
      this._gcsV2Settings.internalValue = undefined;
      this._googleCloudIdentityDeviceUsersSettings.internalValue = undefined;
      this._googleCloudIdentityDevicesSettings.internalValue = undefined;
      this._googleCloudStorageEventDrivenSettings.internalValue = undefined;
      this._httpSettings.internalValue = undefined;
      this._httpsPushAmazonKinesisFirehoseSettings.internalValue = undefined;
      this._httpsPushGoogleCloudPubsubSettings.internalValue = undefined;
      this._httpsPushWebhookSettings.internalValue = undefined;
      this._impervaWafSettings.internalValue = undefined;
      this._mandiantIocSettings.internalValue = undefined;
      this._microsoftGraphAlertSettings.internalValue = undefined;
      this._microsoftSecurityCenterAlertSettings.internalValue = undefined;
      this._mimecastMailSettings.internalValue = undefined;
      this._mimecastMailV2Settings.internalValue = undefined;
      this._netskopeAlertSettings.internalValue = undefined;
      this._netskopeAlertV2Settings.internalValue = undefined;
      this._office365Settings.internalValue = undefined;
      this._oktaSettings.internalValue = undefined;
      this._oktaUserContextSettings.internalValue = undefined;
      this._panIocSettings.internalValue = undefined;
      this._panPrismaCloudSettings.internalValue = undefined;
      this._proofpointMailSettings.internalValue = undefined;
      this._proofpointOnDemandSettings.internalValue = undefined;
      this._pubsubSettings.internalValue = undefined;
      this._qualysScanSettings.internalValue = undefined;
      this._qualysVmSettings.internalValue = undefined;
      this._rapid7InsightSettings.internalValue = undefined;
      this._recordedFutureIocSettings.internalValue = undefined;
      this._rhIsacIocSettings.internalValue = undefined;
      this._salesforceSettings.internalValue = undefined;
      this._sentineloneAlertSettings.internalValue = undefined;
      this._serviceNowCmdbSettings.internalValue = undefined;
      this._sftpSettings.internalValue = undefined;
      this._symantecEventExportSettings.internalValue = undefined;
      this._thinkstCanarySettings.internalValue = undefined;
      this._threatConnectIocSettings.internalValue = undefined;
      this._threatConnectIocV3Settings.internalValue = undefined;
      this._trellixHxAlertsSettings.internalValue = undefined;
      this._trellixHxBulkAcqsSettings.internalValue = undefined;
      this._trellixHxHostsSettings.internalValue = undefined;
      this._webhookSettings.internalValue = undefined;
      this._workdaySettings.internalValue = undefined;
      this._workspaceActivitySettings.internalValue = undefined;
      this._workspaceAlertsSettings.internalValue = undefined;
      this._workspaceChromeOsSettings.internalValue = undefined;
      this._workspaceGroupsSettings.internalValue = undefined;
      this._workspaceMobileSettings.internalValue = undefined;
      this._workspacePrivilegesSettings.internalValue = undefined;
      this._workspaceUsersSettings.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._assetNamespace = value.assetNamespace;
      this._feedSourceType = value.feedSourceType;
      this._labels = value.labels;
      this._logType = value.logType;
      this._amazonKinesisFirehoseSettings.internalValue = value.amazonKinesisFirehoseSettings;
      this._amazonS3Settings.internalValue = value.amazonS3Settings;
      this._amazonS3V2Settings.internalValue = value.amazonS3V2Settings;
      this._amazonSqsSettings.internalValue = value.amazonSqsSettings;
      this._amazonSqsV2Settings.internalValue = value.amazonSqsV2Settings;
      this._anomaliSettings.internalValue = value.anomaliSettings;
      this._awsEc2HostsSettings.internalValue = value.awsEc2HostsSettings;
      this._awsEc2InstancesSettings.internalValue = value.awsEc2InstancesSettings;
      this._awsEc2VpcsSettings.internalValue = value.awsEc2VpcsSettings;
      this._awsIamSettings.internalValue = value.awsIamSettings;
      this._azureAdAuditSettings.internalValue = value.azureAdAuditSettings;
      this._azureAdContextSettings.internalValue = value.azureAdContextSettings;
      this._azureAdSettings.internalValue = value.azureAdSettings;
      this._azureBlobStoreSettings.internalValue = value.azureBlobStoreSettings;
      this._azureBlobStoreV2Settings.internalValue = value.azureBlobStoreV2Settings;
      this._azureEventHubSettings.internalValue = value.azureEventHubSettings;
      this._azureMdmIntuneSettings.internalValue = value.azureMdmIntuneSettings;
      this._cloudPassageSettings.internalValue = value.cloudPassageSettings;
      this._cortexXdrSettings.internalValue = value.cortexXdrSettings;
      this._crowdstrikeAlertsSettings.internalValue = value.crowdstrikeAlertsSettings;
      this._crowdstrikeDetectsSettings.internalValue = value.crowdstrikeDetectsSettings;
      this._dummyLogTypeSettings.internalValue = value.dummyLogTypeSettings;
      this._duoAuthSettings.internalValue = value.duoAuthSettings;
      this._duoUserContextSettings.internalValue = value.duoUserContextSettings;
      this._foxItStixSettings.internalValue = value.foxItStixSettings;
      this._gcsSettings.internalValue = value.gcsSettings;
      this._gcsV2Settings.internalValue = value.gcsV2Settings;
      this._googleCloudIdentityDeviceUsersSettings.internalValue = value.googleCloudIdentityDeviceUsersSettings;
      this._googleCloudIdentityDevicesSettings.internalValue = value.googleCloudIdentityDevicesSettings;
      this._googleCloudStorageEventDrivenSettings.internalValue = value.googleCloudStorageEventDrivenSettings;
      this._httpSettings.internalValue = value.httpSettings;
      this._httpsPushAmazonKinesisFirehoseSettings.internalValue = value.httpsPushAmazonKinesisFirehoseSettings;
      this._httpsPushGoogleCloudPubsubSettings.internalValue = value.httpsPushGoogleCloudPubsubSettings;
      this._httpsPushWebhookSettings.internalValue = value.httpsPushWebhookSettings;
      this._impervaWafSettings.internalValue = value.impervaWafSettings;
      this._mandiantIocSettings.internalValue = value.mandiantIocSettings;
      this._microsoftGraphAlertSettings.internalValue = value.microsoftGraphAlertSettings;
      this._microsoftSecurityCenterAlertSettings.internalValue = value.microsoftSecurityCenterAlertSettings;
      this._mimecastMailSettings.internalValue = value.mimecastMailSettings;
      this._mimecastMailV2Settings.internalValue = value.mimecastMailV2Settings;
      this._netskopeAlertSettings.internalValue = value.netskopeAlertSettings;
      this._netskopeAlertV2Settings.internalValue = value.netskopeAlertV2Settings;
      this._office365Settings.internalValue = value.office365Settings;
      this._oktaSettings.internalValue = value.oktaSettings;
      this._oktaUserContextSettings.internalValue = value.oktaUserContextSettings;
      this._panIocSettings.internalValue = value.panIocSettings;
      this._panPrismaCloudSettings.internalValue = value.panPrismaCloudSettings;
      this._proofpointMailSettings.internalValue = value.proofpointMailSettings;
      this._proofpointOnDemandSettings.internalValue = value.proofpointOnDemandSettings;
      this._pubsubSettings.internalValue = value.pubsubSettings;
      this._qualysScanSettings.internalValue = value.qualysScanSettings;
      this._qualysVmSettings.internalValue = value.qualysVmSettings;
      this._rapid7InsightSettings.internalValue = value.rapid7InsightSettings;
      this._recordedFutureIocSettings.internalValue = value.recordedFutureIocSettings;
      this._rhIsacIocSettings.internalValue = value.rhIsacIocSettings;
      this._salesforceSettings.internalValue = value.salesforceSettings;
      this._sentineloneAlertSettings.internalValue = value.sentineloneAlertSettings;
      this._serviceNowCmdbSettings.internalValue = value.serviceNowCmdbSettings;
      this._sftpSettings.internalValue = value.sftpSettings;
      this._symantecEventExportSettings.internalValue = value.symantecEventExportSettings;
      this._thinkstCanarySettings.internalValue = value.thinkstCanarySettings;
      this._threatConnectIocSettings.internalValue = value.threatConnectIocSettings;
      this._threatConnectIocV3Settings.internalValue = value.threatConnectIocV3Settings;
      this._trellixHxAlertsSettings.internalValue = value.trellixHxAlertsSettings;
      this._trellixHxBulkAcqsSettings.internalValue = value.trellixHxBulkAcqsSettings;
      this._trellixHxHostsSettings.internalValue = value.trellixHxHostsSettings;
      this._webhookSettings.internalValue = value.webhookSettings;
      this._workdaySettings.internalValue = value.workdaySettings;
      this._workspaceActivitySettings.internalValue = value.workspaceActivitySettings;
      this._workspaceAlertsSettings.internalValue = value.workspaceAlertsSettings;
      this._workspaceChromeOsSettings.internalValue = value.workspaceChromeOsSettings;
      this._workspaceGroupsSettings.internalValue = value.workspaceGroupsSettings;
      this._workspaceMobileSettings.internalValue = value.workspaceMobileSettings;
      this._workspacePrivilegesSettings.internalValue = value.workspacePrivilegesSettings;
      this._workspaceUsersSettings.internalValue = value.workspaceUsersSettings;
    }
  }

  // asset_namespace - computed: false, optional: true, required: false
  private _assetNamespace?: string; 
  public get assetNamespace() {
    return this.getStringAttribute('asset_namespace');
  }
  public set assetNamespace(value: string) {
    this._assetNamespace = value;
  }
  public resetAssetNamespace() {
    this._assetNamespace = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get assetNamespaceInput() {
    return this._assetNamespace;
  }

  // feed_source_type - computed: false, optional: true, required: false
  private _feedSourceType?: string; 
  public get feedSourceType() {
    return this.getStringAttribute('feed_source_type');
  }
  public set feedSourceType(value: string) {
    this._feedSourceType = value;
  }
  public resetFeedSourceType() {
    this._feedSourceType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get feedSourceTypeInput() {
    return this._feedSourceType;
  }

  // labels - computed: false, optional: true, required: false
  private _labels?: { [key: string]: string }; 
  public get labels() {
    return this.getStringMapAttribute('labels');
  }
  public set labels(value: { [key: string]: string }) {
    this._labels = value;
  }
  public resetLabels() {
    this._labels = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get labelsInput() {
    return this._labels;
  }

  // log_type - computed: false, optional: false, required: true
  private _logType?: string; 
  public get logType() {
    return this.getStringAttribute('log_type');
  }
  public set logType(value: string) {
    this._logType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get logTypeInput() {
    return this._logType;
  }

  // sts_migration_readiness - computed: true, optional: false, required: false
  public get stsMigrationReadiness() {
    return this.getStringAttribute('sts_migration_readiness');
  }

  // amazon_kinesis_firehose_settings - computed: false, optional: true, required: false
  private _amazonKinesisFirehoseSettings = new GoogleChronicleFeedDetailsWebhookSettingsOutputReference(this, "amazon_kinesis_firehose_settings");
  public get amazonKinesisFirehoseSettings() {
    return this._amazonKinesisFirehoseSettings;
  }
  public putAmazonKinesisFirehoseSettings(value: GoogleChronicleFeedDetailsAmazonKinesisFirehoseSettings) {
    this._amazonKinesisFirehoseSettings.internalValue = value;
  }
  public resetAmazonKinesisFirehoseSettings() {
    this._amazonKinesisFirehoseSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get amazonKinesisFirehoseSettingsInput(): GoogleChronicleFeedDetailsAmazonKinesisFirehoseSettings | undefined {
    return this._amazonKinesisFirehoseSettings.internalValue;
  }

  // amazon_s3_settings - computed: false, optional: true, required: false
  private _amazonS3Settings = new GoogleChronicleFeedDetailsAmazonS3SettingsOutputReference(this, "amazon_s3_settings");
  public get amazonS3Settings() {
    return this._amazonS3Settings;
  }
  public putAmazonS3Settings(value: GoogleChronicleFeedDetailsAmazonS3Settings) {
    this._amazonS3Settings.internalValue = value;
  }
  public resetAmazonS3Settings() {
    this._amazonS3Settings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get amazonS3SettingsInput() {
    return this._amazonS3Settings.internalValue;
  }

  // amazon_s3_v2_settings - computed: false, optional: true, required: false
  private _amazonS3V2Settings = new GoogleChronicleFeedDetailsAmazonS3V2SettingsOutputReference(this, "amazon_s3_v2_settings");
  public get amazonS3V2Settings() {
    return this._amazonS3V2Settings;
  }
  public putAmazonS3V2Settings(value: GoogleChronicleFeedDetailsAmazonS3V2Settings) {
    this._amazonS3V2Settings.internalValue = value;
  }
  public resetAmazonS3V2Settings() {
    this._amazonS3V2Settings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get amazonS3V2SettingsInput() {
    return this._amazonS3V2Settings.internalValue;
  }

  // amazon_sqs_settings - computed: false, optional: true, required: false
  private _amazonSqsSettings = new GoogleChronicleFeedDetailsAmazonSqsSettingsOutputReference(this, "amazon_sqs_settings");
  public get amazonSqsSettings() {
    return this._amazonSqsSettings;
  }
  public putAmazonSqsSettings(value: GoogleChronicleFeedDetailsAmazonSqsSettings) {
    this._amazonSqsSettings.internalValue = value;
  }
  public resetAmazonSqsSettings() {
    this._amazonSqsSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get amazonSqsSettingsInput() {
    return this._amazonSqsSettings.internalValue;
  }

  // amazon_sqs_v2_settings - computed: false, optional: true, required: false
  private _amazonSqsV2Settings = new GoogleChronicleFeedDetailsAmazonSqsV2SettingsOutputReference(this, "amazon_sqs_v2_settings");
  public get amazonSqsV2Settings() {
    return this._amazonSqsV2Settings;
  }
  public putAmazonSqsV2Settings(value: GoogleChronicleFeedDetailsAmazonSqsV2Settings) {
    this._amazonSqsV2Settings.internalValue = value;
  }
  public resetAmazonSqsV2Settings() {
    this._amazonSqsV2Settings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get amazonSqsV2SettingsInput() {
    return this._amazonSqsV2Settings.internalValue;
  }

  // anomali_settings - computed: false, optional: true, required: false
  private _anomaliSettings = new GoogleChronicleFeedDetailsAnomaliSettingsOutputReference(this, "anomali_settings");
  public get anomaliSettings() {
    return this._anomaliSettings;
  }
  public putAnomaliSettings(value: GoogleChronicleFeedDetailsAnomaliSettings) {
    this._anomaliSettings.internalValue = value;
  }
  public resetAnomaliSettings() {
    this._anomaliSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get anomaliSettingsInput() {
    return this._anomaliSettings.internalValue;
  }

  // aws_ec2_hosts_settings - computed: false, optional: true, required: false
  private _awsEc2HostsSettings = new GoogleChronicleFeedDetailsAnomaliSettingsOutputReference(this, "aws_ec2_hosts_settings");
  public get awsEc2HostsSettings() {
    return this._awsEc2HostsSettings;
  }
  public putAwsEc2HostsSettings(value: GoogleChronicleFeedDetailsAwsEc2HostsSettings) {
    this._awsEc2HostsSettings.internalValue = value;
  }
  public resetAwsEc2HostsSettings() {
    this._awsEc2HostsSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get awsEc2HostsSettingsInput(): GoogleChronicleFeedDetailsAwsEc2HostsSettings | undefined {
    return this._awsEc2HostsSettings.internalValue;
  }

  // aws_ec2_instances_settings - computed: false, optional: true, required: false
  private _awsEc2InstancesSettings = new GoogleChronicleFeedDetailsAnomaliSettingsOutputReference(this, "aws_ec2_instances_settings");
  public get awsEc2InstancesSettings() {
    return this._awsEc2InstancesSettings;
  }
  public putAwsEc2InstancesSettings(value: GoogleChronicleFeedDetailsAwsEc2InstancesSettings) {
    this._awsEc2InstancesSettings.internalValue = value;
  }
  public resetAwsEc2InstancesSettings() {
    this._awsEc2InstancesSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get awsEc2InstancesSettingsInput(): GoogleChronicleFeedDetailsAwsEc2InstancesSettings | undefined {
    return this._awsEc2InstancesSettings.internalValue;
  }

  // aws_ec2_vpcs_settings - computed: false, optional: true, required: false
  private _awsEc2VpcsSettings = new GoogleChronicleFeedDetailsAnomaliSettingsOutputReference(this, "aws_ec2_vpcs_settings");
  public get awsEc2VpcsSettings() {
    return this._awsEc2VpcsSettings;
  }
  public putAwsEc2VpcsSettings(value: GoogleChronicleFeedDetailsAwsEc2VpcsSettings) {
    this._awsEc2VpcsSettings.internalValue = value;
  }
  public resetAwsEc2VpcsSettings() {
    this._awsEc2VpcsSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get awsEc2VpcsSettingsInput(): GoogleChronicleFeedDetailsAwsEc2VpcsSettings | undefined {
    return this._awsEc2VpcsSettings.internalValue;
  }

  // aws_iam_settings - computed: false, optional: true, required: false
  private _awsIamSettings = new GoogleChronicleFeedDetailsAwsIamSettingsOutputReference(this, "aws_iam_settings");
  public get awsIamSettings() {
    return this._awsIamSettings;
  }
  public putAwsIamSettings(value: GoogleChronicleFeedDetailsAwsIamSettings) {
    this._awsIamSettings.internalValue = value;
  }
  public resetAwsIamSettings() {
    this._awsIamSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get awsIamSettingsInput() {
    return this._awsIamSettings.internalValue;
  }

  // azure_ad_audit_settings - computed: false, optional: true, required: false
  private _azureAdAuditSettings = new GoogleChronicleFeedDetailsAzureAdSettingsOutputReference(this, "azure_ad_audit_settings");
  public get azureAdAuditSettings() {
    return this._azureAdAuditSettings;
  }
  public putAzureAdAuditSettings(value: GoogleChronicleFeedDetailsAzureAdAuditSettings) {
    this._azureAdAuditSettings.internalValue = value;
  }
  public resetAzureAdAuditSettings() {
    this._azureAdAuditSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureAdAuditSettingsInput(): GoogleChronicleFeedDetailsAzureAdAuditSettings | undefined {
    return this._azureAdAuditSettings.internalValue;
  }

  // azure_ad_context_settings - computed: false, optional: true, required: false
  private _azureAdContextSettings = new GoogleChronicleFeedDetailsAzureAdContextSettingsOutputReference(this, "azure_ad_context_settings");
  public get azureAdContextSettings() {
    return this._azureAdContextSettings;
  }
  public putAzureAdContextSettings(value: GoogleChronicleFeedDetailsAzureAdContextSettings) {
    this._azureAdContextSettings.internalValue = value;
  }
  public resetAzureAdContextSettings() {
    this._azureAdContextSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureAdContextSettingsInput() {
    return this._azureAdContextSettings.internalValue;
  }

  // azure_ad_settings - computed: false, optional: true, required: false
  private _azureAdSettings = new GoogleChronicleFeedDetailsAzureAdSettingsOutputReference(this, "azure_ad_settings");
  public get azureAdSettings() {
    return this._azureAdSettings;
  }
  public putAzureAdSettings(value: GoogleChronicleFeedDetailsAzureAdSettings) {
    this._azureAdSettings.internalValue = value;
  }
  public resetAzureAdSettings() {
    this._azureAdSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureAdSettingsInput() {
    return this._azureAdSettings.internalValue;
  }

  // azure_blob_store_settings - computed: false, optional: true, required: false
  private _azureBlobStoreSettings = new GoogleChronicleFeedDetailsAzureBlobStoreSettingsOutputReference(this, "azure_blob_store_settings");
  public get azureBlobStoreSettings() {
    return this._azureBlobStoreSettings;
  }
  public putAzureBlobStoreSettings(value: GoogleChronicleFeedDetailsAzureBlobStoreSettings) {
    this._azureBlobStoreSettings.internalValue = value;
  }
  public resetAzureBlobStoreSettings() {
    this._azureBlobStoreSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureBlobStoreSettingsInput() {
    return this._azureBlobStoreSettings.internalValue;
  }

  // azure_blob_store_v2_settings - computed: false, optional: true, required: false
  private _azureBlobStoreV2Settings = new GoogleChronicleFeedDetailsAzureBlobStoreV2SettingsOutputReference(this, "azure_blob_store_v2_settings");
  public get azureBlobStoreV2Settings() {
    return this._azureBlobStoreV2Settings;
  }
  public putAzureBlobStoreV2Settings(value: GoogleChronicleFeedDetailsAzureBlobStoreV2Settings) {
    this._azureBlobStoreV2Settings.internalValue = value;
  }
  public resetAzureBlobStoreV2Settings() {
    this._azureBlobStoreV2Settings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureBlobStoreV2SettingsInput() {
    return this._azureBlobStoreV2Settings.internalValue;
  }

  // azure_event_hub_settings - computed: false, optional: true, required: false
  private _azureEventHubSettings = new GoogleChronicleFeedDetailsAzureEventHubSettingsOutputReference(this, "azure_event_hub_settings");
  public get azureEventHubSettings() {
    return this._azureEventHubSettings;
  }
  public putAzureEventHubSettings(value: GoogleChronicleFeedDetailsAzureEventHubSettings) {
    this._azureEventHubSettings.internalValue = value;
  }
  public resetAzureEventHubSettings() {
    this._azureEventHubSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureEventHubSettingsInput() {
    return this._azureEventHubSettings.internalValue;
  }

  // azure_mdm_intune_settings - computed: false, optional: true, required: false
  private _azureMdmIntuneSettings = new GoogleChronicleFeedDetailsAzureAdSettingsOutputReference(this, "azure_mdm_intune_settings");
  public get azureMdmIntuneSettings() {
    return this._azureMdmIntuneSettings;
  }
  public putAzureMdmIntuneSettings(value: GoogleChronicleFeedDetailsAzureMdmIntuneSettings) {
    this._azureMdmIntuneSettings.internalValue = value;
  }
  public resetAzureMdmIntuneSettings() {
    this._azureMdmIntuneSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureMdmIntuneSettingsInput(): GoogleChronicleFeedDetailsAzureMdmIntuneSettings | undefined {
    return this._azureMdmIntuneSettings.internalValue;
  }

  // cloud_passage_settings - computed: false, optional: true, required: false
  private _cloudPassageSettings = new GoogleChronicleFeedDetailsCloudPassageSettingsOutputReference(this, "cloud_passage_settings");
  public get cloudPassageSettings() {
    return this._cloudPassageSettings;
  }
  public putCloudPassageSettings(value: GoogleChronicleFeedDetailsCloudPassageSettings) {
    this._cloudPassageSettings.internalValue = value;
  }
  public resetCloudPassageSettings() {
    this._cloudPassageSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cloudPassageSettingsInput() {
    return this._cloudPassageSettings.internalValue;
  }

  // cortex_xdr_settings - computed: false, optional: true, required: false
  private _cortexXdrSettings = new GoogleChronicleFeedDetailsCortexXdrSettingsOutputReference(this, "cortex_xdr_settings");
  public get cortexXdrSettings() {
    return this._cortexXdrSettings;
  }
  public putCortexXdrSettings(value: GoogleChronicleFeedDetailsCortexXdrSettings) {
    this._cortexXdrSettings.internalValue = value;
  }
  public resetCortexXdrSettings() {
    this._cortexXdrSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cortexXdrSettingsInput() {
    return this._cortexXdrSettings.internalValue;
  }

  // crowdstrike_alerts_settings - computed: false, optional: true, required: false
  private _crowdstrikeAlertsSettings = new GoogleChronicleFeedDetailsCrowdstrikeAlertsSettingsOutputReference(this, "crowdstrike_alerts_settings");
  public get crowdstrikeAlertsSettings() {
    return this._crowdstrikeAlertsSettings;
  }
  public putCrowdstrikeAlertsSettings(value: GoogleChronicleFeedDetailsCrowdstrikeAlertsSettings) {
    this._crowdstrikeAlertsSettings.internalValue = value;
  }
  public resetCrowdstrikeAlertsSettings() {
    this._crowdstrikeAlertsSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get crowdstrikeAlertsSettingsInput() {
    return this._crowdstrikeAlertsSettings.internalValue;
  }

  // crowdstrike_detects_settings - computed: false, optional: true, required: false
  private _crowdstrikeDetectsSettings = new GoogleChronicleFeedDetailsCrowdstrikeDetectsSettingsOutputReference(this, "crowdstrike_detects_settings");
  public get crowdstrikeDetectsSettings() {
    return this._crowdstrikeDetectsSettings;
  }
  public putCrowdstrikeDetectsSettings(value: GoogleChronicleFeedDetailsCrowdstrikeDetectsSettings) {
    this._crowdstrikeDetectsSettings.internalValue = value;
  }
  public resetCrowdstrikeDetectsSettings() {
    this._crowdstrikeDetectsSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get crowdstrikeDetectsSettingsInput() {
    return this._crowdstrikeDetectsSettings.internalValue;
  }

  // dummy_log_type_settings - computed: false, optional: true, required: false
  private _dummyLogTypeSettings = new GoogleChronicleFeedDetailsDummyLogTypeSettingsOutputReference(this, "dummy_log_type_settings");
  public get dummyLogTypeSettings() {
    return this._dummyLogTypeSettings;
  }
  public putDummyLogTypeSettings(value: GoogleChronicleFeedDetailsDummyLogTypeSettings) {
    this._dummyLogTypeSettings.internalValue = value;
  }
  public resetDummyLogTypeSettings() {
    this._dummyLogTypeSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dummyLogTypeSettingsInput() {
    return this._dummyLogTypeSettings.internalValue;
  }

  // duo_auth_settings - computed: false, optional: true, required: false
  private _duoAuthSettings = new GoogleChronicleFeedDetailsDuoAuthSettingsOutputReference(this, "duo_auth_settings");
  public get duoAuthSettings() {
    return this._duoAuthSettings;
  }
  public putDuoAuthSettings(value: GoogleChronicleFeedDetailsDuoAuthSettings) {
    this._duoAuthSettings.internalValue = value;
  }
  public resetDuoAuthSettings() {
    this._duoAuthSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get duoAuthSettingsInput() {
    return this._duoAuthSettings.internalValue;
  }

  // duo_user_context_settings - computed: false, optional: true, required: false
  private _duoUserContextSettings = new GoogleChronicleFeedDetailsDuoAuthSettingsOutputReference(this, "duo_user_context_settings");
  public get duoUserContextSettings() {
    return this._duoUserContextSettings;
  }
  public putDuoUserContextSettings(value: GoogleChronicleFeedDetailsDuoUserContextSettings) {
    this._duoUserContextSettings.internalValue = value;
  }
  public resetDuoUserContextSettings() {
    this._duoUserContextSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get duoUserContextSettingsInput(): GoogleChronicleFeedDetailsDuoUserContextSettings | undefined {
    return this._duoUserContextSettings.internalValue;
  }

  // fox_it_stix_settings - computed: false, optional: true, required: false
  private _foxItStixSettings = new GoogleChronicleFeedDetailsFoxItStixSettingsOutputReference(this, "fox_it_stix_settings");
  public get foxItStixSettings() {
    return this._foxItStixSettings;
  }
  public putFoxItStixSettings(value: GoogleChronicleFeedDetailsFoxItStixSettings) {
    this._foxItStixSettings.internalValue = value;
  }
  public resetFoxItStixSettings() {
    this._foxItStixSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get foxItStixSettingsInput() {
    return this._foxItStixSettings.internalValue;
  }

  // gcs_settings - computed: false, optional: true, required: false
  private _gcsSettings = new GoogleChronicleFeedDetailsGcsSettingsOutputReference(this, "gcs_settings");
  public get gcsSettings() {
    return this._gcsSettings;
  }
  public putGcsSettings(value: GoogleChronicleFeedDetailsGcsSettings) {
    this._gcsSettings.internalValue = value;
  }
  public resetGcsSettings() {
    this._gcsSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get gcsSettingsInput() {
    return this._gcsSettings.internalValue;
  }

  // gcs_v2_settings - computed: false, optional: true, required: false
  private _gcsV2Settings = new GoogleChronicleFeedDetailsGcsV2SettingsOutputReference(this, "gcs_v2_settings");
  public get gcsV2Settings() {
    return this._gcsV2Settings;
  }
  public putGcsV2Settings(value: GoogleChronicleFeedDetailsGcsV2Settings) {
    this._gcsV2Settings.internalValue = value;
  }
  public resetGcsV2Settings() {
    this._gcsV2Settings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get gcsV2SettingsInput() {
    return this._gcsV2Settings.internalValue;
  }

  // google_cloud_identity_device_users_settings - computed: false, optional: true, required: false
  private _googleCloudIdentityDeviceUsersSettings = new GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettingsOutputReference(this, "google_cloud_identity_device_users_settings");
  public get googleCloudIdentityDeviceUsersSettings() {
    return this._googleCloudIdentityDeviceUsersSettings;
  }
  public putGoogleCloudIdentityDeviceUsersSettings(value: GoogleChronicleFeedDetailsGoogleCloudIdentityDeviceUsersSettings) {
    this._googleCloudIdentityDeviceUsersSettings.internalValue = value;
  }
  public resetGoogleCloudIdentityDeviceUsersSettings() {
    this._googleCloudIdentityDeviceUsersSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get googleCloudIdentityDeviceUsersSettingsInput() {
    return this._googleCloudIdentityDeviceUsersSettings.internalValue;
  }

  // google_cloud_identity_devices_settings - computed: false, optional: true, required: false
  private _googleCloudIdentityDevicesSettings = new GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettingsOutputReference(this, "google_cloud_identity_devices_settings");
  public get googleCloudIdentityDevicesSettings() {
    return this._googleCloudIdentityDevicesSettings;
  }
  public putGoogleCloudIdentityDevicesSettings(value: GoogleChronicleFeedDetailsGoogleCloudIdentityDevicesSettings) {
    this._googleCloudIdentityDevicesSettings.internalValue = value;
  }
  public resetGoogleCloudIdentityDevicesSettings() {
    this._googleCloudIdentityDevicesSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get googleCloudIdentityDevicesSettingsInput() {
    return this._googleCloudIdentityDevicesSettings.internalValue;
  }

  // google_cloud_storage_event_driven_settings - computed: false, optional: true, required: false
  private _googleCloudStorageEventDrivenSettings = new GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettingsOutputReference(this, "google_cloud_storage_event_driven_settings");
  public get googleCloudStorageEventDrivenSettings() {
    return this._googleCloudStorageEventDrivenSettings;
  }
  public putGoogleCloudStorageEventDrivenSettings(value: GoogleChronicleFeedDetailsGoogleCloudStorageEventDrivenSettings) {
    this._googleCloudStorageEventDrivenSettings.internalValue = value;
  }
  public resetGoogleCloudStorageEventDrivenSettings() {
    this._googleCloudStorageEventDrivenSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get googleCloudStorageEventDrivenSettingsInput() {
    return this._googleCloudStorageEventDrivenSettings.internalValue;
  }

  // http_settings - computed: false, optional: true, required: false
  private _httpSettings = new GoogleChronicleFeedDetailsHttpSettingsOutputReference(this, "http_settings");
  public get httpSettings() {
    return this._httpSettings;
  }
  public putHttpSettings(value: GoogleChronicleFeedDetailsHttpSettings) {
    this._httpSettings.internalValue = value;
  }
  public resetHttpSettings() {
    this._httpSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpSettingsInput() {
    return this._httpSettings.internalValue;
  }

  // https_push_amazon_kinesis_firehose_settings - computed: false, optional: true, required: false
  private _httpsPushAmazonKinesisFirehoseSettings = new GoogleChronicleFeedDetailsHttpsPushWebhookSettingsOutputReference(this, "https_push_amazon_kinesis_firehose_settings");
  public get httpsPushAmazonKinesisFirehoseSettings() {
    return this._httpsPushAmazonKinesisFirehoseSettings;
  }
  public putHttpsPushAmazonKinesisFirehoseSettings(value: GoogleChronicleFeedDetailsHttpsPushAmazonKinesisFirehoseSettings) {
    this._httpsPushAmazonKinesisFirehoseSettings.internalValue = value;
  }
  public resetHttpsPushAmazonKinesisFirehoseSettings() {
    this._httpsPushAmazonKinesisFirehoseSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpsPushAmazonKinesisFirehoseSettingsInput(): GoogleChronicleFeedDetailsHttpsPushAmazonKinesisFirehoseSettings | undefined {
    return this._httpsPushAmazonKinesisFirehoseSettings.internalValue;
  }

  // https_push_google_cloud_pubsub_settings - computed: false, optional: true, required: false
  private _httpsPushGoogleCloudPubsubSettings = new GoogleChronicleFeedDetailsHttpsPushWebhookSettingsOutputReference(this, "https_push_google_cloud_pubsub_settings");
  public get httpsPushGoogleCloudPubsubSettings() {
    return this._httpsPushGoogleCloudPubsubSettings;
  }
  public putHttpsPushGoogleCloudPubsubSettings(value: GoogleChronicleFeedDetailsHttpsPushGoogleCloudPubsubSettings) {
    this._httpsPushGoogleCloudPubsubSettings.internalValue = value;
  }
  public resetHttpsPushGoogleCloudPubsubSettings() {
    this._httpsPushGoogleCloudPubsubSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpsPushGoogleCloudPubsubSettingsInput(): GoogleChronicleFeedDetailsHttpsPushGoogleCloudPubsubSettings | undefined {
    return this._httpsPushGoogleCloudPubsubSettings.internalValue;
  }

  // https_push_webhook_settings - computed: false, optional: true, required: false
  private _httpsPushWebhookSettings = new GoogleChronicleFeedDetailsHttpsPushWebhookSettingsOutputReference(this, "https_push_webhook_settings");
  public get httpsPushWebhookSettings() {
    return this._httpsPushWebhookSettings;
  }
  public putHttpsPushWebhookSettings(value: GoogleChronicleFeedDetailsHttpsPushWebhookSettings) {
    this._httpsPushWebhookSettings.internalValue = value;
  }
  public resetHttpsPushWebhookSettings() {
    this._httpsPushWebhookSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpsPushWebhookSettingsInput() {
    return this._httpsPushWebhookSettings.internalValue;
  }

  // imperva_waf_settings - computed: false, optional: true, required: false
  private _impervaWafSettings = new GoogleChronicleFeedDetailsImpervaWafSettingsOutputReference(this, "imperva_waf_settings");
  public get impervaWafSettings() {
    return this._impervaWafSettings;
  }
  public putImpervaWafSettings(value: GoogleChronicleFeedDetailsImpervaWafSettings) {
    this._impervaWafSettings.internalValue = value;
  }
  public resetImpervaWafSettings() {
    this._impervaWafSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get impervaWafSettingsInput() {
    return this._impervaWafSettings.internalValue;
  }

  // mandiant_ioc_settings - computed: false, optional: true, required: false
  private _mandiantIocSettings = new GoogleChronicleFeedDetailsMandiantIocSettingsOutputReference(this, "mandiant_ioc_settings");
  public get mandiantIocSettings() {
    return this._mandiantIocSettings;
  }
  public putMandiantIocSettings(value: GoogleChronicleFeedDetailsMandiantIocSettings) {
    this._mandiantIocSettings.internalValue = value;
  }
  public resetMandiantIocSettings() {
    this._mandiantIocSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mandiantIocSettingsInput() {
    return this._mandiantIocSettings.internalValue;
  }

  // microsoft_graph_alert_settings - computed: false, optional: true, required: false
  private _microsoftGraphAlertSettings = new GoogleChronicleFeedDetailsAzureAdSettingsOutputReference(this, "microsoft_graph_alert_settings");
  public get microsoftGraphAlertSettings() {
    return this._microsoftGraphAlertSettings;
  }
  public putMicrosoftGraphAlertSettings(value: GoogleChronicleFeedDetailsMicrosoftGraphAlertSettings) {
    this._microsoftGraphAlertSettings.internalValue = value;
  }
  public resetMicrosoftGraphAlertSettings() {
    this._microsoftGraphAlertSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get microsoftGraphAlertSettingsInput(): GoogleChronicleFeedDetailsMicrosoftGraphAlertSettings | undefined {
    return this._microsoftGraphAlertSettings.internalValue;
  }

  // microsoft_security_center_alert_settings - computed: false, optional: true, required: false
  private _microsoftSecurityCenterAlertSettings = new GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettingsOutputReference(this, "microsoft_security_center_alert_settings");
  public get microsoftSecurityCenterAlertSettings() {
    return this._microsoftSecurityCenterAlertSettings;
  }
  public putMicrosoftSecurityCenterAlertSettings(value: GoogleChronicleFeedDetailsMicrosoftSecurityCenterAlertSettings) {
    this._microsoftSecurityCenterAlertSettings.internalValue = value;
  }
  public resetMicrosoftSecurityCenterAlertSettings() {
    this._microsoftSecurityCenterAlertSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get microsoftSecurityCenterAlertSettingsInput() {
    return this._microsoftSecurityCenterAlertSettings.internalValue;
  }

  // mimecast_mail_settings - computed: false, optional: true, required: false
  private _mimecastMailSettings = new GoogleChronicleFeedDetailsOktaSettingsOutputReference(this, "mimecast_mail_settings");
  public get mimecastMailSettings() {
    return this._mimecastMailSettings;
  }
  public putMimecastMailSettings(value: GoogleChronicleFeedDetailsMimecastMailSettings) {
    this._mimecastMailSettings.internalValue = value;
  }
  public resetMimecastMailSettings() {
    this._mimecastMailSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mimecastMailSettingsInput(): GoogleChronicleFeedDetailsMimecastMailSettings | undefined {
    return this._mimecastMailSettings.internalValue;
  }

  // mimecast_mail_v2_settings - computed: false, optional: true, required: false
  private _mimecastMailV2Settings = new GoogleChronicleFeedDetailsMimecastMailV2SettingsOutputReference(this, "mimecast_mail_v2_settings");
  public get mimecastMailV2Settings() {
    return this._mimecastMailV2Settings;
  }
  public putMimecastMailV2Settings(value: GoogleChronicleFeedDetailsMimecastMailV2Settings) {
    this._mimecastMailV2Settings.internalValue = value;
  }
  public resetMimecastMailV2Settings() {
    this._mimecastMailV2Settings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mimecastMailV2SettingsInput() {
    return this._mimecastMailV2Settings.internalValue;
  }

  // netskope_alert_settings - computed: false, optional: true, required: false
  private _netskopeAlertSettings = new GoogleChronicleFeedDetailsNetskopeAlertSettingsOutputReference(this, "netskope_alert_settings");
  public get netskopeAlertSettings() {
    return this._netskopeAlertSettings;
  }
  public putNetskopeAlertSettings(value: GoogleChronicleFeedDetailsNetskopeAlertSettings) {
    this._netskopeAlertSettings.internalValue = value;
  }
  public resetNetskopeAlertSettings() {
    this._netskopeAlertSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get netskopeAlertSettingsInput() {
    return this._netskopeAlertSettings.internalValue;
  }

  // netskope_alert_v2_settings - computed: false, optional: true, required: false
  private _netskopeAlertV2Settings = new GoogleChronicleFeedDetailsNetskopeAlertV2SettingsOutputReference(this, "netskope_alert_v2_settings");
  public get netskopeAlertV2Settings() {
    return this._netskopeAlertV2Settings;
  }
  public putNetskopeAlertV2Settings(value: GoogleChronicleFeedDetailsNetskopeAlertV2Settings) {
    this._netskopeAlertV2Settings.internalValue = value;
  }
  public resetNetskopeAlertV2Settings() {
    this._netskopeAlertV2Settings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get netskopeAlertV2SettingsInput() {
    return this._netskopeAlertV2Settings.internalValue;
  }

  // office365_settings - computed: false, optional: true, required: false
  private _office365Settings = new GoogleChronicleFeedDetailsOffice365SettingsOutputReference(this, "office365_settings");
  public get office365Settings() {
    return this._office365Settings;
  }
  public putOffice365Settings(value: GoogleChronicleFeedDetailsOffice365Settings) {
    this._office365Settings.internalValue = value;
  }
  public resetOffice365Settings() {
    this._office365Settings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get office365SettingsInput() {
    return this._office365Settings.internalValue;
  }

  // okta_settings - computed: false, optional: true, required: false
  private _oktaSettings = new GoogleChronicleFeedDetailsOktaSettingsOutputReference(this, "okta_settings");
  public get oktaSettings() {
    return this._oktaSettings;
  }
  public putOktaSettings(value: GoogleChronicleFeedDetailsOktaSettings) {
    this._oktaSettings.internalValue = value;
  }
  public resetOktaSettings() {
    this._oktaSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oktaSettingsInput() {
    return this._oktaSettings.internalValue;
  }

  // okta_user_context_settings - computed: false, optional: true, required: false
  private _oktaUserContextSettings = new GoogleChronicleFeedDetailsOktaUserContextSettingsOutputReference(this, "okta_user_context_settings");
  public get oktaUserContextSettings() {
    return this._oktaUserContextSettings;
  }
  public putOktaUserContextSettings(value: GoogleChronicleFeedDetailsOktaUserContextSettings) {
    this._oktaUserContextSettings.internalValue = value;
  }
  public resetOktaUserContextSettings() {
    this._oktaUserContextSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oktaUserContextSettingsInput() {
    return this._oktaUserContextSettings.internalValue;
  }

  // pan_ioc_settings - computed: false, optional: true, required: false
  private _panIocSettings = new GoogleChronicleFeedDetailsPanIocSettingsOutputReference(this, "pan_ioc_settings");
  public get panIocSettings() {
    return this._panIocSettings;
  }
  public putPanIocSettings(value: GoogleChronicleFeedDetailsPanIocSettings) {
    this._panIocSettings.internalValue = value;
  }
  public resetPanIocSettings() {
    this._panIocSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get panIocSettingsInput() {
    return this._panIocSettings.internalValue;
  }

  // pan_prisma_cloud_settings - computed: false, optional: true, required: false
  private _panPrismaCloudSettings = new GoogleChronicleFeedDetailsPanPrismaCloudSettingsOutputReference(this, "pan_prisma_cloud_settings");
  public get panPrismaCloudSettings() {
    return this._panPrismaCloudSettings;
  }
  public putPanPrismaCloudSettings(value: GoogleChronicleFeedDetailsPanPrismaCloudSettings) {
    this._panPrismaCloudSettings.internalValue = value;
  }
  public resetPanPrismaCloudSettings() {
    this._panPrismaCloudSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get panPrismaCloudSettingsInput() {
    return this._panPrismaCloudSettings.internalValue;
  }

  // proofpoint_mail_settings - computed: false, optional: true, required: false
  private _proofpointMailSettings = new GoogleChronicleFeedDetailsAnomaliSettingsOutputReference(this, "proofpoint_mail_settings");
  public get proofpointMailSettings() {
    return this._proofpointMailSettings;
  }
  public putProofpointMailSettings(value: GoogleChronicleFeedDetailsProofpointMailSettings) {
    this._proofpointMailSettings.internalValue = value;
  }
  public resetProofpointMailSettings() {
    this._proofpointMailSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get proofpointMailSettingsInput(): GoogleChronicleFeedDetailsProofpointMailSettings | undefined {
    return this._proofpointMailSettings.internalValue;
  }

  // proofpoint_on_demand_settings - computed: false, optional: true, required: false
  private _proofpointOnDemandSettings = new GoogleChronicleFeedDetailsProofpointOnDemandSettingsOutputReference(this, "proofpoint_on_demand_settings");
  public get proofpointOnDemandSettings() {
    return this._proofpointOnDemandSettings;
  }
  public putProofpointOnDemandSettings(value: GoogleChronicleFeedDetailsProofpointOnDemandSettings) {
    this._proofpointOnDemandSettings.internalValue = value;
  }
  public resetProofpointOnDemandSettings() {
    this._proofpointOnDemandSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get proofpointOnDemandSettingsInput() {
    return this._proofpointOnDemandSettings.internalValue;
  }

  // pubsub_settings - computed: false, optional: true, required: false
  private _pubsubSettings = new GoogleChronicleFeedDetailsPubsubSettingsOutputReference(this, "pubsub_settings");
  public get pubsubSettings() {
    return this._pubsubSettings;
  }
  public putPubsubSettings(value: GoogleChronicleFeedDetailsPubsubSettings) {
    this._pubsubSettings.internalValue = value;
  }
  public resetPubsubSettings() {
    this._pubsubSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get pubsubSettingsInput() {
    return this._pubsubSettings.internalValue;
  }

  // qualys_scan_settings - computed: false, optional: true, required: false
  private _qualysScanSettings = new GoogleChronicleFeedDetailsQualysScanSettingsOutputReference(this, "qualys_scan_settings");
  public get qualysScanSettings() {
    return this._qualysScanSettings;
  }
  public putQualysScanSettings(value: GoogleChronicleFeedDetailsQualysScanSettings) {
    this._qualysScanSettings.internalValue = value;
  }
  public resetQualysScanSettings() {
    this._qualysScanSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get qualysScanSettingsInput() {
    return this._qualysScanSettings.internalValue;
  }

  // qualys_vm_settings - computed: false, optional: true, required: false
  private _qualysVmSettings = new GoogleChronicleFeedDetailsDuoAuthSettingsOutputReference(this, "qualys_vm_settings");
  public get qualysVmSettings() {
    return this._qualysVmSettings;
  }
  public putQualysVmSettings(value: GoogleChronicleFeedDetailsQualysVmSettings) {
    this._qualysVmSettings.internalValue = value;
  }
  public resetQualysVmSettings() {
    this._qualysVmSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get qualysVmSettingsInput(): GoogleChronicleFeedDetailsQualysVmSettings | undefined {
    return this._qualysVmSettings.internalValue;
  }

  // rapid7_insight_settings - computed: false, optional: true, required: false
  private _rapid7InsightSettings = new GoogleChronicleFeedDetailsCortexXdrSettingsOutputReference(this, "rapid7_insight_settings");
  public get rapid7InsightSettings() {
    return this._rapid7InsightSettings;
  }
  public putRapid7InsightSettings(value: GoogleChronicleFeedDetailsRapid7InsightSettings) {
    this._rapid7InsightSettings.internalValue = value;
  }
  public resetRapid7InsightSettings() {
    this._rapid7InsightSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rapid7InsightSettingsInput(): GoogleChronicleFeedDetailsRapid7InsightSettings | undefined {
    return this._rapid7InsightSettings.internalValue;
  }

  // recorded_future_ioc_settings - computed: false, optional: true, required: false
  private _recordedFutureIocSettings = new GoogleChronicleFeedDetailsImpervaWafSettingsOutputReference(this, "recorded_future_ioc_settings");
  public get recordedFutureIocSettings() {
    return this._recordedFutureIocSettings;
  }
  public putRecordedFutureIocSettings(value: GoogleChronicleFeedDetailsRecordedFutureIocSettings) {
    this._recordedFutureIocSettings.internalValue = value;
  }
  public resetRecordedFutureIocSettings() {
    this._recordedFutureIocSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get recordedFutureIocSettingsInput(): GoogleChronicleFeedDetailsRecordedFutureIocSettings | undefined {
    return this._recordedFutureIocSettings.internalValue;
  }

  // rh_isac_ioc_settings - computed: false, optional: true, required: false
  private _rhIsacIocSettings = new GoogleChronicleFeedDetailsRhIsacIocSettingsOutputReference(this, "rh_isac_ioc_settings");
  public get rhIsacIocSettings() {
    return this._rhIsacIocSettings;
  }
  public putRhIsacIocSettings(value: GoogleChronicleFeedDetailsRhIsacIocSettings) {
    this._rhIsacIocSettings.internalValue = value;
  }
  public resetRhIsacIocSettings() {
    this._rhIsacIocSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rhIsacIocSettingsInput() {
    return this._rhIsacIocSettings.internalValue;
  }

  // salesforce_settings - computed: false, optional: true, required: false
  private _salesforceSettings = new GoogleChronicleFeedDetailsSalesforceSettingsOutputReference(this, "salesforce_settings");
  public get salesforceSettings() {
    return this._salesforceSettings;
  }
  public putSalesforceSettings(value: GoogleChronicleFeedDetailsSalesforceSettings) {
    this._salesforceSettings.internalValue = value;
  }
  public resetSalesforceSettings() {
    this._salesforceSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get salesforceSettingsInput() {
    return this._salesforceSettings.internalValue;
  }

  // sentinelone_alert_settings - computed: false, optional: true, required: false
  private _sentineloneAlertSettings = new GoogleChronicleFeedDetailsSentineloneAlertSettingsOutputReference(this, "sentinelone_alert_settings");
  public get sentineloneAlertSettings() {
    return this._sentineloneAlertSettings;
  }
  public putSentineloneAlertSettings(value: GoogleChronicleFeedDetailsSentineloneAlertSettings) {
    this._sentineloneAlertSettings.internalValue = value;
  }
  public resetSentineloneAlertSettings() {
    this._sentineloneAlertSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sentineloneAlertSettingsInput() {
    return this._sentineloneAlertSettings.internalValue;
  }

  // service_now_cmdb_settings - computed: false, optional: true, required: false
  private _serviceNowCmdbSettings = new GoogleChronicleFeedDetailsServiceNowCmdbSettingsOutputReference(this, "service_now_cmdb_settings");
  public get serviceNowCmdbSettings() {
    return this._serviceNowCmdbSettings;
  }
  public putServiceNowCmdbSettings(value: GoogleChronicleFeedDetailsServiceNowCmdbSettings) {
    this._serviceNowCmdbSettings.internalValue = value;
  }
  public resetServiceNowCmdbSettings() {
    this._serviceNowCmdbSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceNowCmdbSettingsInput() {
    return this._serviceNowCmdbSettings.internalValue;
  }

  // sftp_settings - computed: false, optional: true, required: false
  private _sftpSettings = new GoogleChronicleFeedDetailsSftpSettingsOutputReference(this, "sftp_settings");
  public get sftpSettings() {
    return this._sftpSettings;
  }
  public putSftpSettings(value: GoogleChronicleFeedDetailsSftpSettings) {
    this._sftpSettings.internalValue = value;
  }
  public resetSftpSettings() {
    this._sftpSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sftpSettingsInput() {
    return this._sftpSettings.internalValue;
  }

  // symantec_event_export_settings - computed: false, optional: true, required: false
  private _symantecEventExportSettings = new GoogleChronicleFeedDetailsSymantecEventExportSettingsOutputReference(this, "symantec_event_export_settings");
  public get symantecEventExportSettings() {
    return this._symantecEventExportSettings;
  }
  public putSymantecEventExportSettings(value: GoogleChronicleFeedDetailsSymantecEventExportSettings) {
    this._symantecEventExportSettings.internalValue = value;
  }
  public resetSymantecEventExportSettings() {
    this._symantecEventExportSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get symantecEventExportSettingsInput() {
    return this._symantecEventExportSettings.internalValue;
  }

  // thinkst_canary_settings - computed: false, optional: true, required: false
  private _thinkstCanarySettings = new GoogleChronicleFeedDetailsOktaSettingsOutputReference(this, "thinkst_canary_settings");
  public get thinkstCanarySettings() {
    return this._thinkstCanarySettings;
  }
  public putThinkstCanarySettings(value: GoogleChronicleFeedDetailsThinkstCanarySettings) {
    this._thinkstCanarySettings.internalValue = value;
  }
  public resetThinkstCanarySettings() {
    this._thinkstCanarySettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get thinkstCanarySettingsInput(): GoogleChronicleFeedDetailsThinkstCanarySettings | undefined {
    return this._thinkstCanarySettings.internalValue;
  }

  // threat_connect_ioc_settings - computed: false, optional: true, required: false
  private _threatConnectIocSettings = new GoogleChronicleFeedDetailsThreatConnectIocSettingsOutputReference(this, "threat_connect_ioc_settings");
  public get threatConnectIocSettings() {
    return this._threatConnectIocSettings;
  }
  public putThreatConnectIocSettings(value: GoogleChronicleFeedDetailsThreatConnectIocSettings) {
    this._threatConnectIocSettings.internalValue = value;
  }
  public resetThreatConnectIocSettings() {
    this._threatConnectIocSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get threatConnectIocSettingsInput() {
    return this._threatConnectIocSettings.internalValue;
  }

  // threat_connect_ioc_v3_settings - computed: false, optional: true, required: false
  private _threatConnectIocV3Settings = new GoogleChronicleFeedDetailsThreatConnectIocV3SettingsOutputReference(this, "threat_connect_ioc_v3_settings");
  public get threatConnectIocV3Settings() {
    return this._threatConnectIocV3Settings;
  }
  public putThreatConnectIocV3Settings(value: GoogleChronicleFeedDetailsThreatConnectIocV3Settings) {
    this._threatConnectIocV3Settings.internalValue = value;
  }
  public resetThreatConnectIocV3Settings() {
    this._threatConnectIocV3Settings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get threatConnectIocV3SettingsInput() {
    return this._threatConnectIocV3Settings.internalValue;
  }

  // trellix_hx_alerts_settings - computed: false, optional: true, required: false
  private _trellixHxAlertsSettings = new GoogleChronicleFeedDetailsTrellixHxAlertsSettingsOutputReference(this, "trellix_hx_alerts_settings");
  public get trellixHxAlertsSettings() {
    return this._trellixHxAlertsSettings;
  }
  public putTrellixHxAlertsSettings(value: GoogleChronicleFeedDetailsTrellixHxAlertsSettings) {
    this._trellixHxAlertsSettings.internalValue = value;
  }
  public resetTrellixHxAlertsSettings() {
    this._trellixHxAlertsSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get trellixHxAlertsSettingsInput() {
    return this._trellixHxAlertsSettings.internalValue;
  }

  // trellix_hx_bulk_acqs_settings - computed: false, optional: true, required: false
  private _trellixHxBulkAcqsSettings = new GoogleChronicleFeedDetailsTrellixHxHostsSettingsOutputReference(this, "trellix_hx_bulk_acqs_settings");
  public get trellixHxBulkAcqsSettings() {
    return this._trellixHxBulkAcqsSettings;
  }
  public putTrellixHxBulkAcqsSettings(value: GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettings) {
    this._trellixHxBulkAcqsSettings.internalValue = value;
  }
  public resetTrellixHxBulkAcqsSettings() {
    this._trellixHxBulkAcqsSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get trellixHxBulkAcqsSettingsInput(): GoogleChronicleFeedDetailsTrellixHxBulkAcqsSettings | undefined {
    return this._trellixHxBulkAcqsSettings.internalValue;
  }

  // trellix_hx_hosts_settings - computed: false, optional: true, required: false
  private _trellixHxHostsSettings = new GoogleChronicleFeedDetailsTrellixHxHostsSettingsOutputReference(this, "trellix_hx_hosts_settings");
  public get trellixHxHostsSettings() {
    return this._trellixHxHostsSettings;
  }
  public putTrellixHxHostsSettings(value: GoogleChronicleFeedDetailsTrellixHxHostsSettings) {
    this._trellixHxHostsSettings.internalValue = value;
  }
  public resetTrellixHxHostsSettings() {
    this._trellixHxHostsSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get trellixHxHostsSettingsInput() {
    return this._trellixHxHostsSettings.internalValue;
  }

  // webhook_settings - computed: false, optional: true, required: false
  private _webhookSettings = new GoogleChronicleFeedDetailsWebhookSettingsOutputReference(this, "webhook_settings");
  public get webhookSettings() {
    return this._webhookSettings;
  }
  public putWebhookSettings(value: GoogleChronicleFeedDetailsWebhookSettings) {
    this._webhookSettings.internalValue = value;
  }
  public resetWebhookSettings() {
    this._webhookSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get webhookSettingsInput() {
    return this._webhookSettings.internalValue;
  }

  // workday_settings - computed: false, optional: true, required: false
  private _workdaySettings = new GoogleChronicleFeedDetailsWorkdaySettingsOutputReference(this, "workday_settings");
  public get workdaySettings() {
    return this._workdaySettings;
  }
  public putWorkdaySettings(value: GoogleChronicleFeedDetailsWorkdaySettings) {
    this._workdaySettings.internalValue = value;
  }
  public resetWorkdaySettings() {
    this._workdaySettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workdaySettingsInput() {
    return this._workdaySettings.internalValue;
  }

  // workspace_activity_settings - computed: false, optional: true, required: false
  private _workspaceActivitySettings = new GoogleChronicleFeedDetailsWorkspaceActivitySettingsOutputReference(this, "workspace_activity_settings");
  public get workspaceActivitySettings() {
    return this._workspaceActivitySettings;
  }
  public putWorkspaceActivitySettings(value: GoogleChronicleFeedDetailsWorkspaceActivitySettings) {
    this._workspaceActivitySettings.internalValue = value;
  }
  public resetWorkspaceActivitySettings() {
    this._workspaceActivitySettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceActivitySettingsInput() {
    return this._workspaceActivitySettings.internalValue;
  }

  // workspace_alerts_settings - computed: false, optional: true, required: false
  private _workspaceAlertsSettings = new GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference(this, "workspace_alerts_settings");
  public get workspaceAlertsSettings() {
    return this._workspaceAlertsSettings;
  }
  public putWorkspaceAlertsSettings(value: GoogleChronicleFeedDetailsWorkspaceAlertsSettings) {
    this._workspaceAlertsSettings.internalValue = value;
  }
  public resetWorkspaceAlertsSettings() {
    this._workspaceAlertsSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceAlertsSettingsInput() {
    return this._workspaceAlertsSettings.internalValue;
  }

  // workspace_chrome_os_settings - computed: false, optional: true, required: false
  private _workspaceChromeOsSettings = new GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference(this, "workspace_chrome_os_settings");
  public get workspaceChromeOsSettings() {
    return this._workspaceChromeOsSettings;
  }
  public putWorkspaceChromeOsSettings(value: GoogleChronicleFeedDetailsWorkspaceChromeOsSettings) {
    this._workspaceChromeOsSettings.internalValue = value;
  }
  public resetWorkspaceChromeOsSettings() {
    this._workspaceChromeOsSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceChromeOsSettingsInput(): GoogleChronicleFeedDetailsWorkspaceChromeOsSettings | undefined {
    return this._workspaceChromeOsSettings.internalValue;
  }

  // workspace_groups_settings - computed: false, optional: true, required: false
  private _workspaceGroupsSettings = new GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference(this, "workspace_groups_settings");
  public get workspaceGroupsSettings() {
    return this._workspaceGroupsSettings;
  }
  public putWorkspaceGroupsSettings(value: GoogleChronicleFeedDetailsWorkspaceGroupsSettings) {
    this._workspaceGroupsSettings.internalValue = value;
  }
  public resetWorkspaceGroupsSettings() {
    this._workspaceGroupsSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceGroupsSettingsInput(): GoogleChronicleFeedDetailsWorkspaceGroupsSettings | undefined {
    return this._workspaceGroupsSettings.internalValue;
  }

  // workspace_mobile_settings - computed: false, optional: true, required: false
  private _workspaceMobileSettings = new GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference(this, "workspace_mobile_settings");
  public get workspaceMobileSettings() {
    return this._workspaceMobileSettings;
  }
  public putWorkspaceMobileSettings(value: GoogleChronicleFeedDetailsWorkspaceMobileSettings) {
    this._workspaceMobileSettings.internalValue = value;
  }
  public resetWorkspaceMobileSettings() {
    this._workspaceMobileSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceMobileSettingsInput(): GoogleChronicleFeedDetailsWorkspaceMobileSettings | undefined {
    return this._workspaceMobileSettings.internalValue;
  }

  // workspace_privileges_settings - computed: false, optional: true, required: false
  private _workspacePrivilegesSettings = new GoogleChronicleFeedDetailsWorkspaceAlertsSettingsOutputReference(this, "workspace_privileges_settings");
  public get workspacePrivilegesSettings() {
    return this._workspacePrivilegesSettings;
  }
  public putWorkspacePrivilegesSettings(value: GoogleChronicleFeedDetailsWorkspacePrivilegesSettings) {
    this._workspacePrivilegesSettings.internalValue = value;
  }
  public resetWorkspacePrivilegesSettings() {
    this._workspacePrivilegesSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspacePrivilegesSettingsInput(): GoogleChronicleFeedDetailsWorkspacePrivilegesSettings | undefined {
    return this._workspacePrivilegesSettings.internalValue;
  }

  // workspace_users_settings - computed: false, optional: true, required: false
  private _workspaceUsersSettings = new GoogleChronicleFeedDetailsWorkspaceUsersSettingsOutputReference(this, "workspace_users_settings");
  public get workspaceUsersSettings() {
    return this._workspaceUsersSettings;
  }
  public putWorkspaceUsersSettings(value: GoogleChronicleFeedDetailsWorkspaceUsersSettings) {
    this._workspaceUsersSettings.internalValue = value;
  }
  public resetWorkspaceUsersSettings() {
    this._workspaceUsersSettings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceUsersSettingsInput() {
    return this._workspaceUsersSettings.internalValue;
  }
}
export interface GoogleChronicleFeedFailureDetails {
}

export function googleChronicleFeedFailureDetailsToTerraform(struct?: GoogleChronicleFeedFailureDetailsOutputReference | GoogleChronicleFeedFailureDetails): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function googleChronicleFeedFailureDetailsToHclTerraform(struct?: GoogleChronicleFeedFailureDetailsOutputReference | GoogleChronicleFeedFailureDetails): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class GoogleChronicleFeedFailureDetailsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): GoogleChronicleFeedFailureDetails | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedFailureDetails | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // error_action - computed: true, optional: false, required: false
  public get errorAction() {
    return this.getStringAttribute('error_action');
  }

  // error_cause - computed: true, optional: false, required: false
  public get errorCause() {
    return this.getStringAttribute('error_cause');
  }

  // error_code - computed: true, optional: false, required: false
  public get errorCode() {
    return this.getStringAttribute('error_code');
  }

  // http_error_code - computed: true, optional: false, required: false
  public get httpErrorCode() {
    return this.getNumberAttribute('http_error_code');
  }
}
export interface GoogleChronicleFeedTimeouts {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#create GoogleChronicleFeed#create}
  */
  readonly create?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#delete GoogleChronicleFeed#delete}
  */
  readonly delete?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/google-beta/8.12.0/docs/resources/google_chronicle_feed#update GoogleChronicleFeed#update}
  */
  readonly update?: string;
}

export function googleChronicleFeedTimeoutsToTerraform(struct?: GoogleChronicleFeedTimeouts | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    create: cdktn.stringToTerraform(struct!.create),
    delete: cdktn.stringToTerraform(struct!.delete),
    update: cdktn.stringToTerraform(struct!.update),
  }
}


export function googleChronicleFeedTimeoutsToHclTerraform(struct?: GoogleChronicleFeedTimeouts | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    create: {
      value: cdktn.stringToHclTerraform(struct!.create),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    delete: {
      value: cdktn.stringToHclTerraform(struct!.delete),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    update: {
      value: cdktn.stringToHclTerraform(struct!.update),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GoogleChronicleFeedTimeoutsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GoogleChronicleFeedTimeouts | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._create !== undefined) {
      hasAnyValues = true;
      internalValueResult.create = this._create;
    }
    if (this._delete !== undefined) {
      hasAnyValues = true;
      internalValueResult.delete = this._delete;
    }
    if (this._update !== undefined) {
      hasAnyValues = true;
      internalValueResult.update = this._update;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GoogleChronicleFeedTimeouts | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._create = undefined;
      this._delete = undefined;
      this._update = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._create = value.create;
      this._delete = value.delete;
      this._update = value.update;
    }
  }

  // create - computed: false, optional: true, required: false
  private _create?: string; 
  public get create() {
    return this.getStringAttribute('create');
  }
  public set create(value: string) {
    this._create = value;
  }
  public resetCreate() {
    this._create = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get createInput() {
    return this._create;
  }

  // delete - computed: false, optional: true, required: false
  private _delete?: string; 
  public get delete() {
    return this.getStringAttribute('delete');
  }
  public set delete(value: string) {
    this._delete = value;
  }
  public resetDelete() {
    this._delete = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get deleteInput() {
    return this._delete;
  }

  // update - computed: false, optional: true, required: false
  private _update?: string; 
  public get update() {
    return this.getStringAttribute('update');
  }
  public set update(value: string) {
    this._update = value;
  }
  public resetUpdate() {
    this._update = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get updateInput() {
    return this._update;
  }
}
