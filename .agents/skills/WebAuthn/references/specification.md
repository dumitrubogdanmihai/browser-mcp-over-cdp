{
  "domainName": "WebAuthn",
  "domainDescription": "This domain allows configuring virtual authenticators to test the WebAuthn\nAPI.",
  "types": [
    {
      "id": "AuthenticatorId",
      "type": "string"
    },
    {
      "id": "AuthenticatorProtocol",
      "type": "string",
      "enum": [
        "u2f",
        "ctap2"
      ]
    },
    {
      "id": "Ctap2Version",
      "type": "string",
      "enum": [
        "ctap2_0",
        "ctap2_1"
      ]
    },
    {
      "id": "AuthenticatorTransport",
      "type": "string",
      "enum": [
        "usb",
        "nfc",
        "ble",
        "cable",
        "internal"
      ]
    },
    {
      "id": "VirtualAuthenticatorOptions",
      "type": "object",
      "properties": [
        {
          "name": "protocol",
          "$ref": "AuthenticatorProtocol"
        },
        {
          "name": "ctap2Version",
          "description": "Defaults to ctap2_0. Ignored if |protocol| == u2f.",
          "optional": true,
          "$ref": "Ctap2Version"
        },
        {
          "name": "transport",
          "$ref": "AuthenticatorTransport"
        },
        {
          "name": "hasResidentKey",
          "description": "Defaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "hasUserVerification",
          "description": "Defaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "hasLargeBlob",
          "description": "If set to true, the authenticator will support the largeBlob extension.\nhttps://w3c.github.io/webauthn#largeBlob\nDefaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "hasCredBlob",
          "description": "If set to true, the authenticator will support the credBlob extension.\nhttps://fidoalliance.org/specs/fido-v2.1-rd-20201208/fido-client-to-authenticator-protocol-v2.1-rd-20201208.html#sctn-credBlob-extension\nDefaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "hasMinPinLength",
          "description": "If set to true, the authenticator will support the minPinLength extension.\nhttps://fidoalliance.org/specs/fido-v2.1-ps-20210615/fido-client-to-authenticator-protocol-v2.1-ps-20210615.html#sctn-minpinlength-extension\nDefaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "hasPrf",
          "description": "If set to true, the authenticator will support the prf extension.\nhttps://w3c.github.io/webauthn/#prf-extension\nDefaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "automaticPresenceSimulation",
          "description": "If set to true, tests of user presence will succeed immediately.\nOtherwise, they will not be resolved. Defaults to true.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "isUserVerified",
          "description": "Sets whether User Verification succeeds or fails for an authenticator.\nDefaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "defaultBackupEligibility",
          "description": "Credentials created by this authenticator will have the backup\neligibility (BE) flag set to this value. Defaults to false.\nhttps://w3c.github.io/webauthn/#sctn-credential-backup",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "defaultBackupState",
          "description": "Credentials created by this authenticator will have the backup state\n(BS) flag set to this value. Defaults to false.\nhttps://w3c.github.io/webauthn/#sctn-credential-backup",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "id": "Credential",
      "type": "object",
      "properties": [
        {
          "name": "credentialId",
          "type": "string"
        },
        {
          "name": "isResidentCredential",
          "type": "boolean"
        },
        {
          "name": "rpId",
          "description": "Relying Party ID the credential is scoped to. Must be set when adding a\ncredential.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "privateKey",
          "description": "The ECDSA P-256 private key in PKCS#8 format. (Encoded as a base64 string when passed over JSON)",
          "type": "string"
        },
        {
          "name": "userHandle",
          "description": "An opaque byte sequence with a maximum size of 64 bytes mapping the\ncredential to a specific user. (Encoded as a base64 string when passed over JSON)",
          "optional": true,
          "type": "string"
        },
        {
          "name": "signCount",
          "description": "Signature counter. This is incremented by one for each successful\nassertion.\nSee https://w3c.github.io/webauthn/#signature-counter",
          "type": "integer"
        },
        {
          "name": "largeBlob",
          "description": "The large blob associated with the credential.\nSee https://w3c.github.io/webauthn/#sctn-large-blob-extension (Encoded as a base64 string when passed over JSON)",
          "optional": true,
          "type": "string"
        },
        {
          "name": "backupEligibility",
          "description": "Assertions returned by this credential will have the backup eligibility\n(BE) flag set to this value. Defaults to the authenticator's\ndefaultBackupEligibility value.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "backupState",
          "description": "Assertions returned by this credential will have the backup state (BS)\nflag set to this value. Defaults to the authenticator's\ndefaultBackupState value.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "userName",
          "description": "The credential's user.name property. Equivalent to empty if not set.\nhttps://w3c.github.io/webauthn/#dom-publickeycredentialentity-name",
          "optional": true,
          "type": "string"
        },
        {
          "name": "userDisplayName",
          "description": "The credential's user.displayName property. Equivalent to empty if\nnot set.\nhttps://w3c.github.io/webauthn/#dom-publickeycredentialuserentity-displayname",
          "optional": true,
          "type": "string"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "enable",
      "description": "Enable the WebAuthn domain and start intercepting credential storage and\nretrieval with a virtual authenticator.",
      "parameters": [
        {
          "name": "enableUI",
          "description": "Whether to enable the WebAuthn user interface. Enabling the UI is\nrecommended for debugging and demo purposes, as it is closer to the real\nexperience. Disabling the UI is recommended for automated testing.\nSupported at the embedder's discretion if UI is available.\nDefaults to false.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "disable",
      "description": "Disable the WebAuthn domain."
    },
    {
      "name": "addVirtualAuthenticator",
      "description": "Creates and adds a virtual authenticator.",
      "parameters": [
        {
          "name": "options",
          "$ref": "VirtualAuthenticatorOptions"
        }
      ],
      "returns": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        }
      ]
    },
    {
      "name": "setResponseOverrideBits",
      "description": "Resets parameters isBogusSignature, isBadUV, isBadUP to false if they are not present.",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        },
        {
          "name": "isBogusSignature",
          "description": "If isBogusSignature is set, overrides the signature in the authenticator response to be zero.\nDefaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "isBadUV",
          "description": "If isBadUV is set, overrides the UV bit in the flags in the authenticator response to\nbe zero. Defaults to false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "isBadUP",
          "description": "If isBadUP is set, overrides the UP bit in the flags in the authenticator response to\nbe zero. Defaults to false.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "removeVirtualAuthenticator",
      "description": "Removes the given authenticator.",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        }
      ]
    },
    {
      "name": "addCredential",
      "description": "Adds the credential to the specified authenticator.",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        },
        {
          "name": "credential",
          "$ref": "Credential"
        }
      ]
    },
    {
      "name": "getCredential",
      "description": "Returns a single credential stored in the given virtual authenticator that\nmatches the credential ID.",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        },
        {
          "name": "credentialId",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "credential",
          "$ref": "Credential"
        }
      ]
    },
    {
      "name": "getCredentials",
      "description": "Returns all the credentials stored in the given virtual authenticator.",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        }
      ],
      "returns": [
        {
          "name": "credentials",
          "type": "array",
          "items": {
            "$ref": "Credential"
          }
        }
      ]
    },
    {
      "name": "removeCredential",
      "description": "Removes a credential from the authenticator.",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        },
        {
          "name": "credentialId",
          "type": "string"
        }
      ]
    },
    {
      "name": "clearCredentials",
      "description": "Clears all the credentials from the specified device.",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        }
      ]
    },
    {
      "name": "setUserVerified",
      "description": "Sets whether User Verification succeeds or fails for an authenticator.\nThe default is true.",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        },
        {
          "name": "isUserVerified",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setAutomaticPresenceSimulation",
      "description": "Sets whether tests of user presence will succeed immediately (if true) or fail to resolve (if false) for an authenticator.\nThe default is true.",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        },
        {
          "name": "enabled",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setCredentialProperties",
      "description": "Allows setting credential properties.\nhttps://w3c.github.io/webauthn/#sctn-automation-set-credential-properties",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        },
        {
          "name": "credentialId",
          "type": "string"
        },
        {
          "name": "backupEligibility",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "backupState",
          "optional": true,
          "type": "boolean"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "credentialAdded",
      "description": "Triggered when a credential is added to an authenticator.",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        },
        {
          "name": "credential",
          "$ref": "Credential"
        }
      ]
    },
    {
      "name": "credentialDeleted",
      "description": "Triggered when a credential is deleted, e.g. through\nPublicKeyCredential.signalUnknownCredential().",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        },
        {
          "name": "credentialId",
          "type": "string"
        }
      ]
    },
    {
      "name": "credentialUpdated",
      "description": "Triggered when a credential is updated, e.g. through\nPublicKeyCredential.signalCurrentUserDetails().",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        },
        {
          "name": "credential",
          "$ref": "Credential"
        }
      ]
    },
    {
      "name": "credentialAsserted",
      "description": "Triggered when a credential is used in a webauthn assertion.",
      "parameters": [
        {
          "name": "authenticatorId",
          "$ref": "AuthenticatorId"
        },
        {
          "name": "credential",
          "$ref": "Credential"
        }
      ]
    }
  ]
}