export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-swe" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.swedenmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Swe" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sweden Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for public-sector market-entry compliance, statute governance, and regional-culture catalog management for Sweden (ISO3166 SWE), covering entity registration, procurement phases, statutory ob" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sweden-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryEntity": "entityId",
  "ProcurementPhase": "phaseId",
  "StatutoryObligation": "obligationId",
  "CultureCatalogEntry": "entryId",
  "ComplianceGovernor": "governorId",
  "MarketEntryStore": "storeId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  },
  "issue-compliance-decision": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "ingest-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entryId"
  },
  "verify-tax-registration": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "commit-store-transaction": {
    "objectType": "MarketEntryStore",
    "primaryKey": "storeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
