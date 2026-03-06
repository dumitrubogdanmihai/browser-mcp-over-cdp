{
  "domainName": "Storage",
  "types": [
    {
      "id": "SerializedStorageKey",
      "type": "string"
    },
    {
      "id": "StorageType",
      "description": "Enum of possible storage types.",
      "type": "string",
      "enum": [
        "cookies",
        "file_systems",
        "indexeddb",
        "local_storage",
        "shader_cache",
        "websql",
        "service_workers",
        "cache_storage",
        "interest_groups",
        "shared_storage",
        "storage_buckets",
        "all",
        "other"
      ]
    },
    {
      "id": "UsageForType",
      "description": "Usage for a storage type.",
      "type": "object",
      "properties": [
        {
          "name": "storageType",
          "description": "Name of storage type.",
          "$ref": "StorageType"
        },
        {
          "name": "usage",
          "description": "Storage usage (bytes).",
          "type": "number"
        }
      ]
    },
    {
      "id": "TrustTokens",
      "description": "Pair of issuer origin and number of available (signed, but not used) Trust\nTokens from that issuer.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "issuerOrigin",
          "type": "string"
        },
        {
          "name": "count",
          "type": "number"
        }
      ]
    },
    {
      "id": "InterestGroupAuctionId",
      "description": "Protected audience interest group auction identifier.",
      "type": "string"
    },
    {
      "id": "InterestGroupAccessType",
      "description": "Enum of interest group access types.",
      "type": "string",
      "enum": [
        "join",
        "leave",
        "update",
        "loaded",
        "bid",
        "win",
        "additionalBid",
        "additionalBidWin",
        "topLevelBid",
        "topLevelAdditionalBid",
        "clear"
      ]
    },
    {
      "id": "InterestGroupAuctionEventType",
      "description": "Enum of auction events.",
      "type": "string",
      "enum": [
        "started",
        "configResolved"
      ]
    },
    {
      "id": "InterestGroupAuctionFetchType",
      "description": "Enum of network fetches auctions can do.",
      "type": "string",
      "enum": [
        "bidderJs",
        "bidderWasm",
        "sellerJs",
        "bidderTrustedSignals",
        "sellerTrustedSignals"
      ]
    },
    {
      "id": "SharedStorageAccessScope",
      "description": "Enum of shared storage access scopes.",
      "type": "string",
      "enum": [
        "window",
        "sharedStorageWorklet",
        "protectedAudienceWorklet",
        "header"
      ]
    },
    {
      "id": "SharedStorageAccessMethod",
      "description": "Enum of shared storage access methods.",
      "type": "string",
      "enum": [
        "addModule",
        "createWorklet",
        "selectURL",
        "run",
        "batchUpdate",
        "set",
        "append",
        "delete",
        "clear",
        "get",
        "keys",
        "values",
        "entries",
        "length",
        "remainingBudget"
      ]
    },
    {
      "id": "SharedStorageEntry",
      "description": "Struct for a single key-value pair in an origin's shared storage.",
      "type": "object",
      "properties": [
        {
          "name": "key",
          "type": "string"
        },
        {
          "name": "value",
          "type": "string"
        }
      ]
    },
    {
      "id": "SharedStorageMetadata",
      "description": "Details for an origin's shared storage.",
      "type": "object",
      "properties": [
        {
          "name": "creationTime",
          "description": "Time when the origin's shared storage was last created.",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "length",
          "description": "Number of key-value pairs stored in origin's shared storage.",
          "type": "integer"
        },
        {
          "name": "remainingBudget",
          "description": "Current amount of bits of entropy remaining in the navigation budget.",
          "type": "number"
        },
        {
          "name": "bytesUsed",
          "description": "Total number of bytes stored as key-value pairs in origin's shared\nstorage.",
          "type": "integer"
        }
      ]
    },
    {
      "id": "SharedStoragePrivateAggregationConfig",
      "description": "Represents a dictionary object passed in as privateAggregationConfig to\nrun or selectURL.",
      "type": "object",
      "properties": [
        {
          "name": "aggregationCoordinatorOrigin",
          "description": "The chosen aggregation service deployment.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "contextId",
          "description": "The context ID provided.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "filteringIdMaxBytes",
          "description": "Configures the maximum size allowed for filtering IDs.",
          "type": "integer"
        },
        {
          "name": "maxContributions",
          "description": "The limit on the number of contributions in the final report.",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "id": "SharedStorageReportingMetadata",
      "description": "Pair of reporting metadata details for a candidate URL for `selectURL()`.",
      "type": "object",
      "properties": [
        {
          "name": "eventType",
          "type": "string"
        },
        {
          "name": "reportingUrl",
          "type": "string"
        }
      ]
    },
    {
      "id": "SharedStorageUrlWithMetadata",
      "description": "Bundles a candidate URL with its reporting metadata.",
      "type": "object",
      "properties": [
        {
          "name": "url",
          "description": "Spec of candidate URL.",
          "type": "string"
        },
        {
          "name": "reportingMetadata",
          "description": "Any associated reporting metadata.",
          "type": "array",
          "items": {
            "$ref": "SharedStorageReportingMetadata"
          }
        }
      ]
    },
    {
      "id": "SharedStorageAccessParams",
      "description": "Bundles the parameters for shared storage access events whose\npresence/absence can vary according to SharedStorageAccessType.",
      "type": "object",
      "properties": [
        {
          "name": "scriptSourceUrl",
          "description": "Spec of the module script URL.\nPresent only for SharedStorageAccessMethods: addModule and\ncreateWorklet.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "dataOrigin",
          "description": "String denoting \"context-origin\", \"script-origin\", or a custom\norigin to be used as the worklet's data origin.\nPresent only for SharedStorageAccessMethod: createWorklet.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "operationName",
          "description": "Name of the registered operation to be run.\nPresent only for SharedStorageAccessMethods: run and selectURL.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "operationId",
          "description": "ID of the operation call.\nPresent only for SharedStorageAccessMethods: run and selectURL.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "keepAlive",
          "description": "Whether or not to keep the worket alive for future run or selectURL\ncalls.\nPresent only for SharedStorageAccessMethods: run and selectURL.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "privateAggregationConfig",
          "description": "Configures the private aggregation options.\nPresent only for SharedStorageAccessMethods: run and selectURL.",
          "optional": true,
          "$ref": "SharedStoragePrivateAggregationConfig"
        },
        {
          "name": "serializedData",
          "description": "The operation's serialized data in bytes (converted to a string).\nPresent only for SharedStorageAccessMethods: run and selectURL.\nTODO(crbug.com/401011862): Consider updating this parameter to binary.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "urlsWithMetadata",
          "description": "Array of candidate URLs' specs, along with any associated metadata.\nPresent only for SharedStorageAccessMethod: selectURL.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "SharedStorageUrlWithMetadata"
          }
        },
        {
          "name": "urnUuid",
          "description": "Spec of the URN:UUID generated for a selectURL call.\nPresent only for SharedStorageAccessMethod: selectURL.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "key",
          "description": "Key for a specific entry in an origin's shared storage.\nPresent only for SharedStorageAccessMethods: set, append, delete, and\nget.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "value",
          "description": "Value for a specific entry in an origin's shared storage.\nPresent only for SharedStorageAccessMethods: set and append.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "ignoreIfPresent",
          "description": "Whether or not to set an entry for a key if that key is already present.\nPresent only for SharedStorageAccessMethod: set.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "workletOrdinal",
          "description": "A number denoting the (0-based) order of the worklet's\ncreation relative to all other shared storage worklets created by\ndocuments using the current storage partition.\nPresent only for SharedStorageAccessMethods: addModule, createWorklet.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "workletTargetId",
          "description": "Hex representation of the DevTools token used as the TargetID for the\nassociated shared storage worklet.\nPresent only for SharedStorageAccessMethods: addModule, createWorklet,\nrun, selectURL, and any other SharedStorageAccessMethod when the\nSharedStorageAccessScope is sharedStorageWorklet.",
          "optional": true,
          "$ref": "Target.TargetID"
        },
        {
          "name": "withLock",
          "description": "Name of the lock to be acquired, if present.\nOptionally present only for SharedStorageAccessMethods: batchUpdate,\nset, append, delete, and clear.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "batchUpdateId",
          "description": "If the method has been called as part of a batchUpdate, then this\nnumber identifies the batch to which it belongs.\nOptionally present only for SharedStorageAccessMethods:\nbatchUpdate (required), set, append, delete, and clear.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "batchSize",
          "description": "Number of modifier methods sent in batch.\nPresent only for SharedStorageAccessMethod: batchUpdate.",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "id": "StorageBucketsDurability",
      "type": "string",
      "enum": [
        "relaxed",
        "strict"
      ]
    },
    {
      "id": "StorageBucket",
      "type": "object",
      "properties": [
        {
          "name": "storageKey",
          "$ref": "SerializedStorageKey"
        },
        {
          "name": "name",
          "description": "If not specified, it is the default bucket of the storageKey.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "StorageBucketInfo",
      "type": "object",
      "properties": [
        {
          "name": "bucket",
          "$ref": "StorageBucket"
        },
        {
          "name": "id",
          "type": "string"
        },
        {
          "name": "expiration",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "quota",
          "description": "Storage quota (bytes).",
          "type": "number"
        },
        {
          "name": "persistent",
          "type": "boolean"
        },
        {
          "name": "durability",
          "$ref": "StorageBucketsDurability"
        }
      ]
    },
    {
      "id": "AttributionReportingSourceType",
      "experimental": true,
      "type": "string",
      "enum": [
        "navigation",
        "event"
      ]
    },
    {
      "id": "UnsignedInt64AsBase10",
      "experimental": true,
      "type": "string"
    },
    {
      "id": "UnsignedInt128AsBase16",
      "experimental": true,
      "type": "string"
    },
    {
      "id": "SignedInt64AsBase10",
      "experimental": true,
      "type": "string"
    },
    {
      "id": "AttributionReportingFilterDataEntry",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "key",
          "type": "string"
        },
        {
          "name": "values",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "id": "AttributionReportingFilterConfig",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "filterValues",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingFilterDataEntry"
          }
        },
        {
          "name": "lookbackWindow",
          "description": "duration in seconds",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "id": "AttributionReportingFilterPair",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "filters",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingFilterConfig"
          }
        },
        {
          "name": "notFilters",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingFilterConfig"
          }
        }
      ]
    },
    {
      "id": "AttributionReportingAggregationKeysEntry",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "key",
          "type": "string"
        },
        {
          "name": "value",
          "$ref": "UnsignedInt128AsBase16"
        }
      ]
    },
    {
      "id": "AttributionReportingEventReportWindows",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "start",
          "description": "duration in seconds",
          "type": "integer"
        },
        {
          "name": "ends",
          "description": "duration in seconds",
          "type": "array",
          "items": {
            "type": "integer"
          }
        }
      ]
    },
    {
      "id": "AttributionReportingTriggerDataMatching",
      "experimental": true,
      "type": "string",
      "enum": [
        "exact",
        "modulus"
      ]
    },
    {
      "id": "AttributionReportingAggregatableDebugReportingData",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "keyPiece",
          "$ref": "UnsignedInt128AsBase16"
        },
        {
          "name": "value",
          "description": "number instead of integer because not all uint32 can be represented by\nint",
          "type": "number"
        },
        {
          "name": "types",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "id": "AttributionReportingAggregatableDebugReportingConfig",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "budget",
          "description": "number instead of integer because not all uint32 can be represented by\nint, only present for source registrations",
          "optional": true,
          "type": "number"
        },
        {
          "name": "keyPiece",
          "$ref": "UnsignedInt128AsBase16"
        },
        {
          "name": "debugData",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingAggregatableDebugReportingData"
          }
        },
        {
          "name": "aggregationCoordinatorOrigin",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "AttributionScopesData",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "values",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "limit",
          "description": "number instead of integer because not all uint32 can be represented by\nint",
          "type": "number"
        },
        {
          "name": "maxEventStates",
          "type": "number"
        }
      ]
    },
    {
      "id": "AttributionReportingNamedBudgetDef",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "budget",
          "type": "integer"
        }
      ]
    },
    {
      "id": "AttributionReportingSourceRegistration",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "time",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "expiry",
          "description": "duration in seconds",
          "type": "integer"
        },
        {
          "name": "triggerData",
          "description": "number instead of integer because not all uint32 can be represented by\nint",
          "type": "array",
          "items": {
            "type": "number"
          }
        },
        {
          "name": "eventReportWindows",
          "$ref": "AttributionReportingEventReportWindows"
        },
        {
          "name": "aggregatableReportWindow",
          "description": "duration in seconds",
          "type": "integer"
        },
        {
          "name": "type",
          "$ref": "AttributionReportingSourceType"
        },
        {
          "name": "sourceOrigin",
          "type": "string"
        },
        {
          "name": "reportingOrigin",
          "type": "string"
        },
        {
          "name": "destinationSites",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "eventId",
          "$ref": "UnsignedInt64AsBase10"
        },
        {
          "name": "priority",
          "$ref": "SignedInt64AsBase10"
        },
        {
          "name": "filterData",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingFilterDataEntry"
          }
        },
        {
          "name": "aggregationKeys",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingAggregationKeysEntry"
          }
        },
        {
          "name": "debugKey",
          "optional": true,
          "$ref": "UnsignedInt64AsBase10"
        },
        {
          "name": "triggerDataMatching",
          "$ref": "AttributionReportingTriggerDataMatching"
        },
        {
          "name": "destinationLimitPriority",
          "$ref": "SignedInt64AsBase10"
        },
        {
          "name": "aggregatableDebugReportingConfig",
          "$ref": "AttributionReportingAggregatableDebugReportingConfig"
        },
        {
          "name": "scopesData",
          "optional": true,
          "$ref": "AttributionScopesData"
        },
        {
          "name": "maxEventLevelReports",
          "type": "integer"
        },
        {
          "name": "namedBudgets",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingNamedBudgetDef"
          }
        },
        {
          "name": "debugReporting",
          "type": "boolean"
        },
        {
          "name": "eventLevelEpsilon",
          "type": "number"
        }
      ]
    },
    {
      "id": "AttributionReportingSourceRegistrationResult",
      "experimental": true,
      "type": "string",
      "enum": [
        "success",
        "internalError",
        "insufficientSourceCapacity",
        "insufficientUniqueDestinationCapacity",
        "excessiveReportingOrigins",
        "prohibitedByBrowserPolicy",
        "successNoised",
        "destinationReportingLimitReached",
        "destinationGlobalLimitReached",
        "destinationBothLimitsReached",
        "reportingOriginsPerSiteLimitReached",
        "exceedsMaxChannelCapacity",
        "exceedsMaxScopesChannelCapacity",
        "exceedsMaxTriggerStateCardinality",
        "exceedsMaxEventStatesLimit",
        "destinationPerDayReportingLimitReached"
      ]
    },
    {
      "id": "AttributionReportingSourceRegistrationTimeConfig",
      "experimental": true,
      "type": "string",
      "enum": [
        "include",
        "exclude"
      ]
    },
    {
      "id": "AttributionReportingAggregatableValueDictEntry",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "key",
          "type": "string"
        },
        {
          "name": "value",
          "description": "number instead of integer because not all uint32 can be represented by\nint",
          "type": "number"
        },
        {
          "name": "filteringId",
          "$ref": "UnsignedInt64AsBase10"
        }
      ]
    },
    {
      "id": "AttributionReportingAggregatableValueEntry",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "values",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingAggregatableValueDictEntry"
          }
        },
        {
          "name": "filters",
          "$ref": "AttributionReportingFilterPair"
        }
      ]
    },
    {
      "id": "AttributionReportingEventTriggerData",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "data",
          "$ref": "UnsignedInt64AsBase10"
        },
        {
          "name": "priority",
          "$ref": "SignedInt64AsBase10"
        },
        {
          "name": "dedupKey",
          "optional": true,
          "$ref": "UnsignedInt64AsBase10"
        },
        {
          "name": "filters",
          "$ref": "AttributionReportingFilterPair"
        }
      ]
    },
    {
      "id": "AttributionReportingAggregatableTriggerData",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "keyPiece",
          "$ref": "UnsignedInt128AsBase16"
        },
        {
          "name": "sourceKeys",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "filters",
          "$ref": "AttributionReportingFilterPair"
        }
      ]
    },
    {
      "id": "AttributionReportingAggregatableDedupKey",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "dedupKey",
          "optional": true,
          "$ref": "UnsignedInt64AsBase10"
        },
        {
          "name": "filters",
          "$ref": "AttributionReportingFilterPair"
        }
      ]
    },
    {
      "id": "AttributionReportingNamedBudgetCandidate",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "name",
          "optional": true,
          "type": "string"
        },
        {
          "name": "filters",
          "$ref": "AttributionReportingFilterPair"
        }
      ]
    },
    {
      "id": "AttributionReportingTriggerRegistration",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "filters",
          "$ref": "AttributionReportingFilterPair"
        },
        {
          "name": "debugKey",
          "optional": true,
          "$ref": "UnsignedInt64AsBase10"
        },
        {
          "name": "aggregatableDedupKeys",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingAggregatableDedupKey"
          }
        },
        {
          "name": "eventTriggerData",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingEventTriggerData"
          }
        },
        {
          "name": "aggregatableTriggerData",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingAggregatableTriggerData"
          }
        },
        {
          "name": "aggregatableValues",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingAggregatableValueEntry"
          }
        },
        {
          "name": "aggregatableFilteringIdMaxBytes",
          "type": "integer"
        },
        {
          "name": "debugReporting",
          "type": "boolean"
        },
        {
          "name": "aggregationCoordinatorOrigin",
          "optional": true,
          "type": "string"
        },
        {
          "name": "sourceRegistrationTimeConfig",
          "$ref": "AttributionReportingSourceRegistrationTimeConfig"
        },
        {
          "name": "triggerContextId",
          "optional": true,
          "type": "string"
        },
        {
          "name": "aggregatableDebugReportingConfig",
          "$ref": "AttributionReportingAggregatableDebugReportingConfig"
        },
        {
          "name": "scopes",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "namedBudgets",
          "type": "array",
          "items": {
            "$ref": "AttributionReportingNamedBudgetCandidate"
          }
        }
      ]
    },
    {
      "id": "AttributionReportingEventLevelResult",
      "experimental": true,
      "type": "string",
      "enum": [
        "success",
        "successDroppedLowerPriority",
        "internalError",
        "noCapacityForAttributionDestination",
        "noMatchingSources",
        "deduplicated",
        "excessiveAttributions",
        "priorityTooLow",
        "neverAttributedSource",
        "excessiveReportingOrigins",
        "noMatchingSourceFilterData",
        "prohibitedByBrowserPolicy",
        "noMatchingConfigurations",
        "excessiveReports",
        "falselyAttributedSource",
        "reportWindowPassed",
        "notRegistered",
        "reportWindowNotStarted",
        "noMatchingTriggerData"
      ]
    },
    {
      "id": "AttributionReportingAggregatableResult",
      "experimental": true,
      "type": "string",
      "enum": [
        "success",
        "internalError",
        "noCapacityForAttributionDestination",
        "noMatchingSources",
        "excessiveAttributions",
        "excessiveReportingOrigins",
        "noHistograms",
        "insufficientBudget",
        "insufficientNamedBudget",
        "noMatchingSourceFilterData",
        "notRegistered",
        "prohibitedByBrowserPolicy",
        "deduplicated",
        "reportWindowPassed",
        "excessiveReports"
      ]
    },
    {
      "id": "AttributionReportingReportResult",
      "experimental": true,
      "type": "string",
      "enum": [
        "sent",
        "prohibited",
        "failedToAssemble",
        "expired"
      ]
    },
    {
      "id": "RelatedWebsiteSet",
      "description": "A single Related Website Set object.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "primarySites",
          "description": "The primary site of this set, along with the ccTLDs if there is any.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "associatedSites",
          "description": "The associated sites of this set, along with the ccTLDs if there is any.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "serviceSites",
          "description": "The service sites of this set, along with the ccTLDs if there is any.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "getStorageKeyForFrame",
      "description": "Returns a storage key given a frame id.\nDeprecated. Please use Storage.getStorageKey instead.",
      "deprecated": true,
      "parameters": [
        {
          "name": "frameId",
          "$ref": "Page.FrameId"
        }
      ],
      "returns": [
        {
          "name": "storageKey",
          "$ref": "SerializedStorageKey"
        }
      ]
    },
    {
      "name": "getStorageKey",
      "description": "Returns storage key for the given frame. If no frame ID is provided,\nthe storage key of the target executing this command is returned.",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "optional": true,
          "$ref": "Page.FrameId"
        }
      ],
      "returns": [
        {
          "name": "storageKey",
          "$ref": "SerializedStorageKey"
        }
      ]
    },
    {
      "name": "clearDataForOrigin",
      "description": "Clears storage for origin.",
      "parameters": [
        {
          "name": "origin",
          "description": "Security origin.",
          "type": "string"
        },
        {
          "name": "storageTypes",
          "description": "Comma separated list of StorageType to clear.",
          "type": "string"
        }
      ]
    },
    {
      "name": "clearDataForStorageKey",
      "description": "Clears storage for storage key.",
      "parameters": [
        {
          "name": "storageKey",
          "description": "Storage key.",
          "type": "string"
        },
        {
          "name": "storageTypes",
          "description": "Comma separated list of StorageType to clear.",
          "type": "string"
        }
      ]
    },
    {
      "name": "getCookies",
      "description": "Returns all browser cookies.",
      "parameters": [
        {
          "name": "browserContextId",
          "description": "Browser context to use when called on the browser endpoint.",
          "optional": true,
          "$ref": "Browser.BrowserContextID"
        }
      ],
      "returns": [
        {
          "name": "cookies",
          "description": "Array of cookie objects.",
          "type": "array",
          "items": {
            "$ref": "Network.Cookie"
          }
        }
      ]
    },
    {
      "name": "setCookies",
      "description": "Sets given cookies.",
      "parameters": [
        {
          "name": "cookies",
          "description": "Cookies to be set.",
          "type": "array",
          "items": {
            "$ref": "Network.CookieParam"
          }
        },
        {
          "name": "browserContextId",
          "description": "Browser context to use when called on the browser endpoint.",
          "optional": true,
          "$ref": "Browser.BrowserContextID"
        }
      ]
    },
    {
      "name": "clearCookies",
      "description": "Clears cookies.",
      "parameters": [
        {
          "name": "browserContextId",
          "description": "Browser context to use when called on the browser endpoint.",
          "optional": true,
          "$ref": "Browser.BrowserContextID"
        }
      ]
    },
    {
      "name": "getUsageAndQuota",
      "description": "Returns usage and quota in bytes.",
      "parameters": [
        {
          "name": "origin",
          "description": "Security origin.",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "usage",
          "description": "Storage usage (bytes).",
          "type": "number"
        },
        {
          "name": "quota",
          "description": "Storage quota (bytes).",
          "type": "number"
        },
        {
          "name": "overrideActive",
          "description": "Whether or not the origin has an active storage quota override",
          "type": "boolean"
        },
        {
          "name": "usageBreakdown",
          "description": "Storage usage per type (bytes).",
          "type": "array",
          "items": {
            "$ref": "UsageForType"
          }
        }
      ]
    },
    {
      "name": "overrideQuotaForOrigin",
      "description": "Override quota for the specified origin",
      "experimental": true,
      "parameters": [
        {
          "name": "origin",
          "description": "Security origin.",
          "type": "string"
        },
        {
          "name": "quotaSize",
          "description": "The quota size (in bytes) to override the original quota with.\nIf this is called multiple times, the overridden quota will be equal to\nthe quotaSize provided in the final call. If this is called without\nspecifying a quotaSize, the quota will be reset to the default value for\nthe specified origin. If this is called multiple times with different\norigins, the override will be maintained for each origin until it is\ndisabled (called without a quotaSize).",
          "optional": true,
          "type": "number"
        }
      ]
    },
    {
      "name": "trackCacheStorageForOrigin",
      "description": "Registers origin to be notified when an update occurs to its cache storage list.",
      "parameters": [
        {
          "name": "origin",
          "description": "Security origin.",
          "type": "string"
        }
      ]
    },
    {
      "name": "trackCacheStorageForStorageKey",
      "description": "Registers storage key to be notified when an update occurs to its cache storage list.",
      "parameters": [
        {
          "name": "storageKey",
          "description": "Storage key.",
          "type": "string"
        }
      ]
    },
    {
      "name": "trackIndexedDBForOrigin",
      "description": "Registers origin to be notified when an update occurs to its IndexedDB.",
      "parameters": [
        {
          "name": "origin",
          "description": "Security origin.",
          "type": "string"
        }
      ]
    },
    {
      "name": "trackIndexedDBForStorageKey",
      "description": "Registers storage key to be notified when an update occurs to its IndexedDB.",
      "parameters": [
        {
          "name": "storageKey",
          "description": "Storage key.",
          "type": "string"
        }
      ]
    },
    {
      "name": "untrackCacheStorageForOrigin",
      "description": "Unregisters origin from receiving notifications for cache storage.",
      "parameters": [
        {
          "name": "origin",
          "description": "Security origin.",
          "type": "string"
        }
      ]
    },
    {
      "name": "untrackCacheStorageForStorageKey",
      "description": "Unregisters storage key from receiving notifications for cache storage.",
      "parameters": [
        {
          "name": "storageKey",
          "description": "Storage key.",
          "type": "string"
        }
      ]
    },
    {
      "name": "untrackIndexedDBForOrigin",
      "description": "Unregisters origin from receiving notifications for IndexedDB.",
      "parameters": [
        {
          "name": "origin",
          "description": "Security origin.",
          "type": "string"
        }
      ]
    },
    {
      "name": "untrackIndexedDBForStorageKey",
      "description": "Unregisters storage key from receiving notifications for IndexedDB.",
      "parameters": [
        {
          "name": "storageKey",
          "description": "Storage key.",
          "type": "string"
        }
      ]
    },
    {
      "name": "getTrustTokens",
      "description": "Returns the number of stored Trust Tokens per issuer for the\ncurrent browsing context.",
      "experimental": true,
      "returns": [
        {
          "name": "tokens",
          "type": "array",
          "items": {
            "$ref": "TrustTokens"
          }
        }
      ]
    },
    {
      "name": "clearTrustTokens",
      "description": "Removes all Trust Tokens issued by the provided issuerOrigin.\nLeaves other stored data, including the issuer's Redemption Records, intact.",
      "experimental": true,
      "parameters": [
        {
          "name": "issuerOrigin",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "didDeleteTokens",
          "description": "True if any tokens were deleted, false otherwise.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "getInterestGroupDetails",
      "description": "Gets details for a named interest group.",
      "experimental": true,
      "parameters": [
        {
          "name": "ownerOrigin",
          "type": "string"
        },
        {
          "name": "name",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "details",
          "description": "This largely corresponds to:\nhttps://wicg.github.io/turtledove/#dictdef-generatebidinterestgroup\nbut has absolute expirationTime instead of relative lifetimeMs and\nalso adds joiningOrigin.",
          "type": "object"
        }
      ]
    },
    {
      "name": "setInterestGroupTracking",
      "description": "Enables/Disables issuing of interestGroupAccessed events.",
      "experimental": true,
      "parameters": [
        {
          "name": "enable",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setInterestGroupAuctionTracking",
      "description": "Enables/Disables issuing of interestGroupAuctionEventOccurred and\ninterestGroupAuctionNetworkRequestCreated.",
      "experimental": true,
      "parameters": [
        {
          "name": "enable",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "getSharedStorageMetadata",
      "description": "Gets metadata for an origin's shared storage.",
      "experimental": true,
      "parameters": [
        {
          "name": "ownerOrigin",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "metadata",
          "$ref": "SharedStorageMetadata"
        }
      ]
    },
    {
      "name": "getSharedStorageEntries",
      "description": "Gets the entries in an given origin's shared storage.",
      "experimental": true,
      "parameters": [
        {
          "name": "ownerOrigin",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "entries",
          "type": "array",
          "items": {
            "$ref": "SharedStorageEntry"
          }
        }
      ]
    },
    {
      "name": "setSharedStorageEntry",
      "description": "Sets entry with `key` and `value` for a given origin's shared storage.",
      "experimental": true,
      "parameters": [
        {
          "name": "ownerOrigin",
          "type": "string"
        },
        {
          "name": "key",
          "type": "string"
        },
        {
          "name": "value",
          "type": "string"
        },
        {
          "name": "ignoreIfPresent",
          "description": "If `ignoreIfPresent` is included and true, then only sets the entry if\n`key` doesn't already exist.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "deleteSharedStorageEntry",
      "description": "Deletes entry for `key` (if it exists) for a given origin's shared storage.",
      "experimental": true,
      "parameters": [
        {
          "name": "ownerOrigin",
          "type": "string"
        },
        {
          "name": "key",
          "type": "string"
        }
      ]
    },
    {
      "name": "clearSharedStorageEntries",
      "description": "Clears all entries for a given origin's shared storage.",
      "experimental": true,
      "parameters": [
        {
          "name": "ownerOrigin",
          "type": "string"
        }
      ]
    },
    {
      "name": "resetSharedStorageBudget",
      "description": "Resets the budget for `ownerOrigin` by clearing all budget withdrawals.",
      "experimental": true,
      "parameters": [
        {
          "name": "ownerOrigin",
          "type": "string"
        }
      ]
    },
    {
      "name": "setSharedStorageTracking",
      "description": "Enables/disables issuing of sharedStorageAccessed events.",
      "experimental": true,
      "parameters": [
        {
          "name": "enable",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setStorageBucketTracking",
      "description": "Set tracking for a storage key's buckets.",
      "experimental": true,
      "parameters": [
        {
          "name": "storageKey",
          "type": "string"
        },
        {
          "name": "enable",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "deleteStorageBucket",
      "description": "Deletes the Storage Bucket with the given storage key and bucket name.",
      "experimental": true,
      "parameters": [
        {
          "name": "bucket",
          "$ref": "StorageBucket"
        }
      ]
    },
    {
      "name": "runBounceTrackingMitigations",
      "description": "Deletes state for sites identified as potential bounce trackers, immediately.",
      "experimental": true,
      "returns": [
        {
          "name": "deletedSites",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "name": "setAttributionReportingLocalTestingMode",
      "description": "https://wicg.github.io/attribution-reporting-api/",
      "experimental": true,
      "parameters": [
        {
          "name": "enabled",
          "description": "If enabled, noise is suppressed and reports are sent immediately.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setAttributionReportingTracking",
      "description": "Enables/disables issuing of Attribution Reporting events.",
      "experimental": true,
      "parameters": [
        {
          "name": "enable",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "sendPendingAttributionReports",
      "description": "Sends all pending Attribution Reports immediately, regardless of their\nscheduled report time.",
      "experimental": true,
      "returns": [
        {
          "name": "numSent",
          "description": "The number of reports that were sent.",
          "type": "integer"
        }
      ]
    },
    {
      "name": "getRelatedWebsiteSets",
      "description": "Returns the effective Related Website Sets in use by this profile for the browser\nsession. The effective Related Website Sets will not change during a browser session.",
      "experimental": true,
      "returns": [
        {
          "name": "sets",
          "type": "array",
          "items": {
            "$ref": "RelatedWebsiteSet"
          }
        }
      ]
    },
    {
      "name": "getAffectedUrlsForThirdPartyCookieMetadata",
      "description": "Returns the list of URLs from a page and its embedded resources that match\nexisting grace period URL pattern rules.\nhttps://developers.google.com/privacy-sandbox/cookies/temporary-exceptions/grace-period",
      "experimental": true,
      "parameters": [
        {
          "name": "firstPartyUrl",
          "description": "The URL of the page currently being visited.",
          "type": "string"
        },
        {
          "name": "thirdPartyUrls",
          "description": "The list of embedded resource URLs from the page.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ],
      "returns": [
        {
          "name": "matchedUrls",
          "description": "Array of matching URLs. If there is a primary pattern match for the first-\nparty URL, only the first-party URL is returned in the array.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "name": "setProtectedAudienceKAnonymity",
      "parameters": [
        {
          "name": "owner",
          "type": "string"
        },
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "hashes",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    }
  ],
  "events": [
    {
      "name": "cacheStorageContentUpdated",
      "description": "A cache's contents have been modified.",
      "parameters": [
        {
          "name": "origin",
          "description": "Origin to update.",
          "type": "string"
        },
        {
          "name": "storageKey",
          "description": "Storage key to update.",
          "type": "string"
        },
        {
          "name": "bucketId",
          "description": "Storage bucket to update.",
          "type": "string"
        },
        {
          "name": "cacheName",
          "description": "Name of cache in origin.",
          "type": "string"
        }
      ]
    },
    {
      "name": "cacheStorageListUpdated",
      "description": "A cache has been added/deleted.",
      "parameters": [
        {
          "name": "origin",
          "description": "Origin to update.",
          "type": "string"
        },
        {
          "name": "storageKey",
          "description": "Storage key to update.",
          "type": "string"
        },
        {
          "name": "bucketId",
          "description": "Storage bucket to update.",
          "type": "string"
        }
      ]
    },
    {
      "name": "indexedDBContentUpdated",
      "description": "The origin's IndexedDB object store has been modified.",
      "parameters": [
        {
          "name": "origin",
          "description": "Origin to update.",
          "type": "string"
        },
        {
          "name": "storageKey",
          "description": "Storage key to update.",
          "type": "string"
        },
        {
          "name": "bucketId",
          "description": "Storage bucket to update.",
          "type": "string"
        },
        {
          "name": "databaseName",
          "description": "Database to update.",
          "type": "string"
        },
        {
          "name": "objectStoreName",
          "description": "ObjectStore to update.",
          "type": "string"
        }
      ]
    },
    {
      "name": "indexedDBListUpdated",
      "description": "The origin's IndexedDB database list has been modified.",
      "parameters": [
        {
          "name": "origin",
          "description": "Origin to update.",
          "type": "string"
        },
        {
          "name": "storageKey",
          "description": "Storage key to update.",
          "type": "string"
        },
        {
          "name": "bucketId",
          "description": "Storage bucket to update.",
          "type": "string"
        }
      ]
    },
    {
      "name": "interestGroupAccessed",
      "description": "One of the interest groups was accessed. Note that these events are global\nto all targets sharing an interest group store.",
      "parameters": [
        {
          "name": "accessTime",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "type",
          "$ref": "InterestGroupAccessType"
        },
        {
          "name": "ownerOrigin",
          "type": "string"
        },
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "componentSellerOrigin",
          "description": "For topLevelBid/topLevelAdditionalBid, and when appropriate,\nwin and additionalBidWin",
          "optional": true,
          "type": "string"
        },
        {
          "name": "bid",
          "description": "For bid or somethingBid event, if done locally and not on a server.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "bidCurrency",
          "optional": true,
          "type": "string"
        },
        {
          "name": "uniqueAuctionId",
          "description": "For non-global events --- links to interestGroupAuctionEvent",
          "optional": true,
          "$ref": "InterestGroupAuctionId"
        }
      ]
    },
    {
      "name": "interestGroupAuctionEventOccurred",
      "description": "An auction involving interest groups is taking place. These events are\ntarget-specific.",
      "parameters": [
        {
          "name": "eventTime",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "type",
          "$ref": "InterestGroupAuctionEventType"
        },
        {
          "name": "uniqueAuctionId",
          "$ref": "InterestGroupAuctionId"
        },
        {
          "name": "parentAuctionId",
          "description": "Set for child auctions.",
          "optional": true,
          "$ref": "InterestGroupAuctionId"
        },
        {
          "name": "auctionConfig",
          "description": "Set for started and configResolved",
          "optional": true,
          "type": "object"
        }
      ]
    },
    {
      "name": "interestGroupAuctionNetworkRequestCreated",
      "description": "Specifies which auctions a particular network fetch may be related to, and\nin what role. Note that it is not ordered with respect to\nNetwork.requestWillBeSent (but will happen before loadingFinished\nloadingFailed).",
      "parameters": [
        {
          "name": "type",
          "$ref": "InterestGroupAuctionFetchType"
        },
        {
          "name": "requestId",
          "$ref": "Network.RequestId"
        },
        {
          "name": "auctions",
          "description": "This is the set of the auctions using the worklet that issued this\nrequest.  In the case of trusted signals, it's possible that only some of\nthem actually care about the keys being queried.",
          "type": "array",
          "items": {
            "$ref": "InterestGroupAuctionId"
          }
        }
      ]
    },
    {
      "name": "sharedStorageAccessed",
      "description": "Shared storage was accessed by the associated page.\nThe following parameters are included in all events.",
      "parameters": [
        {
          "name": "accessTime",
          "description": "Time of the access.",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "scope",
          "description": "Enum value indicating the access scope.",
          "$ref": "SharedStorageAccessScope"
        },
        {
          "name": "method",
          "description": "Enum value indicating the Shared Storage API method invoked.",
          "$ref": "SharedStorageAccessMethod"
        },
        {
          "name": "mainFrameId",
          "description": "DevTools Frame Token for the primary frame tree's root.",
          "$ref": "Page.FrameId"
        },
        {
          "name": "ownerOrigin",
          "description": "Serialization of the origin owning the Shared Storage data.",
          "type": "string"
        },
        {
          "name": "ownerSite",
          "description": "Serialization of the site owning the Shared Storage data.",
          "type": "string"
        },
        {
          "name": "params",
          "description": "The sub-parameters wrapped by `params` are all optional and their\npresence/absence depends on `type`.",
          "$ref": "SharedStorageAccessParams"
        }
      ]
    },
    {
      "name": "sharedStorageWorkletOperationExecutionFinished",
      "description": "A shared storage run or selectURL operation finished its execution.\nThe following parameters are included in all events.",
      "parameters": [
        {
          "name": "finishedTime",
          "description": "Time that the operation finished.",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "executionTime",
          "description": "Time, in microseconds, from start of shared storage JS API call until\nend of operation execution in the worklet.",
          "type": "integer"
        },
        {
          "name": "method",
          "description": "Enum value indicating the Shared Storage API method invoked.",
          "$ref": "SharedStorageAccessMethod"
        },
        {
          "name": "operationId",
          "description": "ID of the operation call.",
          "type": "string"
        },
        {
          "name": "workletTargetId",
          "description": "Hex representation of the DevTools token used as the TargetID for the\nassociated shared storage worklet.",
          "$ref": "Target.TargetID"
        },
        {
          "name": "mainFrameId",
          "description": "DevTools Frame Token for the primary frame tree's root.",
          "$ref": "Page.FrameId"
        },
        {
          "name": "ownerOrigin",
          "description": "Serialization of the origin owning the Shared Storage data.",
          "type": "string"
        }
      ]
    },
    {
      "name": "storageBucketCreatedOrUpdated",
      "parameters": [
        {
          "name": "bucketInfo",
          "$ref": "StorageBucketInfo"
        }
      ]
    },
    {
      "name": "storageBucketDeleted",
      "parameters": [
        {
          "name": "bucketId",
          "type": "string"
        }
      ]
    },
    {
      "name": "attributionReportingSourceRegistered",
      "experimental": true,
      "parameters": [
        {
          "name": "registration",
          "$ref": "AttributionReportingSourceRegistration"
        },
        {
          "name": "result",
          "$ref": "AttributionReportingSourceRegistrationResult"
        }
      ]
    },
    {
      "name": "attributionReportingTriggerRegistered",
      "experimental": true,
      "parameters": [
        {
          "name": "registration",
          "$ref": "AttributionReportingTriggerRegistration"
        },
        {
          "name": "eventLevel",
          "$ref": "AttributionReportingEventLevelResult"
        },
        {
          "name": "aggregatable",
          "$ref": "AttributionReportingAggregatableResult"
        }
      ]
    },
    {
      "name": "attributionReportingReportSent",
      "experimental": true,
      "parameters": [
        {
          "name": "url",
          "type": "string"
        },
        {
          "name": "body",
          "type": "object"
        },
        {
          "name": "result",
          "$ref": "AttributionReportingReportResult"
        },
        {
          "name": "netError",
          "description": "If result is `sent`, populated with net/HTTP status.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "netErrorName",
          "optional": true,
          "type": "string"
        },
        {
          "name": "httpStatusCode",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "name": "attributionReportingVerboseDebugReportSent",
      "experimental": true,
      "parameters": [
        {
          "name": "url",
          "type": "string"
        },
        {
          "name": "body",
          "optional": true,
          "type": "array",
          "items": {
            "type": "object"
          }
        },
        {
          "name": "netError",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "netErrorName",
          "optional": true,
          "type": "string"
        },
        {
          "name": "httpStatusCode",
          "optional": true,
          "type": "integer"
        }
      ]
    }
  ]
}