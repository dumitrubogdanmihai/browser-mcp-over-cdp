{
  "domainName": "Security",
  "types": [
    {
      "id": "CertificateId",
      "description": "An internal certificate ID value.",
      "type": "integer"
    },
    {
      "id": "MixedContentType",
      "description": "A description of mixed content (HTTP resources on HTTPS pages), as defined by\nhttps://www.w3.org/TR/mixed-content/#categories",
      "type": "string",
      "enum": [
        "blockable",
        "optionally-blockable",
        "none"
      ]
    },
    {
      "id": "SecurityState",
      "description": "The security level of a page or resource.",
      "type": "string",
      "enum": [
        "unknown",
        "neutral",
        "insecure",
        "secure",
        "info",
        "insecure-broken"
      ]
    },
    {
      "id": "CertificateSecurityState",
      "description": "Details about the security state of the page certificate.",
      "experimental": true,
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
          "name": "certificate",
          "description": "Page certificate.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "subjectName",
          "description": "Certificate subject name.",
          "type": "string"
        },
        {
          "name": "issuer",
          "description": "Name of the issuing CA.",
          "type": "string"
        },
        {
          "name": "validFrom",
          "description": "Certificate valid from date.",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "validTo",
          "description": "Certificate valid to (expiration) date",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "certificateNetworkError",
          "description": "The highest priority network error code, if the certificate has an error.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "certificateHasWeakSignature",
          "description": "True if the certificate uses a weak signature algorithm.",
          "type": "boolean"
        },
        {
          "name": "certificateHasSha1Signature",
          "description": "True if the certificate has a SHA1 signature in the chain.",
          "type": "boolean"
        },
        {
          "name": "modernSSL",
          "description": "True if modern SSL",
          "type": "boolean"
        },
        {
          "name": "obsoleteSslProtocol",
          "description": "True if the connection is using an obsolete SSL protocol.",
          "type": "boolean"
        },
        {
          "name": "obsoleteSslKeyExchange",
          "description": "True if the connection is using an obsolete SSL key exchange.",
          "type": "boolean"
        },
        {
          "name": "obsoleteSslCipher",
          "description": "True if the connection is using an obsolete SSL cipher.",
          "type": "boolean"
        },
        {
          "name": "obsoleteSslSignature",
          "description": "True if the connection is using an obsolete SSL signature.",
          "type": "boolean"
        }
      ]
    },
    {
      "id": "SafetyTipStatus",
      "experimental": true,
      "type": "string",
      "enum": [
        "badReputation",
        "lookalike"
      ]
    },
    {
      "id": "SafetyTipInfo",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "safetyTipStatus",
          "description": "Describes whether the page triggers any safety tips or reputation warnings. Default is unknown.",
          "$ref": "SafetyTipStatus"
        },
        {
          "name": "safeUrl",
          "description": "The URL the safety tip suggested (\"Did you mean?\"). Only filled in for lookalike matches.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "VisibleSecurityState",
      "description": "Security state information about the page.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "securityState",
          "description": "The security level of the page.",
          "$ref": "SecurityState"
        },
        {
          "name": "certificateSecurityState",
          "description": "Security state details about the page certificate.",
          "optional": true,
          "$ref": "CertificateSecurityState"
        },
        {
          "name": "safetyTipInfo",
          "description": "The type of Safety Tip triggered on the page. Note that this field will be set even if the Safety Tip UI was not actually shown.",
          "optional": true,
          "$ref": "SafetyTipInfo"
        },
        {
          "name": "securityStateIssueIds",
          "description": "Array of security state issues ids.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "id": "SecurityStateExplanation",
      "description": "An explanation of an factor contributing to the security state.",
      "type": "object",
      "properties": [
        {
          "name": "securityState",
          "description": "Security state representing the severity of the factor being explained.",
          "$ref": "SecurityState"
        },
        {
          "name": "title",
          "description": "Title describing the type of factor.",
          "type": "string"
        },
        {
          "name": "summary",
          "description": "Short phrase describing the type of factor.",
          "type": "string"
        },
        {
          "name": "description",
          "description": "Full text explanation of the factor.",
          "type": "string"
        },
        {
          "name": "mixedContentType",
          "description": "The type of mixed content described by the explanation.",
          "$ref": "MixedContentType"
        },
        {
          "name": "certificate",
          "description": "Page certificate.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "recommendations",
          "description": "Recommendations to fix any issues.",
          "optional": true,
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "id": "InsecureContentStatus",
      "description": "Information about insecure content on the page.",
      "deprecated": true,
      "type": "object",
      "properties": [
        {
          "name": "ranMixedContent",
          "description": "Always false.",
          "type": "boolean"
        },
        {
          "name": "displayedMixedContent",
          "description": "Always false.",
          "type": "boolean"
        },
        {
          "name": "containedMixedForm",
          "description": "Always false.",
          "type": "boolean"
        },
        {
          "name": "ranContentWithCertErrors",
          "description": "Always false.",
          "type": "boolean"
        },
        {
          "name": "displayedContentWithCertErrors",
          "description": "Always false.",
          "type": "boolean"
        },
        {
          "name": "ranInsecureContentStyle",
          "description": "Always set to unknown.",
          "$ref": "SecurityState"
        },
        {
          "name": "displayedInsecureContentStyle",
          "description": "Always set to unknown.",
          "$ref": "SecurityState"
        }
      ]
    },
    {
      "id": "CertificateErrorAction",
      "description": "The action to take when a certificate error occurs. continue will continue processing the\nrequest and cancel will cancel the request.",
      "type": "string",
      "enum": [
        "continue",
        "cancel"
      ]
    }
  ],
  "commands": [
    {
      "name": "disable",
      "description": "Disables tracking security state changes."
    },
    {
      "name": "enable",
      "description": "Enables tracking security state changes."
    },
    {
      "name": "setIgnoreCertificateErrors",
      "description": "Enable/disable whether all certificate errors should be ignored.",
      "parameters": [
        {
          "name": "ignore",
          "description": "If true, all certificate errors will be ignored.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "handleCertificateError",
      "description": "Handles a certificate error that fired a certificateError event.",
      "deprecated": true,
      "parameters": [
        {
          "name": "eventId",
          "description": "The ID of the event.",
          "type": "integer"
        },
        {
          "name": "action",
          "description": "The action to take on the certificate error.",
          "$ref": "CertificateErrorAction"
        }
      ]
    },
    {
      "name": "setOverrideCertificateErrors",
      "description": "Enable/disable overriding certificate errors. If enabled, all certificate error events need to\nbe handled by the DevTools client and should be answered with `handleCertificateError` commands.",
      "deprecated": true,
      "parameters": [
        {
          "name": "override",
          "description": "If true, certificate errors will be overridden.",
          "type": "boolean"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "certificateError",
      "description": "There is a certificate error. If overriding certificate errors is enabled, then it should be\nhandled with the `handleCertificateError` command. Note: this event does not fire if the\ncertificate error has been allowed internally. Only one client per target should override\ncertificate errors at the same time.",
      "deprecated": true,
      "parameters": [
        {
          "name": "eventId",
          "description": "The ID of the event.",
          "type": "integer"
        },
        {
          "name": "errorType",
          "description": "The type of the error.",
          "type": "string"
        },
        {
          "name": "requestURL",
          "description": "The url that was requested.",
          "type": "string"
        }
      ]
    },
    {
      "name": "visibleSecurityStateChanged",
      "description": "The security state of the page changed.",
      "experimental": true,
      "parameters": [
        {
          "name": "visibleSecurityState",
          "description": "Security state information about the page.",
          "$ref": "VisibleSecurityState"
        }
      ]
    },
    {
      "name": "securityStateChanged",
      "description": "The security state of the page changed. No longer being sent.",
      "deprecated": true,
      "parameters": [
        {
          "name": "securityState",
          "description": "Security state.",
          "$ref": "SecurityState"
        },
        {
          "name": "schemeIsCryptographic",
          "description": "True if the page was loaded over cryptographic transport such as HTTPS.",
          "deprecated": true,
          "type": "boolean"
        },
        {
          "name": "explanations",
          "description": "Previously a list of explanations for the security state. Now always\nempty.",
          "deprecated": true,
          "type": "array",
          "items": {
            "$ref": "SecurityStateExplanation"
          }
        },
        {
          "name": "insecureContentStatus",
          "description": "Information about insecure content on the page.",
          "deprecated": true,
          "$ref": "InsecureContentStatus"
        },
        {
          "name": "summary",
          "description": "Overrides user-visible description of the state. Always omitted.",
          "deprecated": true,
          "optional": true,
          "type": "string"
        }
      ]
    }
  ]
}