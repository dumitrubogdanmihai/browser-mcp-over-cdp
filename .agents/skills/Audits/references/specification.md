{
  "domainName": "Audits",
  "domainDescription": "Audits domain allows investigation of page violations and possible improvements.",
  "types": [
    {
      "id": "AffectedCookie",
      "description": "Information about a cookie that is affected by an inspector issue.",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "The following three properties uniquely identify a cookie",
          "type": "string"
        },
        {
          "name": "path",
          "type": "string"
        },
        {
          "name": "domain",
          "type": "string"
        }
      ]
    },
    {
      "id": "AffectedRequest",
      "description": "Information about a request that is affected by an inspector issue.",
      "type": "object",
      "properties": [
        {
          "name": "requestId",
          "description": "The unique request id.",
          "optional": true,
          "$ref": "Network.RequestId"
        },
        {
          "name": "url",
          "type": "string"
        }
      ]
    },
    {
      "id": "AffectedFrame",
      "description": "Information about the frame affected by an inspector issue.",
      "type": "object",
      "properties": [
        {
          "name": "frameId",
          "$ref": "Page.FrameId"
        }
      ]
    },
    {
      "id": "CookieExclusionReason",
      "type": "string",
      "enum": [
        "ExcludeSameSiteUnspecifiedTreatedAsLax",
        "ExcludeSameSiteNoneInsecure",
        "ExcludeSameSiteLax",
        "ExcludeSameSiteStrict",
        "ExcludeDomainNonASCII",
        "ExcludeThirdPartyCookieBlockedInFirstPartySet",
        "ExcludeThirdPartyPhaseout",
        "ExcludePortMismatch",
        "ExcludeSchemeMismatch"
      ]
    },
    {
      "id": "CookieWarningReason",
      "type": "string",
      "enum": [
        "WarnSameSiteUnspecifiedCrossSiteContext",
        "WarnSameSiteNoneInsecure",
        "WarnSameSiteUnspecifiedLaxAllowUnsafe",
        "WarnSameSiteStrictLaxDowngradeStrict",
        "WarnSameSiteStrictCrossDowngradeStrict",
        "WarnSameSiteStrictCrossDowngradeLax",
        "WarnSameSiteLaxCrossDowngradeStrict",
        "WarnSameSiteLaxCrossDowngradeLax",
        "WarnAttributeValueExceedsMaxSize",
        "WarnDomainNonASCII",
        "WarnThirdPartyPhaseout",
        "WarnCrossSiteRedirectDowngradeChangesInclusion",
        "WarnDeprecationTrialMetadata",
        "WarnThirdPartyCookieHeuristic"
      ]
    },
    {
      "id": "CookieOperation",
      "type": "string",
      "enum": [
        "SetCookie",
        "ReadCookie"
      ]
    },
    {
      "id": "InsightType",
      "description": "Represents the category of insight that a cookie issue falls under.",
      "type": "string",
      "enum": [
        "GitHubResource",
        "GracePeriod",
        "Heuristics"
      ]
    },
    {
      "id": "CookieIssueInsight",
      "description": "Information about the suggested solution to a cookie issue.",
      "type": "object",
      "properties": [
        {
          "name": "type",
          "$ref": "InsightType"
        },
        {
          "name": "tableEntryUrl",
          "description": "Link to table entry in third-party cookie migration readiness list.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "CookieIssueDetails",
      "description": "This information is currently necessary, as the front-end has a difficult\ntime finding a specific cookie. With this, we can convey specific error\ninformation without the cookie.",
      "type": "object",
      "properties": [
        {
          "name": "cookie",
          "description": "If AffectedCookie is not set then rawCookieLine contains the raw\nSet-Cookie header string. This hints at a problem where the\ncookie line is syntactically or semantically malformed in a way\nthat no valid cookie could be created.",
          "optional": true,
          "$ref": "AffectedCookie"
        },
        {
          "name": "rawCookieLine",
          "optional": true,
          "type": "string"
        },
        {
          "name": "cookieWarningReasons",
          "type": "array",
          "items": {
            "$ref": "CookieWarningReason"
          }
        },
        {
          "name": "cookieExclusionReasons",
          "type": "array",
          "items": {
            "$ref": "CookieExclusionReason"
          }
        },
        {
          "name": "operation",
          "description": "Optionally identifies the site-for-cookies and the cookie url, which\nmay be used by the front-end as additional context.",
          "$ref": "CookieOperation"
        },
        {
          "name": "siteForCookies",
          "optional": true,
          "type": "string"
        },
        {
          "name": "cookieUrl",
          "optional": true,
          "type": "string"
        },
        {
          "name": "request",
          "optional": true,
          "$ref": "AffectedRequest"
        },
        {
          "name": "insight",
          "description": "The recommended solution to the issue.",
          "optional": true,
          "$ref": "CookieIssueInsight"
        }
      ]
    },
    {
      "id": "PerformanceIssueType",
      "type": "string",
      "enum": [
        "DocumentCookie"
      ]
    },
    {
      "id": "PerformanceIssueDetails",
      "description": "Details for a performance issue.",
      "type": "object",
      "properties": [
        {
          "name": "performanceIssueType",
          "$ref": "PerformanceIssueType"
        },
        {
          "name": "sourceCodeLocation",
          "optional": true,
          "$ref": "SourceCodeLocation"
        }
      ]
    },
    {
      "id": "MixedContentResolutionStatus",
      "type": "string",
      "enum": [
        "MixedContentBlocked",
        "MixedContentAutomaticallyUpgraded",
        "MixedContentWarning"
      ]
    },
    {
      "id": "MixedContentResourceType",
      "type": "string",
      "enum": [
        "AttributionSrc",
        "Audio",
        "Beacon",
        "CSPReport",
        "Download",
        "EventSource",
        "Favicon",
        "Font",
        "Form",
        "Frame",
        "Image",
        "Import",
        "JSON",
        "Manifest",
        "Ping",
        "PluginData",
        "PluginResource",
        "Prefetch",
        "Resource",
        "Script",
        "ServiceWorker",
        "SharedWorker",
        "SpeculationRules",
        "Stylesheet",
        "Track",
        "Video",
        "Worker",
        "XMLHttpRequest",
        "XSLT"
      ]
    },
    {
      "id": "MixedContentIssueDetails",
      "type": "object",
      "properties": [
        {
          "name": "resourceType",
          "description": "The type of resource causing the mixed content issue (css, js, iframe,\nform,...). Marked as optional because it is mapped to from\nblink::mojom::RequestContextType, which will be replaced\nby network::mojom::RequestDestination",
          "optional": true,
          "$ref": "MixedContentResourceType"
        },
        {
          "name": "resolutionStatus",
          "description": "The way the mixed content issue is being resolved.",
          "$ref": "MixedContentResolutionStatus"
        },
        {
          "name": "insecureURL",
          "description": "The unsafe http url causing the mixed content issue.",
          "type": "string"
        },
        {
          "name": "mainResourceURL",
          "description": "The url responsible for the call to an unsafe url.",
          "type": "string"
        },
        {
          "name": "request",
          "description": "The mixed content request.\nDoes not always exist (e.g. for unsafe form submission urls).",
          "optional": true,
          "$ref": "AffectedRequest"
        },
        {
          "name": "frame",
          "description": "Optional because not every mixed content issue is necessarily linked to a frame.",
          "optional": true,
          "$ref": "AffectedFrame"
        }
      ]
    },
    {
      "id": "BlockedByResponseReason",
      "description": "Enum indicating the reason a response has been blocked. These reasons are\nrefinements of the net error BLOCKED_BY_RESPONSE.",
      "type": "string",
      "enum": [
        "CoepFrameResourceNeedsCoepHeader",
        "CoopSandboxedIFrameCannotNavigateToCoopPage",
        "CorpNotSameOrigin",
        "CorpNotSameOriginAfterDefaultedToSameOriginByCoep",
        "CorpNotSameOriginAfterDefaultedToSameOriginByDip",
        "CorpNotSameOriginAfterDefaultedToSameOriginByCoepAndDip",
        "CorpNotSameSite",
        "SRIMessageSignatureMismatch"
      ]
    },
    {
      "id": "BlockedByResponseIssueDetails",
      "description": "Details for a request that has been blocked with the BLOCKED_BY_RESPONSE\ncode. Currently only used for COEP/COOP, but may be extended to include\nsome CSP errors in the future.",
      "type": "object",
      "properties": [
        {
          "name": "request",
          "$ref": "AffectedRequest"
        },
        {
          "name": "parentFrame",
          "optional": true,
          "$ref": "AffectedFrame"
        },
        {
          "name": "blockedFrame",
          "optional": true,
          "$ref": "AffectedFrame"
        },
        {
          "name": "reason",
          "$ref": "BlockedByResponseReason"
        }
      ]
    },
    {
      "id": "HeavyAdResolutionStatus",
      "type": "string",
      "enum": [
        "HeavyAdBlocked",
        "HeavyAdWarning"
      ]
    },
    {
      "id": "HeavyAdReason",
      "type": "string",
      "enum": [
        "NetworkTotalLimit",
        "CpuTotalLimit",
        "CpuPeakLimit"
      ]
    },
    {
      "id": "HeavyAdIssueDetails",
      "type": "object",
      "properties": [
        {
          "name": "resolution",
          "description": "The resolution status, either blocking the content or warning.",
          "$ref": "HeavyAdResolutionStatus"
        },
        {
          "name": "reason",
          "description": "The reason the ad was blocked, total network or cpu or peak cpu.",
          "$ref": "HeavyAdReason"
        },
        {
          "name": "frame",
          "description": "The frame that was blocked.",
          "$ref": "AffectedFrame"
        }
      ]
    },
    {
      "id": "ContentSecurityPolicyViolationType",
      "type": "string",
      "enum": [
        "kInlineViolation",
        "kEvalViolation",
        "kURLViolation",
        "kSRIViolation",
        "kTrustedTypesSinkViolation",
        "kTrustedTypesPolicyViolation",
        "kWasmEvalViolation"
      ]
    },
    {
      "id": "SourceCodeLocation",
      "type": "object",
      "properties": [
        {
          "name": "scriptId",
          "optional": true,
          "$ref": "Runtime.ScriptId"
        },
        {
          "name": "url",
          "type": "string"
        },
        {
          "name": "lineNumber",
          "type": "integer"
        },
        {
          "name": "columnNumber",
          "type": "integer"
        }
      ]
    },
    {
      "id": "ContentSecurityPolicyIssueDetails",
      "type": "object",
      "properties": [
        {
          "name": "blockedURL",
          "description": "The url not included in allowed sources.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "violatedDirective",
          "description": "Specific directive that is violated, causing the CSP issue.",
          "type": "string"
        },
        {
          "name": "isReportOnly",
          "type": "boolean"
        },
        {
          "name": "contentSecurityPolicyViolationType",
          "$ref": "ContentSecurityPolicyViolationType"
        },
        {
          "name": "frameAncestor",
          "optional": true,
          "$ref": "AffectedFrame"
        },
        {
          "name": "sourceCodeLocation",
          "optional": true,
          "$ref": "SourceCodeLocation"
        },
        {
          "name": "violatingNodeId",
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        }
      ]
    },
    {
      "id": "SharedArrayBufferIssueType",
      "type": "string",
      "enum": [
        "TransferIssue",
        "CreationIssue"
      ]
    },
    {
      "id": "SharedArrayBufferIssueDetails",
      "description": "Details for a issue arising from an SAB being instantiated in, or\ntransferred to a context that is not cross-origin isolated.",
      "type": "object",
      "properties": [
        {
          "name": "sourceCodeLocation",
          "$ref": "SourceCodeLocation"
        },
        {
          "name": "isWarning",
          "type": "boolean"
        },
        {
          "name": "type",
          "$ref": "SharedArrayBufferIssueType"
        }
      ]
    },
    {
      "id": "LowTextContrastIssueDetails",
      "type": "object",
      "properties": [
        {
          "name": "violatingNodeId",
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "violatingNodeSelector",
          "type": "string"
        },
        {
          "name": "contrastRatio",
          "type": "number"
        },
        {
          "name": "thresholdAA",
          "type": "number"
        },
        {
          "name": "thresholdAAA",
          "type": "number"
        },
        {
          "name": "fontSize",
          "type": "string"
        },
        {
          "name": "fontWeight",
          "type": "string"
        }
      ]
    },
    {
      "id": "CorsIssueDetails",
      "description": "Details for a CORS related issue, e.g. a warning or error related to\nCORS RFC1918 enforcement.",
      "type": "object",
      "properties": [
        {
          "name": "corsErrorStatus",
          "$ref": "Network.CorsErrorStatus"
        },
        {
          "name": "isWarning",
          "type": "boolean"
        },
        {
          "name": "request",
          "$ref": "AffectedRequest"
        },
        {
          "name": "location",
          "optional": true,
          "$ref": "SourceCodeLocation"
        },
        {
          "name": "initiatorOrigin",
          "optional": true,
          "type": "string"
        },
        {
          "name": "resourceIPAddressSpace",
          "optional": true,
          "$ref": "Network.IPAddressSpace"
        },
        {
          "name": "clientSecurityState",
          "optional": true,
          "$ref": "Network.ClientSecurityState"
        }
      ]
    },
    {
      "id": "AttributionReportingIssueType",
      "type": "string",
      "enum": [
        "PermissionPolicyDisabled",
        "UntrustworthyReportingOrigin",
        "InsecureContext",
        "InvalidHeader",
        "InvalidRegisterTriggerHeader",
        "SourceAndTriggerHeaders",
        "SourceIgnored",
        "TriggerIgnored",
        "OsSourceIgnored",
        "OsTriggerIgnored",
        "InvalidRegisterOsSourceHeader",
        "InvalidRegisterOsTriggerHeader",
        "WebAndOsHeaders",
        "NoWebOrOsSupport",
        "NavigationRegistrationWithoutTransientUserActivation",
        "InvalidInfoHeader",
        "NoRegisterSourceHeader",
        "NoRegisterTriggerHeader",
        "NoRegisterOsSourceHeader",
        "NoRegisterOsTriggerHeader",
        "NavigationRegistrationUniqueScopeAlreadySet"
      ]
    },
    {
      "id": "SharedDictionaryError",
      "type": "string",
      "enum": [
        "UseErrorCrossOriginNoCorsRequest",
        "UseErrorDictionaryLoadFailure",
        "UseErrorMatchingDictionaryNotUsed",
        "UseErrorUnexpectedContentDictionaryHeader",
        "WriteErrorCossOriginNoCorsRequest",
        "WriteErrorDisallowedBySettings",
        "WriteErrorExpiredResponse",
        "WriteErrorFeatureDisabled",
        "WriteErrorInsufficientResources",
        "WriteErrorInvalidMatchField",
        "WriteErrorInvalidStructuredHeader",
        "WriteErrorInvalidTTLField",
        "WriteErrorNavigationRequest",
        "WriteErrorNoMatchField",
        "WriteErrorNonIntegerTTLField",
        "WriteErrorNonListMatchDestField",
        "WriteErrorNonSecureContext",
        "WriteErrorNonStringIdField",
        "WriteErrorNonStringInMatchDestList",
        "WriteErrorNonStringMatchField",
        "WriteErrorNonTokenTypeField",
        "WriteErrorRequestAborted",
        "WriteErrorShuttingDown",
        "WriteErrorTooLongIdField",
        "WriteErrorUnsupportedType"
      ]
    },
    {
      "id": "SRIMessageSignatureError",
      "type": "string",
      "enum": [
        "MissingSignatureHeader",
        "MissingSignatureInputHeader",
        "InvalidSignatureHeader",
        "InvalidSignatureInputHeader",
        "SignatureHeaderValueIsNotByteSequence",
        "SignatureHeaderValueIsParameterized",
        "SignatureHeaderValueIsIncorrectLength",
        "SignatureInputHeaderMissingLabel",
        "SignatureInputHeaderValueNotInnerList",
        "SignatureInputHeaderValueMissingComponents",
        "SignatureInputHeaderInvalidComponentType",
        "SignatureInputHeaderInvalidComponentName",
        "SignatureInputHeaderInvalidHeaderComponentParameter",
        "SignatureInputHeaderInvalidDerivedComponentParameter",
        "SignatureInputHeaderKeyIdLength",
        "SignatureInputHeaderInvalidParameter",
        "SignatureInputHeaderMissingRequiredParameters",
        "ValidationFailedSignatureExpired",
        "ValidationFailedInvalidLength",
        "ValidationFailedSignatureMismatch",
        "ValidationFailedIntegrityMismatch"
      ]
    },
    {
      "id": "UnencodedDigestError",
      "type": "string",
      "enum": [
        "MalformedDictionary",
        "UnknownAlgorithm",
        "IncorrectDigestType",
        "IncorrectDigestLength"
      ]
    },
    {
      "id": "ConnectionAllowlistError",
      "type": "string",
      "enum": [
        "InvalidHeader",
        "MoreThanOneList",
        "ItemNotInnerList",
        "InvalidAllowlistItemType",
        "ReportingEndpointNotToken",
        "InvalidUrlPattern"
      ]
    },
    {
      "id": "AttributionReportingIssueDetails",
      "description": "Details for issues around \"Attribution Reporting API\" usage.\nExplainer: https://github.com/WICG/attribution-reporting-api",
      "type": "object",
      "properties": [
        {
          "name": "violationType",
          "$ref": "AttributionReportingIssueType"
        },
        {
          "name": "request",
          "optional": true,
          "$ref": "AffectedRequest"
        },
        {
          "name": "violatingNodeId",
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "invalidParameter",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "QuirksModeIssueDetails",
      "description": "Details for issues about documents in Quirks Mode\nor Limited Quirks Mode that affects page layouting.",
      "type": "object",
      "properties": [
        {
          "name": "isLimitedQuirksMode",
          "description": "If false, it means the document's mode is \"quirks\"\ninstead of \"limited-quirks\".",
          "type": "boolean"
        },
        {
          "name": "documentNodeId",
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "url",
          "type": "string"
        },
        {
          "name": "frameId",
          "$ref": "Page.FrameId"
        },
        {
          "name": "loaderId",
          "$ref": "Network.LoaderId"
        }
      ]
    },
    {
      "id": "NavigatorUserAgentIssueDetails",
      "deprecated": true,
      "type": "object",
      "properties": [
        {
          "name": "url",
          "type": "string"
        },
        {
          "name": "location",
          "optional": true,
          "$ref": "SourceCodeLocation"
        }
      ]
    },
    {
      "id": "SharedDictionaryIssueDetails",
      "type": "object",
      "properties": [
        {
          "name": "sharedDictionaryError",
          "$ref": "SharedDictionaryError"
        },
        {
          "name": "request",
          "$ref": "AffectedRequest"
        }
      ]
    },
    {
      "id": "SRIMessageSignatureIssueDetails",
      "type": "object",
      "properties": [
        {
          "name": "error",
          "$ref": "SRIMessageSignatureError"
        },
        {
          "name": "signatureBase",
          "type": "string"
        },
        {
          "name": "integrityAssertions",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "request",
          "$ref": "AffectedRequest"
        }
      ]
    },
    {
      "id": "UnencodedDigestIssueDetails",
      "type": "object",
      "properties": [
        {
          "name": "error",
          "$ref": "UnencodedDigestError"
        },
        {
          "name": "request",
          "$ref": "AffectedRequest"
        }
      ]
    },
    {
      "id": "ConnectionAllowlistIssueDetails",
      "type": "object",
      "properties": [
        {
          "name": "error",
          "$ref": "ConnectionAllowlistError"
        },
        {
          "name": "request",
          "$ref": "AffectedRequest"
        }
      ]
    },
    {
      "id": "GenericIssueErrorType",
      "type": "string",
      "enum": [
        "FormLabelForNameError",
        "FormDuplicateIdForInputError",
        "FormInputWithNoLabelError",
        "FormAutocompleteAttributeEmptyError",
        "FormEmptyIdAndNameAttributesForInputError",
        "FormAriaLabelledByToNonExistingIdError",
        "FormInputAssignedAutocompleteValueToIdOrNameAttributeError",
        "FormLabelHasNeitherForNorNestedInputError",
        "FormLabelForMatchesNonExistingIdError",
        "FormInputHasWrongButWellIntendedAutocompleteValueError",
        "ResponseWasBlockedByORB",
        "NavigationEntryMarkedSkippable",
        "AutofillAndManualTextPolicyControlledFeaturesInfo",
        "AutofillPolicyControlledFeatureInfo",
        "ManualTextPolicyControlledFeatureInfo"
      ]
    },
    {
      "id": "GenericIssueDetails",
      "description": "Depending on the concrete errorType, different properties are set.",
      "type": "object",
      "properties": [
        {
          "name": "errorType",
          "description": "Issues with the same errorType are aggregated in the frontend.",
          "$ref": "GenericIssueErrorType"
        },
        {
          "name": "frameId",
          "optional": true,
          "$ref": "Page.FrameId"
        },
        {
          "name": "violatingNodeId",
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "violatingNodeAttribute",
          "optional": true,
          "type": "string"
        },
        {
          "name": "request",
          "optional": true,
          "$ref": "AffectedRequest"
        }
      ]
    },
    {
      "id": "DeprecationIssueDetails",
      "description": "This issue tracks information needed to print a deprecation message.\nhttps://source.chromium.org/chromium/chromium/src/+/main:third_party/blink/renderer/core/frame/third_party/blink/renderer/core/frame/deprecation/README.md",
      "type": "object",
      "properties": [
        {
          "name": "affectedFrame",
          "optional": true,
          "$ref": "AffectedFrame"
        },
        {
          "name": "sourceCodeLocation",
          "$ref": "SourceCodeLocation"
        },
        {
          "name": "type",
          "description": "One of the deprecation names from third_party/blink/renderer/core/frame/deprecation/deprecation.json5",
          "type": "string"
        }
      ]
    },
    {
      "id": "BounceTrackingIssueDetails",
      "description": "This issue warns about sites in the redirect chain of a finished navigation\nthat may be flagged as trackers and have their state cleared if they don't\nreceive a user interaction. Note that in this context 'site' means eTLD+1.\nFor example, if the URL `https://example.test:80/bounce` was in the\nredirect chain, the site reported would be `example.test`.",
      "type": "object",
      "properties": [
        {
          "name": "trackingSites",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "id": "CookieDeprecationMetadataIssueDetails",
      "description": "This issue warns about third-party sites that are accessing cookies on the\ncurrent page, and have been permitted due to having a global metadata grant.\nNote that in this context 'site' means eTLD+1. For example, if the URL\n`https://example.test:80/web_page` was accessing cookies, the site reported\nwould be `example.test`.",
      "type": "object",
      "properties": [
        {
          "name": "allowedSites",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "optOutPercentage",
          "type": "number"
        },
        {
          "name": "isOptOutTopLevel",
          "type": "boolean"
        },
        {
          "name": "operation",
          "$ref": "CookieOperation"
        }
      ]
    },
    {
      "id": "ClientHintIssueReason",
      "type": "string",
      "enum": [
        "MetaTagAllowListInvalidOrigin",
        "MetaTagModifiedHTML"
      ]
    },
    {
      "id": "FederatedAuthRequestIssueDetails",
      "type": "object",
      "properties": [
        {
          "name": "federatedAuthRequestIssueReason",
          "$ref": "FederatedAuthRequestIssueReason"
        }
      ]
    },
    {
      "id": "FederatedAuthRequestIssueReason",
      "description": "Represents the failure reason when a federated authentication reason fails.\nShould be updated alongside RequestIdTokenStatus in\nthird_party/blink/public/mojom/devtools/inspector_issue.mojom to include\nall cases except for success.",
      "type": "string",
      "enum": [
        "ShouldEmbargo",
        "TooManyRequests",
        "WellKnownHttpNotFound",
        "WellKnownNoResponse",
        "WellKnownInvalidResponse",
        "WellKnownListEmpty",
        "WellKnownInvalidContentType",
        "ConfigNotInWellKnown",
        "WellKnownTooBig",
        "ConfigHttpNotFound",
        "ConfigNoResponse",
        "ConfigInvalidResponse",
        "ConfigInvalidContentType",
        "IdpNotPotentiallyTrustworthy",
        "DisabledInSettings",
        "DisabledInFlags",
        "ErrorFetchingSignin",
        "InvalidSigninResponse",
        "AccountsHttpNotFound",
        "AccountsNoResponse",
        "AccountsInvalidResponse",
        "AccountsListEmpty",
        "AccountsInvalidContentType",
        "IdTokenHttpNotFound",
        "IdTokenNoResponse",
        "IdTokenInvalidResponse",
        "IdTokenIdpErrorResponse",
        "IdTokenCrossSiteIdpErrorResponse",
        "IdTokenInvalidRequest",
        "IdTokenInvalidContentType",
        "ErrorIdToken",
        "Canceled",
        "RpPageNotVisible",
        "SilentMediationFailure",
        "NotSignedInWithIdp",
        "MissingTransientUserActivation",
        "ReplacedByActiveMode",
        "RelyingPartyOriginIsOpaque",
        "TypeNotMatching",
        "UiDismissedNoEmbargo",
        "CorsError",
        "SuppressedBySegmentationPlatform"
      ]
    },
    {
      "id": "FederatedAuthUserInfoRequestIssueDetails",
      "type": "object",
      "properties": [
        {
          "name": "federatedAuthUserInfoRequestIssueReason",
          "$ref": "FederatedAuthUserInfoRequestIssueReason"
        }
      ]
    },
    {
      "id": "FederatedAuthUserInfoRequestIssueReason",
      "description": "Represents the failure reason when a getUserInfo() call fails.\nShould be updated alongside FederatedAuthUserInfoRequestResult in\nthird_party/blink/public/mojom/devtools/inspector_issue.mojom.",
      "type": "string",
      "enum": [
        "NotSameOrigin",
        "NotIframe",
        "NotPotentiallyTrustworthy",
        "NoApiPermission",
        "NotSignedInWithIdp",
        "NoAccountSharingPermission",
        "InvalidConfigOrWellKnown",
        "InvalidAccountsResponse",
        "NoReturningUserFromFetchedAccounts"
      ]
    },
    {
      "id": "ClientHintIssueDetails",
      "description": "This issue tracks client hints related issues. It's used to deprecate old\nfeatures, encourage the use of new ones, and provide general guidance.",
      "type": "object",
      "properties": [
        {
          "name": "sourceCodeLocation",
          "$ref": "SourceCodeLocation"
        },
        {
          "name": "clientHintIssueReason",
          "$ref": "ClientHintIssueReason"
        }
      ]
    },
    {
      "id": "FailedRequestInfo",
      "type": "object",
      "properties": [
        {
          "name": "url",
          "description": "The URL that failed to load.",
          "type": "string"
        },
        {
          "name": "failureMessage",
          "description": "The failure message for the failed request.",
          "type": "string"
        },
        {
          "name": "requestId",
          "optional": true,
          "$ref": "Network.RequestId"
        }
      ]
    },
    {
      "id": "PartitioningBlobURLInfo",
      "type": "string",
      "enum": [
        "BlockedCrossPartitionFetching",
        "EnforceNoopenerForNavigation"
      ]
    },
    {
      "id": "PartitioningBlobURLIssueDetails",
      "type": "object",
      "properties": [
        {
          "name": "url",
          "description": "The BlobURL that failed to load.",
          "type": "string"
        },
        {
          "name": "partitioningBlobURLInfo",
          "description": "Additional information about the Partitioning Blob URL issue.",
          "$ref": "PartitioningBlobURLInfo"
        }
      ]
    },
    {
      "id": "ElementAccessibilityIssueReason",
      "type": "string",
      "enum": [
        "DisallowedSelectChild",
        "DisallowedOptGroupChild",
        "NonPhrasingContentOptionChild",
        "InteractiveContentOptionChild",
        "InteractiveContentLegendChild",
        "InteractiveContentSummaryDescendant"
      ]
    },
    {
      "id": "ElementAccessibilityIssueDetails",
      "description": "This issue warns about errors in the select or summary element content model.",
      "type": "object",
      "properties": [
        {
          "name": "nodeId",
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "elementAccessibilityIssueReason",
          "$ref": "ElementAccessibilityIssueReason"
        },
        {
          "name": "hasDisallowedAttributes",
          "type": "boolean"
        }
      ]
    },
    {
      "id": "StyleSheetLoadingIssueReason",
      "type": "string",
      "enum": [
        "LateImportRule",
        "RequestFailed"
      ]
    },
    {
      "id": "StylesheetLoadingIssueDetails",
      "description": "This issue warns when a referenced stylesheet couldn't be loaded.",
      "type": "object",
      "properties": [
        {
          "name": "sourceCodeLocation",
          "description": "Source code position that referenced the failing stylesheet.",
          "$ref": "SourceCodeLocation"
        },
        {
          "name": "styleSheetLoadingIssueReason",
          "description": "Reason why the stylesheet couldn't be loaded.",
          "$ref": "StyleSheetLoadingIssueReason"
        },
        {
          "name": "failedRequestInfo",
          "description": "Contains additional info when the failure was due to a request.",
          "optional": true,
          "$ref": "FailedRequestInfo"
        }
      ]
    },
    {
      "id": "PropertyRuleIssueReason",
      "type": "string",
      "enum": [
        "InvalidSyntax",
        "InvalidInitialValue",
        "InvalidInherits",
        "InvalidName"
      ]
    },
    {
      "id": "PropertyRuleIssueDetails",
      "description": "This issue warns about errors in property rules that lead to property\nregistrations being ignored.",
      "type": "object",
      "properties": [
        {
          "name": "sourceCodeLocation",
          "description": "Source code position of the property rule.",
          "$ref": "SourceCodeLocation"
        },
        {
          "name": "propertyRuleIssueReason",
          "description": "Reason why the property rule was discarded.",
          "$ref": "PropertyRuleIssueReason"
        },
        {
          "name": "propertyValue",
          "description": "The value of the property rule property that failed to parse",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "UserReidentificationIssueType",
      "type": "string",
      "enum": [
        "BlockedFrameNavigation",
        "BlockedSubresource",
        "NoisedCanvasReadback"
      ]
    },
    {
      "id": "UserReidentificationIssueDetails",
      "description": "This issue warns about uses of APIs that may be considered misuse to\nre-identify users.",
      "type": "object",
      "properties": [
        {
          "name": "type",
          "$ref": "UserReidentificationIssueType"
        },
        {
          "name": "request",
          "description": "Applies to BlockedFrameNavigation and BlockedSubresource issue types.",
          "optional": true,
          "$ref": "AffectedRequest"
        },
        {
          "name": "sourceCodeLocation",
          "description": "Applies to NoisedCanvasReadback issue type.",
          "optional": true,
          "$ref": "SourceCodeLocation"
        }
      ]
    },
    {
      "id": "PermissionElementIssueType",
      "type": "string",
      "enum": [
        "InvalidType",
        "FencedFrameDisallowed",
        "CspFrameAncestorsMissing",
        "PermissionsPolicyBlocked",
        "PaddingRightUnsupported",
        "PaddingBottomUnsupported",
        "InsetBoxShadowUnsupported",
        "RequestInProgress",
        "UntrustedEvent",
        "RegistrationFailed",
        "TypeNotSupported",
        "InvalidTypeActivation",
        "SecurityChecksFailed",
        "ActivationDisabled",
        "GeolocationDeprecated",
        "InvalidDisplayStyle",
        "NonOpaqueColor",
        "LowContrast",
        "FontSizeTooSmall",
        "FontSizeTooLarge",
        "InvalidSizeValue"
      ]
    },
    {
      "id": "PermissionElementIssueDetails",
      "description": "This issue warns about improper usage of the <permission> element.",
      "type": "object",
      "properties": [
        {
          "name": "issueType",
          "$ref": "PermissionElementIssueType"
        },
        {
          "name": "type",
          "description": "The value of the type attribute.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "nodeId",
          "description": "The node ID of the <permission> element.",
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "isWarning",
          "description": "True if the issue is a warning, false if it is an error.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "permissionName",
          "description": "Fields for message construction:\nUsed for messages that reference a specific permission name",
          "optional": true,
          "type": "string"
        },
        {
          "name": "occluderNodeInfo",
          "description": "Used for messages about occlusion",
          "optional": true,
          "type": "string"
        },
        {
          "name": "occluderParentNodeInfo",
          "description": "Used for messages about occluder's parent",
          "optional": true,
          "type": "string"
        },
        {
          "name": "disableReason",
          "description": "Used for messages about activation disabled reason",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "AdScriptIdentifier",
      "description": "Metadata about the ad script that was on the stack that caused the current\nscript in the `AdAncestry` to be considered ad related.",
      "type": "object",
      "properties": [
        {
          "name": "scriptId",
          "description": "The script's v8 identifier.",
          "$ref": "Runtime.ScriptId"
        },
        {
          "name": "debuggerId",
          "description": "v8's debugging id for the v8::Context.",
          "$ref": "Runtime.UniqueDebuggerId"
        },
        {
          "name": "name",
          "description": "The script's url (or generated name based on id if inline script).",
          "type": "string"
        }
      ]
    },
    {
      "id": "AdAncestry",
      "description": "Providence about how an ad script was determined to be such. It is an ad\nbecause its url matched a filterlist rule, or because some other ad script\nwas on the stack when this script was loaded.",
      "type": "object",
      "properties": [
        {
          "name": "adAncestryChain",
          "description": "The ad-script in the stack when the offending script was loaded. This is\nrecursive down to the root script that was tagged due to the filterlist\nrule.",
          "type": "array",
          "items": {
            "$ref": "AdScriptIdentifier"
          }
        },
        {
          "name": "rootScriptFilterlistRule",
          "description": "The filterlist rule that caused the root (last) script in\n`adAncestry` to be ad-tagged.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "SelectivePermissionsInterventionIssueDetails",
      "description": "The issue warns about blocked calls to privacy sensitive APIs via the\nSelective Permissions Intervention.",
      "type": "object",
      "properties": [
        {
          "name": "apiName",
          "description": "Which API was intervened on.",
          "type": "string"
        },
        {
          "name": "adAncestry",
          "description": "Why the ad script using the API is considered an ad.",
          "$ref": "AdAncestry"
        },
        {
          "name": "stackTrace",
          "description": "The stack trace at the time of the intervention.",
          "optional": true,
          "$ref": "Runtime.StackTrace"
        }
      ]
    },
    {
      "id": "InspectorIssueCode",
      "description": "A unique identifier for the type of issue. Each type may use one of the\noptional fields in InspectorIssueDetails to convey more specific\ninformation about the kind of issue.",
      "type": "string",
      "enum": [
        "CookieIssue",
        "MixedContentIssue",
        "BlockedByResponseIssue",
        "HeavyAdIssue",
        "ContentSecurityPolicyIssue",
        "SharedArrayBufferIssue",
        "LowTextContrastIssue",
        "CorsIssue",
        "AttributionReportingIssue",
        "QuirksModeIssue",
        "PartitioningBlobURLIssue",
        "NavigatorUserAgentIssue",
        "GenericIssue",
        "DeprecationIssue",
        "ClientHintIssue",
        "FederatedAuthRequestIssue",
        "BounceTrackingIssue",
        "CookieDeprecationMetadataIssue",
        "StylesheetLoadingIssue",
        "FederatedAuthUserInfoRequestIssue",
        "PropertyRuleIssue",
        "SharedDictionaryIssue",
        "ElementAccessibilityIssue",
        "SRIMessageSignatureIssue",
        "UnencodedDigestIssue",
        "ConnectionAllowlistIssue",
        "UserReidentificationIssue",
        "PermissionElementIssue",
        "PerformanceIssue",
        "SelectivePermissionsInterventionIssue"
      ]
    },
    {
      "id": "InspectorIssueDetails",
      "description": "This struct holds a list of optional fields with additional information\nspecific to the kind of issue. When adding a new issue code, please also\nadd a new optional field to this type.",
      "type": "object",
      "properties": [
        {
          "name": "cookieIssueDetails",
          "optional": true,
          "$ref": "CookieIssueDetails"
        },
        {
          "name": "mixedContentIssueDetails",
          "optional": true,
          "$ref": "MixedContentIssueDetails"
        },
        {
          "name": "blockedByResponseIssueDetails",
          "optional": true,
          "$ref": "BlockedByResponseIssueDetails"
        },
        {
          "name": "heavyAdIssueDetails",
          "optional": true,
          "$ref": "HeavyAdIssueDetails"
        },
        {
          "name": "contentSecurityPolicyIssueDetails",
          "optional": true,
          "$ref": "ContentSecurityPolicyIssueDetails"
        },
        {
          "name": "sharedArrayBufferIssueDetails",
          "optional": true,
          "$ref": "SharedArrayBufferIssueDetails"
        },
        {
          "name": "lowTextContrastIssueDetails",
          "optional": true,
          "$ref": "LowTextContrastIssueDetails"
        },
        {
          "name": "corsIssueDetails",
          "optional": true,
          "$ref": "CorsIssueDetails"
        },
        {
          "name": "attributionReportingIssueDetails",
          "optional": true,
          "$ref": "AttributionReportingIssueDetails"
        },
        {
          "name": "quirksModeIssueDetails",
          "optional": true,
          "$ref": "QuirksModeIssueDetails"
        },
        {
          "name": "partitioningBlobURLIssueDetails",
          "optional": true,
          "$ref": "PartitioningBlobURLIssueDetails"
        },
        {
          "name": "navigatorUserAgentIssueDetails",
          "deprecated": true,
          "optional": true,
          "$ref": "NavigatorUserAgentIssueDetails"
        },
        {
          "name": "genericIssueDetails",
          "optional": true,
          "$ref": "GenericIssueDetails"
        },
        {
          "name": "deprecationIssueDetails",
          "optional": true,
          "$ref": "DeprecationIssueDetails"
        },
        {
          "name": "clientHintIssueDetails",
          "optional": true,
          "$ref": "ClientHintIssueDetails"
        },
        {
          "name": "federatedAuthRequestIssueDetails",
          "optional": true,
          "$ref": "FederatedAuthRequestIssueDetails"
        },
        {
          "name": "bounceTrackingIssueDetails",
          "optional": true,
          "$ref": "BounceTrackingIssueDetails"
        },
        {
          "name": "cookieDeprecationMetadataIssueDetails",
          "optional": true,
          "$ref": "CookieDeprecationMetadataIssueDetails"
        },
        {
          "name": "stylesheetLoadingIssueDetails",
          "optional": true,
          "$ref": "StylesheetLoadingIssueDetails"
        },
        {
          "name": "propertyRuleIssueDetails",
          "optional": true,
          "$ref": "PropertyRuleIssueDetails"
        },
        {
          "name": "federatedAuthUserInfoRequestIssueDetails",
          "optional": true,
          "$ref": "FederatedAuthUserInfoRequestIssueDetails"
        },
        {
          "name": "sharedDictionaryIssueDetails",
          "optional": true,
          "$ref": "SharedDictionaryIssueDetails"
        },
        {
          "name": "elementAccessibilityIssueDetails",
          "optional": true,
          "$ref": "ElementAccessibilityIssueDetails"
        },
        {
          "name": "sriMessageSignatureIssueDetails",
          "optional": true,
          "$ref": "SRIMessageSignatureIssueDetails"
        },
        {
          "name": "unencodedDigestIssueDetails",
          "optional": true,
          "$ref": "UnencodedDigestIssueDetails"
        },
        {
          "name": "connectionAllowlistIssueDetails",
          "optional": true,
          "$ref": "ConnectionAllowlistIssueDetails"
        },
        {
          "name": "userReidentificationIssueDetails",
          "optional": true,
          "$ref": "UserReidentificationIssueDetails"
        },
        {
          "name": "permissionElementIssueDetails",
          "optional": true,
          "$ref": "PermissionElementIssueDetails"
        },
        {
          "name": "performanceIssueDetails",
          "optional": true,
          "$ref": "PerformanceIssueDetails"
        },
        {
          "name": "selectivePermissionsInterventionIssueDetails",
          "optional": true,
          "$ref": "SelectivePermissionsInterventionIssueDetails"
        }
      ]
    },
    {
      "id": "IssueId",
      "description": "A unique id for a DevTools inspector issue. Allows other entities (e.g.\nexceptions, CDP message, console messages, etc.) to reference an issue.",
      "type": "string"
    },
    {
      "id": "InspectorIssue",
      "description": "An inspector issue reported from the back-end.",
      "type": "object",
      "properties": [
        {
          "name": "code",
          "$ref": "InspectorIssueCode"
        },
        {
          "name": "details",
          "$ref": "InspectorIssueDetails"
        },
        {
          "name": "issueId",
          "description": "A unique id for this issue. May be omitted if no other entity (e.g.\nexception, CDP message, etc.) is referencing this issue.",
          "optional": true,
          "$ref": "IssueId"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "getEncodedResponse",
      "description": "Returns the response body and size if it were re-encoded with the specified settings. Only\napplies to images.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Identifier of the network request to get content for.",
          "$ref": "Network.RequestId"
        },
        {
          "name": "encoding",
          "description": "The encoding to use.",
          "type": "string",
          "enum": [
            "webp",
            "jpeg",
            "png"
          ]
        },
        {
          "name": "quality",
          "description": "The quality of the encoding (0-1). (defaults to 1)",
          "optional": true,
          "type": "number"
        },
        {
          "name": "sizeOnly",
          "description": "Whether to only return the size information (defaults to false).",
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "body",
          "description": "The encoded body as a base64 string. Omitted if sizeOnly is true. (Encoded as a base64 string when passed over JSON)",
          "optional": true,
          "type": "string"
        },
        {
          "name": "originalSize",
          "description": "Size before re-encoding.",
          "type": "integer"
        },
        {
          "name": "encodedSize",
          "description": "Size after re-encoding.",
          "type": "integer"
        }
      ]
    },
    {
      "name": "disable",
      "description": "Disables issues domain, prevents further issues from being reported to the client."
    },
    {
      "name": "enable",
      "description": "Enables issues domain, sends the issues collected so far to the client by means of the\n`issueAdded` event."
    },
    {
      "name": "checkContrast",
      "description": "Runs the contrast check for the target page. Found issues are reported\nusing Audits.issueAdded event.",
      "parameters": [
        {
          "name": "reportAAA",
          "description": "Whether to report WCAG AAA level issues. Default is false.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "checkFormsIssues",
      "description": "Runs the form issues check for the target page. Found issues are reported\nusing Audits.issueAdded event.",
      "returns": [
        {
          "name": "formIssues",
          "type": "array",
          "items": {
            "$ref": "GenericIssueDetails"
          }
        }
      ]
    }
  ],
  "events": [
    {
      "name": "issueAdded",
      "parameters": [
        {
          "name": "issue",
          "$ref": "InspectorIssue"
        }
      ]
    }
  ]
}