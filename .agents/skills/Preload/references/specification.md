{
  "domainName": "Preload",
  "types": [
    {
      "id": "RuleSetId",
      "description": "Unique id",
      "type": "string"
    },
    {
      "id": "RuleSet",
      "description": "Corresponds to SpeculationRuleSet",
      "type": "object",
      "properties": [
        {
          "name": "id",
          "$ref": "RuleSetId"
        },
        {
          "name": "loaderId",
          "description": "Identifies a document which the rule set is associated with.",
          "$ref": "Network.LoaderId"
        },
        {
          "name": "sourceText",
          "description": "Source text of JSON representing the rule set. If it comes from\n`<script>` tag, it is the textContent of the node. Note that it is\na JSON for valid case.\n\nSee also:\n- https://wicg.github.io/nav-speculation/speculation-rules.html\n- https://github.com/WICG/nav-speculation/blob/main/triggers.md",
          "type": "string"
        },
        {
          "name": "backendNodeId",
          "description": "A speculation rule set is either added through an inline\n`<script>` tag or through an external resource via the\n'Speculation-Rules' HTTP header. For the first case, we include\nthe BackendNodeId of the relevant `<script>` tag. For the second\ncase, we include the external URL where the rule set was loaded\nfrom, and also RequestId if Network domain is enabled.\n\nSee also:\n- https://wicg.github.io/nav-speculation/speculation-rules.html#speculation-rules-script\n- https://wicg.github.io/nav-speculation/speculation-rules.html#speculation-rules-header",
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "url",
          "optional": true,
          "type": "string"
        },
        {
          "name": "requestId",
          "optional": true,
          "$ref": "Network.RequestId"
        },
        {
          "name": "errorType",
          "description": "Error information\n`errorMessage` is null iff `errorType` is null.",
          "optional": true,
          "$ref": "RuleSetErrorType"
        },
        {
          "name": "errorMessage",
          "description": "TODO(https://crbug.com/1425354): Replace this property with structured error.",
          "deprecated": true,
          "optional": true,
          "type": "string"
        },
        {
          "name": "tag",
          "description": "For more details, see:\nhttps://github.com/WICG/nav-speculation/blob/main/speculation-rules-tags.md",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "RuleSetErrorType",
      "type": "string",
      "enum": [
        "SourceIsNotJsonObject",
        "InvalidRulesSkipped",
        "InvalidRulesetLevelTag"
      ]
    },
    {
      "id": "SpeculationAction",
      "description": "The type of preloading attempted. It corresponds to\nmojom::SpeculationAction (although PrefetchWithSubresources is omitted as it\nisn't being used by clients).",
      "type": "string",
      "enum": [
        "Prefetch",
        "Prerender",
        "PrerenderUntilScript"
      ]
    },
    {
      "id": "SpeculationTargetHint",
      "description": "Corresponds to mojom::SpeculationTargetHint.\nSee https://github.com/WICG/nav-speculation/blob/main/triggers.md#window-name-targeting-hints",
      "type": "string",
      "enum": [
        "Blank",
        "Self"
      ]
    },
    {
      "id": "PreloadingAttemptKey",
      "description": "A key that identifies a preloading attempt.\n\nThe url used is the url specified by the trigger (i.e. the initial URL), and\nnot the final url that is navigated to. For example, prerendering allows\nsame-origin main frame navigations during the attempt, but the attempt is\nstill keyed with the initial URL.",
      "type": "object",
      "properties": [
        {
          "name": "loaderId",
          "$ref": "Network.LoaderId"
        },
        {
          "name": "action",
          "$ref": "SpeculationAction"
        },
        {
          "name": "url",
          "type": "string"
        },
        {
          "name": "targetHint",
          "optional": true,
          "$ref": "SpeculationTargetHint"
        }
      ]
    },
    {
      "id": "PreloadingAttemptSource",
      "description": "Lists sources for a preloading attempt, specifically the ids of rule sets\nthat had a speculation rule that triggered the attempt, and the\nBackendNodeIds of <a href> or <area href> elements that triggered the\nattempt (in the case of attempts triggered by a document rule). It is\npossible for multiple rule sets and links to trigger a single attempt.",
      "type": "object",
      "properties": [
        {
          "name": "key",
          "$ref": "PreloadingAttemptKey"
        },
        {
          "name": "ruleSetIds",
          "type": "array",
          "items": {
            "$ref": "RuleSetId"
          }
        },
        {
          "name": "nodeIds",
          "type": "array",
          "items": {
            "$ref": "DOM.BackendNodeId"
          }
        }
      ]
    },
    {
      "id": "PreloadPipelineId",
      "description": "Chrome manages different types of preloads together using a\nconcept of preloading pipeline. For example, if a site uses a\nSpeculationRules for prerender, Chrome first starts a prefetch and\nthen upgrades it to prerender.\n\nCDP events for them are emitted separately but they share\n`PreloadPipelineId`.",
      "type": "string"
    },
    {
      "id": "PrerenderFinalStatus",
      "description": "List of FinalStatus reasons for Prerender2.",
      "type": "string",
      "enum": [
        "Activated",
        "Destroyed",
        "LowEndDevice",
        "InvalidSchemeRedirect",
        "InvalidSchemeNavigation",
        "NavigationRequestBlockedByCsp",
        "MojoBinderPolicy",
        "RendererProcessCrashed",
        "RendererProcessKilled",
        "Download",
        "TriggerDestroyed",
        "NavigationNotCommitted",
        "NavigationBadHttpStatus",
        "ClientCertRequested",
        "NavigationRequestNetworkError",
        "CancelAllHostsForTesting",
        "DidFailLoad",
        "Stop",
        "SslCertificateError",
        "LoginAuthRequested",
        "UaChangeRequiresReload",
        "BlockedByClient",
        "AudioOutputDeviceRequested",
        "MixedContent",
        "TriggerBackgrounded",
        "MemoryLimitExceeded",
        "DataSaverEnabled",
        "TriggerUrlHasEffectiveUrl",
        "ActivatedBeforeStarted",
        "InactivePageRestriction",
        "StartFailed",
        "TimeoutBackgrounded",
        "CrossSiteRedirectInInitialNavigation",
        "CrossSiteNavigationInInitialNavigation",
        "SameSiteCrossOriginRedirectNotOptInInInitialNavigation",
        "SameSiteCrossOriginNavigationNotOptInInInitialNavigation",
        "ActivationNavigationParameterMismatch",
        "ActivatedInBackground",
        "EmbedderHostDisallowed",
        "ActivationNavigationDestroyedBeforeSuccess",
        "TabClosedByUserGesture",
        "TabClosedWithoutUserGesture",
        "PrimaryMainFrameRendererProcessCrashed",
        "PrimaryMainFrameRendererProcessKilled",
        "ActivationFramePolicyNotCompatible",
        "PreloadingDisabled",
        "BatterySaverEnabled",
        "ActivatedDuringMainFrameNavigation",
        "PreloadingUnsupportedByWebContents",
        "CrossSiteRedirectInMainFrameNavigation",
        "CrossSiteNavigationInMainFrameNavigation",
        "SameSiteCrossOriginRedirectNotOptInInMainFrameNavigation",
        "SameSiteCrossOriginNavigationNotOptInInMainFrameNavigation",
        "MemoryPressureOnTrigger",
        "MemoryPressureAfterTriggered",
        "PrerenderingDisabledByDevTools",
        "SpeculationRuleRemoved",
        "ActivatedWithAuxiliaryBrowsingContexts",
        "MaxNumOfRunningEagerPrerendersExceeded",
        "MaxNumOfRunningNonEagerPrerendersExceeded",
        "MaxNumOfRunningEmbedderPrerendersExceeded",
        "PrerenderingUrlHasEffectiveUrl",
        "RedirectedPrerenderingUrlHasEffectiveUrl",
        "ActivationUrlHasEffectiveUrl",
        "JavaScriptInterfaceAdded",
        "JavaScriptInterfaceRemoved",
        "AllPrerenderingCanceled",
        "WindowClosed",
        "SlowNetwork",
        "OtherPrerenderedPageActivated",
        "V8OptimizerDisabled",
        "PrerenderFailedDuringPrefetch",
        "BrowsingDataRemoved",
        "PrerenderHostReused"
      ]
    },
    {
      "id": "PreloadingStatus",
      "description": "Preloading status values, see also PreloadingTriggeringOutcome. This\nstatus is shared by prefetchStatusUpdated and prerenderStatusUpdated.",
      "type": "string",
      "enum": [
        "Pending",
        "Running",
        "Ready",
        "Success",
        "Failure",
        "NotSupported"
      ]
    },
    {
      "id": "PrefetchStatus",
      "description": "TODO(https://crbug.com/1384419): revisit the list of PrefetchStatus and\nfilter out the ones that aren't necessary to the developers.",
      "type": "string",
      "enum": [
        "PrefetchAllowed",
        "PrefetchFailedIneligibleRedirect",
        "PrefetchFailedInvalidRedirect",
        "PrefetchFailedMIMENotSupported",
        "PrefetchFailedNetError",
        "PrefetchFailedNon2XX",
        "PrefetchEvictedAfterBrowsingDataRemoved",
        "PrefetchEvictedAfterCandidateRemoved",
        "PrefetchEvictedForNewerPrefetch",
        "PrefetchHeldback",
        "PrefetchIneligibleRetryAfter",
        "PrefetchIsPrivacyDecoy",
        "PrefetchIsStale",
        "PrefetchNotEligibleBrowserContextOffTheRecord",
        "PrefetchNotEligibleDataSaverEnabled",
        "PrefetchNotEligibleExistingProxy",
        "PrefetchNotEligibleHostIsNonUnique",
        "PrefetchNotEligibleNonDefaultStoragePartition",
        "PrefetchNotEligibleSameSiteCrossOriginPrefetchRequiredProxy",
        "PrefetchNotEligibleSchemeIsNotHttps",
        "PrefetchNotEligibleUserHasCookies",
        "PrefetchNotEligibleUserHasServiceWorker",
        "PrefetchNotEligibleUserHasServiceWorkerNoFetchHandler",
        "PrefetchNotEligibleRedirectFromServiceWorker",
        "PrefetchNotEligibleRedirectToServiceWorker",
        "PrefetchNotEligibleBatterySaverEnabled",
        "PrefetchNotEligiblePreloadingDisabled",
        "PrefetchNotFinishedInTime",
        "PrefetchNotStarted",
        "PrefetchNotUsedCookiesChanged",
        "PrefetchProxyNotAvailable",
        "PrefetchResponseUsed",
        "PrefetchSuccessfulButNotUsed",
        "PrefetchNotUsedProbeFailed"
      ]
    },
    {
      "id": "PrerenderMismatchedHeaders",
      "description": "Information of headers to be displayed when the header mismatch occurred.",
      "type": "object",
      "properties": [
        {
          "name": "headerName",
          "type": "string"
        },
        {
          "name": "initialValue",
          "optional": true,
          "type": "string"
        },
        {
          "name": "activationValue",
          "optional": true,
          "type": "string"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "enable"
    },
    {
      "name": "disable"
    }
  ],
  "events": [
    {
      "name": "ruleSetUpdated",
      "description": "Upsert. Currently, it is only emitted when a rule set added.",
      "parameters": [
        {
          "name": "ruleSet",
          "$ref": "RuleSet"
        }
      ]
    },
    {
      "name": "ruleSetRemoved",
      "parameters": [
        {
          "name": "id",
          "$ref": "RuleSetId"
        }
      ]
    },
    {
      "name": "preloadEnabledStateUpdated",
      "description": "Fired when a preload enabled state is updated.",
      "parameters": [
        {
          "name": "disabledByPreference",
          "type": "boolean"
        },
        {
          "name": "disabledByDataSaver",
          "type": "boolean"
        },
        {
          "name": "disabledByBatterySaver",
          "type": "boolean"
        },
        {
          "name": "disabledByHoldbackPrefetchSpeculationRules",
          "type": "boolean"
        },
        {
          "name": "disabledByHoldbackPrerenderSpeculationRules",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "prefetchStatusUpdated",
      "description": "Fired when a prefetch attempt is updated.",
      "parameters": [
        {
          "name": "key",
          "$ref": "PreloadingAttemptKey"
        },
        {
          "name": "pipelineId",
          "$ref": "PreloadPipelineId"
        },
        {
          "name": "initiatingFrameId",
          "description": "The frame id of the frame initiating prefetch.",
          "$ref": "Page.FrameId"
        },
        {
          "name": "prefetchUrl",
          "type": "string"
        },
        {
          "name": "status",
          "$ref": "PreloadingStatus"
        },
        {
          "name": "prefetchStatus",
          "$ref": "PrefetchStatus"
        },
        {
          "name": "requestId",
          "$ref": "Network.RequestId"
        }
      ]
    },
    {
      "name": "prerenderStatusUpdated",
      "description": "Fired when a prerender attempt is updated.",
      "parameters": [
        {
          "name": "key",
          "$ref": "PreloadingAttemptKey"
        },
        {
          "name": "pipelineId",
          "$ref": "PreloadPipelineId"
        },
        {
          "name": "status",
          "$ref": "PreloadingStatus"
        },
        {
          "name": "prerenderStatus",
          "optional": true,
          "$ref": "PrerenderFinalStatus"
        },
        {
          "name": "disallowedMojoInterface",
          "description": "This is used to give users more information about the name of Mojo interface\nthat is incompatible with prerender and has caused the cancellation of the attempt.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "mismatchedHeaders",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "PrerenderMismatchedHeaders"
          }
        }
      ]
    },
    {
      "name": "preloadingAttemptSourcesUpdated",
      "description": "Send a list of sources for all preloading attempts in a document.",
      "parameters": [
        {
          "name": "loaderId",
          "$ref": "Network.LoaderId"
        },
        {
          "name": "preloadingAttemptSources",
          "type": "array",
          "items": {
            "$ref": "PreloadingAttemptSource"
          }
        }
      ]
    }
  ]
}