{
  "domainName": "PWA",
  "domainDescription": "This domain allows interacting with the browser to control PWAs.",
  "types": [
    {
      "id": "FileHandlerAccept",
      "description": "The following types are the replica of\nhttps://crsrc.org/c/chrome/browser/web_applications/proto/web_app_os_integration_state.proto;drc=9910d3be894c8f142c977ba1023f30a656bc13fc;l=67",
      "type": "object",
      "properties": [
        {
          "name": "mediaType",
          "description": "New name of the mimetype according to\nhttps://www.iana.org/assignments/media-types/media-types.xhtml",
          "type": "string"
        },
        {
          "name": "fileExtensions",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "id": "FileHandler",
      "type": "object",
      "properties": [
        {
          "name": "action",
          "type": "string"
        },
        {
          "name": "accepts",
          "type": "array",
          "items": {
            "$ref": "FileHandlerAccept"
          }
        },
        {
          "name": "displayName",
          "type": "string"
        }
      ]
    },
    {
      "id": "DisplayMode",
      "description": "If user prefers opening the app in browser or an app window.",
      "type": "string",
      "enum": [
        "standalone",
        "browser"
      ]
    }
  ],
  "commands": [
    {
      "name": "getOsAppState",
      "description": "Returns the following OS state for the given manifest id.",
      "parameters": [
        {
          "name": "manifestId",
          "description": "The id from the webapp's manifest file, commonly it's the url of the\nsite installing the webapp. See\nhttps://web.dev/learn/pwa/web-app-manifest.",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "badgeCount",
          "type": "integer"
        },
        {
          "name": "fileHandlers",
          "type": "array",
          "items": {
            "$ref": "FileHandler"
          }
        }
      ]
    },
    {
      "name": "install",
      "description": "Installs the given manifest identity, optionally using the given installUrlOrBundleUrl\n\nIWA-specific install description:\nmanifestId corresponds to isolated-app:// + web_package::SignedWebBundleId\n\nFile installation mode:\nThe installUrlOrBundleUrl can be either file:// or http(s):// pointing\nto a signed web bundle (.swbn). In this case SignedWebBundleId must correspond to\nThe .swbn file's signing key.\n\nDev proxy installation mode:\ninstallUrlOrBundleUrl must be http(s):// that serves dev mode IWA.\nweb_package::SignedWebBundleId must be of type dev proxy.\n\nThe advantage of dev proxy mode is that all changes to IWA\nautomatically will be reflected in the running app without\nreinstallation.\n\nTo generate bundle id for proxy mode:\n1. Generate 32 random bytes.\n2. Add a specific suffix at the end following the documentation\n   https://github.com/WICG/isolated-web-apps/blob/main/Scheme.md#suffix\n3. Encode the entire sequence using Base32 without padding.\n\nIf Chrome is not in IWA dev\nmode, the installation will fail, regardless of the state of the allowlist.",
      "parameters": [
        {
          "name": "manifestId",
          "type": "string"
        },
        {
          "name": "installUrlOrBundleUrl",
          "description": "The location of the app or bundle overriding the one derived from the\nmanifestId.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "uninstall",
      "description": "Uninstalls the given manifest_id and closes any opened app windows.",
      "parameters": [
        {
          "name": "manifestId",
          "type": "string"
        }
      ]
    },
    {
      "name": "launch",
      "description": "Launches the installed web app, or an url in the same web app instead of the\ndefault start url if it is provided. Returns a page Target.TargetID which\ncan be used to attach to via Target.attachToTarget or similar APIs.",
      "parameters": [
        {
          "name": "manifestId",
          "type": "string"
        },
        {
          "name": "url",
          "optional": true,
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "targetId",
          "description": "ID of the tab target created as a result.",
          "$ref": "Target.TargetID"
        }
      ]
    },
    {
      "name": "launchFilesInApp",
      "description": "Opens one or more local files from an installed web app identified by its\nmanifestId. The web app needs to have file handlers registered to process\nthe files. The API returns one or more page Target.TargetIDs which can be\nused to attach to via Target.attachToTarget or similar APIs.\nIf some files in the parameters cannot be handled by the web app, they will\nbe ignored. If none of the files can be handled, this API returns an error.\nIf no files are provided as the parameter, this API also returns an error.\n\nAccording to the definition of the file handlers in the manifest file, one\nTarget.TargetID may represent a page handling one or more files. The order\nof the returned Target.TargetIDs is not guaranteed.\n\nTODO(crbug.com/339454034): Check the existences of the input files.",
      "parameters": [
        {
          "name": "manifestId",
          "type": "string"
        },
        {
          "name": "files",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ],
      "returns": [
        {
          "name": "targetIds",
          "description": "IDs of the tab targets created as the result.",
          "type": "array",
          "items": {
            "$ref": "Target.TargetID"
          }
        }
      ]
    },
    {
      "name": "openCurrentPageInApp",
      "description": "Opens the current page in its web app identified by the manifest id, needs\nto be called on a page target. This function returns immediately without\nwaiting for the app to finish loading.",
      "parameters": [
        {
          "name": "manifestId",
          "type": "string"
        }
      ]
    },
    {
      "name": "changeAppUserSettings",
      "description": "Changes user settings of the web app identified by its manifestId. If the\napp was not installed, this command returns an error. Unset parameters will\nbe ignored; unrecognized values will cause an error.\n\nUnlike the ones defined in the manifest files of the web apps, these\nsettings are provided by the browser and controlled by the users, they\nimpact the way the browser handling the web apps.\n\nSee the comment of each parameter.",
      "parameters": [
        {
          "name": "manifestId",
          "type": "string"
        },
        {
          "name": "linkCapturing",
          "description": "If user allows the links clicked on by the user in the app's scope, or\nextended scope if the manifest has scope extensions and the flags\n`DesktopPWAsLinkCapturingWithScopeExtensions` and\n`WebAppEnableScopeExtensions` are enabled.\n\nNote, the API does not support resetting the linkCapturing to the\ninitial value, uninstalling and installing the web app again will reset\nit.\n\nTODO(crbug.com/339453269): Setting this value on ChromeOS is not\nsupported yet.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "displayMode",
          "optional": true,
          "$ref": "DisplayMode"
        }
      ]
    }
  ]
}