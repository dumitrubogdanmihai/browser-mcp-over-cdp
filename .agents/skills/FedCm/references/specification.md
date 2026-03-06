{
  "domainName": "FedCm",
  "domainDescription": "This domain allows interacting with the FedCM dialog.",
  "types": [
    {
      "id": "LoginState",
      "description": "Whether this is a sign-up or sign-in action for this account, i.e.\nwhether this account has ever been used to sign in to this RP before.",
      "type": "string",
      "enum": [
        "SignIn",
        "SignUp"
      ]
    },
    {
      "id": "DialogType",
      "description": "The types of FedCM dialogs.",
      "type": "string",
      "enum": [
        "AccountChooser",
        "AutoReauthn",
        "ConfirmIdpLogin",
        "Error"
      ]
    },
    {
      "id": "DialogButton",
      "description": "The buttons on the FedCM dialog.",
      "type": "string",
      "enum": [
        "ConfirmIdpLoginContinue",
        "ErrorGotIt",
        "ErrorMoreDetails"
      ]
    },
    {
      "id": "AccountUrlType",
      "description": "The URLs that each account has",
      "type": "string",
      "enum": [
        "TermsOfService",
        "PrivacyPolicy"
      ]
    },
    {
      "id": "Account",
      "description": "Corresponds to IdentityRequestAccount",
      "type": "object",
      "properties": [
        {
          "name": "accountId",
          "type": "string"
        },
        {
          "name": "email",
          "type": "string"
        },
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "givenName",
          "type": "string"
        },
        {
          "name": "pictureUrl",
          "type": "string"
        },
        {
          "name": "idpConfigUrl",
          "type": "string"
        },
        {
          "name": "idpLoginUrl",
          "type": "string"
        },
        {
          "name": "loginState",
          "$ref": "LoginState"
        },
        {
          "name": "termsOfServiceUrl",
          "description": "These two are only set if the loginState is signUp",
          "optional": true,
          "type": "string"
        },
        {
          "name": "privacyPolicyUrl",
          "optional": true,
          "type": "string"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "enable",
      "parameters": [
        {
          "name": "disableRejectionDelay",
          "description": "Allows callers to disable the promise rejection delay that would\nnormally happen, if this is unimportant to what's being tested.\n(step 4 of https://fedidcg.github.io/FedCM/#browser-api-rp-sign-in)",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "disable"
    },
    {
      "name": "selectAccount",
      "parameters": [
        {
          "name": "dialogId",
          "type": "string"
        },
        {
          "name": "accountIndex",
          "type": "integer"
        }
      ]
    },
    {
      "name": "clickDialogButton",
      "parameters": [
        {
          "name": "dialogId",
          "type": "string"
        },
        {
          "name": "dialogButton",
          "$ref": "DialogButton"
        }
      ]
    },
    {
      "name": "openUrl",
      "parameters": [
        {
          "name": "dialogId",
          "type": "string"
        },
        {
          "name": "accountIndex",
          "type": "integer"
        },
        {
          "name": "accountUrlType",
          "$ref": "AccountUrlType"
        }
      ]
    },
    {
      "name": "dismissDialog",
      "parameters": [
        {
          "name": "dialogId",
          "type": "string"
        },
        {
          "name": "triggerCooldown",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "resetCooldown",
      "description": "Resets the cooldown time, if any, to allow the next FedCM call to show\na dialog even if one was recently dismissed by the user."
    }
  ],
  "events": [
    {
      "name": "dialogShown",
      "parameters": [
        {
          "name": "dialogId",
          "type": "string"
        },
        {
          "name": "dialogType",
          "$ref": "DialogType"
        },
        {
          "name": "accounts",
          "type": "array",
          "items": {
            "$ref": "Account"
          }
        },
        {
          "name": "title",
          "description": "These exist primarily so that the caller can verify the\nRP context was used appropriately.",
          "type": "string"
        },
        {
          "name": "subtitle",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "dialogClosed",
      "description": "Triggered when a dialog is closed, either by user action, JS abort,\nor a command below.",
      "parameters": [
        {
          "name": "dialogId",
          "type": "string"
        }
      ]
    }
  ]
}