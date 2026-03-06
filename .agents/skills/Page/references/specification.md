{
  "domainName": "Page",
  "domainDescription": "Actions and events related to the inspected page belong to the page domain.",
  "types": [
    {
      "id": "FrameId",
      "description": "Unique frame identifier.",
      "type": "string"
    },
    {
      "id": "AdFrameType",
      "description": "Indicates whether a frame has been identified as an ad.",
      "experimental": true,
      "type": "string",
      "enum": [
        "none",
        "child",
        "root"
      ]
    },
    {
      "id": "AdFrameExplanation",
      "experimental": true,
      "type": "string",
      "enum": [
        "ParentIsAd",
        "CreatedByAdScript",
        "MatchedBlockingRule"
      ]
    },
    {
      "id": "AdFrameStatus",
      "description": "Indicates whether a frame has been identified as an ad and why.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "adFrameType",
          "$ref": "AdFrameType"
        },
        {
          "name": "explanations",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "AdFrameExplanation"
          }
        }
      ]
    },
    {
      "id": "AdScriptId",
      "description": "Identifies the script which caused a script or frame to be labelled as an\nad.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "scriptId",
          "description": "Script Id of the script which caused a script or frame to be labelled as\nan ad.",
          "$ref": "Runtime.ScriptId"
        },
        {
          "name": "debuggerId",
          "description": "Id of scriptId's debugger.",
          "$ref": "Runtime.UniqueDebuggerId"
        }
      ]
    },
    {
      "id": "AdScriptAncestry",
      "description": "Encapsulates the script ancestry and the root script filterlist rule that\ncaused the frame to be labelled as an ad. Only created when `ancestryChain`\nis not empty.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "ancestryChain",
          "description": "A chain of `AdScriptId`s representing the ancestry of an ad script that\nled to the creation of a frame. The chain is ordered from the script\nitself (lower level) up to its root ancestor that was flagged by\nfilterlist.",
          "type": "array",
          "items": {
            "$ref": "AdScriptId"
          }
        },
        {
          "name": "rootScriptFilterlistRule",
          "description": "The filterlist rule that caused the root (last) script in\n`ancestryChain` to be ad-tagged. Only populated if the rule is\navailable.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "SecureContextType",
      "description": "Indicates whether the frame is a secure context and why it is the case.",
      "experimental": true,
      "type": "string",
      "enum": [
        "Secure",
        "SecureLocalhost",
        "InsecureScheme",
        "InsecureAncestor"
      ]
    },
    {
      "id": "CrossOriginIsolatedContextType",
      "description": "Indicates whether the frame is cross-origin isolated and why it is the case.",
      "experimental": true,
      "type": "string",
      "enum": [
        "Isolated",
        "NotIsolated",
        "NotIsolatedFeatureDisabled"
      ]
    },
    {
      "id": "GatedAPIFeatures",
      "experimental": true,
      "type": "string",
      "enum": [
        "SharedArrayBuffers",
        "SharedArrayBuffersTransferAllowed",
        "PerformanceMeasureMemory",
        "PerformanceProfile"
      ]
    },
    {
      "id": "PermissionsPolicyFeature",
      "description": "All Permissions Policy features. This enum should match the one defined\nin services/network/public/cpp/permissions_policy/permissions_policy_features.json5.\nLINT.IfChange(PermissionsPolicyFeature)",
      "experimental": true,
      "type": "string",
      "enum": [
        "accelerometer",
        "all-screens-capture",
        "ambient-light-sensor",
        "aria-notify",
        "attribution-reporting",
        "autofill",
        "autoplay",
        "bluetooth",
        "browsing-topics",
        "camera",
        "captured-surface-control",
        "ch-dpr",
        "ch-device-memory",
        "ch-downlink",
        "ch-ect",
        "ch-prefers-color-scheme",
        "ch-prefers-reduced-motion",
        "ch-prefers-reduced-transparency",
        "ch-rtt",
        "ch-save-data",
        "ch-ua",
        "ch-ua-arch",
        "ch-ua-bitness",
        "ch-ua-high-entropy-values",
        "ch-ua-platform",
        "ch-ua-model",
        "ch-ua-mobile",
        "ch-ua-form-factors",
        "ch-ua-full-version",
        "ch-ua-full-version-list",
        "ch-ua-platform-version",
        "ch-ua-wow64",
        "ch-viewport-height",
        "ch-viewport-width",
        "ch-width",
        "clipboard-read",
        "clipboard-write",
        "compute-pressure",
        "controlled-frame",
        "cross-origin-isolated",
        "deferred-fetch",
        "deferred-fetch-minimal",
        "device-attributes",
        "digital-credentials-create",
        "digital-credentials-get",
        "direct-sockets",
        "direct-sockets-multicast",
        "direct-sockets-private",
        "display-capture",
        "document-domain",
        "encrypted-media",
        "execution-while-out-of-viewport",
        "execution-while-not-rendered",
        "fenced-unpartitioned-storage-read",
        "focus-without-user-activation",
        "fullscreen",
        "frobulate",
        "gamepad",
        "geolocation",
        "gyroscope",
        "hid",
        "identity-credentials-get",
        "idle-detection",
        "interest-cohort",
        "join-ad-interest-group",
        "keyboard-map",
        "language-detector",
        "language-model",
        "local-fonts",
        "local-network",
        "local-network-access",
        "loopback-network",
        "magnetometer",
        "manual-text",
        "media-playback-while-not-visible",
        "microphone",
        "midi",
        "on-device-speech-recognition",
        "otp-credentials",
        "payment",
        "picture-in-picture",
        "private-aggregation",
        "private-state-token-issuance",
        "private-state-token-redemption",
        "publickey-credentials-create",
        "publickey-credentials-get",
        "record-ad-auction-events",
        "rewriter",
        "run-ad-auction",
        "screen-wake-lock",
        "serial",
        "shared-storage",
        "shared-storage-select-url",
        "smart-card",
        "speaker-selection",
        "storage-access",
        "sub-apps",
        "summarizer",
        "sync-xhr",
        "translator",
        "unload",
        "usb",
        "usb-unrestricted",
        "vertical-scroll",
        "web-app-installation",
        "web-printing",
        "web-share",
        "window-management",
        "writer",
        "xr-spatial-tracking"
      ]
    },
    {
      "id": "PermissionsPolicyBlockReason",
      "description": "Reason for a permissions policy feature to be disabled.",
      "experimental": true,
      "type": "string",
      "enum": [
        "Header",
        "IframeAttribute",
        "InFencedFrameTree",
        "InIsolatedApp"
      ]
    },
    {
      "id": "PermissionsPolicyBlockLocator",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "frameId",
          "$ref": "FrameId"
        },
        {
          "name": "blockReason",
          "$ref": "PermissionsPolicyBlockReason"
        }
      ]
    },
    {
      "id": "PermissionsPolicyFeatureState",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "feature",
          "$ref": "PermissionsPolicyFeature"
        },
        {
          "name": "allowed",
          "type": "boolean"
        },
        {
          "name": "locator",
          "optional": true,
          "$ref": "PermissionsPolicyBlockLocator"
        }
      ]
    },
    {
      "id": "OriginTrialTokenStatus",
      "description": "Origin Trial(https://www.chromium.org/blink/origin-trials) support.\nStatus for an Origin Trial token.",
      "experimental": true,
      "type": "string",
      "enum": [
        "Success",
        "NotSupported",
        "Insecure",
        "Expired",
        "WrongOrigin",
        "InvalidSignature",
        "Malformed",
        "WrongVersion",
        "FeatureDisabled",
        "TokenDisabled",
        "FeatureDisabledForUser",
        "UnknownTrial"
      ]
    },
    {
      "id": "OriginTrialStatus",
      "description": "Status for an Origin Trial.",
      "experimental": true,
      "type": "string",
      "enum": [
        "Enabled",
        "ValidTokenNotProvided",
        "OSNotSupported",
        "TrialNotAllowed"
      ]
    },
    {
      "id": "OriginTrialUsageRestriction",
      "experimental": true,
      "type": "string",
      "enum": [
        "None",
        "Subset"
      ]
    },
    {
      "id": "OriginTrialToken",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "origin",
          "type": "string"
        },
        {
          "name": "matchSubDomains",
          "type": "boolean"
        },
        {
          "name": "trialName",
          "type": "string"
        },
        {
          "name": "expiryTime",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "isThirdParty",
          "type": "boolean"
        },
        {
          "name": "usageRestriction",
          "$ref": "OriginTrialUsageRestriction"
        }
      ]
    },
    {
      "id": "OriginTrialTokenWithStatus",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "rawTokenText",
          "type": "string"
        },
        {
          "name": "parsedToken",
          "description": "`parsedToken` is present only when the token is extractable and\nparsable.",
          "optional": true,
          "$ref": "OriginTrialToken"
        },
        {
          "name": "status",
          "$ref": "OriginTrialTokenStatus"
        }
      ]
    },
    {
      "id": "OriginTrial",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "trialName",
          "type": "string"
        },
        {
          "name": "status",
          "$ref": "OriginTrialStatus"
        },
        {
          "name": "tokensWithStatus",
          "type": "array",
          "items": {
            "$ref": "OriginTrialTokenWithStatus"
          }
        }
      ]
    },
    {
      "id": "SecurityOriginDetails",
      "description": "Additional information about the frame document's security origin.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "isLocalhost",
          "description": "Indicates whether the frame document's security origin is one\nof the local hostnames (e.g. \"localhost\") or IP addresses (IPv4\n127.0.0.0/8 or IPv6 ::1).",
          "type": "boolean"
        }
      ]
    },
    {
      "id": "Frame",
      "description": "Information about the Frame on the page.",
      "type": "object",
      "properties": [
        {
          "name": "id",
          "description": "Frame unique identifier.",
          "$ref": "FrameId"
        },
        {
          "name": "parentId",
          "description": "Parent frame identifier.",
          "optional": true,
          "$ref": "FrameId"
        },
        {
          "name": "loaderId",
          "description": "Identifier of the loader associated with this frame.",
          "$ref": "Network.LoaderId"
        },
        {
          "name": "name",
          "description": "Frame's name as specified in the tag.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "url",
          "description": "Frame document's URL without fragment.",
          "type": "string"
        },
        {
          "name": "urlFragment",
          "description": "Frame document's URL fragment including the '#'.",
          "experimental": true,
          "optional": true,
          "type": "string"
        },
        {
          "name": "domainAndRegistry",
          "description": "Frame document's registered domain, taking the public suffixes list into account.\nExtracted from the Frame's url.\nExample URLs: http://www.google.com/file.html -> \"google.com\"\n              http://a.b.co.uk/file.html      -> \"b.co.uk\"",
          "experimental": true,
          "type": "string"
        },
        {
          "name": "securityOrigin",
          "description": "Frame document's security origin.",
          "type": "string"
        },
        {
          "name": "securityOriginDetails",
          "description": "Additional details about the frame document's security origin.",
          "experimental": true,
          "optional": true,
          "$ref": "SecurityOriginDetails"
        },
        {
          "name": "mimeType",
          "description": "Frame document's mimeType as determined by the browser.",
          "type": "string"
        },
        {
          "name": "unreachableUrl",
          "description": "If the frame failed to load, this contains the URL that could not be loaded. Note that unlike url above, this URL may contain a fragment.",
          "experimental": true,
          "optional": true,
          "type": "string"
        },
        {
          "name": "adFrameStatus",
          "description": "Indicates whether this frame was tagged as an ad and why.",
          "experimental": true,
          "optional": true,
          "$ref": "AdFrameStatus"
        },
        {
          "name": "secureContextType",
          "description": "Indicates whether the main document is a secure context and explains why that is the case.",
          "experimental": true,
          "$ref": "SecureContextType"
        },
        {
          "name": "crossOriginIsolatedContextType",
          "description": "Indicates whether this is a cross origin isolated context.",
          "experimental": true,
          "$ref": "CrossOriginIsolatedContextType"
        },
        {
          "name": "gatedAPIFeatures",
          "description": "Indicated which gated APIs / features are available.",
          "experimental": true,
          "type": "array",
          "items": {
            "$ref": "GatedAPIFeatures"
          }
        }
      ]
    },
    {
      "id": "FrameResource",
      "description": "Information about the Resource on the page.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "url",
          "description": "Resource URL.",
          "type": "string"
        },
        {
          "name": "type",
          "description": "Type of this resource.",
          "$ref": "Network.ResourceType"
        },
        {
          "name": "mimeType",
          "description": "Resource mimeType as determined by the browser.",
          "type": "string"
        },
        {
          "name": "lastModified",
          "description": "last-modified timestamp as reported by server.",
          "optional": true,
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "contentSize",
          "description": "Resource content size.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "failed",
          "description": "True if the resource failed to load.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "canceled",
          "description": "True if the resource was canceled during loading.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "id": "FrameResourceTree",
      "description": "Information about the Frame hierarchy along with their cached resources.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "frame",
          "description": "Frame information for this tree item.",
          "$ref": "Frame"
        },
        {
          "name": "childFrames",
          "description": "Child frames.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "FrameResourceTree"
          }
        },
        {
          "name": "resources",
          "description": "Information about frame resources.",
          "type": "array",
          "items": {
            "$ref": "FrameResource"
          }
        }
      ]
    },
    {
      "id": "FrameTree",
      "description": "Information about the Frame hierarchy.",
      "type": "object",
      "properties": [
        {
          "name": "frame",
          "description": "Frame information for this tree item.",
          "$ref": "Frame"
        },
        {
          "name": "childFrames",
          "description": "Child frames.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "FrameTree"
          }
        }
      ]
    },
    {
      "id": "ScriptIdentifier",
      "description": "Unique script identifier.",
      "type": "string"
    },
    {
      "id": "TransitionType",
      "description": "Transition type.",
      "type": "string",
      "enum": [
        "link",
        "typed",
        "address_bar",
        "auto_bookmark",
        "auto_subframe",
        "manual_subframe",
        "generated",
        "auto_toplevel",
        "form_submit",
        "reload",
        "keyword",
        "keyword_generated",
        "other"
      ]
    },
    {
      "id": "NavigationEntry",
      "description": "Navigation history entry.",
      "type": "object",
      "properties": [
        {
          "name": "id",
          "description": "Unique id of the navigation history entry.",
          "type": "integer"
        },
        {
          "name": "url",
          "description": "URL of the navigation history entry.",
          "type": "string"
        },
        {
          "name": "userTypedURL",
          "description": "URL that the user typed in the url bar.",
          "type": "string"
        },
        {
          "name": "title",
          "description": "Title of the navigation history entry.",
          "type": "string"
        },
        {
          "name": "transitionType",
          "description": "Transition type.",
          "$ref": "TransitionType"
        }
      ]
    },
    {
      "id": "ScreencastFrameMetadata",
      "description": "Screencast frame metadata.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "offsetTop",
          "description": "Top offset in DIP.",
          "type": "number"
        },
        {
          "name": "pageScaleFactor",
          "description": "Page scale factor.",
          "type": "number"
        },
        {
          "name": "deviceWidth",
          "description": "Device screen width in DIP.",
          "type": "number"
        },
        {
          "name": "deviceHeight",
          "description": "Device screen height in DIP.",
          "type": "number"
        },
        {
          "name": "scrollOffsetX",
          "description": "Position of horizontal scroll in CSS pixels.",
          "type": "number"
        },
        {
          "name": "scrollOffsetY",
          "description": "Position of vertical scroll in CSS pixels.",
          "type": "number"
        },
        {
          "name": "timestamp",
          "description": "Frame swap timestamp.",
          "optional": true,
          "$ref": "Network.TimeSinceEpoch"
        }
      ]
    },
    {
      "id": "DialogType",
      "description": "Javascript dialog type.",
      "type": "string",
      "enum": [
        "alert",
        "confirm",
        "prompt",
        "beforeunload"
      ]
    },
    {
      "id": "AppManifestError",
      "description": "Error while paring app manifest.",
      "type": "object",
      "properties": [
        {
          "name": "message",
          "description": "Error message.",
          "type": "string"
        },
        {
          "name": "critical",
          "description": "If critical, this is a non-recoverable parse error.",
          "type": "integer"
        },
        {
          "name": "line",
          "description": "Error line.",
          "type": "integer"
        },
        {
          "name": "column",
          "description": "Error column.",
          "type": "integer"
        }
      ]
    },
    {
      "id": "AppManifestParsedProperties",
      "description": "Parsed app manifest properties.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "scope",
          "description": "Computed scope value",
          "type": "string"
        }
      ]
    },
    {
      "id": "LayoutViewport",
      "description": "Layout viewport position and dimensions.",
      "type": "object",
      "properties": [
        {
          "name": "pageX",
          "description": "Horizontal offset relative to the document (CSS pixels).",
          "type": "integer"
        },
        {
          "name": "pageY",
          "description": "Vertical offset relative to the document (CSS pixels).",
          "type": "integer"
        },
        {
          "name": "clientWidth",
          "description": "Width (CSS pixels), excludes scrollbar if present.",
          "type": "integer"
        },
        {
          "name": "clientHeight",
          "description": "Height (CSS pixels), excludes scrollbar if present.",
          "type": "integer"
        }
      ]
    },
    {
      "id": "VisualViewport",
      "description": "Visual viewport position, dimensions, and scale.",
      "type": "object",
      "properties": [
        {
          "name": "offsetX",
          "description": "Horizontal offset relative to the layout viewport (CSS pixels).",
          "type": "number"
        },
        {
          "name": "offsetY",
          "description": "Vertical offset relative to the layout viewport (CSS pixels).",
          "type": "number"
        },
        {
          "name": "pageX",
          "description": "Horizontal offset relative to the document (CSS pixels).",
          "type": "number"
        },
        {
          "name": "pageY",
          "description": "Vertical offset relative to the document (CSS pixels).",
          "type": "number"
        },
        {
          "name": "clientWidth",
          "description": "Width (CSS pixels), excludes scrollbar if present.",
          "type": "number"
        },
        {
          "name": "clientHeight",
          "description": "Height (CSS pixels), excludes scrollbar if present.",
          "type": "number"
        },
        {
          "name": "scale",
          "description": "Scale relative to the ideal viewport (size at width=device-width).",
          "type": "number"
        },
        {
          "name": "zoom",
          "description": "Page zoom factor (CSS to device independent pixels ratio).",
          "optional": true,
          "type": "number"
        }
      ]
    },
    {
      "id": "Viewport",
      "description": "Viewport for capturing screenshot.",
      "type": "object",
      "properties": [
        {
          "name": "x",
          "description": "X offset in device independent pixels (dip).",
          "type": "number"
        },
        {
          "name": "y",
          "description": "Y offset in device independent pixels (dip).",
          "type": "number"
        },
        {
          "name": "width",
          "description": "Rectangle width in device independent pixels (dip).",
          "type": "number"
        },
        {
          "name": "height",
          "description": "Rectangle height in device independent pixels (dip).",
          "type": "number"
        },
        {
          "name": "scale",
          "description": "Page scale factor.",
          "type": "number"
        }
      ]
    },
    {
      "id": "FontFamilies",
      "description": "Generic font families collection.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "standard",
          "description": "The standard font-family.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "fixed",
          "description": "The fixed font-family.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "serif",
          "description": "The serif font-family.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "sansSerif",
          "description": "The sansSerif font-family.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "cursive",
          "description": "The cursive font-family.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "fantasy",
          "description": "The fantasy font-family.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "math",
          "description": "The math font-family.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "ScriptFontFamilies",
      "description": "Font families collection for a script.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "script",
          "description": "Name of the script which these font families are defined for.",
          "type": "string"
        },
        {
          "name": "fontFamilies",
          "description": "Generic font families collection for the script.",
          "$ref": "FontFamilies"
        }
      ]
    },
    {
      "id": "FontSizes",
      "description": "Default font sizes.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "standard",
          "description": "Default standard font size.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "fixed",
          "description": "Default fixed font size.",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "id": "ClientNavigationReason",
      "experimental": true,
      "type": "string",
      "enum": [
        "anchorClick",
        "formSubmissionGet",
        "formSubmissionPost",
        "httpHeaderRefresh",
        "initialFrameNavigation",
        "metaTagRefresh",
        "other",
        "pageBlockInterstitial",
        "reload",
        "scriptInitiated"
      ]
    },
    {
      "id": "ClientNavigationDisposition",
      "experimental": true,
      "type": "string",
      "enum": [
        "currentTab",
        "newTab",
        "newWindow",
        "download"
      ]
    },
    {
      "id": "InstallabilityErrorArgument",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "Argument name (e.g. name:'minimum-icon-size-in-pixels').",
          "type": "string"
        },
        {
          "name": "value",
          "description": "Argument value (e.g. value:'64').",
          "type": "string"
        }
      ]
    },
    {
      "id": "InstallabilityError",
      "description": "The installability error",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "errorId",
          "description": "The error id (e.g. 'manifest-missing-suitable-icon').",
          "type": "string"
        },
        {
          "name": "errorArguments",
          "description": "The list of error arguments (e.g. {name:'minimum-icon-size-in-pixels', value:'64'}).",
          "type": "array",
          "items": {
            "$ref": "InstallabilityErrorArgument"
          }
        }
      ]
    },
    {
      "id": "ReferrerPolicy",
      "description": "The referring-policy used for the navigation.",
      "experimental": true,
      "type": "string",
      "enum": [
        "noReferrer",
        "noReferrerWhenDowngrade",
        "origin",
        "originWhenCrossOrigin",
        "sameOrigin",
        "strictOrigin",
        "strictOriginWhenCrossOrigin",
        "unsafeUrl"
      ]
    },
    {
      "id": "CompilationCacheParams",
      "description": "Per-script compilation cache parameters for `Page.produceCompilationCache`",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "url",
          "description": "The URL of the script to produce a compilation cache entry for.",
          "type": "string"
        },
        {
          "name": "eager",
          "description": "A hint to the backend whether eager compilation is recommended.\n(the actual compilation mode used is upon backend discretion).",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "id": "FileFilter",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "name",
          "optional": true,
          "type": "string"
        },
        {
          "name": "accepts",
          "optional": true,
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "id": "FileHandler",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "action",
          "type": "string"
        },
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "icons",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "ImageResource"
          }
        },
        {
          "name": "accepts",
          "description": "Mimic a map, name is the key, accepts is the value.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "FileFilter"
          }
        },
        {
          "name": "launchType",
          "description": "Won't repeat the enums, using string for easy comparison. Same as the\nother enums below.",
          "type": "string"
        }
      ]
    },
    {
      "id": "ImageResource",
      "description": "The image definition used in both icon and screenshot.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "url",
          "description": "The src field in the definition, but changing to url in favor of\nconsistency.",
          "type": "string"
        },
        {
          "name": "sizes",
          "optional": true,
          "type": "string"
        },
        {
          "name": "type",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "LaunchHandler",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "clientMode",
          "type": "string"
        }
      ]
    },
    {
      "id": "ProtocolHandler",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "protocol",
          "type": "string"
        },
        {
          "name": "url",
          "type": "string"
        }
      ]
    },
    {
      "id": "RelatedApplication",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "id",
          "optional": true,
          "type": "string"
        },
        {
          "name": "url",
          "type": "string"
        }
      ]
    },
    {
      "id": "ScopeExtension",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "origin",
          "description": "Instead of using tuple, this field always returns the serialized string\nfor easy understanding and comparison.",
          "type": "string"
        },
        {
          "name": "hasOriginWildcard",
          "type": "boolean"
        }
      ]
    },
    {
      "id": "Screenshot",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "image",
          "$ref": "ImageResource"
        },
        {
          "name": "formFactor",
          "type": "string"
        },
        {
          "name": "label",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "ShareTarget",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "action",
          "type": "string"
        },
        {
          "name": "method",
          "type": "string"
        },
        {
          "name": "enctype",
          "type": "string"
        },
        {
          "name": "title",
          "description": "Embed the ShareTargetParams",
          "optional": true,
          "type": "string"
        },
        {
          "name": "text",
          "optional": true,
          "type": "string"
        },
        {
          "name": "url",
          "optional": true,
          "type": "string"
        },
        {
          "name": "files",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "FileFilter"
          }
        }
      ]
    },
    {
      "id": "Shortcut",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "url",
          "type": "string"
        }
      ]
    },
    {
      "id": "WebAppManifest",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "backgroundColor",
          "optional": true,
          "type": "string"
        },
        {
          "name": "description",
          "description": "The extra description provided by the manifest.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "dir",
          "optional": true,
          "type": "string"
        },
        {
          "name": "display",
          "optional": true,
          "type": "string"
        },
        {
          "name": "displayOverrides",
          "description": "The overrided display mode controlled by the user.",
          "optional": true,
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "fileHandlers",
          "description": "The handlers to open files.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "FileHandler"
          }
        },
        {
          "name": "icons",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "ImageResource"
          }
        },
        {
          "name": "id",
          "optional": true,
          "type": "string"
        },
        {
          "name": "lang",
          "optional": true,
          "type": "string"
        },
        {
          "name": "launchHandler",
          "description": "TODO(crbug.com/1231886): This field is non-standard and part of a Chrome\nexperiment. See:\nhttps://github.com/WICG/web-app-launch/blob/main/launch_handler.md",
          "optional": true,
          "$ref": "LaunchHandler"
        },
        {
          "name": "name",
          "optional": true,
          "type": "string"
        },
        {
          "name": "orientation",
          "optional": true,
          "type": "string"
        },
        {
          "name": "preferRelatedApplications",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "protocolHandlers",
          "description": "The handlers to open protocols.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "ProtocolHandler"
          }
        },
        {
          "name": "relatedApplications",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "RelatedApplication"
          }
        },
        {
          "name": "scope",
          "optional": true,
          "type": "string"
        },
        {
          "name": "scopeExtensions",
          "description": "Non-standard, see\nhttps://github.com/WICG/manifest-incubations/blob/gh-pages/scope_extensions-explainer.md",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "ScopeExtension"
          }
        },
        {
          "name": "screenshots",
          "description": "The screenshots used by chromium.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "Screenshot"
          }
        },
        {
          "name": "shareTarget",
          "optional": true,
          "$ref": "ShareTarget"
        },
        {
          "name": "shortName",
          "optional": true,
          "type": "string"
        },
        {
          "name": "shortcuts",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "Shortcut"
          }
        },
        {
          "name": "startUrl",
          "optional": true,
          "type": "string"
        },
        {
          "name": "themeColor",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "NavigationType",
      "description": "The type of a frameNavigated event.",
      "experimental": true,
      "type": "string",
      "enum": [
        "Navigation",
        "BackForwardCacheRestore"
      ]
    },
    {
      "id": "BackForwardCacheNotRestoredReason",
      "description": "List of not restored reasons for back-forward cache.",
      "experimental": true,
      "type": "string",
      "enum": [
        "NotPrimaryMainFrame",
        "BackForwardCacheDisabled",
        "RelatedActiveContentsExist",
        "HTTPStatusNotOK",
        "SchemeNotHTTPOrHTTPS",
        "Loading",
        "WasGrantedMediaAccess",
        "DisableForRenderFrameHostCalled",
        "DomainNotAllowed",
        "HTTPMethodNotGET",
        "SubframeIsNavigating",
        "Timeout",
        "CacheLimit",
        "JavaScriptExecution",
        "RendererProcessKilled",
        "RendererProcessCrashed",
        "SchedulerTrackedFeatureUsed",
        "ConflictingBrowsingInstance",
        "CacheFlushed",
        "ServiceWorkerVersionActivation",
        "SessionRestored",
        "ServiceWorkerPostMessage",
        "EnteredBackForwardCacheBeforeServiceWorkerHostAdded",
        "RenderFrameHostReused_SameSite",
        "RenderFrameHostReused_CrossSite",
        "ServiceWorkerClaim",
        "IgnoreEventAndEvict",
        "HaveInnerContents",
        "TimeoutPuttingInCache",
        "BackForwardCacheDisabledByLowMemory",
        "BackForwardCacheDisabledByCommandLine",
        "NetworkRequestDatapipeDrainedAsBytesConsumer",
        "NetworkRequestRedirected",
        "NetworkRequestTimeout",
        "NetworkExceedsBufferLimit",
        "NavigationCancelledWhileRestoring",
        "NotMostRecentNavigationEntry",
        "BackForwardCacheDisabledForPrerender",
        "UserAgentOverrideDiffers",
        "ForegroundCacheLimit",
        "BrowsingInstanceNotSwapped",
        "BackForwardCacheDisabledForDelegate",
        "UnloadHandlerExistsInMainFrame",
        "UnloadHandlerExistsInSubFrame",
        "ServiceWorkerUnregistration",
        "CacheControlNoStore",
        "CacheControlNoStoreCookieModified",
        "CacheControlNoStoreHTTPOnlyCookieModified",
        "NoResponseHead",
        "Unknown",
        "ActivationNavigationsDisallowedForBug1234857",
        "ErrorDocument",
        "FencedFramesEmbedder",
        "CookieDisabled",
        "HTTPAuthRequired",
        "CookieFlushed",
        "BroadcastChannelOnMessage",
        "WebViewSettingsChanged",
        "WebViewJavaScriptObjectChanged",
        "WebViewMessageListenerInjected",
        "WebViewSafeBrowsingAllowlistChanged",
        "WebViewDocumentStartJavascriptChanged",
        "WebSocket",
        "WebTransport",
        "WebRTC",
        "MainResourceHasCacheControlNoStore",
        "MainResourceHasCacheControlNoCache",
        "SubresourceHasCacheControlNoStore",
        "SubresourceHasCacheControlNoCache",
        "ContainsPlugins",
        "DocumentLoaded",
        "OutstandingNetworkRequestOthers",
        "RequestedMIDIPermission",
        "RequestedAudioCapturePermission",
        "RequestedVideoCapturePermission",
        "RequestedBackForwardCacheBlockedSensors",
        "RequestedBackgroundWorkPermission",
        "BroadcastChannel",
        "WebXR",
        "SharedWorker",
        "SharedWorkerMessage",
        "SharedWorkerWithNoActiveClient",
        "WebLocks",
        "WebLocksContention",
        "WebHID",
        "WebBluetooth",
        "WebShare",
        "RequestedStorageAccessGrant",
        "WebNfc",
        "OutstandingNetworkRequestFetch",
        "OutstandingNetworkRequestXHR",
        "AppBanner",
        "Printing",
        "WebDatabase",
        "PictureInPicture",
        "SpeechRecognizer",
        "IdleManager",
        "PaymentManager",
        "SpeechSynthesis",
        "KeyboardLock",
        "WebOTPService",
        "OutstandingNetworkRequestDirectSocket",
        "InjectedJavascript",
        "InjectedStyleSheet",
        "KeepaliveRequest",
        "IndexedDBEvent",
        "Dummy",
        "JsNetworkRequestReceivedCacheControlNoStoreResource",
        "WebRTCUsedWithCCNS",
        "WebTransportUsedWithCCNS",
        "WebSocketUsedWithCCNS",
        "SmartCard",
        "LiveMediaStreamTrack",
        "UnloadHandler",
        "ParserAborted",
        "ContentSecurityHandler",
        "ContentWebAuthenticationAPI",
        "ContentFileChooser",
        "ContentSerial",
        "ContentFileSystemAccess",
        "ContentMediaDevicesDispatcherHost",
        "ContentWebBluetooth",
        "ContentWebUSB",
        "ContentMediaSessionService",
        "ContentScreenReader",
        "ContentDiscarded",
        "EmbedderPopupBlockerTabHelper",
        "EmbedderSafeBrowsingTriggeredPopupBlocker",
        "EmbedderSafeBrowsingThreatDetails",
        "EmbedderAppBannerManager",
        "EmbedderDomDistillerViewerSource",
        "EmbedderDomDistillerSelfDeletingRequestDelegate",
        "EmbedderOomInterventionTabHelper",
        "EmbedderOfflinePage",
        "EmbedderChromePasswordManagerClientBindCredentialManager",
        "EmbedderPermissionRequestManager",
        "EmbedderModalDialog",
        "EmbedderExtensions",
        "EmbedderExtensionMessaging",
        "EmbedderExtensionMessagingForOpenPort",
        "EmbedderExtensionSentMessageToCachedFrame",
        "RequestedByWebViewClient",
        "PostMessageByWebViewClient",
        "CacheControlNoStoreDeviceBoundSessionTerminated",
        "CacheLimitPrunedOnModerateMemoryPressure",
        "CacheLimitPrunedOnCriticalMemoryPressure"
      ]
    },
    {
      "id": "BackForwardCacheNotRestoredReasonType",
      "description": "Types of not restored reasons for back-forward cache.",
      "experimental": true,
      "type": "string",
      "enum": [
        "SupportPending",
        "PageSupportNeeded",
        "Circumstantial"
      ]
    },
    {
      "id": "BackForwardCacheBlockingDetails",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "url",
          "description": "Url of the file where blockage happened. Optional because of tests.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "function",
          "description": "Function name where blockage happened. Optional because of anonymous functions and tests.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "lineNumber",
          "description": "Line number in the script (0-based).",
          "type": "integer"
        },
        {
          "name": "columnNumber",
          "description": "Column number in the script (0-based).",
          "type": "integer"
        }
      ]
    },
    {
      "id": "BackForwardCacheNotRestoredExplanation",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "type",
          "description": "Type of the reason",
          "$ref": "BackForwardCacheNotRestoredReasonType"
        },
        {
          "name": "reason",
          "description": "Not restored reason",
          "$ref": "BackForwardCacheNotRestoredReason"
        },
        {
          "name": "context",
          "description": "Context associated with the reason. The meaning of this context is\ndependent on the reason:\n- EmbedderExtensionSentMessageToCachedFrame: the extension ID.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "details",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "BackForwardCacheBlockingDetails"
          }
        }
      ]
    },
    {
      "id": "BackForwardCacheNotRestoredExplanationTree",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "url",
          "description": "URL of each frame",
          "type": "string"
        },
        {
          "name": "explanations",
          "description": "Not restored reasons of each frame",
          "type": "array",
          "items": {
            "$ref": "BackForwardCacheNotRestoredExplanation"
          }
        },
        {
          "name": "children",
          "description": "Array of children frame",
          "type": "array",
          "items": {
            "$ref": "BackForwardCacheNotRestoredExplanationTree"
          }
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "addScriptToEvaluateOnLoad",
      "description": "Deprecated, please use addScriptToEvaluateOnNewDocument instead.",
      "experimental": true,
      "deprecated": true,
      "parameters": [
        {
          "name": "scriptSource",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "identifier",
          "description": "Identifier of the added script.",
          "$ref": "ScriptIdentifier"
        }
      ]
    },
    {
      "name": "addScriptToEvaluateOnNewDocument",
      "description": "Evaluates given script in every frame upon creation (before loading frame's scripts).",
      "parameters": [
        {
          "name": "source",
          "type": "string"
        },
        {
          "name": "worldName",
          "description": "If specified, creates an isolated world with the given name and evaluates given script in it.\nThis world name will be used as the ExecutionContextDescription::name when the corresponding\nevent is emitted.",
          "experimental": true,
          "optional": true,
          "type": "string"
        },
        {
          "name": "includeCommandLineAPI",
          "description": "Specifies whether command line API should be available to the script, defaults\nto false.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "runImmediately",
          "description": "If true, runs the script immediately on existing execution contexts or worlds.\nDefault: false.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "identifier",
          "description": "Identifier of the added script.",
          "$ref": "ScriptIdentifier"
        }
      ]
    },
    {
      "name": "bringToFront",
      "description": "Brings page to front (activates tab)."
    },
    {
      "name": "captureScreenshot",
      "description": "Capture page screenshot.",
      "parameters": [
        {
          "name": "format",
          "description": "Image compression format (defaults to png).",
          "optional": true,
          "type": "string",
          "enum": [
            "jpeg",
            "png",
            "webp"
          ]
        },
        {
          "name": "quality",
          "description": "Compression quality from range [0..100] (jpeg only).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "clip",
          "description": "Capture the screenshot of a given region only.",
          "optional": true,
          "$ref": "Viewport"
        },
        {
          "name": "fromSurface",
          "description": "Capture the screenshot from the surface, rather than the view. Defaults to true.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "captureBeyondViewport",
          "description": "Capture the screenshot beyond the viewport. Defaults to false.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "optimizeForSpeed",
          "description": "Optimize image encoding for speed, not for resulting size (defaults to false)",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "data",
          "description": "Base64-encoded image data. (Encoded as a base64 string when passed over JSON)",
          "type": "string"
        }
      ]
    },
    {
      "name": "captureSnapshot",
      "description": "Returns a snapshot of the page as a string. For MHTML format, the serialization includes\niframes, shadow DOM, external resources, and element-inline styles.",
      "experimental": true,
      "parameters": [
        {
          "name": "format",
          "description": "Format (defaults to mhtml).",
          "optional": true,
          "type": "string",
          "enum": [
            "mhtml"
          ]
        }
      ],
      "returns": [
        {
          "name": "data",
          "description": "Serialized page data.",
          "type": "string"
        }
      ]
    },
    {
      "name": "clearDeviceMetricsOverride",
      "description": "Clears the overridden device metrics.",
      "experimental": true,
      "deprecated": true,
      "redirect": "Emulation"
    },
    {
      "name": "clearDeviceOrientationOverride",
      "description": "Clears the overridden Device Orientation.",
      "experimental": true,
      "deprecated": true,
      "redirect": "DeviceOrientation"
    },
    {
      "name": "clearGeolocationOverride",
      "description": "Clears the overridden Geolocation Position and Error.",
      "deprecated": true,
      "redirect": "Emulation"
    },
    {
      "name": "createIsolatedWorld",
      "description": "Creates an isolated world for the given frame.",
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame in which the isolated world should be created.",
          "$ref": "FrameId"
        },
        {
          "name": "worldName",
          "description": "An optional name which is reported in the Execution Context.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "grantUniveralAccess",
          "description": "Whether or not universal access should be granted to the isolated world. This is a powerful\noption, use with caution.",
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "executionContextId",
          "description": "Execution context of the isolated world.",
          "$ref": "Runtime.ExecutionContextId"
        }
      ]
    },
    {
      "name": "deleteCookie",
      "description": "Deletes browser cookie with given name, domain and path.",
      "experimental": true,
      "deprecated": true,
      "redirect": "Network",
      "parameters": [
        {
          "name": "cookieName",
          "description": "Name of the cookie to remove.",
          "type": "string"
        },
        {
          "name": "url",
          "description": "URL to match cooke domain and path.",
          "type": "string"
        }
      ]
    },
    {
      "name": "disable",
      "description": "Disables page domain notifications."
    },
    {
      "name": "enable",
      "description": "Enables page domain notifications.",
      "parameters": [
        {
          "name": "enableFileChooserOpenedEvent",
          "description": "If true, the `Page.fileChooserOpened` event will be emitted regardless of the state set by\n`Page.setInterceptFileChooserDialog` command (default: false).",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "getAppManifest",
      "description": "Gets the processed manifest for this current document.\n  This API always waits for the manifest to be loaded.\n  If manifestId is provided, and it does not match the manifest of the\n    current document, this API errors out.\n  If there is not a loaded page, this API errors out immediately.",
      "parameters": [
        {
          "name": "manifestId",
          "optional": true,
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "url",
          "description": "Manifest location.",
          "type": "string"
        },
        {
          "name": "errors",
          "type": "array",
          "items": {
            "$ref": "AppManifestError"
          }
        },
        {
          "name": "data",
          "description": "Manifest content.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "parsed",
          "description": "Parsed manifest properties. Deprecated, use manifest instead.",
          "experimental": true,
          "deprecated": true,
          "optional": true,
          "$ref": "AppManifestParsedProperties"
        },
        {
          "name": "manifest",
          "experimental": true,
          "$ref": "WebAppManifest"
        }
      ]
    },
    {
      "name": "getInstallabilityErrors",
      "experimental": true,
      "returns": [
        {
          "name": "installabilityErrors",
          "type": "array",
          "items": {
            "$ref": "InstallabilityError"
          }
        }
      ]
    },
    {
      "name": "getManifestIcons",
      "description": "Deprecated because it's not guaranteed that the returned icon is in fact the one used for PWA installation.",
      "experimental": true,
      "deprecated": true,
      "returns": [
        {
          "name": "primaryIcon",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "getAppId",
      "description": "Returns the unique (PWA) app id.\nOnly returns values if the feature flag 'WebAppEnableManifestId' is enabled",
      "experimental": true,
      "returns": [
        {
          "name": "appId",
          "description": "App id, either from manifest's id attribute or computed from start_url",
          "optional": true,
          "type": "string"
        },
        {
          "name": "recommendedId",
          "description": "Recommendation for manifest's id attribute to match current id computed from start_url",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "getAdScriptAncestry",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "$ref": "FrameId"
        }
      ],
      "returns": [
        {
          "name": "adScriptAncestry",
          "description": "The ancestry chain of ad script identifiers leading to this frame's\ncreation, along with the root script's filterlist rule. The ancestry\nchain is ordered from the most immediate script (in the frame creation\nstack) to more distant ancestors (that created the immediately preceding\nscript). Only sent if frame is labelled as an ad and ids are available.",
          "optional": true,
          "$ref": "AdScriptAncestry"
        }
      ]
    },
    {
      "name": "getFrameTree",
      "description": "Returns present frame tree structure.",
      "returns": [
        {
          "name": "frameTree",
          "description": "Present frame tree structure.",
          "$ref": "FrameTree"
        }
      ]
    },
    {
      "name": "getLayoutMetrics",
      "description": "Returns metrics relating to the layouting of the page, such as viewport bounds/scale.",
      "returns": [
        {
          "name": "layoutViewport",
          "description": "Deprecated metrics relating to the layout viewport. Is in device pixels. Use `cssLayoutViewport` instead.",
          "deprecated": true,
          "$ref": "LayoutViewport"
        },
        {
          "name": "visualViewport",
          "description": "Deprecated metrics relating to the visual viewport. Is in device pixels. Use `cssVisualViewport` instead.",
          "deprecated": true,
          "$ref": "VisualViewport"
        },
        {
          "name": "contentSize",
          "description": "Deprecated size of scrollable area. Is in DP. Use `cssContentSize` instead.",
          "deprecated": true,
          "$ref": "DOM.Rect"
        },
        {
          "name": "cssLayoutViewport",
          "description": "Metrics relating to the layout viewport in CSS pixels.",
          "$ref": "LayoutViewport"
        },
        {
          "name": "cssVisualViewport",
          "description": "Metrics relating to the visual viewport in CSS pixels.",
          "$ref": "VisualViewport"
        },
        {
          "name": "cssContentSize",
          "description": "Size of scrollable area in CSS pixels.",
          "$ref": "DOM.Rect"
        }
      ]
    },
    {
      "name": "getNavigationHistory",
      "description": "Returns navigation history for the current page.",
      "returns": [
        {
          "name": "currentIndex",
          "description": "Index of the current navigation history entry.",
          "type": "integer"
        },
        {
          "name": "entries",
          "description": "Array of navigation history entries.",
          "type": "array",
          "items": {
            "$ref": "NavigationEntry"
          }
        }
      ]
    },
    {
      "name": "resetNavigationHistory",
      "description": "Resets navigation history for the current page."
    },
    {
      "name": "getResourceContent",
      "description": "Returns content of the given resource.",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "Frame id to get resource for.",
          "$ref": "FrameId"
        },
        {
          "name": "url",
          "description": "URL of the resource to get content for.",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "content",
          "description": "Resource content.",
          "type": "string"
        },
        {
          "name": "base64Encoded",
          "description": "True, if content was served as base64.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "getResourceTree",
      "description": "Returns present frame / resource tree structure.",
      "experimental": true,
      "returns": [
        {
          "name": "frameTree",
          "description": "Present frame / resource tree structure.",
          "$ref": "FrameResourceTree"
        }
      ]
    },
    {
      "name": "handleJavaScriptDialog",
      "description": "Accepts or dismisses a JavaScript initiated dialog (alert, confirm, prompt, or onbeforeunload).",
      "parameters": [
        {
          "name": "accept",
          "description": "Whether to accept or dismiss the dialog.",
          "type": "boolean"
        },
        {
          "name": "promptText",
          "description": "The text to enter into the dialog prompt before accepting. Used only if this is a prompt\ndialog.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "navigate",
      "description": "Navigates current page to the given URL.",
      "parameters": [
        {
          "name": "url",
          "description": "URL to navigate the page to.",
          "type": "string"
        },
        {
          "name": "referrer",
          "description": "Referrer URL.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "transitionType",
          "description": "Intended transition type.",
          "optional": true,
          "$ref": "TransitionType"
        },
        {
          "name": "frameId",
          "description": "Frame id to navigate, if not specified navigates the top frame.",
          "optional": true,
          "$ref": "FrameId"
        },
        {
          "name": "referrerPolicy",
          "description": "Referrer-policy used for the navigation.",
          "experimental": true,
          "optional": true,
          "$ref": "ReferrerPolicy"
        }
      ],
      "returns": [
        {
          "name": "frameId",
          "description": "Frame id that has navigated (or failed to navigate)",
          "$ref": "FrameId"
        },
        {
          "name": "loaderId",
          "description": "Loader identifier. This is omitted in case of same-document navigation,\nas the previously committed loaderId would not change.",
          "optional": true,
          "$ref": "Network.LoaderId"
        },
        {
          "name": "errorText",
          "description": "User friendly error message, present if and only if navigation has failed.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "isDownload",
          "description": "Whether the navigation resulted in a download.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "navigateToHistoryEntry",
      "description": "Navigates current page to the given history entry.",
      "parameters": [
        {
          "name": "entryId",
          "description": "Unique id of the entry to navigate to.",
          "type": "integer"
        }
      ]
    },
    {
      "name": "printToPDF",
      "description": "Print page as PDF.",
      "parameters": [
        {
          "name": "landscape",
          "description": "Paper orientation. Defaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "displayHeaderFooter",
          "description": "Display header and footer. Defaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "printBackground",
          "description": "Print background graphics. Defaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "scale",
          "description": "Scale of the webpage rendering. Defaults to 1.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "paperWidth",
          "description": "Paper width in inches. Defaults to 8.5 inches.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "paperHeight",
          "description": "Paper height in inches. Defaults to 11 inches.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "marginTop",
          "description": "Top margin in inches. Defaults to 1cm (~0.4 inches).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "marginBottom",
          "description": "Bottom margin in inches. Defaults to 1cm (~0.4 inches).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "marginLeft",
          "description": "Left margin in inches. Defaults to 1cm (~0.4 inches).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "marginRight",
          "description": "Right margin in inches. Defaults to 1cm (~0.4 inches).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "pageRanges",
          "description": "Paper ranges to print, one based, e.g., '1-5, 8, 11-13'. Pages are\nprinted in the document order, not in the order specified, and no\nmore than once.\nDefaults to empty string, which implies the entire document is printed.\nThe page numbers are quietly capped to actual page count of the\ndocument, and ranges beyond the end of the document are ignored.\nIf this results in no pages to print, an error is reported.\nIt is an error to specify a range with start greater than end.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "headerTemplate",
          "description": "HTML template for the print header. Should be valid HTML markup with following\nclasses used to inject printing values into them:\n- `date`: formatted print date\n- `title`: document title\n- `url`: document location\n- `pageNumber`: current page number\n- `totalPages`: total pages in the document\n\nFor example, `<span class=title></span>` would generate span containing the title.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "footerTemplate",
          "description": "HTML template for the print footer. Should use the same format as the `headerTemplate`.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "preferCSSPageSize",
          "description": "Whether or not to prefer page size as defined by css. Defaults to false,\nin which case the content will be scaled to fit the paper size.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "transferMode",
          "description": "return as stream",
          "experimental": true,
          "optional": true,
          "type": "string",
          "enum": [
            "ReturnAsBase64",
            "ReturnAsStream"
          ]
        },
        {
          "name": "generateTaggedPDF",
          "description": "Whether or not to generate tagged (accessible) PDF. Defaults to embedder choice.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "generateDocumentOutline",
          "description": "Whether or not to embed the document outline into the PDF.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "data",
          "description": "Base64-encoded pdf data. Empty if |returnAsStream| is specified. (Encoded as a base64 string when passed over JSON)",
          "type": "string"
        },
        {
          "name": "stream",
          "description": "A handle of the stream that holds resulting PDF data.",
          "experimental": true,
          "optional": true,
          "$ref": "IO.StreamHandle"
        }
      ]
    },
    {
      "name": "reload",
      "description": "Reloads given page optionally ignoring the cache.",
      "parameters": [
        {
          "name": "ignoreCache",
          "description": "If true, browser cache is ignored (as if the user pressed Shift+refresh).",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "scriptToEvaluateOnLoad",
          "description": "If set, the script will be injected into all frames of the inspected page after reload.\nArgument will be ignored if reloading dataURL origin.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "loaderId",
          "description": "If set, an error will be thrown if the target page's main frame's\nloader id does not match the provided id. This prevents accidentally\nreloading an unintended target in case there's a racing navigation.",
          "experimental": true,
          "optional": true,
          "$ref": "Network.LoaderId"
        }
      ]
    },
    {
      "name": "removeScriptToEvaluateOnLoad",
      "description": "Deprecated, please use removeScriptToEvaluateOnNewDocument instead.",
      "experimental": true,
      "deprecated": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "ScriptIdentifier"
        }
      ]
    },
    {
      "name": "removeScriptToEvaluateOnNewDocument",
      "description": "Removes given script from the list.",
      "parameters": [
        {
          "name": "identifier",
          "$ref": "ScriptIdentifier"
        }
      ]
    },
    {
      "name": "screencastFrameAck",
      "description": "Acknowledges that a screencast frame has been received by the frontend.",
      "experimental": true,
      "parameters": [
        {
          "name": "sessionId",
          "description": "Frame number.",
          "type": "integer"
        }
      ]
    },
    {
      "name": "searchInResource",
      "description": "Searches for given string in resource content.",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "Frame id for resource to search in.",
          "$ref": "FrameId"
        },
        {
          "name": "url",
          "description": "URL of the resource to search in.",
          "type": "string"
        },
        {
          "name": "query",
          "description": "String to search for.",
          "type": "string"
        },
        {
          "name": "caseSensitive",
          "description": "If true, search is case sensitive.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "isRegex",
          "description": "If true, treats string parameter as regex.",
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "result",
          "description": "List of search matches.",
          "type": "array",
          "items": {
            "$ref": "Debugger.SearchMatch"
          }
        }
      ]
    },
    {
      "name": "setAdBlockingEnabled",
      "description": "Enable Chrome's experimental ad filter on all sites.",
      "experimental": true,
      "parameters": [
        {
          "name": "enabled",
          "description": "Whether to block ads.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setBypassCSP",
      "description": "Enable page Content Security Policy by-passing.",
      "parameters": [
        {
          "name": "enabled",
          "description": "Whether to bypass page CSP.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "getPermissionsPolicyState",
      "description": "Get Permissions Policy state on given frame.",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "$ref": "FrameId"
        }
      ],
      "returns": [
        {
          "name": "states",
          "type": "array",
          "items": {
            "$ref": "PermissionsPolicyFeatureState"
          }
        }
      ]
    },
    {
      "name": "getOriginTrials",
      "description": "Get Origin Trials on given frame.",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "$ref": "FrameId"
        }
      ],
      "returns": [
        {
          "name": "originTrials",
          "type": "array",
          "items": {
            "$ref": "OriginTrial"
          }
        }
      ]
    },
    {
      "name": "setDeviceMetricsOverride",
      "description": "Overrides the values of device screen dimensions (window.screen.width, window.screen.height,\nwindow.innerWidth, window.innerHeight, and \"device-width\"/\"device-height\"-related CSS media\nquery results).",
      "experimental": true,
      "deprecated": true,
      "redirect": "Emulation",
      "parameters": [
        {
          "name": "width",
          "description": "Overriding width value in pixels (minimum 0, maximum 10000000). 0 disables the override.",
          "type": "integer"
        },
        {
          "name": "height",
          "description": "Overriding height value in pixels (minimum 0, maximum 10000000). 0 disables the override.",
          "type": "integer"
        },
        {
          "name": "deviceScaleFactor",
          "description": "Overriding device scale factor value. 0 disables the override.",
          "type": "number"
        },
        {
          "name": "mobile",
          "description": "Whether to emulate mobile device. This includes viewport meta tag, overlay scrollbars, text\nautosizing and more.",
          "type": "boolean"
        },
        {
          "name": "scale",
          "description": "Scale to apply to resulting view image.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "screenWidth",
          "description": "Overriding screen width value in pixels (minimum 0, maximum 10000000).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "screenHeight",
          "description": "Overriding screen height value in pixels (minimum 0, maximum 10000000).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "positionX",
          "description": "Overriding view X position on screen in pixels (minimum 0, maximum 10000000).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "positionY",
          "description": "Overriding view Y position on screen in pixels (minimum 0, maximum 10000000).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "dontSetVisibleSize",
          "description": "Do not set visible view size, rely upon explicit setVisibleSize call.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "screenOrientation",
          "description": "Screen orientation override.",
          "optional": true,
          "$ref": "Emulation.ScreenOrientation"
        },
        {
          "name": "viewport",
          "description": "The viewport dimensions and scale. If not set, the override is cleared.",
          "optional": true,
          "$ref": "Viewport"
        }
      ]
    },
    {
      "name": "setDeviceOrientationOverride",
      "description": "Overrides the Device Orientation.",
      "experimental": true,
      "deprecated": true,
      "redirect": "DeviceOrientation",
      "parameters": [
        {
          "name": "alpha",
          "description": "Mock alpha",
          "type": "number"
        },
        {
          "name": "beta",
          "description": "Mock beta",
          "type": "number"
        },
        {
          "name": "gamma",
          "description": "Mock gamma",
          "type": "number"
        }
      ]
    },
    {
      "name": "setFontFamilies",
      "description": "Set generic font families.",
      "experimental": true,
      "parameters": [
        {
          "name": "fontFamilies",
          "description": "Specifies font families to set. If a font family is not specified, it won't be changed.",
          "$ref": "FontFamilies"
        },
        {
          "name": "forScripts",
          "description": "Specifies font families to set for individual scripts.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "ScriptFontFamilies"
          }
        }
      ]
    },
    {
      "name": "setFontSizes",
      "description": "Set default font sizes.",
      "experimental": true,
      "parameters": [
        {
          "name": "fontSizes",
          "description": "Specifies font sizes to set. If a font size is not specified, it won't be changed.",
          "$ref": "FontSizes"
        }
      ]
    },
    {
      "name": "setDocumentContent",
      "description": "Sets given markup as the document's HTML.",
      "parameters": [
        {
          "name": "frameId",
          "description": "Frame id to set HTML for.",
          "$ref": "FrameId"
        },
        {
          "name": "html",
          "description": "HTML content to set.",
          "type": "string"
        }
      ]
    },
    {
      "name": "setDownloadBehavior",
      "description": "Set the behavior when downloading a file.",
      "experimental": true,
      "deprecated": true,
      "parameters": [
        {
          "name": "behavior",
          "description": "Whether to allow all or deny all download requests, or use default Chrome behavior if\navailable (otherwise deny).",
          "type": "string",
          "enum": [
            "deny",
            "allow",
            "default"
          ]
        },
        {
          "name": "downloadPath",
          "description": "The default path to save downloaded files to. This is required if behavior is set to 'allow'",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "setGeolocationOverride",
      "description": "Overrides the Geolocation Position or Error. Omitting any of the parameters emulates position\nunavailable.",
      "deprecated": true,
      "redirect": "Emulation",
      "parameters": [
        {
          "name": "latitude",
          "description": "Mock latitude",
          "optional": true,
          "type": "number"
        },
        {
          "name": "longitude",
          "description": "Mock longitude",
          "optional": true,
          "type": "number"
        },
        {
          "name": "accuracy",
          "description": "Mock accuracy",
          "optional": true,
          "type": "number"
        }
      ]
    },
    {
      "name": "setLifecycleEventsEnabled",
      "description": "Controls whether page will emit lifecycle events.",
      "parameters": [
        {
          "name": "enabled",
          "description": "If true, starts emitting lifecycle events.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setTouchEmulationEnabled",
      "description": "Toggles mouse event-based touch event emulation.",
      "experimental": true,
      "deprecated": true,
      "redirect": "Emulation",
      "parameters": [
        {
          "name": "enabled",
          "description": "Whether the touch event emulation should be enabled.",
          "type": "boolean"
        },
        {
          "name": "configuration",
          "description": "Touch/gesture events configuration. Default: current platform.",
          "optional": true,
          "type": "string",
          "enum": [
            "mobile",
            "desktop"
          ]
        }
      ]
    },
    {
      "name": "startScreencast",
      "description": "Starts sending each frame using the `screencastFrame` event.",
      "experimental": true,
      "parameters": [
        {
          "name": "format",
          "description": "Image compression format.",
          "optional": true,
          "type": "string",
          "enum": [
            "jpeg",
            "png"
          ]
        },
        {
          "name": "quality",
          "description": "Compression quality from range [0..100].",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "maxWidth",
          "description": "Maximum screenshot width.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "maxHeight",
          "description": "Maximum screenshot height.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "everyNthFrame",
          "description": "Send every n-th frame.",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "name": "stopLoading",
      "description": "Force the page stop all navigations and pending resource fetches."
    },
    {
      "name": "crash",
      "description": "Crashes renderer on the IO thread, generates minidumps.",
      "experimental": true
    },
    {
      "name": "close",
      "description": "Tries to close page, running its beforeunload hooks, if any."
    },
    {
      "name": "setWebLifecycleState",
      "description": "Tries to update the web lifecycle state of the page.\nIt will transition the page to the given state according to:\nhttps://github.com/WICG/web-lifecycle/",
      "experimental": true,
      "parameters": [
        {
          "name": "state",
          "description": "Target lifecycle state",
          "type": "string",
          "enum": [
            "frozen",
            "active"
          ]
        }
      ]
    },
    {
      "name": "stopScreencast",
      "description": "Stops sending each frame in the `screencastFrame`.",
      "experimental": true
    },
    {
      "name": "produceCompilationCache",
      "description": "Requests backend to produce compilation cache for the specified scripts.\n`scripts` are appended to the list of scripts for which the cache\nwould be produced. The list may be reset during page navigation.\nWhen script with a matching URL is encountered, the cache is optionally\nproduced upon backend discretion, based on internal heuristics.\nSee also: `Page.compilationCacheProduced`.",
      "experimental": true,
      "parameters": [
        {
          "name": "scripts",
          "type": "array",
          "items": {
            "$ref": "CompilationCacheParams"
          }
        }
      ]
    },
    {
      "name": "addCompilationCache",
      "description": "Seeds compilation cache for given url. Compilation cache does not survive\ncross-process navigation.",
      "experimental": true,
      "parameters": [
        {
          "name": "url",
          "type": "string"
        },
        {
          "name": "data",
          "description": "Base64-encoded data (Encoded as a base64 string when passed over JSON)",
          "type": "string"
        }
      ]
    },
    {
      "name": "clearCompilationCache",
      "description": "Clears seeded compilation cache.",
      "experimental": true
    },
    {
      "name": "setSPCTransactionMode",
      "description": "Sets the Secure Payment Confirmation transaction mode.\nhttps://w3c.github.io/secure-payment-confirmation/#sctn-automation-set-spc-transaction-mode",
      "experimental": true,
      "parameters": [
        {
          "name": "mode",
          "type": "string",
          "enum": [
            "none",
            "autoAccept",
            "autoChooseToAuthAnotherWay",
            "autoReject",
            "autoOptOut"
          ]
        }
      ]
    },
    {
      "name": "setRPHRegistrationMode",
      "description": "Extensions for Custom Handlers API:\nhttps://html.spec.whatwg.org/multipage/system-state.html#rph-automation",
      "experimental": true,
      "parameters": [
        {
          "name": "mode",
          "type": "string",
          "enum": [
            "none",
            "autoAccept",
            "autoReject"
          ]
        }
      ]
    },
    {
      "name": "generateTestReport",
      "description": "Generates a report for testing.",
      "experimental": true,
      "parameters": [
        {
          "name": "message",
          "description": "Message to be displayed in the report.",
          "type": "string"
        },
        {
          "name": "group",
          "description": "Specifies the endpoint group to deliver the report to.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "waitForDebugger",
      "description": "Pauses page execution. Can be resumed using generic Runtime.runIfWaitingForDebugger.",
      "experimental": true
    },
    {
      "name": "setInterceptFileChooserDialog",
      "description": "Intercept file chooser requests and transfer control to protocol clients.\nWhen file chooser interception is enabled, native file chooser dialog is not shown.\nInstead, a protocol event `Page.fileChooserOpened` is emitted.",
      "parameters": [
        {
          "name": "enabled",
          "type": "boolean"
        },
        {
          "name": "cancel",
          "description": "If true, cancels the dialog by emitting relevant events (if any)\nin addition to not showing it if the interception is enabled\n(default: false).",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setPrerenderingAllowed",
      "description": "Enable/disable prerendering manually.\n\nThis command is a short-term solution for https://crbug.com/1440085.\nSee https://docs.google.com/document/d/12HVmFxYj5Jc-eJr5OmWsa2bqTJsbgGLKI6ZIyx0_wpA\nfor more details.\n\nTODO(https://crbug.com/1440085): Remove this once Puppeteer supports tab targets.",
      "experimental": true,
      "parameters": [
        {
          "name": "isAllowed",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "getAnnotatedPageContent",
      "description": "Get the annotated page content for the main frame.\nThis is an experimental command that is subject to change.",
      "experimental": true,
      "parameters": [
        {
          "name": "includeActionableInformation",
          "description": "Whether to include actionable information. Defaults to true.",
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "content",
          "description": "The annotated page content as a base64 encoded protobuf.\nThe format is defined by the `AnnotatedPageContent` message in\ncomponents/optimization_guide/proto/features/common_quality_data.proto (Encoded as a base64 string when passed over JSON)",
          "type": "string"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "domContentEventFired",
      "parameters": [
        {
          "name": "timestamp",
          "$ref": "Network.MonotonicTime"
        }
      ]
    },
    {
      "name": "fileChooserOpened",
      "description": "Emitted only when `page.interceptFileChooser` is enabled.",
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame containing input node.",
          "experimental": true,
          "$ref": "FrameId"
        },
        {
          "name": "mode",
          "description": "Input mode.",
          "type": "string",
          "enum": [
            "selectSingle",
            "selectMultiple"
          ]
        },
        {
          "name": "backendNodeId",
          "description": "Input node id. Only present for file choosers opened via an `<input type=\"file\">` element.",
          "experimental": true,
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        }
      ]
    },
    {
      "name": "frameAttached",
      "description": "Fired when frame has been attached to its parent.",
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame that has been attached.",
          "$ref": "FrameId"
        },
        {
          "name": "parentFrameId",
          "description": "Parent frame identifier.",
          "$ref": "FrameId"
        },
        {
          "name": "stack",
          "description": "JavaScript stack trace of when frame was attached, only set if frame initiated from script.",
          "optional": true,
          "$ref": "Runtime.StackTrace"
        }
      ]
    },
    {
      "name": "frameClearedScheduledNavigation",
      "description": "Fired when frame no longer has a scheduled navigation.",
      "deprecated": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame that has cleared its scheduled navigation.",
          "$ref": "FrameId"
        }
      ]
    },
    {
      "name": "frameDetached",
      "description": "Fired when frame has been detached from its parent.",
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame that has been detached.",
          "$ref": "FrameId"
        },
        {
          "name": "reason",
          "experimental": true,
          "type": "string",
          "enum": [
            "remove",
            "swap"
          ]
        }
      ]
    },
    {
      "name": "frameSubtreeWillBeDetached",
      "description": "Fired before frame subtree is detached. Emitted before any frame of the\nsubtree is actually detached.",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame that is the root of the subtree that will be detached.",
          "$ref": "FrameId"
        }
      ]
    },
    {
      "name": "frameNavigated",
      "description": "Fired once navigation of the frame has completed. Frame is now associated with the new loader.",
      "parameters": [
        {
          "name": "frame",
          "description": "Frame object.",
          "$ref": "Frame"
        },
        {
          "name": "type",
          "experimental": true,
          "$ref": "NavigationType"
        }
      ]
    },
    {
      "name": "documentOpened",
      "description": "Fired when opening document to write to.",
      "experimental": true,
      "parameters": [
        {
          "name": "frame",
          "description": "Frame object.",
          "$ref": "Frame"
        }
      ]
    },
    {
      "name": "frameResized",
      "experimental": true
    },
    {
      "name": "frameStartedNavigating",
      "description": "Fired when a navigation starts. This event is fired for both\nrenderer-initiated and browser-initiated navigations. For renderer-initiated\nnavigations, the event is fired after `frameRequestedNavigation`.\nNavigation may still be cancelled after the event is issued. Multiple events\ncan be fired for a single navigation, for example, when a same-document\nnavigation becomes a cross-document navigation (such as in the case of a\nframeset).",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "ID of the frame that is being navigated.",
          "$ref": "FrameId"
        },
        {
          "name": "url",
          "description": "The URL the navigation started with. The final URL can be different.",
          "type": "string"
        },
        {
          "name": "loaderId",
          "description": "Loader identifier. Even though it is present in case of same-document\nnavigation, the previously committed loaderId would not change unless\nthe navigation changes from a same-document to a cross-document\nnavigation.",
          "$ref": "Network.LoaderId"
        },
        {
          "name": "navigationType",
          "type": "string",
          "enum": [
            "reload",
            "reloadBypassingCache",
            "restore",
            "restoreWithPost",
            "historySameDocument",
            "historyDifferentDocument",
            "sameDocument",
            "differentDocument"
          ]
        }
      ]
    },
    {
      "name": "frameRequestedNavigation",
      "description": "Fired when a renderer-initiated navigation is requested.\nNavigation may still be cancelled after the event is issued.",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame that is being navigated.",
          "$ref": "FrameId"
        },
        {
          "name": "reason",
          "description": "The reason for the navigation.",
          "$ref": "ClientNavigationReason"
        },
        {
          "name": "url",
          "description": "The destination URL for the requested navigation.",
          "type": "string"
        },
        {
          "name": "disposition",
          "description": "The disposition for the navigation.",
          "$ref": "ClientNavigationDisposition"
        }
      ]
    },
    {
      "name": "frameScheduledNavigation",
      "description": "Fired when frame schedules a potential navigation.",
      "deprecated": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame that has scheduled a navigation.",
          "$ref": "FrameId"
        },
        {
          "name": "delay",
          "description": "Delay (in seconds) until the navigation is scheduled to begin. The navigation is not\nguaranteed to start.",
          "type": "number"
        },
        {
          "name": "reason",
          "description": "The reason for the navigation.",
          "$ref": "ClientNavigationReason"
        },
        {
          "name": "url",
          "description": "The destination URL for the scheduled navigation.",
          "type": "string"
        }
      ]
    },
    {
      "name": "frameStartedLoading",
      "description": "Fired when frame has started loading.",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame that has started loading.",
          "$ref": "FrameId"
        }
      ]
    },
    {
      "name": "frameStoppedLoading",
      "description": "Fired when frame has stopped loading.",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame that has stopped loading.",
          "$ref": "FrameId"
        }
      ]
    },
    {
      "name": "downloadWillBegin",
      "description": "Fired when page is about to start a download.\nDeprecated. Use Browser.downloadWillBegin instead.",
      "experimental": true,
      "deprecated": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame that caused download to begin.",
          "$ref": "FrameId"
        },
        {
          "name": "guid",
          "description": "Global unique identifier of the download.",
          "type": "string"
        },
        {
          "name": "url",
          "description": "URL of the resource being downloaded.",
          "type": "string"
        },
        {
          "name": "suggestedFilename",
          "description": "Suggested file name of the resource (the actual name of the file saved on disk may differ).",
          "type": "string"
        }
      ]
    },
    {
      "name": "downloadProgress",
      "description": "Fired when download makes progress. Last call has |done| == true.\nDeprecated. Use Browser.downloadProgress instead.",
      "experimental": true,
      "deprecated": true,
      "parameters": [
        {
          "name": "guid",
          "description": "Global unique identifier of the download.",
          "type": "string"
        },
        {
          "name": "totalBytes",
          "description": "Total expected bytes to download.",
          "type": "number"
        },
        {
          "name": "receivedBytes",
          "description": "Total bytes received.",
          "type": "number"
        },
        {
          "name": "state",
          "description": "Download status.",
          "type": "string",
          "enum": [
            "inProgress",
            "completed",
            "canceled"
          ]
        }
      ]
    },
    {
      "name": "interstitialHidden",
      "description": "Fired when interstitial page was hidden"
    },
    {
      "name": "interstitialShown",
      "description": "Fired when interstitial page was shown"
    },
    {
      "name": "javascriptDialogClosed",
      "description": "Fired when a JavaScript initiated dialog (alert, confirm, prompt, or onbeforeunload) has been\nclosed.",
      "parameters": [
        {
          "name": "frameId",
          "description": "Frame id.",
          "experimental": true,
          "$ref": "FrameId"
        },
        {
          "name": "result",
          "description": "Whether dialog was confirmed.",
          "type": "boolean"
        },
        {
          "name": "userInput",
          "description": "User input in case of prompt.",
          "type": "string"
        }
      ]
    },
    {
      "name": "javascriptDialogOpening",
      "description": "Fired when a JavaScript initiated dialog (alert, confirm, prompt, or onbeforeunload) is about to\nopen.",
      "parameters": [
        {
          "name": "url",
          "description": "Frame url.",
          "type": "string"
        },
        {
          "name": "frameId",
          "description": "Frame id.",
          "experimental": true,
          "$ref": "FrameId"
        },
        {
          "name": "message",
          "description": "Message that will be displayed by the dialog.",
          "type": "string"
        },
        {
          "name": "type",
          "description": "Dialog type.",
          "$ref": "DialogType"
        },
        {
          "name": "hasBrowserHandler",
          "description": "True iff browser is capable showing or acting on the given dialog. When browser has no\ndialog handler for given target, calling alert while Page domain is engaged will stall\nthe page execution. Execution can be resumed via calling Page.handleJavaScriptDialog.",
          "type": "boolean"
        },
        {
          "name": "defaultPrompt",
          "description": "Default dialog prompt.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "lifecycleEvent",
      "description": "Fired for lifecycle events (navigation, load, paint, etc) in the current\ntarget (including local frames).",
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame.",
          "$ref": "FrameId"
        },
        {
          "name": "loaderId",
          "description": "Loader identifier. Empty string if the request is fetched from worker.",
          "$ref": "Network.LoaderId"
        },
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "timestamp",
          "$ref": "Network.MonotonicTime"
        }
      ]
    },
    {
      "name": "backForwardCacheNotUsed",
      "description": "Fired for failed bfcache history navigations if BackForwardCache feature is enabled. Do\nnot assume any ordering with the Page.frameNavigated event. This event is fired only for\nmain-frame history navigation where the document changes (non-same-document navigations),\nwhen bfcache navigation fails.",
      "experimental": true,
      "parameters": [
        {
          "name": "loaderId",
          "description": "The loader id for the associated navigation.",
          "$ref": "Network.LoaderId"
        },
        {
          "name": "frameId",
          "description": "The frame id of the associated frame.",
          "$ref": "FrameId"
        },
        {
          "name": "notRestoredExplanations",
          "description": "Array of reasons why the page could not be cached. This must not be empty.",
          "type": "array",
          "items": {
            "$ref": "BackForwardCacheNotRestoredExplanation"
          }
        },
        {
          "name": "notRestoredExplanationsTree",
          "description": "Tree structure of reasons why the page could not be cached for each frame.",
          "optional": true,
          "$ref": "BackForwardCacheNotRestoredExplanationTree"
        }
      ]
    },
    {
      "name": "loadEventFired",
      "parameters": [
        {
          "name": "timestamp",
          "$ref": "Network.MonotonicTime"
        }
      ]
    },
    {
      "name": "navigatedWithinDocument",
      "description": "Fired when same-document navigation happens, e.g. due to history API usage or anchor navigation.",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "Id of the frame.",
          "$ref": "FrameId"
        },
        {
          "name": "url",
          "description": "Frame's new url.",
          "type": "string"
        },
        {
          "name": "navigationType",
          "description": "Navigation type",
          "type": "string",
          "enum": [
            "fragment",
            "historyApi",
            "other"
          ]
        }
      ]
    },
    {
      "name": "screencastFrame",
      "description": "Compressed image data requested by the `startScreencast`.",
      "experimental": true,
      "parameters": [
        {
          "name": "data",
          "description": "Base64-encoded compressed image. (Encoded as a base64 string when passed over JSON)",
          "type": "string"
        },
        {
          "name": "metadata",
          "description": "Screencast frame metadata.",
          "$ref": "ScreencastFrameMetadata"
        },
        {
          "name": "sessionId",
          "description": "Frame number.",
          "type": "integer"
        }
      ]
    },
    {
      "name": "screencastVisibilityChanged",
      "description": "Fired when the page with currently enabled screencast was shown or hidden `.",
      "experimental": true,
      "parameters": [
        {
          "name": "visible",
          "description": "True if the page is visible.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "windowOpen",
      "description": "Fired when a new window is going to be opened, via window.open(), link click, form submission,\netc.",
      "parameters": [
        {
          "name": "url",
          "description": "The URL for the new window.",
          "type": "string"
        },
        {
          "name": "windowName",
          "description": "Window name.",
          "type": "string"
        },
        {
          "name": "windowFeatures",
          "description": "An array of enabled window features.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "userGesture",
          "description": "Whether or not it was triggered by user gesture.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "compilationCacheProduced",
      "description": "Issued for every compilation cache generated.",
      "experimental": true,
      "parameters": [
        {
          "name": "url",
          "type": "string"
        },
        {
          "name": "data",
          "description": "Base64-encoded data (Encoded as a base64 string when passed over JSON)",
          "type": "string"
        }
      ]
    }
  ]
}