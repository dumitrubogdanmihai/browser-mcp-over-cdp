{
  "domainName": "Network",
  "domainDescription": "Network domain allows tracking network activities of the page. It exposes information about http,\nfile, data and other requests and responses, their headers, bodies, timing, etc.",
  "types": [
    {
      "id": "ResourceType",
      "description": "Resource type as it was perceived by the rendering engine.",
      "type": "string",
      "enum": [
        "Document",
        "Stylesheet",
        "Image",
        "Media",
        "Font",
        "Script",
        "TextTrack",
        "XHR",
        "Fetch",
        "Prefetch",
        "EventSource",
        "WebSocket",
        "Manifest",
        "SignedExchange",
        "Ping",
        "CSPViolationReport",
        "Preflight",
        "FedCM",
        "Other"
      ]
    },
    {
      "id": "LoaderId",
      "description": "Unique loader identifier.",
      "type": "string"
    },
    {
      "id": "RequestId",
      "description": "Unique network request identifier.\nNote that this does not identify individual HTTP requests that are part of\na network request.",
      "type": "string"
    },
    {
      "id": "InterceptionId",
      "description": "Unique intercepted request identifier.",
      "type": "string"
    },
    {
      "id": "ErrorReason",
      "description": "Network level fetch failure reason.",
      "type": "string",
      "enum": [
        "Failed",
        "Aborted",
        "TimedOut",
        "AccessDenied",
        "ConnectionClosed",
        "ConnectionReset",
        "ConnectionRefused",
        "ConnectionAborted",
        "ConnectionFailed",
        "NameNotResolved",
        "InternetDisconnected",
        "AddressUnreachable",
        "BlockedByClient",
        "BlockedByResponse"
      ]
    },
    {
      "id": "TimeSinceEpoch",
      "description": "UTC time in seconds, counted from January 1, 1970.",
      "type": "number"
    },
    {
      "id": "MonotonicTime",
      "description": "Monotonically increasing time in seconds since an arbitrary point in the past.",
      "type": "number"
    },
    {
      "id": "Headers",
      "description": "Request / response headers as keys / values of JSON object.",
      "type": "object"
    },
    {
      "id": "ConnectionType",
      "description": "The underlying connection technology that the browser is supposedly using.",
      "type": "string",
      "enum": [
        "none",
        "cellular2g",
        "cellular3g",
        "cellular4g",
        "bluetooth",
        "ethernet",
        "wifi",
        "wimax",
        "other"
      ]
    },
    {
      "id": "CookieSameSite",
      "description": "Represents the cookie's 'SameSite' status:\nhttps://tools.ietf.org/html/draft-west-first-party-cookies",
      "type": "string",
      "enum": [
        "Strict",
        "Lax",
        "None"
      ]
    },
    {
      "id": "CookiePriority",
      "description": "Represents the cookie's 'Priority' status:\nhttps://tools.ietf.org/html/draft-west-cookie-priority-00",
      "experimental": true,
      "type": "string",
      "enum": [
        "Low",
        "Medium",
        "High"
      ]
    },
    {
      "id": "CookieSourceScheme",
      "description": "Represents the source scheme of the origin that originally set the cookie.\nA value of \"Unset\" allows protocol clients to emulate legacy cookie scope for the scheme.\nThis is a temporary ability and it will be removed in the future.",
      "experimental": true,
      "type": "string",
      "enum": [
        "Unset",
        "NonSecure",
        "Secure"
      ]
    },
    {
      "id": "ResourceTiming",
      "description": "Timing information for the request.",
      "type": "object",
      "properties": [
        {
          "name": "requestTime",
          "description": "Timing's requestTime is a baseline in seconds, while the other numbers are ticks in\nmilliseconds relatively to this requestTime.",
          "type": "number"
        },
        {
          "name": "proxyStart",
          "description": "Started resolving proxy.",
          "type": "number"
        },
        {
          "name": "proxyEnd",
          "description": "Finished resolving proxy.",
          "type": "number"
        },
        {
          "name": "dnsStart",
          "description": "Started DNS address resolve.",
          "type": "number"
        },
        {
          "name": "dnsEnd",
          "description": "Finished DNS address resolve.",
          "type": "number"
        },
        {
          "name": "connectStart",
          "description": "Started connecting to the remote host.",
          "type": "number"
        },
        {
          "name": "connectEnd",
          "description": "Connected to the remote host.",
          "type": "number"
        },
        {
          "name": "sslStart",
          "description": "Started SSL handshake.",
          "type": "number"
        },
        {
          "name": "sslEnd",
          "description": "Finished SSL handshake.",
          "type": "number"
        },
        {
          "name": "workerStart",
          "description": "Started running ServiceWorker.",
          "experimental": true,
          "type": "number"
        },
        {
          "name": "workerReady",
          "description": "Finished Starting ServiceWorker.",
          "experimental": true,
          "type": "number"
        },
        {
          "name": "workerFetchStart",
          "description": "Started fetch event.",
          "experimental": true,
          "type": "number"
        },
        {
          "name": "workerRespondWithSettled",
          "description": "Settled fetch event respondWith promise.",
          "experimental": true,
          "type": "number"
        },
        {
          "name": "workerRouterEvaluationStart",
          "description": "Started ServiceWorker static routing source evaluation.",
          "experimental": true,
          "optional": true,
          "type": "number"
        },
        {
          "name": "workerCacheLookupStart",
          "description": "Started cache lookup when the source was evaluated to `cache`.",
          "experimental": true,
          "optional": true,
          "type": "number"
        },
        {
          "name": "sendStart",
          "description": "Started sending request.",
          "type": "number"
        },
        {
          "name": "sendEnd",
          "description": "Finished sending request.",
          "type": "number"
        },
        {
          "name": "pushStart",
          "description": "Time the server started pushing request.",
          "experimental": true,
          "type": "number"
        },
        {
          "name": "pushEnd",
          "description": "Time the server finished pushing request.",
          "experimental": true,
          "type": "number"
        },
        {
          "name": "receiveHeadersStart",
          "description": "Started receiving response headers.",
          "experimental": true,
          "type": "number"
        },
        {
          "name": "receiveHeadersEnd",
          "description": "Finished receiving response headers.",
          "type": "number"
        }
      ]
    },
    {
      "id": "ResourcePriority",
      "description": "Loading priority of a resource request.",
      "type": "string",
      "enum": [
        "VeryLow",
        "Low",
        "Medium",
        "High",
        "VeryHigh"
      ]
    },
    {
      "id": "RenderBlockingBehavior",
      "description": "The render-blocking behavior of a resource request.",
      "experimental": true,
      "type": "string",
      "enum": [
        "Blocking",
        "InBodyParserBlocking",
        "NonBlocking",
        "NonBlockingDynamic",
        "PotentiallyBlocking"
      ]
    },
    {
      "id": "PostDataEntry",
      "description": "Post data entry for HTTP request",
      "type": "object",
      "properties": [
        {
          "name": "bytes",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "Request",
      "description": "HTTP request data.",
      "type": "object",
      "properties": [
        {
          "name": "url",
          "description": "Request URL (without fragment).",
          "type": "string"
        },
        {
          "name": "urlFragment",
          "description": "Fragment of the requested URL starting with hash, if present.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "method",
          "description": "HTTP request method.",
          "type": "string"
        },
        {
          "name": "headers",
          "description": "HTTP request headers.",
          "$ref": "Headers"
        },
        {
          "name": "postData",
          "description": "HTTP POST request data.\nUse postDataEntries instead.",
          "deprecated": true,
          "optional": true,
          "type": "string"
        },
        {
          "name": "hasPostData",
          "description": "True when the request has POST data. Note that postData might still be omitted when this flag is true when the data is too long.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "postDataEntries",
          "description": "Request body elements (post data broken into individual entries).",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "PostDataEntry"
          }
        },
        {
          "name": "mixedContentType",
          "description": "The mixed content type of the request.",
          "optional": true,
          "$ref": "Security.MixedContentType"
        },
        {
          "name": "initialPriority",
          "description": "Priority of the resource request at the time request is sent.",
          "$ref": "ResourcePriority"
        },
        {
          "name": "referrerPolicy",
          "description": "The referrer policy of the request, as defined in https://www.w3.org/TR/referrer-policy/",
          "type": "string",
          "enum": [
            "unsafe-url",
            "no-referrer-when-downgrade",
            "no-referrer",
            "origin",
            "origin-when-cross-origin",
            "same-origin",
            "strict-origin",
            "strict-origin-when-cross-origin"
          ]
        },
        {
          "name": "isLinkPreload",
          "description": "Whether is loaded via link preload.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "trustTokenParams",
          "description": "Set for requests when the TrustToken API is used. Contains the parameters\npassed by the developer (e.g. via \"fetch\") as understood by the backend.",
          "experimental": true,
          "optional": true,
          "$ref": "TrustTokenParams"
        },
        {
          "name": "isSameSite",
          "description": "True if this resource request is considered to be the 'same site' as the\nrequest corresponding to the main frame.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "isAdRelated",
          "description": "True when the resource request is ad-related.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "id": "SignedCertificateTimestamp",
      "description": "Details of a signed certificate timestamp (SCT).",
      "type": "object",
      "properties": [
        {
          "name": "status",
          "description": "Validation status.",
          "type": "string"
        },
        {
          "name": "origin",
          "description": "Origin.",
          "type": "string"
        },
        {
          "name": "logDescription",
          "description": "Log name / description.",
          "type": "string"
        },
        {
          "name": "logId",
          "description": "Log ID.",
          "type": "string"
        },
        {
          "name": "timestamp",
          "description": "Issuance date. Unlike TimeSinceEpoch, this contains the number of\nmilliseconds since January 1, 1970, UTC, not the number of seconds.",
          "type": "number"
        },
        {
          "name": "hashAlgorithm",
          "description": "Hash algorithm.",
          "type": "string"
        },
        {
          "name": "signatureAlgorithm",
          "description": "Signature algorithm.",
          "type": "string"
        },
        {
          "name": "signatureData",
          "description": "Signature data.",
          "type": "string"
        }
      ]
    },
    {
      "id": "SecurityDetails",
      "description": "Security details about a request.",
      "type": "object",
      "properties": [
        {
          "name": "protocol",
          "description": "Protocol name (e.g. \"TLS 1.2\" or \"QUIC\").",
          "type": "string"
        },
        {
          "name": "keyExchange",
          "description": "Key Exchange used by the connection, or the empty string if not applicable.",
          "type": "string"
        },
        {
          "name": "keyExchangeGroup",
          "description": "(EC)DH group used by the connection, if applicable.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "cipher",
          "description": "Cipher name.",
          "type": "string"
        },
        {
          "name": "mac",
          "description": "TLS MAC. Note that AEAD ciphers do not have separate MACs.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "certificateId",
          "description": "Certificate ID value.",
          "$ref": "Security.CertificateId"
        },
        {
          "name": "subjectName",
          "description": "Certificate subject name.",
          "type": "string"
        },
        {
          "name": "sanList",
          "description": "Subject Alternative Name (SAN) DNS names and IP addresses.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "issuer",
          "description": "Name of the issuing CA.",
          "type": "string"
        },
        {
          "name": "validFrom",
          "description": "Certificate valid from date.",
          "$ref": "TimeSinceEpoch"
        },
        {
          "name": "validTo",
          "description": "Certificate valid to (expiration) date",
          "$ref": "TimeSinceEpoch"
        },
        {
          "name": "signedCertificateTimestampList",
          "description": "List of signed certificate timestamps (SCTs).",
          "type": "array",
          "items": {
            "$ref": "SignedCertificateTimestamp"
          }
        },
        {
          "name": "certificateTransparencyCompliance",
          "description": "Whether the request complied with Certificate Transparency policy",
          "$ref": "CertificateTransparencyCompliance"
        },
        {
          "name": "serverSignatureAlgorithm",
          "description": "The signature algorithm used by the server in the TLS server signature,\nrepresented as a TLS SignatureScheme code point. Omitted if not\napplicable or not known.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "encryptedClientHello",
          "description": "Whether the connection used Encrypted ClientHello",
          "type": "boolean"
        }
      ]
    },
    {
      "id": "CertificateTransparencyCompliance",
      "description": "Whether the request complied with Certificate Transparency policy.",
      "type": "string",
      "enum": [
        "unknown",
        "not-compliant",
        "compliant"
      ]
    },
    {
      "id": "BlockedReason",
      "description": "The reason why request was blocked.",
      "type": "string",
      "enum": [
        "other",
        "csp",
        "mixed-content",
        "origin",
        "inspector",
        "integrity",
        "subresource-filter",
        "content-type",
        "coep-frame-resource-needs-coep-header",
        "coop-sandboxed-iframe-cannot-navigate-to-coop-page",
        "corp-not-same-origin",
        "corp-not-same-origin-after-defaulted-to-same-origin-by-coep",
        "corp-not-same-origin-after-defaulted-to-same-origin-by-dip",
        "corp-not-same-origin-after-defaulted-to-same-origin-by-coep-and-dip",
        "corp-not-same-site",
        "sri-message-signature-mismatch"
      ]
    },
    {
      "id": "CorsError",
      "description": "The reason why request was blocked.",
      "type": "string",
      "enum": [
        "DisallowedByMode",
        "InvalidResponse",
        "WildcardOriginNotAllowed",
        "MissingAllowOriginHeader",
        "MultipleAllowOriginValues",
        "InvalidAllowOriginValue",
        "AllowOriginMismatch",
        "InvalidAllowCredentials",
        "CorsDisabledScheme",
        "PreflightInvalidStatus",
        "PreflightDisallowedRedirect",
        "PreflightWildcardOriginNotAllowed",
        "PreflightMissingAllowOriginHeader",
        "PreflightMultipleAllowOriginValues",
        "PreflightInvalidAllowOriginValue",
        "PreflightAllowOriginMismatch",
        "PreflightInvalidAllowCredentials",
        "PreflightMissingAllowExternal",
        "PreflightInvalidAllowExternal",
        "InvalidAllowMethodsPreflightResponse",
        "InvalidAllowHeadersPreflightResponse",
        "MethodDisallowedByPreflightResponse",
        "HeaderDisallowedByPreflightResponse",
        "RedirectContainsCredentials",
        "InsecureLocalNetwork",
        "InvalidLocalNetworkAccess",
        "NoCorsRedirectModeNotFollow",
        "LocalNetworkAccessPermissionDenied"
      ]
    },
    {
      "id": "CorsErrorStatus",
      "type": "object",
      "properties": [
        {
          "name": "corsError",
          "$ref": "CorsError"
        },
        {
          "name": "failedParameter",
          "type": "string"
        }
      ]
    },
    {
      "id": "ServiceWorkerResponseSource",
      "description": "Source of serviceworker response.",
      "type": "string",
      "enum": [
        "cache-storage",
        "http-cache",
        "fallback-code",
        "network"
      ]
    },
    {
      "id": "TrustTokenParams",
      "description": "Determines what type of Trust Token operation is executed and\ndepending on the type, some additional parameters. The values\nare specified in third_party/blink/renderer/core/fetch/trust_token.idl.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "operation",
          "$ref": "TrustTokenOperationType"
        },
        {
          "name": "refreshPolicy",
          "description": "Only set for \"token-redemption\" operation and determine whether\nto request a fresh SRR or use a still valid cached SRR.",
          "type": "string",
          "enum": [
            "UseCached",
            "Refresh"
          ]
        },
        {
          "name": "issuers",
          "description": "Origins of issuers from whom to request tokens or redemption\nrecords.",
          "optional": true,
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "id": "TrustTokenOperationType",
      "experimental": true,
      "type": "string",
      "enum": [
        "Issuance",
        "Redemption",
        "Signing"
      ]
    },
    {
      "id": "AlternateProtocolUsage",
      "description": "The reason why Chrome uses a specific transport protocol for HTTP semantics.",
      "experimental": true,
      "type": "string",
      "enum": [
        "alternativeJobWonWithoutRace",
        "alternativeJobWonRace",
        "mainJobWonRace",
        "mappingMissing",
        "broken",
        "dnsAlpnH3JobWonWithoutRace",
        "dnsAlpnH3JobWonRace",
        "unspecifiedReason"
      ]
    },
    {
      "id": "ServiceWorkerRouterSource",
      "description": "Source of service worker router.",
      "type": "string",
      "enum": [
        "network",
        "cache",
        "fetch-event",
        "race-network-and-fetch-handler",
        "race-network-and-cache"
      ]
    },
    {
      "id": "ServiceWorkerRouterInfo",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "ruleIdMatched",
          "description": "ID of the rule matched. If there is a matched rule, this field will\nbe set, otherwiser no value will be set.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "matchedSourceType",
          "description": "The router source of the matched rule. If there is a matched rule, this\nfield will be set, otherwise no value will be set.",
          "optional": true,
          "$ref": "ServiceWorkerRouterSource"
        },
        {
          "name": "actualSourceType",
          "description": "The actual router source used.",
          "optional": true,
          "$ref": "ServiceWorkerRouterSource"
        }
      ]
    },
    {
      "id": "Response",
      "description": "HTTP response data.",
      "type": "object",
      "properties": [
        {
          "name": "url",
          "description": "Response URL. This URL can be different from CachedResource.url in case of redirect.",
          "type": "string"
        },
        {
          "name": "status",
          "description": "HTTP response status code.",
          "type": "integer"
        },
        {
          "name": "statusText",
          "description": "HTTP response status text.",
          "type": "string"
        },
        {
          "name": "headers",
          "description": "HTTP response headers.",
          "$ref": "Headers"
        },
        {
          "name": "headersText",
          "description": "HTTP response headers text. This has been replaced by the headers in Network.responseReceivedExtraInfo.",
          "deprecated": true,
          "optional": true,
          "type": "string"
        },
        {
          "name": "mimeType",
          "description": "Resource mimeType as determined by the browser.",
          "type": "string"
        },
        {
          "name": "charset",
          "description": "Resource charset as determined by the browser (if applicable).",
          "type": "string"
        },
        {
          "name": "requestHeaders",
          "description": "Refined HTTP request headers that were actually transmitted over the network.",
          "optional": true,
          "$ref": "Headers"
        },
        {
          "name": "requestHeadersText",
          "description": "HTTP request headers text. This has been replaced by the headers in Network.requestWillBeSentExtraInfo.",
          "deprecated": true,
          "optional": true,
          "type": "string"
        },
        {
          "name": "connectionReused",
          "description": "Specifies whether physical connection was actually reused for this request.",
          "type": "boolean"
        },
        {
          "name": "connectionId",
          "description": "Physical connection id that was actually used for this request.",
          "type": "number"
        },
        {
          "name": "remoteIPAddress",
          "description": "Remote IP address.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "remotePort",
          "description": "Remote port.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "fromDiskCache",
          "description": "Specifies that the request was served from the disk cache.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "fromServiceWorker",
          "description": "Specifies that the request was served from the ServiceWorker.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "fromPrefetchCache",
          "description": "Specifies that the request was served from the prefetch cache.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "fromEarlyHints",
          "description": "Specifies that the request was served from the prefetch cache.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "serviceWorkerRouterInfo",
          "description": "Information about how ServiceWorker Static Router API was used. If this\nfield is set with `matchedSourceType` field, a matching rule is found.\nIf this field is set without `matchedSource`, no matching rule is found.\nOtherwise, the API is not used.",
          "experimental": true,
          "optional": true,
          "$ref": "ServiceWorkerRouterInfo"
        },
        {
          "name": "encodedDataLength",
          "description": "Total number of bytes received for this request so far.",
          "type": "number"
        },
        {
          "name": "timing",
          "description": "Timing information for the given request.",
          "optional": true,
          "$ref": "ResourceTiming"
        },
        {
          "name": "serviceWorkerResponseSource",
          "description": "Response source of response from ServiceWorker.",
          "optional": true,
          "$ref": "ServiceWorkerResponseSource"
        },
        {
          "name": "responseTime",
          "description": "The time at which the returned response was generated.",
          "optional": true,
          "$ref": "TimeSinceEpoch"
        },
        {
          "name": "cacheStorageCacheName",
          "description": "Cache Storage Cache Name.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "protocol",
          "description": "Protocol used to fetch this request.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "alternateProtocolUsage",
          "description": "The reason why Chrome uses a specific transport protocol for HTTP semantics.",
          "experimental": true,
          "optional": true,
          "$ref": "AlternateProtocolUsage"
        },
        {
          "name": "securityState",
          "description": "Security state of the request resource.",
          "$ref": "Security.SecurityState"
        },
        {
          "name": "securityDetails",
          "description": "Security details for the request.",
          "optional": true,
          "$ref": "SecurityDetails"
        }
      ]
    },
    {
      "id": "WebSocketRequest",
      "description": "WebSocket request data.",
      "type": "object",
      "properties": [
        {
          "name": "headers",
          "description": "HTTP request headers.",
          "$ref": "Headers"
        }
      ]
    },
    {
      "id": "WebSocketResponse",
      "description": "WebSocket response data.",
      "type": "object",
      "properties": [
        {
          "name": "status",
          "description": "HTTP response status code.",
          "type": "integer"
        },
        {
          "name": "statusText",
          "description": "HTTP response status text.",
          "type": "string"
        },
        {
          "name": "headers",
          "description": "HTTP response headers.",
          "$ref": "Headers"
        },
        {
          "name": "headersText",
          "description": "HTTP response headers text.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "requestHeaders",
          "description": "HTTP request headers.",
          "optional": true,
          "$ref": "Headers"
        },
        {
          "name": "requestHeadersText",
          "description": "HTTP request headers text.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "WebSocketFrame",
      "description": "WebSocket message data. This represents an entire WebSocket message, not just a fragmented frame as the name suggests.",
      "type": "object",
      "properties": [
        {
          "name": "opcode",
          "description": "WebSocket message opcode.",
          "type": "number"
        },
        {
          "name": "mask",
          "description": "WebSocket message mask.",
          "type": "boolean"
        },
        {
          "name": "payloadData",
          "description": "WebSocket message payload data.\nIf the opcode is 1, this is a text message and payloadData is a UTF-8 string.\nIf the opcode isn't 1, then payloadData is a base64 encoded string representing binary data.",
          "type": "string"
        }
      ]
    },
    {
      "id": "CachedResource",
      "description": "Information about the cached resource.",
      "type": "object",
      "properties": [
        {
          "name": "url",
          "description": "Resource URL. This is the url of the original network request.",
          "type": "string"
        },
        {
          "name": "type",
          "description": "Type of this resource.",
          "$ref": "ResourceType"
        },
        {
          "name": "response",
          "description": "Cached response data.",
          "optional": true,
          "$ref": "Response"
        },
        {
          "name": "bodySize",
          "description": "Cached response body size.",
          "type": "number"
        }
      ]
    },
    {
      "id": "Initiator",
      "description": "Information about the request initiator.",
      "type": "object",
      "properties": [
        {
          "name": "type",
          "description": "Type of this initiator.",
          "type": "string",
          "enum": [
            "parser",
            "script",
            "preload",
            "SignedExchange",
            "preflight",
            "FedCM",
            "other"
          ]
        },
        {
          "name": "stack",
          "description": "Initiator JavaScript stack trace, set for Script only.\nRequires the Debugger domain to be enabled.",
          "optional": true,
          "$ref": "Runtime.StackTrace"
        },
        {
          "name": "url",
          "description": "Initiator URL, set for Parser type or for Script type (when script is importing module) or for SignedExchange type.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "lineNumber",
          "description": "Initiator line number, set for Parser type or for Script type (when script is importing\nmodule) (0-based).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "columnNumber",
          "description": "Initiator column number, set for Parser type or for Script type (when script is importing\nmodule) (0-based).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "requestId",
          "description": "Set if another request triggered this request (e.g. preflight).",
          "optional": true,
          "$ref": "RequestId"
        }
      ]
    },
    {
      "id": "CookiePartitionKey",
      "description": "cookiePartitionKey object\nThe representation of the components of the key that are created by the cookiePartitionKey class contained in net/cookies/cookie_partition_key.h.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "topLevelSite",
          "description": "The site of the top-level URL the browser was visiting at the start\nof the request to the endpoint that set the cookie.",
          "type": "string"
        },
        {
          "name": "hasCrossSiteAncestor",
          "description": "Indicates if the cookie has any ancestors that are cross-site to the topLevelSite.",
          "type": "boolean"
        }
      ]
    },
    {
      "id": "Cookie",
      "description": "Cookie object",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "Cookie name.",
          "type": "string"
        },
        {
          "name": "value",
          "description": "Cookie value.",
          "type": "string"
        },
        {
          "name": "domain",
          "description": "Cookie domain.",
          "type": "string"
        },
        {
          "name": "path",
          "description": "Cookie path.",
          "type": "string"
        },
        {
          "name": "expires",
          "description": "Cookie expiration date as the number of seconds since the UNIX epoch.\nThe value is set to -1 if the expiry date is not set.\nThe value can be null for values that cannot be represented in\nJSON (±Inf).",
          "type": "number"
        },
        {
          "name": "size",
          "description": "Cookie size.",
          "type": "integer"
        },
        {
          "name": "httpOnly",
          "description": "True if cookie is http-only.",
          "type": "boolean"
        },
        {
          "name": "secure",
          "description": "True if cookie is secure.",
          "type": "boolean"
        },
        {
          "name": "session",
          "description": "True in case of session cookie.",
          "type": "boolean"
        },
        {
          "name": "sameSite",
          "description": "Cookie SameSite type.",
          "optional": true,
          "$ref": "CookieSameSite"
        },
        {
          "name": "priority",
          "description": "Cookie Priority",
          "experimental": true,
          "$ref": "CookiePriority"
        },
        {
          "name": "sourceScheme",
          "description": "Cookie source scheme type.",
          "experimental": true,
          "$ref": "CookieSourceScheme"
        },
        {
          "name": "sourcePort",
          "description": "Cookie source port. Valid values are {-1, [1, 65535]}, -1 indicates an unspecified port.\nAn unspecified port value allows protocol clients to emulate legacy cookie scope for the port.\nThis is a temporary ability and it will be removed in the future.",
          "experimental": true,
          "type": "integer"
        },
        {
          "name": "partitionKey",
          "description": "Cookie partition key.",
          "experimental": true,
          "optional": true,
          "$ref": "CookiePartitionKey"
        },
        {
          "name": "partitionKeyOpaque",
          "description": "True if cookie partition key is opaque.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "id": "SetCookieBlockedReason",
      "description": "Types of reasons why a cookie may not be stored from a response.",
      "experimental": true,
      "type": "string",
      "enum": [
        "SecureOnly",
        "SameSiteStrict",
        "SameSiteLax",
        "SameSiteUnspecifiedTreatedAsLax",
        "SameSiteNoneInsecure",
        "UserPreferences",
        "ThirdPartyPhaseout",
        "ThirdPartyBlockedInFirstPartySet",
        "SyntaxError",
        "SchemeNotSupported",
        "OverwriteSecure",
        "InvalidDomain",
        "InvalidPrefix",
        "UnknownError",
        "SchemefulSameSiteStrict",
        "SchemefulSameSiteLax",
        "SchemefulSameSiteUnspecifiedTreatedAsLax",
        "NameValuePairExceedsMaxSize",
        "DisallowedCharacter",
        "NoCookieContent"
      ]
    },
    {
      "id": "CookieBlockedReason",
      "description": "Types of reasons why a cookie may not be sent with a request.",
      "experimental": true,
      "type": "string",
      "enum": [
        "SecureOnly",
        "NotOnPath",
        "DomainMismatch",
        "SameSiteStrict",
        "SameSiteLax",
        "SameSiteUnspecifiedTreatedAsLax",
        "SameSiteNoneInsecure",
        "UserPreferences",
        "ThirdPartyPhaseout",
        "ThirdPartyBlockedInFirstPartySet",
        "UnknownError",
        "SchemefulSameSiteStrict",
        "SchemefulSameSiteLax",
        "SchemefulSameSiteUnspecifiedTreatedAsLax",
        "NameValuePairExceedsMaxSize",
        "PortMismatch",
        "SchemeMismatch",
        "AnonymousContext"
      ]
    },
    {
      "id": "CookieExemptionReason",
      "description": "Types of reasons why a cookie should have been blocked by 3PCD but is exempted for the request.",
      "experimental": true,
      "type": "string",
      "enum": [
        "None",
        "UserSetting",
        "TPCDMetadata",
        "TPCDDeprecationTrial",
        "TopLevelTPCDDeprecationTrial",
        "TPCDHeuristics",
        "EnterprisePolicy",
        "StorageAccess",
        "TopLevelStorageAccess",
        "Scheme",
        "SameSiteNoneCookiesInSandbox"
      ]
    },
    {
      "id": "BlockedSetCookieWithReason",
      "description": "A cookie which was not stored from a response with the corresponding reason.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "blockedReasons",
          "description": "The reason(s) this cookie was blocked.",
          "type": "array",
          "items": {
            "$ref": "SetCookieBlockedReason"
          }
        },
        {
          "name": "cookieLine",
          "description": "The string representing this individual cookie as it would appear in the header.\nThis is not the entire \"cookie\" or \"set-cookie\" header which could have multiple cookies.",
          "type": "string"
        },
        {
          "name": "cookie",
          "description": "The cookie object which represents the cookie which was not stored. It is optional because\nsometimes complete cookie information is not available, such as in the case of parsing\nerrors.",
          "optional": true,
          "$ref": "Cookie"
        }
      ]
    },
    {
      "id": "ExemptedSetCookieWithReason",
      "description": "A cookie should have been blocked by 3PCD but is exempted and stored from a response with the\ncorresponding reason. A cookie could only have at most one exemption reason.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "exemptionReason",
          "description": "The reason the cookie was exempted.",
          "$ref": "CookieExemptionReason"
        },
        {
          "name": "cookieLine",
          "description": "The string representing this individual cookie as it would appear in the header.",
          "type": "string"
        },
        {
          "name": "cookie",
          "description": "The cookie object representing the cookie.",
          "$ref": "Cookie"
        }
      ]
    },
    {
      "id": "AssociatedCookie",
      "description": "A cookie associated with the request which may or may not be sent with it.\nIncludes the cookies itself and reasons for blocking or exemption.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "cookie",
          "description": "The cookie object representing the cookie which was not sent.",
          "$ref": "Cookie"
        },
        {
          "name": "blockedReasons",
          "description": "The reason(s) the cookie was blocked. If empty means the cookie is included.",
          "type": "array",
          "items": {
            "$ref": "CookieBlockedReason"
          }
        },
        {
          "name": "exemptionReason",
          "description": "The reason the cookie should have been blocked by 3PCD but is exempted. A cookie could\nonly have at most one exemption reason.",
          "optional": true,
          "$ref": "CookieExemptionReason"
        }
      ]
    },
    {
      "id": "CookieParam",
      "description": "Cookie parameter object",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "Cookie name.",
          "type": "string"
        },
        {
          "name": "value",
          "description": "Cookie value.",
          "type": "string"
        },
        {
          "name": "url",
          "description": "The request-URI to associate with the setting of the cookie. This value can affect the\ndefault domain, path, source port, and source scheme values of the created cookie.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "domain",
          "description": "Cookie domain.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "path",
          "description": "Cookie path.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "secure",
          "description": "True if cookie is secure.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "httpOnly",
          "description": "True if cookie is http-only.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "sameSite",
          "description": "Cookie SameSite type.",
          "optional": true,
          "$ref": "CookieSameSite"
        },
        {
          "name": "expires",
          "description": "Cookie expiration date, session cookie if not set",
          "optional": true,
          "$ref": "TimeSinceEpoch"
        },
        {
          "name": "priority",
          "description": "Cookie Priority.",
          "experimental": true,
          "optional": true,
          "$ref": "CookiePriority"
        },
        {
          "name": "sourceScheme",
          "description": "Cookie source scheme type.",
          "experimental": true,
          "optional": true,
          "$ref": "CookieSourceScheme"
        },
        {
          "name": "sourcePort",
          "description": "Cookie source port. Valid values are {-1, [1, 65535]}, -1 indicates an unspecified port.\nAn unspecified port value allows protocol clients to emulate legacy cookie scope for the port.\nThis is a temporary ability and it will be removed in the future.",
          "experimental": true,
          "optional": true,
          "type": "integer"
        },
        {
          "name": "partitionKey",
          "description": "Cookie partition key. If not set, the cookie will be set as not partitioned.",
          "experimental": true,
          "optional": true,
          "$ref": "CookiePartitionKey"
        }
      ]
    },
    {
      "id": "AuthChallenge",
      "description": "Authorization challenge for HTTP status code 401 or 407.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "source",
          "description": "Source of the authentication challenge.",
          "optional": true,
          "type": "string",
          "enum": [
            "Server",
            "Proxy"
          ]
        },
        {
          "name": "origin",
          "description": "Origin of the challenger.",
          "type": "string"
        },
        {
          "name": "scheme",
          "description": "The authentication scheme used, such as basic or digest",
          "type": "string"
        },
        {
          "name": "realm",
          "description": "The realm of the challenge. May be empty.",
          "type": "string"
        }
      ]
    },
    {
      "id": "AuthChallengeResponse",
      "description": "Response to an AuthChallenge.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "response",
          "description": "The decision on what to do in response to the authorization challenge.  Default means\ndeferring to the default behavior of the net stack, which will likely either the Cancel\nauthentication or display a popup dialog box.",
          "type": "string",
          "enum": [
            "Default",
            "CancelAuth",
            "ProvideCredentials"
          ]
        },
        {
          "name": "username",
          "description": "The username to provide, possibly empty. Should only be set if response is\nProvideCredentials.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "password",
          "description": "The password to provide, possibly empty. Should only be set if response is\nProvideCredentials.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "InterceptionStage",
      "description": "Stages of the interception to begin intercepting. Request will intercept before the request is\nsent. Response will intercept after the response is received.",
      "experimental": true,
      "type": "string",
      "enum": [
        "Request",
        "HeadersReceived"
      ]
    },
    {
      "id": "RequestPattern",
      "description": "Request pattern for interception.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "urlPattern",
          "description": "Wildcards (`'*'` -> zero or more, `'?'` -> exactly one) are allowed. Escape character is\nbackslash. Omitting is equivalent to `\"*\"`.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "resourceType",
          "description": "If set, only requests for matching resource types will be intercepted.",
          "optional": true,
          "$ref": "ResourceType"
        },
        {
          "name": "interceptionStage",
          "description": "Stage at which to begin intercepting requests. Default is Request.",
          "optional": true,
          "$ref": "InterceptionStage"
        }
      ]
    },
    {
      "id": "SignedExchangeSignature",
      "description": "Information about a signed exchange signature.\nhttps://wicg.github.io/webpackage/draft-yasskin-httpbis-origin-signed-exchanges-impl.html#rfc.section.3.1",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "label",
          "description": "Signed exchange signature label.",
          "type": "string"
        },
        {
          "name": "signature",
          "description": "The hex string of signed exchange signature.",
          "type": "string"
        },
        {
          "name": "integrity",
          "description": "Signed exchange signature integrity.",
          "type": "string"
        },
        {
          "name": "certUrl",
          "description": "Signed exchange signature cert Url.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "certSha256",
          "description": "The hex string of signed exchange signature cert sha256.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "validityUrl",
          "description": "Signed exchange signature validity Url.",
          "type": "string"
        },
        {
          "name": "date",
          "description": "Signed exchange signature date.",
          "type": "integer"
        },
        {
          "name": "expires",
          "description": "Signed exchange signature expires.",
          "type": "integer"
        },
        {
          "name": "certificates",
          "description": "The encoded certificates.",
          "optional": true,
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "id": "SignedExchangeHeader",
      "description": "Information about a signed exchange header.\nhttps://wicg.github.io/webpackage/draft-yasskin-httpbis-origin-signed-exchanges-impl.html#cbor-representation",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "requestUrl",
          "description": "Signed exchange request URL.",
          "type": "string"
        },
        {
          "name": "responseCode",
          "description": "Signed exchange response code.",
          "type": "integer"
        },
        {
          "name": "responseHeaders",
          "description": "Signed exchange response headers.",
          "$ref": "Headers"
        },
        {
          "name": "signatures",
          "description": "Signed exchange response signature.",
          "type": "array",
          "items": {
            "$ref": "SignedExchangeSignature"
          }
        },
        {
          "name": "headerIntegrity",
          "description": "Signed exchange header integrity hash in the form of `sha256-<base64-hash-value>`.",
          "type": "string"
        }
      ]
    },
    {
      "id": "SignedExchangeErrorField",
      "description": "Field type for a signed exchange related error.",
      "experimental": true,
      "type": "string",
      "enum": [
        "signatureSig",
        "signatureIntegrity",
        "signatureCertUrl",
        "signatureCertSha256",
        "signatureValidityUrl",
        "signatureTimestamps"
      ]
    },
    {
      "id": "SignedExchangeError",
      "description": "Information about a signed exchange response.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "message",
          "description": "Error message.",
          "type": "string"
        },
        {
          "name": "signatureIndex",
          "description": "The index of the signature which caused the error.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "errorField",
          "description": "The field which caused the error.",
          "optional": true,
          "$ref": "SignedExchangeErrorField"
        }
      ]
    },
    {
      "id": "SignedExchangeInfo",
      "description": "Information about a signed exchange response.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "outerResponse",
          "description": "The outer response of signed HTTP exchange which was received from network.",
          "$ref": "Response"
        },
        {
          "name": "hasExtraInfo",
          "description": "Whether network response for the signed exchange was accompanied by\nextra headers.",
          "type": "boolean"
        },
        {
          "name": "header",
          "description": "Information about the signed exchange header.",
          "optional": true,
          "$ref": "SignedExchangeHeader"
        },
        {
          "name": "securityDetails",
          "description": "Security details for the signed exchange header.",
          "optional": true,
          "$ref": "SecurityDetails"
        },
        {
          "name": "errors",
          "description": "Errors occurred while handling the signed exchange.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "SignedExchangeError"
          }
        }
      ]
    },
    {
      "id": "ContentEncoding",
      "description": "List of content encodings supported by the backend.",
      "experimental": true,
      "type": "string",
      "enum": [
        "deflate",
        "gzip",
        "br",
        "zstd"
      ]
    },
    {
      "id": "NetworkConditions",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "urlPattern",
          "description": "Only matching requests will be affected by these conditions. Patterns use the URLPattern constructor string\nsyntax (https://urlpattern.spec.whatwg.org/) and must be absolute. If the pattern is empty, all requests are\nmatched (including p2p connections).",
          "type": "string"
        },
        {
          "name": "latency",
          "description": "Minimum latency from request sent to response headers received (ms).",
          "type": "number"
        },
        {
          "name": "downloadThroughput",
          "description": "Maximal aggregated download throughput (bytes/sec). -1 disables download throttling.",
          "type": "number"
        },
        {
          "name": "uploadThroughput",
          "description": "Maximal aggregated upload throughput (bytes/sec).  -1 disables upload throttling.",
          "type": "number"
        },
        {
          "name": "connectionType",
          "description": "Connection type if known.",
          "optional": true,
          "$ref": "ConnectionType"
        },
        {
          "name": "packetLoss",
          "description": "WebRTC packet loss (percent, 0-100). 0 disables packet loss emulation, 100 drops all the packets.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "packetQueueLength",
          "description": "WebRTC packet queue length (packet). 0 removes any queue length limitations.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "packetReordering",
          "description": "WebRTC packetReordering feature.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "id": "BlockPattern",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "urlPattern",
          "description": "URL pattern to match. Patterns use the URLPattern constructor string syntax\n(https://urlpattern.spec.whatwg.org/) and must be absolute. Example: `*://*:*/*.css`.",
          "type": "string"
        },
        {
          "name": "block",
          "description": "Whether or not to block the pattern. If false, a matching request will not be blocked even if it matches a later\n`BlockPattern`.",
          "type": "boolean"
        }
      ]
    },
    {
      "id": "DirectSocketDnsQueryType",
      "experimental": true,
      "type": "string",
      "enum": [
        "ipv4",
        "ipv6"
      ]
    },
    {
      "id": "DirectTCPSocketOptions",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "noDelay",
          "description": "TCP_NODELAY option",
          "type": "boolean"
        },
        {
          "name": "keepAliveDelay",
          "description": "Expected to be unsigned integer.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "sendBufferSize",
          "description": "Expected to be unsigned integer.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "receiveBufferSize",
          "description": "Expected to be unsigned integer.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "dnsQueryType",
          "optional": true,
          "$ref": "DirectSocketDnsQueryType"
        }
      ]
    },
    {
      "id": "DirectUDPSocketOptions",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "remoteAddr",
          "optional": true,
          "type": "string"
        },
        {
          "name": "remotePort",
          "description": "Unsigned int 16.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "localAddr",
          "optional": true,
          "type": "string"
        },
        {
          "name": "localPort",
          "description": "Unsigned int 16.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "dnsQueryType",
          "optional": true,
          "$ref": "DirectSocketDnsQueryType"
        },
        {
          "name": "sendBufferSize",
          "description": "Expected to be unsigned integer.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "receiveBufferSize",
          "description": "Expected to be unsigned integer.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "multicastLoopback",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "multicastTimeToLive",
          "description": "Unsigned int 8.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "multicastAllowAddressSharing",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "id": "DirectUDPMessage",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "data",
          "type": "string"
        },
        {
          "name": "remoteAddr",
          "description": "Null for connected mode.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "remotePort",
          "description": "Null for connected mode.\nExpected to be unsigned integer.",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "id": "LocalNetworkAccessRequestPolicy",
      "experimental": true,
      "type": "string",
      "enum": [
        "Allow",
        "BlockFromInsecureToMorePrivate",
        "WarnFromInsecureToMorePrivate",
        "PermissionBlock",
        "PermissionWarn"
      ]
    },
    {
      "id": "IPAddressSpace",
      "experimental": true,
      "type": "string",
      "enum": [
        "Loopback",
        "Local",
        "Public",
        "Unknown"
      ]
    },
    {
      "id": "ConnectTiming",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "requestTime",
          "description": "Timing's requestTime is a baseline in seconds, while the other numbers are ticks in\nmilliseconds relatively to this requestTime. Matches ResourceTiming's requestTime for\nthe same request (but not for redirected requests).",
          "type": "number"
        }
      ]
    },
    {
      "id": "ClientSecurityState",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "initiatorIsSecureContext",
          "type": "boolean"
        },
        {
          "name": "initiatorIPAddressSpace",
          "$ref": "IPAddressSpace"
        },
        {
          "name": "localNetworkAccessRequestPolicy",
          "$ref": "LocalNetworkAccessRequestPolicy"
        }
      ]
    },
    {
      "id": "CrossOriginOpenerPolicyValue",
      "experimental": true,
      "type": "string",
      "enum": [
        "SameOrigin",
        "SameOriginAllowPopups",
        "RestrictProperties",
        "UnsafeNone",
        "SameOriginPlusCoep",
        "RestrictPropertiesPlusCoep",
        "NoopenerAllowPopups"
      ]
    },
    {
      "id": "CrossOriginOpenerPolicyStatus",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "value",
          "$ref": "CrossOriginOpenerPolicyValue"
        },
        {
          "name": "reportOnlyValue",
          "$ref": "CrossOriginOpenerPolicyValue"
        },
        {
          "name": "reportingEndpoint",
          "optional": true,
          "type": "string"
        },
        {
          "name": "reportOnlyReportingEndpoint",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "CrossOriginEmbedderPolicyValue",
      "experimental": true,
      "type": "string",
      "enum": [
        "None",
        "Credentialless",
        "RequireCorp"
      ]
    },
    {
      "id": "CrossOriginEmbedderPolicyStatus",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "value",
          "$ref": "CrossOriginEmbedderPolicyValue"
        },
        {
          "name": "reportOnlyValue",
          "$ref": "CrossOriginEmbedderPolicyValue"
        },
        {
          "name": "reportingEndpoint",
          "optional": true,
          "type": "string"
        },
        {
          "name": "reportOnlyReportingEndpoint",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "ContentSecurityPolicySource",
      "experimental": true,
      "type": "string",
      "enum": [
        "HTTP",
        "Meta"
      ]
    },
    {
      "id": "ContentSecurityPolicyStatus",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "effectiveDirectives",
          "type": "string"
        },
        {
          "name": "isEnforced",
          "type": "boolean"
        },
        {
          "name": "source",
          "$ref": "ContentSecurityPolicySource"
        }
      ]
    },
    {
      "id": "SecurityIsolationStatus",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "coop",
          "optional": true,
          "$ref": "CrossOriginOpenerPolicyStatus"
        },
        {
          "name": "coep",
          "optional": true,
          "$ref": "CrossOriginEmbedderPolicyStatus"
        },
        {
          "name": "csp",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "ContentSecurityPolicyStatus"
          }
        }
      ]
    },
    {
      "id": "ReportStatus",
      "description": "The status of a Reporting API report.",
      "experimental": true,
      "type": "string",
      "enum": [
        "Queued",
        "Pending",
        "MarkedForRemoval",
        "Success"
      ]
    },
    {
      "id": "ReportId",
      "experimental": true,
      "type": "string"
    },
    {
      "id": "ReportingApiReport",
      "description": "An object representing a report generated by the Reporting API.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "id",
          "$ref": "ReportId"
        },
        {
          "name": "initiatorUrl",
          "description": "The URL of the document that triggered the report.",
          "type": "string"
        },
        {
          "name": "destination",
          "description": "The name of the endpoint group that should be used to deliver the report.",
          "type": "string"
        },
        {
          "name": "type",
          "description": "The type of the report (specifies the set of data that is contained in the report body).",
          "type": "string"
        },
        {
          "name": "timestamp",
          "description": "When the report was generated.",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "depth",
          "description": "How many uploads deep the related request was.",
          "type": "integer"
        },
        {
          "name": "completedAttempts",
          "description": "The number of delivery attempts made so far, not including an active attempt.",
          "type": "integer"
        },
        {
          "name": "body",
          "type": "object"
        },
        {
          "name": "status",
          "$ref": "ReportStatus"
        }
      ]
    },
    {
      "id": "ReportingApiEndpoint",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "url",
          "description": "The URL of the endpoint to which reports may be delivered.",
          "type": "string"
        },
        {
          "name": "groupName",
          "description": "Name of the endpoint group.",
          "type": "string"
        }
      ]
    },
    {
      "id": "DeviceBoundSessionKey",
      "description": "Unique identifier for a device bound session.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "site",
          "description": "The site the session is set up for.",
          "type": "string"
        },
        {
          "name": "id",
          "description": "The id of the session.",
          "type": "string"
        }
      ]
    },
    {
      "id": "DeviceBoundSessionWithUsage",
      "description": "How a device bound session was used during a request.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "sessionKey",
          "description": "The key for the session.",
          "$ref": "DeviceBoundSessionKey"
        },
        {
          "name": "usage",
          "description": "How the session was used (or not used).",
          "type": "string",
          "enum": [
            "NotInScope",
            "InScopeRefreshNotYetNeeded",
            "InScopeRefreshNotAllowed",
            "ProactiveRefreshNotPossible",
            "ProactiveRefreshAttempted",
            "Deferred"
          ]
        }
      ]
    },
    {
      "id": "DeviceBoundSessionCookieCraving",
      "description": "A device bound session's cookie craving.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "The name of the craving.",
          "type": "string"
        },
        {
          "name": "domain",
          "description": "The domain of the craving.",
          "type": "string"
        },
        {
          "name": "path",
          "description": "The path of the craving.",
          "type": "string"
        },
        {
          "name": "secure",
          "description": "The `Secure` attribute of the craving attributes.",
          "type": "boolean"
        },
        {
          "name": "httpOnly",
          "description": "The `HttpOnly` attribute of the craving attributes.",
          "type": "boolean"
        },
        {
          "name": "sameSite",
          "description": "The `SameSite` attribute of the craving attributes.",
          "optional": true,
          "$ref": "CookieSameSite"
        }
      ]
    },
    {
      "id": "DeviceBoundSessionUrlRule",
      "description": "A device bound session's inclusion URL rule.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "ruleType",
          "description": "See comments on `net::device_bound_sessions::SessionInclusionRules::UrlRule::rule_type`.",
          "type": "string",
          "enum": [
            "Exclude",
            "Include"
          ]
        },
        {
          "name": "hostPattern",
          "description": "See comments on `net::device_bound_sessions::SessionInclusionRules::UrlRule::host_pattern`.",
          "type": "string"
        },
        {
          "name": "pathPrefix",
          "description": "See comments on `net::device_bound_sessions::SessionInclusionRules::UrlRule::path_prefix`.",
          "type": "string"
        }
      ]
    },
    {
      "id": "DeviceBoundSessionInclusionRules",
      "description": "A device bound session's inclusion rules.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "origin",
          "description": "See comments on `net::device_bound_sessions::SessionInclusionRules::origin_`.",
          "type": "string"
        },
        {
          "name": "includeSite",
          "description": "Whether the whole site is included. See comments on\n`net::device_bound_sessions::SessionInclusionRules::include_site_` for more\ndetails; this boolean is true if that value is populated.",
          "type": "boolean"
        },
        {
          "name": "urlRules",
          "description": "See comments on `net::device_bound_sessions::SessionInclusionRules::url_rules_`.",
          "type": "array",
          "items": {
            "$ref": "DeviceBoundSessionUrlRule"
          }
        }
      ]
    },
    {
      "id": "DeviceBoundSession",
      "description": "A device bound session.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "key",
          "description": "The site and session ID of the session.",
          "$ref": "DeviceBoundSessionKey"
        },
        {
          "name": "refreshUrl",
          "description": "See comments on `net::device_bound_sessions::Session::refresh_url_`.",
          "type": "string"
        },
        {
          "name": "inclusionRules",
          "description": "See comments on `net::device_bound_sessions::Session::inclusion_rules_`.",
          "$ref": "DeviceBoundSessionInclusionRules"
        },
        {
          "name": "cookieCravings",
          "description": "See comments on `net::device_bound_sessions::Session::cookie_cravings_`.",
          "type": "array",
          "items": {
            "$ref": "DeviceBoundSessionCookieCraving"
          }
        },
        {
          "name": "expiryDate",
          "description": "See comments on `net::device_bound_sessions::Session::expiry_date_`.",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "cachedChallenge",
          "description": "See comments on `net::device_bound_sessions::Session::cached_challenge__`.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "allowedRefreshInitiators",
          "description": "See comments on `net::device_bound_sessions::Session::allowed_refresh_initiators_`.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "id": "DeviceBoundSessionEventId",
      "description": "A unique identifier for a device bound session event.",
      "experimental": true,
      "type": "string"
    },
    {
      "id": "DeviceBoundSessionFetchResult",
      "description": "A fetch result for a device bound session creation or refresh.",
      "experimental": true,
      "type": "string",
      "enum": [
        "Success",
        "KeyError",
        "SigningError",
        "ServerRequestedTermination",
        "InvalidSessionId",
        "InvalidChallenge",
        "TooManyChallenges",
        "InvalidFetcherUrl",
        "InvalidRefreshUrl",
        "TransientHttpError",
        "ScopeOriginSameSiteMismatch",
        "RefreshUrlSameSiteMismatch",
        "MismatchedSessionId",
        "MissingScope",
        "NoCredentials",
        "SubdomainRegistrationWellKnownUnavailable",
        "SubdomainRegistrationUnauthorized",
        "SubdomainRegistrationWellKnownMalformed",
        "SessionProviderWellKnownUnavailable",
        "RelyingPartyWellKnownUnavailable",
        "FederatedKeyThumbprintMismatch",
        "InvalidFederatedSessionUrl",
        "InvalidFederatedKey",
        "TooManyRelyingOriginLabels",
        "BoundCookieSetForbidden",
        "NetError",
        "ProxyError",
        "EmptySessionConfig",
        "InvalidCredentialsConfig",
        "InvalidCredentialsType",
        "InvalidCredentialsEmptyName",
        "InvalidCredentialsCookie",
        "PersistentHttpError",
        "RegistrationAttemptedChallenge",
        "InvalidScopeOrigin",
        "ScopeOriginContainsPath",
        "RefreshInitiatorNotString",
        "RefreshInitiatorInvalidHostPattern",
        "InvalidScopeSpecification",
        "MissingScopeSpecificationType",
        "EmptyScopeSpecificationDomain",
        "EmptyScopeSpecificationPath",
        "InvalidScopeSpecificationType",
        "InvalidScopeIncludeSite",
        "MissingScopeIncludeSite",
        "FederatedNotAuthorizedByProvider",
        "FederatedNotAuthorizedByRelyingParty",
        "SessionProviderWellKnownMalformed",
        "SessionProviderWellKnownHasProviderOrigin",
        "RelyingPartyWellKnownMalformed",
        "RelyingPartyWellKnownHasRelyingOrigins",
        "InvalidFederatedSessionProviderSessionMissing",
        "InvalidFederatedSessionWrongProviderOrigin",
        "InvalidCredentialsCookieCreationTime",
        "InvalidCredentialsCookieName",
        "InvalidCredentialsCookieParsing",
        "InvalidCredentialsCookieUnpermittedAttribute",
        "InvalidCredentialsCookieInvalidDomain",
        "InvalidCredentialsCookiePrefix",
        "InvalidScopeRulePath",
        "InvalidScopeRuleHostPattern",
        "ScopeRuleOriginScopedHostPatternMismatch",
        "ScopeRuleSiteScopedHostPatternMismatch",
        "SigningQuotaExceeded",
        "InvalidConfigJson",
        "InvalidFederatedSessionProviderFailedToRestoreKey",
        "FailedToUnwrapKey",
        "SessionDeletedDuringRefresh"
      ]
    },
    {
      "id": "DeviceBoundSessionFailedRequest",
      "description": "Details about a failed device bound session network request.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "requestUrl",
          "description": "The failed request URL.",
          "type": "string"
        },
        {
          "name": "netError",
          "description": "The net error of the response if it was not OK.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "responseError",
          "description": "The response code if the net error was OK and the response code was not\n200.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "responseErrorBody",
          "description": "The body of the response if the net error was OK, the response code was\nnot 200, and the response body was not empty.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "CreationEventDetails",
      "description": "Session event details specific to creation.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "fetchResult",
          "description": "The result of the fetch attempt.",
          "$ref": "DeviceBoundSessionFetchResult"
        },
        {
          "name": "newSession",
          "description": "The session if there was a newly created session. This is populated for\nall successful creation events.",
          "optional": true,
          "$ref": "DeviceBoundSession"
        },
        {
          "name": "failedRequest",
          "description": "Details about a failed device bound session network request if there was\none.",
          "optional": true,
          "$ref": "DeviceBoundSessionFailedRequest"
        }
      ]
    },
    {
      "id": "RefreshEventDetails",
      "description": "Session event details specific to refresh.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "refreshResult",
          "description": "The result of a refresh.",
          "type": "string",
          "enum": [
            "Refreshed",
            "InitializedService",
            "Unreachable",
            "ServerError",
            "RefreshQuotaExceeded",
            "FatalError",
            "SigningQuotaExceeded"
          ]
        },
        {
          "name": "fetchResult",
          "description": "If there was a fetch attempt, the result of that.",
          "optional": true,
          "$ref": "DeviceBoundSessionFetchResult"
        },
        {
          "name": "newSession",
          "description": "The session display if there was a newly created session. This is populated\nfor any refresh event that modifies the session config.",
          "optional": true,
          "$ref": "DeviceBoundSession"
        },
        {
          "name": "wasFullyProactiveRefresh",
          "description": "See comments on `net::device_bound_sessions::RefreshEventResult::was_fully_proactive_refresh`.",
          "type": "boolean"
        },
        {
          "name": "failedRequest",
          "description": "Details about a failed device bound session network request if there was\none.",
          "optional": true,
          "$ref": "DeviceBoundSessionFailedRequest"
        }
      ]
    },
    {
      "id": "TerminationEventDetails",
      "description": "Session event details specific to termination.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "deletionReason",
          "description": "The reason for a session being deleted.",
          "type": "string",
          "enum": [
            "Expired",
            "FailedToRestoreKey",
            "FailedToUnwrapKey",
            "StoragePartitionCleared",
            "ClearBrowsingData",
            "ServerRequested",
            "InvalidSessionParams",
            "RefreshFatalError"
          ]
        }
      ]
    },
    {
      "id": "ChallengeEventDetails",
      "description": "Session event details specific to challenges.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "challengeResult",
          "description": "The result of a challenge.",
          "type": "string",
          "enum": [
            "Success",
            "NoSessionId",
            "NoSessionMatch",
            "CantSetBoundCookie"
          ]
        },
        {
          "name": "challenge",
          "description": "The challenge set.",
          "type": "string"
        }
      ]
    },
    {
      "id": "LoadNetworkResourcePageResult",
      "description": "An object providing the result of a network resource load.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "success",
          "type": "boolean"
        },
        {
          "name": "netError",
          "description": "Optional values used for error reporting.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "netErrorName",
          "optional": true,
          "type": "string"
        },
        {
          "name": "httpStatusCode",
          "optional": true,
          "type": "number"
        },
        {
          "name": "stream",
          "description": "If successful, one of the following two fields holds the result.",
          "optional": true,
          "$ref": "IO.StreamHandle"
        },
        {
          "name": "headers",
          "description": "Response headers.",
          "optional": true,
          "$ref": "Network.Headers"
        }
      ]
    },
    {
      "id": "LoadNetworkResourceOptions",
      "description": "An options object that may be extended later to better support CORS,\nCORB and streaming.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "disableCache",
          "type": "boolean"
        },
        {
          "name": "includeCredentials",
          "type": "boolean"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "setAcceptedEncodings",
      "description": "Sets a list of content encodings that will be accepted. Empty list means no encoding is accepted.",
      "experimental": true,
      "parameters": [
        {
          "name": "encodings",
          "description": "List of accepted content encodings.",
          "type": "array",
          "items": {
            "$ref": "ContentEncoding"
          }
        }
      ]
    },
    {
      "name": "clearAcceptedEncodingsOverride",
      "description": "Clears accepted encodings set by setAcceptedEncodings",
      "experimental": true
    },
    {
      "name": "canClearBrowserCache",
      "description": "Tells whether clearing browser cache is supported.",
      "deprecated": true,
      "returns": [
        {
          "name": "result",
          "description": "True if browser cache can be cleared.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "canClearBrowserCookies",
      "description": "Tells whether clearing browser cookies is supported.",
      "deprecated": true,
      "returns": [
        {
          "name": "result",
          "description": "True if browser cookies can be cleared.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "canEmulateNetworkConditions",
      "description": "Tells whether emulation of network conditions is supported.",
      "deprecated": true,
      "returns": [
        {
          "name": "result",
          "description": "True if emulation of network conditions is supported.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "clearBrowserCache",
      "description": "Clears browser cache."
    },
    {
      "name": "clearBrowserCookies",
      "description": "Clears browser cookies."
    },
    {
      "name": "continueInterceptedRequest",
      "description": "Response to Network.requestIntercepted which either modifies the request to continue with any\nmodifications, or blocks it, or completes it with the provided response bytes. If a network\nfetch occurs as a result which encounters a redirect an additional Network.requestIntercepted\nevent will be sent with the same InterceptionId.\nDeprecated, use Fetch.continueRequest, Fetch.fulfillRequest and Fetch.failRequest instead.",
      "experimental": true,
      "deprecated": true,
      "parameters": [
        {
          "name": "interceptionId",
          "$ref": "InterceptionId"
        },
        {
          "name": "errorReason",
          "description": "If set this causes the request to fail with the given reason. Passing `Aborted` for requests\nmarked with `isNavigationRequest` also cancels the navigation. Must not be set in response\nto an authChallenge.",
          "optional": true,
          "$ref": "ErrorReason"
        },
        {
          "name": "rawResponse",
          "description": "If set the requests completes using with the provided base64 encoded raw response, including\nHTTP status line and headers etc... Must not be set in response to an authChallenge. (Encoded as a base64 string when passed over JSON)",
          "optional": true,
          "type": "string"
        },
        {
          "name": "url",
          "description": "If set the request url will be modified in a way that's not observable by page. Must not be\nset in response to an authChallenge.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "method",
          "description": "If set this allows the request method to be overridden. Must not be set in response to an\nauthChallenge.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "postData",
          "description": "If set this allows postData to be set. Must not be set in response to an authChallenge.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "headers",
          "description": "If set this allows the request headers to be changed. Must not be set in response to an\nauthChallenge.",
          "optional": true,
          "$ref": "Headers"
        },
        {
          "name": "authChallengeResponse",
          "description": "Response to a requestIntercepted with an authChallenge. Must not be set otherwise.",
          "optional": true,
          "$ref": "AuthChallengeResponse"
        }
      ]
    },
    {
      "name": "deleteCookies",
      "description": "Deletes browser cookies with matching name and url or domain/path/partitionKey pair.",
      "parameters": [
        {
          "name": "name",
          "description": "Name of the cookies to remove.",
          "type": "string"
        },
        {
          "name": "url",
          "description": "If specified, deletes all the cookies with the given name where domain and path match\nprovided URL.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "domain",
          "description": "If specified, deletes only cookies with the exact domain.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "path",
          "description": "If specified, deletes only cookies with the exact path.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "partitionKey",
          "description": "If specified, deletes only cookies with the the given name and partitionKey where\nall partition key attributes match the cookie partition key attribute.",
          "experimental": true,
          "optional": true,
          "$ref": "CookiePartitionKey"
        }
      ]
    },
    {
      "name": "disable",
      "description": "Disables network tracking, prevents network events from being sent to the client."
    },
    {
      "name": "emulateNetworkConditions",
      "description": "Activates emulation of network conditions. This command is deprecated in favor of the emulateNetworkConditionsByRule\nand overrideNetworkState commands, which can be used together to the same effect.",
      "deprecated": true,
      "parameters": [
        {
          "name": "offline",
          "description": "True to emulate internet disconnection.",
          "type": "boolean"
        },
        {
          "name": "latency",
          "description": "Minimum latency from request sent to response headers received (ms).",
          "type": "number"
        },
        {
          "name": "downloadThroughput",
          "description": "Maximal aggregated download throughput (bytes/sec). -1 disables download throttling.",
          "type": "number"
        },
        {
          "name": "uploadThroughput",
          "description": "Maximal aggregated upload throughput (bytes/sec).  -1 disables upload throttling.",
          "type": "number"
        },
        {
          "name": "connectionType",
          "description": "Connection type if known.",
          "optional": true,
          "$ref": "ConnectionType"
        },
        {
          "name": "packetLoss",
          "description": "WebRTC packet loss (percent, 0-100). 0 disables packet loss emulation, 100 drops all the packets.",
          "experimental": true,
          "optional": true,
          "type": "number"
        },
        {
          "name": "packetQueueLength",
          "description": "WebRTC packet queue length (packet). 0 removes any queue length limitations.",
          "experimental": true,
          "optional": true,
          "type": "integer"
        },
        {
          "name": "packetReordering",
          "description": "WebRTC packetReordering feature.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "emulateNetworkConditionsByRule",
      "description": "Activates emulation of network conditions for individual requests using URL match patterns. Unlike the deprecated\nNetwork.emulateNetworkConditions this method does not affect `navigator` state. Use Network.overrideNetworkState to\nexplicitly modify `navigator` behavior.",
      "experimental": true,
      "parameters": [
        {
          "name": "offline",
          "description": "True to emulate internet disconnection.",
          "type": "boolean"
        },
        {
          "name": "matchedNetworkConditions",
          "description": "Configure conditions for matching requests. If multiple entries match a request, the first entry wins.  Global\nconditions can be configured by leaving the urlPattern for the conditions empty. These global conditions are\nalso applied for throttling of p2p connections.",
          "type": "array",
          "items": {
            "$ref": "NetworkConditions"
          }
        }
      ],
      "returns": [
        {
          "name": "ruleIds",
          "description": "An id for each entry in matchedNetworkConditions. The id will be included in the requestWillBeSentExtraInfo for\nrequests affected by a rule.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "name": "overrideNetworkState",
      "description": "Override the state of navigator.onLine and navigator.connection.",
      "experimental": true,
      "parameters": [
        {
          "name": "offline",
          "description": "True to emulate internet disconnection.",
          "type": "boolean"
        },
        {
          "name": "latency",
          "description": "Minimum latency from request sent to response headers received (ms).",
          "type": "number"
        },
        {
          "name": "downloadThroughput",
          "description": "Maximal aggregated download throughput (bytes/sec). -1 disables download throttling.",
          "type": "number"
        },
        {
          "name": "uploadThroughput",
          "description": "Maximal aggregated upload throughput (bytes/sec).  -1 disables upload throttling.",
          "type": "number"
        },
        {
          "name": "connectionType",
          "description": "Connection type if known.",
          "optional": true,
          "$ref": "ConnectionType"
        }
      ]
    },
    {
      "name": "enable",
      "description": "Enables network tracking, network events will now be delivered to the client.",
      "parameters": [
        {
          "name": "maxTotalBufferSize",
          "description": "Buffer size in bytes to use when preserving network payloads (XHRs, etc).\nThis is the maximum number of bytes that will be collected by this\nDevTools session.",
          "experimental": true,
          "optional": true,
          "type": "integer"
        },
        {
          "name": "maxResourceBufferSize",
          "description": "Per-resource buffer size in bytes to use when preserving network payloads (XHRs, etc).",
          "experimental": true,
          "optional": true,
          "type": "integer"
        },
        {
          "name": "maxPostDataSize",
          "description": "Longest post body size (in bytes) that would be included in requestWillBeSent notification",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "reportDirectSocketTraffic",
          "description": "Whether DirectSocket chunk send/receive events should be reported.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "enableDurableMessages",
          "description": "Enable storing response bodies outside of renderer, so that these survive\na cross-process navigation. Requires maxTotalBufferSize to be set.\nCurrently defaults to false. This field is being deprecated in favor of the dedicated\nconfigureDurableMessages command, due to the possibility of deadlocks when awaiting\nNetwork.enable before issuing Runtime.runIfWaitingForDebugger.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "configureDurableMessages",
      "description": "Configures storing response bodies outside of renderer, so that these survive\na cross-process navigation.\nIf maxTotalBufferSize is not set, durable messages are disabled.",
      "experimental": true,
      "parameters": [
        {
          "name": "maxTotalBufferSize",
          "description": "Buffer size in bytes to use when preserving network payloads (XHRs, etc).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "maxResourceBufferSize",
          "description": "Per-resource buffer size in bytes to use when preserving network payloads (XHRs, etc).",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "name": "getAllCookies",
      "description": "Returns all browser cookies. Depending on the backend support, will return detailed cookie\ninformation in the `cookies` field.\nDeprecated. Use Storage.getCookies instead.",
      "deprecated": true,
      "returns": [
        {
          "name": "cookies",
          "description": "Array of cookie objects.",
          "type": "array",
          "items": {
            "$ref": "Cookie"
          }
        }
      ]
    },
    {
      "name": "getCertificate",
      "description": "Returns the DER-encoded certificate.",
      "experimental": true,
      "parameters": [
        {
          "name": "origin",
          "description": "Origin to get certificate for.",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "tableNames",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "name": "getCookies",
      "description": "Returns all browser cookies for the current URL. Depending on the backend support, will return\ndetailed cookie information in the `cookies` field.",
      "parameters": [
        {
          "name": "urls",
          "description": "The list of URLs for which applicable cookies will be fetched.\nIf not specified, it's assumed to be set to the list containing\nthe URLs of the page and all of its subframes.",
          "optional": true,
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ],
      "returns": [
        {
          "name": "cookies",
          "description": "Array of cookie objects.",
          "type": "array",
          "items": {
            "$ref": "Cookie"
          }
        }
      ]
    },
    {
      "name": "getResponseBody",
      "description": "Returns content served for the given request.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Identifier of the network request to get content for.",
          "$ref": "RequestId"
        }
      ],
      "returns": [
        {
          "name": "body",
          "description": "Response body.",
          "type": "string"
        },
        {
          "name": "base64Encoded",
          "description": "True, if content was sent as base64.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "getRequestPostData",
      "description": "Returns post data sent with the request. Returns an error when no data was sent with the request.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Identifier of the network request to get content for.",
          "$ref": "RequestId"
        }
      ],
      "returns": [
        {
          "name": "postData",
          "description": "Request body string, omitting files from multipart requests",
          "type": "string"
        },
        {
          "name": "base64Encoded",
          "description": "True, if content was sent as base64.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "getResponseBodyForInterception",
      "description": "Returns content served for the given currently intercepted request.",
      "experimental": true,
      "parameters": [
        {
          "name": "interceptionId",
          "description": "Identifier for the intercepted request to get body for.",
          "$ref": "InterceptionId"
        }
      ],
      "returns": [
        {
          "name": "body",
          "description": "Response body.",
          "type": "string"
        },
        {
          "name": "base64Encoded",
          "description": "True, if content was sent as base64.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "takeResponseBodyForInterceptionAsStream",
      "description": "Returns a handle to the stream representing the response body. Note that after this command,\nthe intercepted request can't be continued as is -- you either need to cancel it or to provide\nthe response body. The stream only supports sequential read, IO.read will fail if the position\nis specified.",
      "experimental": true,
      "parameters": [
        {
          "name": "interceptionId",
          "$ref": "InterceptionId"
        }
      ],
      "returns": [
        {
          "name": "stream",
          "$ref": "IO.StreamHandle"
        }
      ]
    },
    {
      "name": "replayXHR",
      "description": "This method sends a new XMLHttpRequest which is identical to the original one. The following\nparameters should be identical: method, url, async, request body, extra headers, withCredentials\nattribute, user, password.",
      "experimental": true,
      "parameters": [
        {
          "name": "requestId",
          "description": "Identifier of XHR to replay.",
          "$ref": "RequestId"
        }
      ]
    },
    {
      "name": "searchInResponseBody",
      "description": "Searches for given string in response content.",
      "experimental": true,
      "parameters": [
        {
          "name": "requestId",
          "description": "Identifier of the network response to search.",
          "$ref": "RequestId"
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
      "name": "setBlockedURLs",
      "description": "Blocks URLs from loading.",
      "experimental": true,
      "parameters": [
        {
          "name": "urlPatterns",
          "description": "Patterns to match in the order in which they are given. These patterns\nalso take precedence over any wildcard patterns defined in `urls`.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "BlockPattern"
          }
        },
        {
          "name": "urls",
          "description": "URL patterns to block. Wildcards ('*') are allowed.",
          "deprecated": true,
          "optional": true,
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "name": "setBypassServiceWorker",
      "description": "Toggles ignoring of service worker for each request.",
      "parameters": [
        {
          "name": "bypass",
          "description": "Bypass service worker and load from network.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setCacheDisabled",
      "description": "Toggles ignoring cache for each request. If `true`, cache will not be used.",
      "parameters": [
        {
          "name": "cacheDisabled",
          "description": "Cache disabled state.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setCookie",
      "description": "Sets a cookie with the given cookie data; may overwrite equivalent cookies if they exist.",
      "parameters": [
        {
          "name": "name",
          "description": "Cookie name.",
          "type": "string"
        },
        {
          "name": "value",
          "description": "Cookie value.",
          "type": "string"
        },
        {
          "name": "url",
          "description": "The request-URI to associate with the setting of the cookie. This value can affect the\ndefault domain, path, source port, and source scheme values of the created cookie.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "domain",
          "description": "Cookie domain.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "path",
          "description": "Cookie path.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "secure",
          "description": "True if cookie is secure.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "httpOnly",
          "description": "True if cookie is http-only.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "sameSite",
          "description": "Cookie SameSite type.",
          "optional": true,
          "$ref": "CookieSameSite"
        },
        {
          "name": "expires",
          "description": "Cookie expiration date, session cookie if not set",
          "optional": true,
          "$ref": "TimeSinceEpoch"
        },
        {
          "name": "priority",
          "description": "Cookie Priority type.",
          "experimental": true,
          "optional": true,
          "$ref": "CookiePriority"
        },
        {
          "name": "sourceScheme",
          "description": "Cookie source scheme type.",
          "experimental": true,
          "optional": true,
          "$ref": "CookieSourceScheme"
        },
        {
          "name": "sourcePort",
          "description": "Cookie source port. Valid values are {-1, [1, 65535]}, -1 indicates an unspecified port.\nAn unspecified port value allows protocol clients to emulate legacy cookie scope for the port.\nThis is a temporary ability and it will be removed in the future.",
          "experimental": true,
          "optional": true,
          "type": "integer"
        },
        {
          "name": "partitionKey",
          "description": "Cookie partition key. If not set, the cookie will be set as not partitioned.",
          "experimental": true,
          "optional": true,
          "$ref": "CookiePartitionKey"
        }
      ],
      "returns": [
        {
          "name": "success",
          "description": "Always set to true. If an error occurs, the response indicates protocol error.",
          "deprecated": true,
          "type": "boolean"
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
            "$ref": "CookieParam"
          }
        }
      ]
    },
    {
      "name": "setExtraHTTPHeaders",
      "description": "Specifies whether to always send extra HTTP headers with the requests from this page.",
      "parameters": [
        {
          "name": "headers",
          "description": "Map with extra HTTP headers.",
          "$ref": "Headers"
        }
      ]
    },
    {
      "name": "setAttachDebugStack",
      "description": "Specifies whether to attach a page script stack id in requests",
      "experimental": true,
      "parameters": [
        {
          "name": "enabled",
          "description": "Whether to attach a page script stack for debugging purpose.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setRequestInterception",
      "description": "Sets the requests to intercept that match the provided patterns and optionally resource types.\nDeprecated, please use Fetch.enable instead.",
      "experimental": true,
      "deprecated": true,
      "parameters": [
        {
          "name": "patterns",
          "description": "Requests matching any of these patterns will be forwarded and wait for the corresponding\ncontinueInterceptedRequest call.",
          "type": "array",
          "items": {
            "$ref": "RequestPattern"
          }
        }
      ]
    },
    {
      "name": "setUserAgentOverride",
      "description": "Allows overriding user agent with the given string.",
      "redirect": "Emulation",
      "parameters": [
        {
          "name": "userAgent",
          "description": "User agent to use.",
          "type": "string"
        },
        {
          "name": "acceptLanguage",
          "description": "Browser language to emulate.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "platform",
          "description": "The platform navigator.platform should return.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "userAgentMetadata",
          "description": "To be sent in Sec-CH-UA-* headers and returned in navigator.userAgentData",
          "experimental": true,
          "optional": true,
          "$ref": "Emulation.UserAgentMetadata"
        }
      ]
    },
    {
      "name": "streamResourceContent",
      "description": "Enables streaming of the response for the given requestId.\nIf enabled, the dataReceived event contains the data that was received during streaming.",
      "experimental": true,
      "parameters": [
        {
          "name": "requestId",
          "description": "Identifier of the request to stream.",
          "$ref": "RequestId"
        }
      ],
      "returns": [
        {
          "name": "bufferedData",
          "description": "Data that has been buffered until streaming is enabled. (Encoded as a base64 string when passed over JSON)",
          "type": "string"
        }
      ]
    },
    {
      "name": "getSecurityIsolationStatus",
      "description": "Returns information about the COEP/COOP isolation status.",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "If no frameId is provided, the status of the target is provided.",
          "optional": true,
          "$ref": "Page.FrameId"
        }
      ],
      "returns": [
        {
          "name": "status",
          "$ref": "SecurityIsolationStatus"
        }
      ]
    },
    {
      "name": "enableReportingApi",
      "description": "Enables tracking for the Reporting API, events generated by the Reporting API will now be delivered to the client.\nEnabling triggers 'reportingApiReportAdded' for all existing reports.",
      "experimental": true,
      "parameters": [
        {
          "name": "enable",
          "description": "Whether to enable or disable events for the Reporting API",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "enableDeviceBoundSessions",
      "description": "Sets up tracking device bound sessions and fetching of initial set of sessions.",
      "experimental": true,
      "parameters": [
        {
          "name": "enable",
          "description": "Whether to enable or disable events.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "fetchSchemefulSite",
      "description": "Fetches the schemeful site for a specific origin.",
      "experimental": true,
      "parameters": [
        {
          "name": "origin",
          "description": "The URL origin.",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "schemefulSite",
          "description": "The corresponding schemeful site.",
          "type": "string"
        }
      ]
    },
    {
      "name": "loadNetworkResource",
      "description": "Fetches the resource and returns the content.",
      "experimental": true,
      "parameters": [
        {
          "name": "frameId",
          "description": "Frame id to get the resource for. Mandatory for frame targets, and\nshould be omitted for worker targets.",
          "optional": true,
          "$ref": "Page.FrameId"
        },
        {
          "name": "url",
          "description": "URL of the resource to get content for.",
          "type": "string"
        },
        {
          "name": "options",
          "description": "Options for the request.",
          "$ref": "LoadNetworkResourceOptions"
        }
      ],
      "returns": [
        {
          "name": "resource",
          "$ref": "LoadNetworkResourcePageResult"
        }
      ]
    },
    {
      "name": "setCookieControls",
      "description": "Sets Controls for third-party cookie access\nPage reload is required before the new cookie behavior will be observed",
      "experimental": true,
      "parameters": [
        {
          "name": "enableThirdPartyCookieRestriction",
          "description": "Whether 3pc restriction is enabled.",
          "type": "boolean"
        },
        {
          "name": "disableThirdPartyCookieMetadata",
          "description": "Whether 3pc grace period exception should be enabled; false by default.",
          "type": "boolean"
        },
        {
          "name": "disableThirdPartyCookieHeuristics",
          "description": "Whether 3pc heuristics exceptions should be enabled; false by default.",
          "type": "boolean"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "dataReceived",
      "description": "Fired when data chunk was received over the network.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        },
        {
          "name": "dataLength",
          "description": "Data chunk length.",
          "type": "integer"
        },
        {
          "name": "encodedDataLength",
          "description": "Actual bytes received (might be less than dataLength for compressed encodings).",
          "type": "integer"
        },
        {
          "name": "data",
          "description": "Data that was received. (Encoded as a base64 string when passed over JSON)",
          "experimental": true,
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "eventSourceMessageReceived",
      "description": "Fired when EventSource message is received.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        },
        {
          "name": "eventName",
          "description": "Message type.",
          "type": "string"
        },
        {
          "name": "eventId",
          "description": "Message identifier.",
          "type": "string"
        },
        {
          "name": "data",
          "description": "Message content.",
          "type": "string"
        }
      ]
    },
    {
      "name": "loadingFailed",
      "description": "Fired when HTTP request has failed to load.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        },
        {
          "name": "type",
          "description": "Resource type.",
          "$ref": "ResourceType"
        },
        {
          "name": "errorText",
          "description": "Error message. List of network errors: https://cs.chromium.org/chromium/src/net/base/net_error_list.h",
          "type": "string"
        },
        {
          "name": "canceled",
          "description": "True if loading was canceled.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "blockedReason",
          "description": "The reason why loading was blocked, if any.",
          "optional": true,
          "$ref": "BlockedReason"
        },
        {
          "name": "corsErrorStatus",
          "description": "The reason why loading was blocked by CORS, if any.",
          "optional": true,
          "$ref": "CorsErrorStatus"
        }
      ]
    },
    {
      "name": "loadingFinished",
      "description": "Fired when HTTP request has finished loading.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        },
        {
          "name": "encodedDataLength",
          "description": "Total number of bytes received for this request.",
          "type": "number"
        }
      ]
    },
    {
      "name": "requestIntercepted",
      "description": "Details of an intercepted HTTP request, which must be either allowed, blocked, modified or\nmocked.\nDeprecated, use Fetch.requestPaused instead.",
      "experimental": true,
      "deprecated": true,
      "parameters": [
        {
          "name": "interceptionId",
          "description": "Each request the page makes will have a unique id, however if any redirects are encountered\nwhile processing that fetch, they will be reported with the same id as the original fetch.\nLikewise if HTTP authentication is needed then the same fetch id will be used.",
          "$ref": "InterceptionId"
        },
        {
          "name": "request",
          "$ref": "Request"
        },
        {
          "name": "frameId",
          "description": "The id of the frame that initiated the request.",
          "$ref": "Page.FrameId"
        },
        {
          "name": "resourceType",
          "description": "How the requested resource will be used.",
          "$ref": "ResourceType"
        },
        {
          "name": "isNavigationRequest",
          "description": "Whether this is a navigation request, which can abort the navigation completely.",
          "type": "boolean"
        },
        {
          "name": "isDownload",
          "description": "Set if the request is a navigation that will result in a download.\nOnly present after response is received from the server (i.e. HeadersReceived stage).",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "redirectUrl",
          "description": "Redirect location, only sent if a redirect was intercepted.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "authChallenge",
          "description": "Details of the Authorization Challenge encountered. If this is set then\ncontinueInterceptedRequest must contain an authChallengeResponse.",
          "optional": true,
          "$ref": "AuthChallenge"
        },
        {
          "name": "responseErrorReason",
          "description": "Response error if intercepted at response stage or if redirect occurred while intercepting\nrequest.",
          "optional": true,
          "$ref": "ErrorReason"
        },
        {
          "name": "responseStatusCode",
          "description": "Response code if intercepted at response stage or if redirect occurred while intercepting\nrequest or auth retry occurred.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "responseHeaders",
          "description": "Response headers if intercepted at the response stage or if redirect occurred while\nintercepting request or auth retry occurred.",
          "optional": true,
          "$ref": "Headers"
        },
        {
          "name": "requestId",
          "description": "If the intercepted request had a corresponding requestWillBeSent event fired for it, then\nthis requestId will be the same as the requestId present in the requestWillBeSent event.",
          "optional": true,
          "$ref": "RequestId"
        }
      ]
    },
    {
      "name": "requestServedFromCache",
      "description": "Fired if request ended up loading from cache.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        }
      ]
    },
    {
      "name": "requestWillBeSent",
      "description": "Fired when page is about to send HTTP request.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "loaderId",
          "description": "Loader identifier. Empty string if the request is fetched from worker.",
          "$ref": "LoaderId"
        },
        {
          "name": "documentURL",
          "description": "URL of the document this request is loaded for.",
          "type": "string"
        },
        {
          "name": "request",
          "description": "Request data.",
          "$ref": "Request"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        },
        {
          "name": "wallTime",
          "description": "Timestamp.",
          "$ref": "TimeSinceEpoch"
        },
        {
          "name": "initiator",
          "description": "Request initiator.",
          "$ref": "Initiator"
        },
        {
          "name": "redirectHasExtraInfo",
          "description": "In the case that redirectResponse is populated, this flag indicates whether\nrequestWillBeSentExtraInfo and responseReceivedExtraInfo events will be or were emitted\nfor the request which was just redirected.",
          "experimental": true,
          "type": "boolean"
        },
        {
          "name": "redirectResponse",
          "description": "Redirect response data.",
          "optional": true,
          "$ref": "Response"
        },
        {
          "name": "type",
          "description": "Type of this resource.",
          "optional": true,
          "$ref": "ResourceType"
        },
        {
          "name": "frameId",
          "description": "Frame identifier.",
          "optional": true,
          "$ref": "Page.FrameId"
        },
        {
          "name": "hasUserGesture",
          "description": "Whether the request is initiated by a user gesture. Defaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "renderBlockingBehavior",
          "description": "The render-blocking behavior of the request.",
          "experimental": true,
          "optional": true,
          "$ref": "RenderBlockingBehavior"
        }
      ]
    },
    {
      "name": "resourceChangedPriority",
      "description": "Fired when resource loading priority is changed",
      "experimental": true,
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "newPriority",
          "description": "New priority",
          "$ref": "ResourcePriority"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        }
      ]
    },
    {
      "name": "signedExchangeReceived",
      "description": "Fired when a signed exchange was received over the network",
      "experimental": true,
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "info",
          "description": "Information about the signed exchange response.",
          "$ref": "SignedExchangeInfo"
        }
      ]
    },
    {
      "name": "responseReceived",
      "description": "Fired when HTTP response is available.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "loaderId",
          "description": "Loader identifier. Empty string if the request is fetched from worker.",
          "$ref": "LoaderId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        },
        {
          "name": "type",
          "description": "Resource type.",
          "$ref": "ResourceType"
        },
        {
          "name": "response",
          "description": "Response data.",
          "$ref": "Response"
        },
        {
          "name": "hasExtraInfo",
          "description": "Indicates whether requestWillBeSentExtraInfo and responseReceivedExtraInfo events will be\nor were emitted for this request.",
          "experimental": true,
          "type": "boolean"
        },
        {
          "name": "frameId",
          "description": "Frame identifier.",
          "optional": true,
          "$ref": "Page.FrameId"
        }
      ]
    },
    {
      "name": "webSocketClosed",
      "description": "Fired when WebSocket is closed.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        }
      ]
    },
    {
      "name": "webSocketCreated",
      "description": "Fired upon WebSocket creation.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "url",
          "description": "WebSocket request URL.",
          "type": "string"
        },
        {
          "name": "initiator",
          "description": "Request initiator.",
          "optional": true,
          "$ref": "Initiator"
        }
      ]
    },
    {
      "name": "webSocketFrameError",
      "description": "Fired when WebSocket message error occurs.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        },
        {
          "name": "errorMessage",
          "description": "WebSocket error message.",
          "type": "string"
        }
      ]
    },
    {
      "name": "webSocketFrameReceived",
      "description": "Fired when WebSocket message is received.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        },
        {
          "name": "response",
          "description": "WebSocket response data.",
          "$ref": "WebSocketFrame"
        }
      ]
    },
    {
      "name": "webSocketFrameSent",
      "description": "Fired when WebSocket message is sent.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        },
        {
          "name": "response",
          "description": "WebSocket response data.",
          "$ref": "WebSocketFrame"
        }
      ]
    },
    {
      "name": "webSocketHandshakeResponseReceived",
      "description": "Fired when WebSocket handshake response becomes available.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        },
        {
          "name": "response",
          "description": "WebSocket response data.",
          "$ref": "WebSocketResponse"
        }
      ]
    },
    {
      "name": "webSocketWillSendHandshakeRequest",
      "description": "Fired when WebSocket is about to initiate handshake.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        },
        {
          "name": "wallTime",
          "description": "UTC Timestamp.",
          "$ref": "TimeSinceEpoch"
        },
        {
          "name": "request",
          "description": "WebSocket request data.",
          "$ref": "WebSocketRequest"
        }
      ]
    },
    {
      "name": "webTransportCreated",
      "description": "Fired upon WebTransport creation.",
      "parameters": [
        {
          "name": "transportId",
          "description": "WebTransport identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "url",
          "description": "WebTransport request URL.",
          "type": "string"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        },
        {
          "name": "initiator",
          "description": "Request initiator.",
          "optional": true,
          "$ref": "Initiator"
        }
      ]
    },
    {
      "name": "webTransportConnectionEstablished",
      "description": "Fired when WebTransport handshake is finished.",
      "parameters": [
        {
          "name": "transportId",
          "description": "WebTransport identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        }
      ]
    },
    {
      "name": "webTransportClosed",
      "description": "Fired when WebTransport is disposed.",
      "parameters": [
        {
          "name": "transportId",
          "description": "WebTransport identifier.",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "description": "Timestamp.",
          "$ref": "MonotonicTime"
        }
      ]
    },
    {
      "name": "directTCPSocketCreated",
      "description": "Fired upon direct_socket.TCPSocket creation.",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "remoteAddr",
          "type": "string"
        },
        {
          "name": "remotePort",
          "description": "Unsigned int 16.",
          "type": "integer"
        },
        {
          "name": "options",
          "$ref": "DirectTCPSocketOptions"
        },
        {
          "name": "timestamp",
          "$ref": "MonotonicTime"
        },
        {
          "name": "initiator",
          "optional": true,
          "$ref": "Initiator"
        }
      ]
    },
    {
      "name": "directTCPSocketOpened",
      "description": "Fired when direct_socket.TCPSocket connection is opened.",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "remoteAddr",
          "type": "string"
        },
        {
          "name": "remotePort",
          "description": "Expected to be unsigned integer.",
          "type": "integer"
        },
        {
          "name": "timestamp",
          "$ref": "MonotonicTime"
        },
        {
          "name": "localAddr",
          "optional": true,
          "type": "string"
        },
        {
          "name": "localPort",
          "description": "Expected to be unsigned integer.",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "name": "directTCPSocketAborted",
      "description": "Fired when direct_socket.TCPSocket is aborted.",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "errorMessage",
          "type": "string"
        },
        {
          "name": "timestamp",
          "$ref": "MonotonicTime"
        }
      ]
    },
    {
      "name": "directTCPSocketClosed",
      "description": "Fired when direct_socket.TCPSocket is closed.",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "$ref": "MonotonicTime"
        }
      ]
    },
    {
      "name": "directTCPSocketChunkSent",
      "description": "Fired when data is sent to tcp direct socket stream.",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "data",
          "type": "string"
        },
        {
          "name": "timestamp",
          "$ref": "MonotonicTime"
        }
      ]
    },
    {
      "name": "directTCPSocketChunkReceived",
      "description": "Fired when data is received from tcp direct socket stream.",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "data",
          "type": "string"
        },
        {
          "name": "timestamp",
          "$ref": "MonotonicTime"
        }
      ]
    },
    {
      "name": "directUDPSocketJoinedMulticastGroup",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "IPAddress",
          "type": "string"
        }
      ]
    },
    {
      "name": "directUDPSocketLeftMulticastGroup",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "IPAddress",
          "type": "string"
        }
      ]
    },
    {
      "name": "directUDPSocketCreated",
      "description": "Fired upon direct_socket.UDPSocket creation.",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "options",
          "$ref": "DirectUDPSocketOptions"
        },
        {
          "name": "timestamp",
          "$ref": "MonotonicTime"
        },
        {
          "name": "initiator",
          "optional": true,
          "$ref": "Initiator"
        }
      ]
    },
    {
      "name": "directUDPSocketOpened",
      "description": "Fired when direct_socket.UDPSocket connection is opened.",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "localAddr",
          "type": "string"
        },
        {
          "name": "localPort",
          "description": "Expected to be unsigned integer.",
          "type": "integer"
        },
        {
          "name": "timestamp",
          "$ref": "MonotonicTime"
        },
        {
          "name": "remoteAddr",
          "optional": true,
          "type": "string"
        },
        {
          "name": "remotePort",
          "description": "Expected to be unsigned integer.",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "name": "directUDPSocketAborted",
      "description": "Fired when direct_socket.UDPSocket is aborted.",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "errorMessage",
          "type": "string"
        },
        {
          "name": "timestamp",
          "$ref": "MonotonicTime"
        }
      ]
    },
    {
      "name": "directUDPSocketClosed",
      "description": "Fired when direct_socket.UDPSocket is closed.",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "timestamp",
          "$ref": "MonotonicTime"
        }
      ]
    },
    {
      "name": "directUDPSocketChunkSent",
      "description": "Fired when message is sent to udp direct socket stream.",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "message",
          "$ref": "DirectUDPMessage"
        },
        {
          "name": "timestamp",
          "$ref": "MonotonicTime"
        }
      ]
    },
    {
      "name": "directUDPSocketChunkReceived",
      "description": "Fired when message is received from udp direct socket stream.",
      "experimental": true,
      "parameters": [
        {
          "name": "identifier",
          "$ref": "RequestId"
        },
        {
          "name": "message",
          "$ref": "DirectUDPMessage"
        },
        {
          "name": "timestamp",
          "$ref": "MonotonicTime"
        }
      ]
    },
    {
      "name": "requestWillBeSentExtraInfo",
      "description": "Fired when additional information about a requestWillBeSent event is available from the\nnetwork stack. Not every requestWillBeSent event will have an additional\nrequestWillBeSentExtraInfo fired for it, and there is no guarantee whether requestWillBeSent\nor requestWillBeSentExtraInfo will be fired first for the same request.",
      "experimental": true,
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier. Used to match this information to an existing requestWillBeSent event.",
          "$ref": "RequestId"
        },
        {
          "name": "associatedCookies",
          "description": "A list of cookies potentially associated to the requested URL. This includes both cookies sent with\nthe request and the ones not sent; the latter are distinguished by having blockedReasons field set.",
          "type": "array",
          "items": {
            "$ref": "AssociatedCookie"
          }
        },
        {
          "name": "headers",
          "description": "Raw request headers as they will be sent over the wire.",
          "$ref": "Headers"
        },
        {
          "name": "connectTiming",
          "description": "Connection timing information for the request.",
          "experimental": true,
          "$ref": "ConnectTiming"
        },
        {
          "name": "deviceBoundSessionUsages",
          "description": "How the request site's device bound sessions were used during this request.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "DeviceBoundSessionWithUsage"
          }
        },
        {
          "name": "clientSecurityState",
          "description": "The client security state set for the request.",
          "optional": true,
          "$ref": "ClientSecurityState"
        },
        {
          "name": "siteHasCookieInOtherPartition",
          "description": "Whether the site has partitioned cookies stored in a partition different than the current one.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "appliedNetworkConditionsId",
          "description": "The network conditions id if this request was affected by network conditions configured via\nemulateNetworkConditionsByRule.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "responseReceivedExtraInfo",
      "description": "Fired when additional information about a responseReceived event is available from the network\nstack. Not every responseReceived event will have an additional responseReceivedExtraInfo for\nit, and responseReceivedExtraInfo may be fired before or after responseReceived.",
      "experimental": true,
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier. Used to match this information to another responseReceived event.",
          "$ref": "RequestId"
        },
        {
          "name": "blockedCookies",
          "description": "A list of cookies which were not stored from the response along with the corresponding\nreasons for blocking. The cookies here may not be valid due to syntax errors, which\nare represented by the invalid cookie line string instead of a proper cookie.",
          "type": "array",
          "items": {
            "$ref": "BlockedSetCookieWithReason"
          }
        },
        {
          "name": "headers",
          "description": "Raw response headers as they were received over the wire.\nDuplicate headers in the response are represented as a single key with their values\nconcatentated using `\\n` as the separator.\nSee also `headersText` that contains verbatim text for HTTP/1.*.",
          "$ref": "Headers"
        },
        {
          "name": "resourceIPAddressSpace",
          "description": "The IP address space of the resource. The address space can only be determined once the transport\nestablished the connection, so we can't send it in `requestWillBeSentExtraInfo`.",
          "$ref": "IPAddressSpace"
        },
        {
          "name": "statusCode",
          "description": "The status code of the response. This is useful in cases the request failed and no responseReceived\nevent is triggered, which is the case for, e.g., CORS errors. This is also the correct status code\nfor cached requests, where the status in responseReceived is a 200 and this will be 304.",
          "type": "integer"
        },
        {
          "name": "headersText",
          "description": "Raw response header text as it was received over the wire. The raw text may not always be\navailable, such as in the case of HTTP/2 or QUIC.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "cookiePartitionKey",
          "description": "The cookie partition key that will be used to store partitioned cookies set in this response.\nOnly sent when partitioned cookies are enabled.",
          "experimental": true,
          "optional": true,
          "$ref": "CookiePartitionKey"
        },
        {
          "name": "cookiePartitionKeyOpaque",
          "description": "True if partitioned cookies are enabled, but the partition key is not serializable to string.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "exemptedCookies",
          "description": "A list of cookies which should have been blocked by 3PCD but are exempted and stored from\nthe response with the corresponding reason.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "ExemptedSetCookieWithReason"
          }
        }
      ]
    },
    {
      "name": "responseReceivedEarlyHints",
      "description": "Fired when 103 Early Hints headers is received in addition to the common response.\nNot every responseReceived event will have an responseReceivedEarlyHints fired.\nOnly one responseReceivedEarlyHints may be fired for eached responseReceived event.",
      "experimental": true,
      "parameters": [
        {
          "name": "requestId",
          "description": "Request identifier. Used to match this information to another responseReceived event.",
          "$ref": "RequestId"
        },
        {
          "name": "headers",
          "description": "Raw response headers as they were received over the wire.\nDuplicate headers in the response are represented as a single key with their values\nconcatentated using `\\n` as the separator.\nSee also `headersText` that contains verbatim text for HTTP/1.*.",
          "$ref": "Headers"
        }
      ]
    },
    {
      "name": "trustTokenOperationDone",
      "description": "Fired exactly once for each Trust Token operation. Depending on\nthe type of the operation and whether the operation succeeded or\nfailed, the event is fired before the corresponding request was sent\nor after the response was received.",
      "experimental": true,
      "parameters": [
        {
          "name": "status",
          "description": "Detailed success or error status of the operation.\n'AlreadyExists' also signifies a successful operation, as the result\nof the operation already exists und thus, the operation was abort\npreemptively (e.g. a cache hit).",
          "type": "string",
          "enum": [
            "Ok",
            "InvalidArgument",
            "MissingIssuerKeys",
            "FailedPrecondition",
            "ResourceExhausted",
            "AlreadyExists",
            "ResourceLimited",
            "Unauthorized",
            "BadResponse",
            "InternalError",
            "UnknownError",
            "FulfilledLocally",
            "SiteIssuerLimit"
          ]
        },
        {
          "name": "type",
          "$ref": "TrustTokenOperationType"
        },
        {
          "name": "requestId",
          "$ref": "RequestId"
        },
        {
          "name": "topLevelOrigin",
          "description": "Top level origin. The context in which the operation was attempted.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "issuerOrigin",
          "description": "Origin of the issuer in case of a \"Issuance\" or \"Redemption\" operation.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "issuedTokenCount",
          "description": "The number of obtained Trust Tokens on a successful \"Issuance\" operation.",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "name": "policyUpdated",
      "description": "Fired once security policy has been updated.",
      "experimental": true
    },
    {
      "name": "reportingApiReportAdded",
      "description": "Is sent whenever a new report is added.\nAnd after 'enableReportingApi' for all existing reports.",
      "experimental": true,
      "parameters": [
        {
          "name": "report",
          "$ref": "ReportingApiReport"
        }
      ]
    },
    {
      "name": "reportingApiReportUpdated",
      "experimental": true,
      "parameters": [
        {
          "name": "report",
          "$ref": "ReportingApiReport"
        }
      ]
    },
    {
      "name": "reportingApiEndpointsChangedForOrigin",
      "experimental": true,
      "parameters": [
        {
          "name": "origin",
          "description": "Origin of the document(s) which configured the endpoints.",
          "type": "string"
        },
        {
          "name": "endpoints",
          "type": "array",
          "items": {
            "$ref": "ReportingApiEndpoint"
          }
        }
      ]
    },
    {
      "name": "deviceBoundSessionsAdded",
      "description": "Triggered when the initial set of device bound sessions is added.",
      "experimental": true,
      "parameters": [
        {
          "name": "sessions",
          "description": "The device bound sessions.",
          "type": "array",
          "items": {
            "$ref": "DeviceBoundSession"
          }
        }
      ]
    },
    {
      "name": "deviceBoundSessionEventOccurred",
      "description": "Triggered when a device bound session event occurs.",
      "experimental": true,
      "parameters": [
        {
          "name": "eventId",
          "description": "A unique identifier for this session event.",
          "$ref": "DeviceBoundSessionEventId"
        },
        {
          "name": "site",
          "description": "The site this session event is associated with.",
          "type": "string"
        },
        {
          "name": "succeeded",
          "description": "Whether this event was considered successful.",
          "type": "boolean"
        },
        {
          "name": "sessionId",
          "description": "The session ID this event is associated with. May not be populated for\nfailed events.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "creationEventDetails",
          "description": "The below are the different session event type details. Exactly one is populated.",
          "optional": true,
          "$ref": "CreationEventDetails"
        },
        {
          "name": "refreshEventDetails",
          "optional": true,
          "$ref": "RefreshEventDetails"
        },
        {
          "name": "terminationEventDetails",
          "optional": true,
          "$ref": "TerminationEventDetails"
        },
        {
          "name": "challengeEventDetails",
          "optional": true,
          "$ref": "ChallengeEventDetails"
        }
      ]
    }
  ]
}