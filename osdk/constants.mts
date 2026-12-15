export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-gbr" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gbrmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Gbr" as const;
export const ONTOLOGY_DISPLAY_NAME = "GBR Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the United Kingdom public-sector market-entry and procurement compliance actor, covering entity registration, VAT verification, statutory obligations, and regional-culture catalog entries" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gbr-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryEntity": "entityId",
  "StatutoryObligation": "obligationId",
  "ComplianceCheck": "checkId",
  "CultureCatalogEntry": "catalogEntryId",
  "MarketEntryPhase": "phaseId",
  "GovernorDirective": "directiveId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "verify-vat-registration": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "execute-compliance-check": {
    "objectType": "ComplianceCheck",
    "primaryKey": "checkId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "issue-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "directiveId"
  },
  "ingest-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "catalogEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
