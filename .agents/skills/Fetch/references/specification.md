{
  "domainName": "Fetch",
  "domainDescription": "A domain for letting clients substitute browser's network layer with client code.",
  "types": [
    {
      "id": "RequestId",
      "description": "Unique request identifier.\nNote that this does not identify individual HTTP requests that are part of\na network request.",
      "type": "string"
    },
    {
      "id": "RequestStage",
      "description": "Stages of the request to handle. Request will intercept before the request is\nsent. Response will intercept after the response is received (but before response\nbody is received).",
      "type": "string",
      "enum": [
        "Request",
        "Response"
      ]
    },
    {
      "id": "RequestPattern",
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
          "$ref": "Network.ResourceType"
        },
        {
          "name": "requestStage",
          "description": "Stage at which to begin intercepting requests. Default is Request.",
          "optional": true,
          "$ref": "RequestStage"
        }
      ]
    },
    {
      "id": "HeaderEntry",
      "description": "Response HTTP header entry",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "value",
          "type": "string"
        }
      ]
    },
    {
      "id": "AuthChallenge",
      "description": "Authorization challenge for HTTP status code 401 or 407.",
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
    }
  ],
  "commands": [
    {
      "name": "disable",
      "description": "Disables the fetch domain."
    },
    {
      "name": "enable",
      "description": "Enables issuing of requestPaused events. A request will be paused until client\ncalls one of failRequest, fulfillRequest or continueRequest/continueWithAuth.",
      "parameters": [
        {
          "name": "patterns",
          "description": "If specified, only requests matching any of these patterns will produce\nfetchRequested event and will be paused until clients response. If not set,\nall requests will be affected.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "RequestPattern"
          }
        },
        {
          "name": "handleAuthRequests",
          "description": "If true, authRequired events will be issued and requests will be paused\nexpecting a call to continueWithAuth.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "failRequest",
      "description": "Causes the request to fail with specified reason.",
      "parameters": [
        {
          "name": "requestId",
          "description": "An id the client received in requestPaused event.",
          "$ref": "RequestId"
        },
        {
          "name": "errorReason",
          "description": "Causes the request to fail with the given reason.",
          "$ref": "Network.ErrorReason"
        }
      ]
    },
    {
      "name": "fulfillRequest",
      "description": "Provides response to the request.",
      "parameters": [
        {
          "name": "requestId",
          "description": "An id the client received in requestPaused event.",
          "$ref": "RequestId"
        },
        {
          "name": "responseCode",
          "description": "An HTTP response code.",
          "type": "integer"
        },
        {
          "name": "responseHeaders",
          "description": "Response headers.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "HeaderEntry"
          }
        },
        {
          "name": "binaryResponseHeaders",
          "description": "Alternative way of specifying response headers as a \\0-separated\nseries of name: value pairs. Prefer the above method unless you\nneed to represent some non-UTF8 values that can't be transmitted\nover the protocol as text. (Encoded as a base64 string when passed over JSON)",
          "optional": true,
          "type": "string"
        },
        {
          "name": "body",
          "description": "A response body. If absent, original response body will be used if\nthe request is intercepted at the response stage and empty body\nwill be used if the request is intercepted at the request stage. (Encoded as a base64 string when passed over JSON)",
          "optional": true,
          "type": "string"
        },
        {
          "name": "responsePhrase",
          "description": "A textual representation of responseCode.\nIf absent, a standard phrase matching responseCode is used.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "continueRequest",
      "description": "Continues the request, optionally modifying some of its parameters.",
      "parameters": [
        {
          "name": "requestId",
          "description": "An id the client received in requestPaused event.",
          "$ref": "RequestId"
        },
        {
          "name": "url",
          "description": "If set, the request url will be modified in a way that's not observable by page.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "method",
          "description": "If set, the request method is overridden.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "postData",
          "description": "If set, overrides the post data in the request. (Encoded as a base64 string when passed over JSON)",
          "optional": true,
          "type": "string"
        },
        {
          "name": "headers",
          "description": "If set, overrides the request headers. Note that the overrides do not\nextend to subsequent redirect hops, if a redirect happens. Another override\nmay be applied to a different request produced by a redirect.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "HeaderEntry"
          }
        },
        {
          "name": "interceptResponse",
          "description": "If set, overrides response interception behavior for this request.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "continueWithAuth",
      "description": "Continues a request supplying authChallengeResponse following authRequired event.",
      "parameters": [
        {
          "name": "requestId",
          "description": "An id the client received in authRequired event.",
          "$ref": "RequestId"
        },
        {
          "name": "authChallengeResponse",
          "description": "Response to  with an authChallenge.",
          "$ref": "AuthChallengeResponse"
        }
      ]
    },
    {
      "name": "continueResponse",
      "description": "Continues loading of the paused response, optionally modifying the\nresponse headers. If either responseCode or headers are modified, all of them\nmust be present.",
      "experimental": true,
      "parameters": [
        {
          "name": "requestId",
          "description": "An id the client received in requestPaused event.",
          "$ref": "RequestId"
        },
        {
          "name": "responseCode",
          "description": "An HTTP response code. If absent, original response code will be used.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "responsePhrase",
          "description": "A textual representation of responseCode.\nIf absent, a standard phrase matching responseCode is used.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "responseHeaders",
          "description": "Response headers. If absent, original response headers will be used.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "HeaderEntry"
          }
        },
        {
          "name": "binaryResponseHeaders",
          "description": "Alternative way of specifying response headers as a \\0-separated\nseries of name: value pairs. Prefer the above method unless you\nneed to represent some non-UTF8 values that can't be transmitted\nover the protocol as text. (Encoded as a base64 string when passed over JSON)",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "getResponseBody",
      "description": "Causes the body of the response to be received from the server and\nreturned as a single string. May only be issued for a request that\nis paused in the Response stage and is mutually exclusive with\ntakeResponseBodyForInterceptionAsStream. Calling other methods that\naffect the request or disabling fetch domain before body is received\nresults in an undefined behavior.\nNote that the response body is not available for redirects. Requests\npaused in the _redirect received_ state may be differentiated by\n`responseCode` and presence of `location` response header, see\ncomments to `requestPaused` for details.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Identifier for the intercepted request to get body for.",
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
      "name": "takeResponseBodyAsStream",
      "description": "Returns a handle to the stream representing the response body.\nThe request must be paused in the HeadersReceived stage.\nNote that after this command the request can't be continued\nas is -- client either needs to cancel it or to provide the\nresponse body.\nThe stream only supports sequential read, IO.read will fail if the position\nis specified.\nThis method is mutually exclusive with getResponseBody.\nCalling other methods that affect the request or disabling fetch\ndomain before body is received results in an undefined behavior.",
      "parameters": [
        {
          "name": "requestId",
          "$ref": "RequestId"
        }
      ],
      "returns": [
        {
          "name": "stream",
          "$ref": "IO.StreamHandle"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "requestPaused",
      "description": "Issued when the domain is enabled and the request URL matches the\nspecified filter. The request is paused until the client responds\nwith one of continueRequest, failRequest or fulfillRequest.\nThe stage of the request can be determined by presence of responseErrorReason\nand responseStatusCode -- the request is at the response stage if either\nof these fields is present and in the request stage otherwise.\nRedirect responses and subsequent requests are reported similarly to regular\nresponses and requests. Redirect responses may be distinguished by the value\nof `responseStatusCode` (which is one of 301, 302, 303, 307, 308) along with\npresence of the `location` header. Requests resulting from a redirect will\nhave `redirectedRequestId` field set.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Each request the page makes will have a unique id.",
          "$ref": "RequestId"
        },
        {
          "name": "request",
          "description": "The details of the request.",
          "$ref": "Network.Request"
        },
        {
          "name": "frameId",
          "description": "The id of the frame that initiated the request.",
          "$ref": "Page.FrameId"
        },
        {
          "name": "resourceType",
          "description": "How the requested resource will be used.",
          "$ref": "Network.ResourceType"
        },
        {
          "name": "responseErrorReason",
          "description": "Response error if intercepted at response stage.",
          "optional": true,
          "$ref": "Network.ErrorReason"
        },
        {
          "name": "responseStatusCode",
          "description": "Response code if intercepted at response stage.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "responseStatusText",
          "description": "Response status text if intercepted at response stage.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "responseHeaders",
          "description": "Response headers if intercepted at the response stage.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "HeaderEntry"
          }
        },
        {
          "name": "networkId",
          "description": "If the intercepted request had a corresponding Network.requestWillBeSent event fired for it,\nthen this networkId will be the same as the requestId present in the requestWillBeSent event.",
          "optional": true,
          "$ref": "Network.RequestId"
        },
        {
          "name": "redirectedRequestId",
          "description": "If the request is due to a redirect response from the server, the id of the request that\nhas caused the redirect.",
          "experimental": true,
          "optional": true,
          "$ref": "RequestId"
        }
      ]
    },
    {
      "name": "authRequired",
      "description": "Issued when the domain is enabled with handleAuthRequests set to true.\nThe request is paused until client responds with continueWithAuth.",
      "parameters": [
        {
          "name": "requestId",
          "description": "Each request the page makes will have a unique id.",
          "$ref": "RequestId"
        },
        {
          "name": "request",
          "description": "The details of the request.",
          "$ref": "Network.Request"
        },
        {
          "name": "frameId",
          "description": "The id of the frame that initiated the request.",
          "$ref": "Page.FrameId"
        },
        {
          "name": "resourceType",
          "description": "How the requested resource will be used.",
          "$ref": "Network.ResourceType"
        },
        {
          "name": "authChallenge",
          "description": "Details of the Authorization Challenge encountered.\nIf this is set, client should respond with continueRequest that\ncontains AuthChallengeResponse.",
          "$ref": "AuthChallenge"
        }
      ]
    }
  ]
}