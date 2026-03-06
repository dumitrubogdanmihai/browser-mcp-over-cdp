{
  "domainName": "CSS",
  "domainDescription": "This domain exposes CSS read/write operations. All CSS objects (stylesheets, rules, and styles)\nhave an associated `id` used in subsequent operations on the related object. Each object type has\na specific `id` structure, and those are not interchangeable between objects of different kinds.\nCSS objects can be loaded using the `get*ForNode()` calls (which accept a DOM node id). A client\ncan also keep track of stylesheets via the `styleSheetAdded`/`styleSheetRemoved` events and\nsubsequently load the required stylesheet contents using the `getStyleSheet[Text]()` methods.",
  "types": [
    {
      "id": "StyleSheetOrigin",
      "description": "Stylesheet type: \"injected\" for stylesheets injected via extension, \"user-agent\" for user-agent\nstylesheets, \"inspector\" for stylesheets created by the inspector (i.e. those holding the \"via\ninspector\" rules), \"regular\" for regular stylesheets.",
      "type": "string",
      "enum": [
        "injected",
        "user-agent",
        "inspector",
        "regular"
      ]
    },
    {
      "id": "PseudoElementMatches",
      "description": "CSS rule collection for a single pseudo style.",
      "type": "object",
      "properties": [
        {
          "name": "pseudoType",
          "description": "Pseudo element type.",
          "$ref": "DOM.PseudoType"
        },
        {
          "name": "pseudoIdentifier",
          "description": "Pseudo element custom ident.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "matches",
          "description": "Matches of CSS rules applicable to the pseudo style.",
          "type": "array",
          "items": {
            "$ref": "RuleMatch"
          }
        }
      ]
    },
    {
      "id": "CSSAnimationStyle",
      "description": "CSS style coming from animations with the name of the animation.",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "The name of the animation.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "style",
          "description": "The style coming from the animation.",
          "$ref": "CSSStyle"
        }
      ]
    },
    {
      "id": "InheritedStyleEntry",
      "description": "Inherited CSS rule collection from ancestor node.",
      "type": "object",
      "properties": [
        {
          "name": "inlineStyle",
          "description": "The ancestor node's inline style, if any, in the style inheritance chain.",
          "optional": true,
          "$ref": "CSSStyle"
        },
        {
          "name": "matchedCSSRules",
          "description": "Matches of CSS rules matching the ancestor node in the style inheritance chain.",
          "type": "array",
          "items": {
            "$ref": "RuleMatch"
          }
        }
      ]
    },
    {
      "id": "InheritedAnimatedStyleEntry",
      "description": "Inherited CSS style collection for animated styles from ancestor node.",
      "type": "object",
      "properties": [
        {
          "name": "animationStyles",
          "description": "Styles coming from the animations of the ancestor, if any, in the style inheritance chain.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSAnimationStyle"
          }
        },
        {
          "name": "transitionsStyle",
          "description": "The style coming from the transitions of the ancestor, if any, in the style inheritance chain.",
          "optional": true,
          "$ref": "CSSStyle"
        }
      ]
    },
    {
      "id": "InheritedPseudoElementMatches",
      "description": "Inherited pseudo element matches from pseudos of an ancestor node.",
      "type": "object",
      "properties": [
        {
          "name": "pseudoElements",
          "description": "Matches of pseudo styles from the pseudos of an ancestor node.",
          "type": "array",
          "items": {
            "$ref": "PseudoElementMatches"
          }
        }
      ]
    },
    {
      "id": "RuleMatch",
      "description": "Match data for a CSS rule.",
      "type": "object",
      "properties": [
        {
          "name": "rule",
          "description": "CSS rule in the match.",
          "$ref": "CSSRule"
        },
        {
          "name": "matchingSelectors",
          "description": "Matching selector indices in the rule's selectorList selectors (0-based).",
          "type": "array",
          "items": {
            "type": "integer"
          }
        }
      ]
    },
    {
      "id": "Value",
      "description": "Data for a simple selector (these are delimited by commas in a selector list).",
      "type": "object",
      "properties": [
        {
          "name": "text",
          "description": "Value text.",
          "type": "string"
        },
        {
          "name": "range",
          "description": "Value range in the underlying resource (if available).",
          "optional": true,
          "$ref": "SourceRange"
        },
        {
          "name": "specificity",
          "description": "Specificity of the selector.",
          "experimental": true,
          "optional": true,
          "$ref": "Specificity"
        }
      ]
    },
    {
      "id": "Specificity",
      "description": "Specificity:\nhttps://drafts.csswg.org/selectors/#specificity-rules",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "a",
          "description": "The a component, which represents the number of ID selectors.",
          "type": "integer"
        },
        {
          "name": "b",
          "description": "The b component, which represents the number of class selectors, attributes selectors, and\npseudo-classes.",
          "type": "integer"
        },
        {
          "name": "c",
          "description": "The c component, which represents the number of type selectors and pseudo-elements.",
          "type": "integer"
        }
      ]
    },
    {
      "id": "SelectorList",
      "description": "Selector list data.",
      "type": "object",
      "properties": [
        {
          "name": "selectors",
          "description": "Selectors in the list.",
          "type": "array",
          "items": {
            "$ref": "Value"
          }
        },
        {
          "name": "text",
          "description": "Rule selector text.",
          "type": "string"
        }
      ]
    },
    {
      "id": "CSSStyleSheetHeader",
      "description": "CSS stylesheet metainformation.",
      "type": "object",
      "properties": [
        {
          "name": "styleSheetId",
          "description": "The stylesheet identifier.",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "frameId",
          "description": "Owner frame identifier.",
          "$ref": "Page.FrameId"
        },
        {
          "name": "sourceURL",
          "description": "Stylesheet resource URL. Empty if this is a constructed stylesheet created using\nnew CSSStyleSheet() (but non-empty if this is a constructed stylesheet imported\nas a CSS module script).",
          "type": "string"
        },
        {
          "name": "sourceMapURL",
          "description": "URL of source map associated with the stylesheet (if any).",
          "optional": true,
          "type": "string"
        },
        {
          "name": "origin",
          "description": "Stylesheet origin.",
          "$ref": "StyleSheetOrigin"
        },
        {
          "name": "title",
          "description": "Stylesheet title.",
          "type": "string"
        },
        {
          "name": "ownerNode",
          "description": "The backend id for the owner node of the stylesheet.",
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "disabled",
          "description": "Denotes whether the stylesheet is disabled.",
          "type": "boolean"
        },
        {
          "name": "hasSourceURL",
          "description": "Whether the sourceURL field value comes from the sourceURL comment.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "isInline",
          "description": "Whether this stylesheet is created for STYLE tag by parser. This flag is not set for\ndocument.written STYLE tags.",
          "type": "boolean"
        },
        {
          "name": "isMutable",
          "description": "Whether this stylesheet is mutable. Inline stylesheets become mutable\nafter they have been modified via CSSOM API.\n`<link>` element's stylesheets become mutable only if DevTools modifies them.\nConstructed stylesheets (new CSSStyleSheet()) are mutable immediately after creation.",
          "type": "boolean"
        },
        {
          "name": "isConstructed",
          "description": "True if this stylesheet is created through new CSSStyleSheet() or imported as a\nCSS module script.",
          "type": "boolean"
        },
        {
          "name": "startLine",
          "description": "Line offset of the stylesheet within the resource (zero based).",
          "type": "number"
        },
        {
          "name": "startColumn",
          "description": "Column offset of the stylesheet within the resource (zero based).",
          "type": "number"
        },
        {
          "name": "length",
          "description": "Size of the content (in characters).",
          "type": "number"
        },
        {
          "name": "endLine",
          "description": "Line offset of the end of the stylesheet within the resource (zero based).",
          "type": "number"
        },
        {
          "name": "endColumn",
          "description": "Column offset of the end of the stylesheet within the resource (zero based).",
          "type": "number"
        },
        {
          "name": "loadingFailed",
          "description": "If the style sheet was loaded from a network resource, this indicates when the resource failed to load",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "id": "CSSRule",
      "description": "CSS rule representation.",
      "type": "object",
      "properties": [
        {
          "name": "styleSheetId",
          "description": "The css style sheet identifier (absent for user agent stylesheet and user-specified\nstylesheet rules) this rule came from.",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "selectorList",
          "description": "Rule selector data.",
          "$ref": "SelectorList"
        },
        {
          "name": "nestingSelectors",
          "description": "Array of selectors from ancestor style rules, sorted by distance from the current rule.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "origin",
          "description": "Parent stylesheet's origin.",
          "$ref": "StyleSheetOrigin"
        },
        {
          "name": "style",
          "description": "Associated style declaration.",
          "$ref": "CSSStyle"
        },
        {
          "name": "originTreeScopeNodeId",
          "description": "The BackendNodeId of the DOM node that constitutes the origin tree scope of this rule.",
          "experimental": true,
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "media",
          "description": "Media list array (for rules involving media queries). The array enumerates media queries\nstarting with the innermost one, going outwards.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSMedia"
          }
        },
        {
          "name": "containerQueries",
          "description": "Container query list array (for rules involving container queries).\nThe array enumerates container queries starting with the innermost one, going outwards.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSContainerQuery"
          }
        },
        {
          "name": "supports",
          "description": "@supports CSS at-rule array.\nThe array enumerates @supports at-rules starting with the innermost one, going outwards.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSSupports"
          }
        },
        {
          "name": "layers",
          "description": "Cascade layer array. Contains the layer hierarchy that this rule belongs to starting\nwith the innermost layer and going outwards.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSLayer"
          }
        },
        {
          "name": "scopes",
          "description": "@scope CSS at-rule array.\nThe array enumerates @scope at-rules starting with the innermost one, going outwards.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSScope"
          }
        },
        {
          "name": "ruleTypes",
          "description": "The array keeps the types of ancestor CSSRules from the innermost going outwards.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSRuleType"
          }
        },
        {
          "name": "startingStyles",
          "description": "@starting-style CSS at-rule array.\nThe array enumerates @starting-style at-rules starting with the innermost one, going outwards.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSStartingStyle"
          }
        }
      ]
    },
    {
      "id": "CSSRuleType",
      "description": "Enum indicating the type of a CSS rule, used to represent the order of a style rule's ancestors.\nThis list only contains rule types that are collected during the ancestor rule collection.",
      "experimental": true,
      "type": "string",
      "enum": [
        "MediaRule",
        "SupportsRule",
        "ContainerRule",
        "LayerRule",
        "ScopeRule",
        "StyleRule",
        "StartingStyleRule"
      ]
    },
    {
      "id": "RuleUsage",
      "description": "CSS coverage information.",
      "type": "object",
      "properties": [
        {
          "name": "styleSheetId",
          "description": "The css style sheet identifier (absent for user agent stylesheet and user-specified\nstylesheet rules) this rule came from.",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "startOffset",
          "description": "Offset of the start of the rule (including selector) from the beginning of the stylesheet.",
          "type": "number"
        },
        {
          "name": "endOffset",
          "description": "Offset of the end of the rule body from the beginning of the stylesheet.",
          "type": "number"
        },
        {
          "name": "used",
          "description": "Indicates whether the rule was actually used by some element in the page.",
          "type": "boolean"
        }
      ]
    },
    {
      "id": "SourceRange",
      "description": "Text range within a resource. All numbers are zero-based.",
      "type": "object",
      "properties": [
        {
          "name": "startLine",
          "description": "Start line of range.",
          "type": "integer"
        },
        {
          "name": "startColumn",
          "description": "Start column of range (inclusive).",
          "type": "integer"
        },
        {
          "name": "endLine",
          "description": "End line of range",
          "type": "integer"
        },
        {
          "name": "endColumn",
          "description": "End column of range (exclusive).",
          "type": "integer"
        }
      ]
    },
    {
      "id": "ShorthandEntry",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "Shorthand name.",
          "type": "string"
        },
        {
          "name": "value",
          "description": "Shorthand value.",
          "type": "string"
        },
        {
          "name": "important",
          "description": "Whether the property has \"!important\" annotation (implies `false` if absent).",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "id": "CSSComputedStyleProperty",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "Computed style property name.",
          "type": "string"
        },
        {
          "name": "value",
          "description": "Computed style property value.",
          "type": "string"
        }
      ]
    },
    {
      "id": "ComputedStyleExtraFields",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "isAppearanceBase",
          "description": "Returns whether or not this node is being rendered with base appearance,\nwhich happens when it has its appearance property set to base/base-select\nor it is in the subtree of an element being rendered with base appearance.",
          "type": "boolean"
        }
      ]
    },
    {
      "id": "CSSStyle",
      "description": "CSS style representation.",
      "type": "object",
      "properties": [
        {
          "name": "styleSheetId",
          "description": "The css style sheet identifier (absent for user agent stylesheet and user-specified\nstylesheet rules) this rule came from.",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "cssProperties",
          "description": "CSS properties in the style.",
          "type": "array",
          "items": {
            "$ref": "CSSProperty"
          }
        },
        {
          "name": "shorthandEntries",
          "description": "Computed values for all shorthands found in the style.",
          "type": "array",
          "items": {
            "$ref": "ShorthandEntry"
          }
        },
        {
          "name": "cssText",
          "description": "Style declaration text (if available).",
          "optional": true,
          "type": "string"
        },
        {
          "name": "range",
          "description": "Style declaration range in the enclosing stylesheet (if available).",
          "optional": true,
          "$ref": "SourceRange"
        }
      ]
    },
    {
      "id": "CSSProperty",
      "description": "CSS property declaration data.",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "The property name.",
          "type": "string"
        },
        {
          "name": "value",
          "description": "The property value.",
          "type": "string"
        },
        {
          "name": "important",
          "description": "Whether the property has \"!important\" annotation (implies `false` if absent).",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "implicit",
          "description": "Whether the property is implicit (implies `false` if absent).",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "text",
          "description": "The full property text as specified in the style.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "parsedOk",
          "description": "Whether the property is understood by the browser (implies `true` if absent).",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "disabled",
          "description": "Whether the property is disabled by the user (present for source-based properties only).",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "range",
          "description": "The entire property range in the enclosing style declaration (if available).",
          "optional": true,
          "$ref": "SourceRange"
        },
        {
          "name": "longhandProperties",
          "description": "Parsed longhand components of this property if it is a shorthand.\nThis field will be empty if the given property is not a shorthand.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSProperty"
          }
        }
      ]
    },
    {
      "id": "CSSMedia",
      "description": "CSS media rule descriptor.",
      "type": "object",
      "properties": [
        {
          "name": "text",
          "description": "Media query text.",
          "type": "string"
        },
        {
          "name": "source",
          "description": "Source of the media query: \"mediaRule\" if specified by a @media rule, \"importRule\" if\nspecified by an @import rule, \"linkedSheet\" if specified by a \"media\" attribute in a linked\nstylesheet's LINK tag, \"inlineSheet\" if specified by a \"media\" attribute in an inline\nstylesheet's STYLE tag.",
          "type": "string",
          "enum": [
            "mediaRule",
            "importRule",
            "linkedSheet",
            "inlineSheet"
          ]
        },
        {
          "name": "sourceURL",
          "description": "URL of the document containing the media query description.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "range",
          "description": "The associated rule (@media or @import) header range in the enclosing stylesheet (if\navailable).",
          "optional": true,
          "$ref": "SourceRange"
        },
        {
          "name": "styleSheetId",
          "description": "Identifier of the stylesheet containing this object (if exists).",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "mediaList",
          "description": "Array of media queries.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "MediaQuery"
          }
        }
      ]
    },
    {
      "id": "MediaQuery",
      "description": "Media query descriptor.",
      "type": "object",
      "properties": [
        {
          "name": "expressions",
          "description": "Array of media query expressions.",
          "type": "array",
          "items": {
            "$ref": "MediaQueryExpression"
          }
        },
        {
          "name": "active",
          "description": "Whether the media query condition is satisfied.",
          "type": "boolean"
        }
      ]
    },
    {
      "id": "MediaQueryExpression",
      "description": "Media query expression descriptor.",
      "type": "object",
      "properties": [
        {
          "name": "value",
          "description": "Media query expression value.",
          "type": "number"
        },
        {
          "name": "unit",
          "description": "Media query expression units.",
          "type": "string"
        },
        {
          "name": "feature",
          "description": "Media query expression feature.",
          "type": "string"
        },
        {
          "name": "valueRange",
          "description": "The associated range of the value text in the enclosing stylesheet (if available).",
          "optional": true,
          "$ref": "SourceRange"
        },
        {
          "name": "computedLength",
          "description": "Computed length of media query expression (if applicable).",
          "optional": true,
          "type": "number"
        }
      ]
    },
    {
      "id": "CSSContainerQuery",
      "description": "CSS container query rule descriptor.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "text",
          "description": "Container query text.",
          "type": "string"
        },
        {
          "name": "range",
          "description": "The associated rule header range in the enclosing stylesheet (if\navailable).",
          "optional": true,
          "$ref": "SourceRange"
        },
        {
          "name": "styleSheetId",
          "description": "Identifier of the stylesheet containing this object (if exists).",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "name",
          "description": "Optional name for the container.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "physicalAxes",
          "description": "Optional physical axes queried for the container.",
          "optional": true,
          "$ref": "DOM.PhysicalAxes"
        },
        {
          "name": "logicalAxes",
          "description": "Optional logical axes queried for the container.",
          "optional": true,
          "$ref": "DOM.LogicalAxes"
        },
        {
          "name": "queriesScrollState",
          "description": "true if the query contains scroll-state() queries.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "queriesAnchored",
          "description": "true if the query contains anchored() queries.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "id": "CSSSupports",
      "description": "CSS Supports at-rule descriptor.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "text",
          "description": "Supports rule text.",
          "type": "string"
        },
        {
          "name": "active",
          "description": "Whether the supports condition is satisfied.",
          "type": "boolean"
        },
        {
          "name": "range",
          "description": "The associated rule header range in the enclosing stylesheet (if\navailable).",
          "optional": true,
          "$ref": "SourceRange"
        },
        {
          "name": "styleSheetId",
          "description": "Identifier of the stylesheet containing this object (if exists).",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        }
      ]
    },
    {
      "id": "CSSScope",
      "description": "CSS Scope at-rule descriptor.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "text",
          "description": "Scope rule text.",
          "type": "string"
        },
        {
          "name": "range",
          "description": "The associated rule header range in the enclosing stylesheet (if\navailable).",
          "optional": true,
          "$ref": "SourceRange"
        },
        {
          "name": "styleSheetId",
          "description": "Identifier of the stylesheet containing this object (if exists).",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        }
      ]
    },
    {
      "id": "CSSLayer",
      "description": "CSS Layer at-rule descriptor.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "text",
          "description": "Layer name.",
          "type": "string"
        },
        {
          "name": "range",
          "description": "The associated rule header range in the enclosing stylesheet (if\navailable).",
          "optional": true,
          "$ref": "SourceRange"
        },
        {
          "name": "styleSheetId",
          "description": "Identifier of the stylesheet containing this object (if exists).",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        }
      ]
    },
    {
      "id": "CSSStartingStyle",
      "description": "CSS Starting Style at-rule descriptor.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "range",
          "description": "The associated rule header range in the enclosing stylesheet (if\navailable).",
          "optional": true,
          "$ref": "SourceRange"
        },
        {
          "name": "styleSheetId",
          "description": "Identifier of the stylesheet containing this object (if exists).",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        }
      ]
    },
    {
      "id": "CSSLayerData",
      "description": "CSS Layer data.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "Layer name.",
          "type": "string"
        },
        {
          "name": "subLayers",
          "description": "Direct sub-layers",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSLayerData"
          }
        },
        {
          "name": "order",
          "description": "Layer order. The order determines the order of the layer in the cascade order.\nA higher number has higher priority in the cascade order.",
          "type": "number"
        }
      ]
    },
    {
      "id": "PlatformFontUsage",
      "description": "Information about amount of glyphs that were rendered with given font.",
      "type": "object",
      "properties": [
        {
          "name": "familyName",
          "description": "Font's family name reported by platform.",
          "type": "string"
        },
        {
          "name": "postScriptName",
          "description": "Font's PostScript name reported by platform.",
          "type": "string"
        },
        {
          "name": "isCustomFont",
          "description": "Indicates if the font was downloaded or resolved locally.",
          "type": "boolean"
        },
        {
          "name": "glyphCount",
          "description": "Amount of glyphs that were rendered with this font.",
          "type": "number"
        }
      ]
    },
    {
      "id": "FontVariationAxis",
      "description": "Information about font variation axes for variable fonts",
      "type": "object",
      "properties": [
        {
          "name": "tag",
          "description": "The font-variation-setting tag (a.k.a. \"axis tag\").",
          "type": "string"
        },
        {
          "name": "name",
          "description": "Human-readable variation name in the default language (normally, \"en\").",
          "type": "string"
        },
        {
          "name": "minValue",
          "description": "The minimum value (inclusive) the font supports for this tag.",
          "type": "number"
        },
        {
          "name": "maxValue",
          "description": "The maximum value (inclusive) the font supports for this tag.",
          "type": "number"
        },
        {
          "name": "defaultValue",
          "description": "The default value.",
          "type": "number"
        }
      ]
    },
    {
      "id": "FontFace",
      "description": "Properties of a web font: https://www.w3.org/TR/2008/REC-CSS2-20080411/fonts.html#font-descriptions\nand additional information such as platformFontFamily and fontVariationAxes.",
      "type": "object",
      "properties": [
        {
          "name": "fontFamily",
          "description": "The font-family.",
          "type": "string"
        },
        {
          "name": "fontStyle",
          "description": "The font-style.",
          "type": "string"
        },
        {
          "name": "fontVariant",
          "description": "The font-variant.",
          "type": "string"
        },
        {
          "name": "fontWeight",
          "description": "The font-weight.",
          "type": "string"
        },
        {
          "name": "fontStretch",
          "description": "The font-stretch.",
          "type": "string"
        },
        {
          "name": "fontDisplay",
          "description": "The font-display.",
          "type": "string"
        },
        {
          "name": "unicodeRange",
          "description": "The unicode-range.",
          "type": "string"
        },
        {
          "name": "src",
          "description": "The src.",
          "type": "string"
        },
        {
          "name": "platformFontFamily",
          "description": "The resolved platform font family",
          "type": "string"
        },
        {
          "name": "fontVariationAxes",
          "description": "Available variation settings (a.k.a. \"axes\").",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "FontVariationAxis"
          }
        }
      ]
    },
    {
      "id": "CSSTryRule",
      "description": "CSS try rule representation.",
      "type": "object",
      "properties": [
        {
          "name": "styleSheetId",
          "description": "The css style sheet identifier (absent for user agent stylesheet and user-specified\nstylesheet rules) this rule came from.",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "origin",
          "description": "Parent stylesheet's origin.",
          "$ref": "StyleSheetOrigin"
        },
        {
          "name": "style",
          "description": "Associated style declaration.",
          "$ref": "CSSStyle"
        }
      ]
    },
    {
      "id": "CSSPositionTryRule",
      "description": "CSS @position-try rule representation.",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "The prelude dashed-ident name",
          "$ref": "Value"
        },
        {
          "name": "styleSheetId",
          "description": "The css style sheet identifier (absent for user agent stylesheet and user-specified\nstylesheet rules) this rule came from.",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "origin",
          "description": "Parent stylesheet's origin.",
          "$ref": "StyleSheetOrigin"
        },
        {
          "name": "style",
          "description": "Associated style declaration.",
          "$ref": "CSSStyle"
        },
        {
          "name": "active",
          "type": "boolean"
        }
      ]
    },
    {
      "id": "CSSKeyframesRule",
      "description": "CSS keyframes rule representation.",
      "type": "object",
      "properties": [
        {
          "name": "animationName",
          "description": "Animation name.",
          "$ref": "Value"
        },
        {
          "name": "keyframes",
          "description": "List of keyframes.",
          "type": "array",
          "items": {
            "$ref": "CSSKeyframeRule"
          }
        }
      ]
    },
    {
      "id": "CSSPropertyRegistration",
      "description": "Representation of a custom property registration through CSS.registerProperty",
      "type": "object",
      "properties": [
        {
          "name": "propertyName",
          "type": "string"
        },
        {
          "name": "initialValue",
          "optional": true,
          "$ref": "Value"
        },
        {
          "name": "inherits",
          "type": "boolean"
        },
        {
          "name": "syntax",
          "type": "string"
        }
      ]
    },
    {
      "id": "CSSAtRule",
      "description": "CSS generic @rule representation.",
      "type": "object",
      "properties": [
        {
          "name": "type",
          "description": "Type of at-rule.",
          "type": "string",
          "enum": [
            "font-face",
            "font-feature-values",
            "font-palette-values"
          ]
        },
        {
          "name": "subsection",
          "description": "Subsection of font-feature-values, if this is a subsection.",
          "optional": true,
          "type": "string",
          "enum": [
            "swash",
            "annotation",
            "ornaments",
            "stylistic",
            "styleset",
            "character-variant"
          ]
        },
        {
          "name": "name",
          "description": "LINT.ThenChange(//third_party/blink/renderer/core/inspector/inspector_style_sheet.cc:FontVariantAlternatesFeatureType,//third_party/blink/renderer/core/inspector/inspector_css_agent.cc:FontVariantAlternatesFeatureType)\nAssociated name, if applicable.",
          "optional": true,
          "$ref": "Value"
        },
        {
          "name": "styleSheetId",
          "description": "The css style sheet identifier (absent for user agent stylesheet and user-specified\nstylesheet rules) this rule came from.",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "origin",
          "description": "Parent stylesheet's origin.",
          "$ref": "StyleSheetOrigin"
        },
        {
          "name": "style",
          "description": "Associated style declaration.",
          "$ref": "CSSStyle"
        }
      ]
    },
    {
      "id": "CSSPropertyRule",
      "description": "CSS property at-rule representation.",
      "type": "object",
      "properties": [
        {
          "name": "styleSheetId",
          "description": "The css style sheet identifier (absent for user agent stylesheet and user-specified\nstylesheet rules) this rule came from.",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "origin",
          "description": "Parent stylesheet's origin.",
          "$ref": "StyleSheetOrigin"
        },
        {
          "name": "propertyName",
          "description": "Associated property name.",
          "$ref": "Value"
        },
        {
          "name": "style",
          "description": "Associated style declaration.",
          "$ref": "CSSStyle"
        }
      ]
    },
    {
      "id": "CSSFunctionParameter",
      "description": "CSS function argument representation.",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "The parameter name.",
          "type": "string"
        },
        {
          "name": "type",
          "description": "The parameter type.",
          "type": "string"
        }
      ]
    },
    {
      "id": "CSSFunctionConditionNode",
      "description": "CSS function conditional block representation.",
      "type": "object",
      "properties": [
        {
          "name": "media",
          "description": "Media query for this conditional block. Only one type of condition should be set.",
          "optional": true,
          "$ref": "CSSMedia"
        },
        {
          "name": "containerQueries",
          "description": "Container query for this conditional block. Only one type of condition should be set.",
          "optional": true,
          "$ref": "CSSContainerQuery"
        },
        {
          "name": "supports",
          "description": "@supports CSS at-rule condition. Only one type of condition should be set.",
          "optional": true,
          "$ref": "CSSSupports"
        },
        {
          "name": "children",
          "description": "Block body.",
          "type": "array",
          "items": {
            "$ref": "CSSFunctionNode"
          }
        },
        {
          "name": "conditionText",
          "description": "The condition text.",
          "type": "string"
        }
      ]
    },
    {
      "id": "CSSFunctionNode",
      "description": "Section of the body of a CSS function rule.",
      "type": "object",
      "properties": [
        {
          "name": "condition",
          "description": "A conditional block. If set, style should not be set.",
          "optional": true,
          "$ref": "CSSFunctionConditionNode"
        },
        {
          "name": "style",
          "description": "Values set by this node. If set, condition should not be set.",
          "optional": true,
          "$ref": "CSSStyle"
        }
      ]
    },
    {
      "id": "CSSFunctionRule",
      "description": "CSS function at-rule representation.",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "Name of the function.",
          "$ref": "Value"
        },
        {
          "name": "styleSheetId",
          "description": "The css style sheet identifier (absent for user agent stylesheet and user-specified\nstylesheet rules) this rule came from.",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "origin",
          "description": "Parent stylesheet's origin.",
          "$ref": "StyleSheetOrigin"
        },
        {
          "name": "parameters",
          "description": "List of parameters.",
          "type": "array",
          "items": {
            "$ref": "CSSFunctionParameter"
          }
        },
        {
          "name": "children",
          "description": "Function body.",
          "type": "array",
          "items": {
            "$ref": "CSSFunctionNode"
          }
        }
      ]
    },
    {
      "id": "CSSKeyframeRule",
      "description": "CSS keyframe rule representation.",
      "type": "object",
      "properties": [
        {
          "name": "styleSheetId",
          "description": "The css style sheet identifier (absent for user agent stylesheet and user-specified\nstylesheet rules) this rule came from.",
          "optional": true,
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "origin",
          "description": "Parent stylesheet's origin.",
          "$ref": "StyleSheetOrigin"
        },
        {
          "name": "keyText",
          "description": "Associated key text.",
          "$ref": "Value"
        },
        {
          "name": "style",
          "description": "Associated style declaration.",
          "$ref": "CSSStyle"
        }
      ]
    },
    {
      "id": "StyleDeclarationEdit",
      "description": "A descriptor of operation to mutate style declaration text.",
      "type": "object",
      "properties": [
        {
          "name": "styleSheetId",
          "description": "The css style sheet identifier.",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "range",
          "description": "The range of the style text in the enclosing stylesheet.",
          "$ref": "SourceRange"
        },
        {
          "name": "text",
          "description": "New style text.",
          "type": "string"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "addRule",
      "description": "Inserts a new rule with the given `ruleText` in a stylesheet with given `styleSheetId`, at the\nposition specified by `location`.",
      "parameters": [
        {
          "name": "styleSheetId",
          "description": "The css style sheet identifier where a new rule should be inserted.",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "ruleText",
          "description": "The text of a new rule.",
          "type": "string"
        },
        {
          "name": "location",
          "description": "Text position of a new rule in the target style sheet.",
          "$ref": "SourceRange"
        },
        {
          "name": "nodeForPropertySyntaxValidation",
          "description": "NodeId for the DOM node in whose context custom property declarations for registered properties should be\nvalidated. If omitted, declarations in the new rule text can only be validated statically, which may produce\nincorrect results if the declaration contains a var() for example.",
          "experimental": true,
          "optional": true,
          "$ref": "DOM.NodeId"
        }
      ],
      "returns": [
        {
          "name": "rule",
          "description": "The newly created rule.",
          "$ref": "CSSRule"
        }
      ]
    },
    {
      "name": "collectClassNames",
      "description": "Returns all class names from specified stylesheet.",
      "parameters": [
        {
          "name": "styleSheetId",
          "$ref": "DOM.StyleSheetId"
        }
      ],
      "returns": [
        {
          "name": "classNames",
          "description": "Class name list.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "name": "createStyleSheet",
      "description": "Creates a new special \"via-inspector\" stylesheet in the frame with given `frameId`.",
      "parameters": [
        {
          "name": "frameId",
          "description": "Identifier of the frame where \"via-inspector\" stylesheet should be created.",
          "$ref": "Page.FrameId"
        },
        {
          "name": "force",
          "description": "If true, creates a new stylesheet for every call. If false,\nreturns a stylesheet previously created by a call with force=false\nfor the frame's document if it exists or creates a new stylesheet\n(default: false).",
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "styleSheetId",
          "description": "Identifier of the created \"via-inspector\" stylesheet.",
          "$ref": "DOM.StyleSheetId"
        }
      ]
    },
    {
      "name": "disable",
      "description": "Disables the CSS agent for the given page."
    },
    {
      "name": "enable",
      "description": "Enables the CSS agent for the given page. Clients should not assume that the CSS agent has been\nenabled until the result of this command is received."
    },
    {
      "name": "forcePseudoState",
      "description": "Ensures that the given node will have specified pseudo-classes whenever its style is computed by\nthe browser.",
      "parameters": [
        {
          "name": "nodeId",
          "description": "The element id for which to force the pseudo state.",
          "$ref": "DOM.NodeId"
        },
        {
          "name": "forcedPseudoClasses",
          "description": "Element pseudo classes to force when computing the element's style.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "name": "forceStartingStyle",
      "description": "Ensures that the given node is in its starting-style state.",
      "parameters": [
        {
          "name": "nodeId",
          "description": "The element id for which to force the starting-style state.",
          "$ref": "DOM.NodeId"
        },
        {
          "name": "forced",
          "description": "Boolean indicating if this is on or off.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "getBackgroundColors",
      "parameters": [
        {
          "name": "nodeId",
          "description": "Id of the node to get background colors for.",
          "$ref": "DOM.NodeId"
        }
      ],
      "returns": [
        {
          "name": "backgroundColors",
          "description": "The range of background colors behind this element, if it contains any visible text. If no\nvisible text is present, this will be undefined. In the case of a flat background color,\nthis will consist of simply that color. In the case of a gradient, this will consist of each\nof the color stops. For anything more complicated, this will be an empty array. Images will\nbe ignored (as if the image had failed to load).",
          "optional": true,
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "computedFontSize",
          "description": "The computed font size for this node, as a CSS computed value string (e.g. '12px').",
          "optional": true,
          "type": "string"
        },
        {
          "name": "computedFontWeight",
          "description": "The computed font weight for this node, as a CSS computed value string (e.g. 'normal' or\n'100').",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "getComputedStyleForNode",
      "description": "Returns the computed style for a DOM node identified by `nodeId`.",
      "parameters": [
        {
          "name": "nodeId",
          "$ref": "DOM.NodeId"
        }
      ],
      "returns": [
        {
          "name": "computedStyle",
          "description": "Computed style for the specified DOM node.",
          "type": "array",
          "items": {
            "$ref": "CSSComputedStyleProperty"
          }
        },
        {
          "name": "extraFields",
          "description": "A list of non-standard \"extra fields\" which blink stores alongside each\ncomputed style.",
          "experimental": true,
          "$ref": "ComputedStyleExtraFields"
        }
      ]
    },
    {
      "name": "resolveValues",
      "description": "Resolve the specified values in the context of the provided element.\nFor example, a value of '1em' is evaluated according to the computed\n'font-size' of the element and a value 'calc(1px + 2px)' will be\nresolved to '3px'.\nIf the `propertyName` was specified the `values` are resolved as if\nthey were property's declaration. If a value cannot be parsed according\nto the provided property syntax, the value is parsed using combined\nsyntax as if null `propertyName` was provided. If the value cannot be\nresolved even then, return the provided value without any changes.\nNote: this function currently does not resolve CSS random() function,\nit returns unmodified random() function parts.`",
      "experimental": true,
      "parameters": [
        {
          "name": "values",
          "description": "Cascade-dependent keywords (revert/revert-layer) do not work.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "nodeId",
          "description": "Id of the node in whose context the expression is evaluated",
          "$ref": "DOM.NodeId"
        },
        {
          "name": "propertyName",
          "description": "Only longhands and custom property names are accepted.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "pseudoType",
          "description": "Pseudo element type, only works for pseudo elements that generate\nelements in the tree, such as ::before and ::after.",
          "optional": true,
          "$ref": "DOM.PseudoType"
        },
        {
          "name": "pseudoIdentifier",
          "description": "Pseudo element custom ident.",
          "optional": true,
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "results",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "name": "getLonghandProperties",
      "experimental": true,
      "parameters": [
        {
          "name": "shorthandName",
          "type": "string"
        },
        {
          "name": "value",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "longhandProperties",
          "type": "array",
          "items": {
            "$ref": "CSSProperty"
          }
        }
      ]
    },
    {
      "name": "getInlineStylesForNode",
      "description": "Returns the styles defined inline (explicitly in the \"style\" attribute and implicitly, using DOM\nattributes) for a DOM node identified by `nodeId`.",
      "parameters": [
        {
          "name": "nodeId",
          "$ref": "DOM.NodeId"
        }
      ],
      "returns": [
        {
          "name": "inlineStyle",
          "description": "Inline style for the specified DOM node.",
          "optional": true,
          "$ref": "CSSStyle"
        },
        {
          "name": "attributesStyle",
          "description": "Attribute-defined element style (e.g. resulting from \"width=20 height=100%\").",
          "optional": true,
          "$ref": "CSSStyle"
        }
      ]
    },
    {
      "name": "getAnimatedStylesForNode",
      "description": "Returns the styles coming from animations & transitions\nincluding the animation & transition styles coming from inheritance chain.",
      "experimental": true,
      "parameters": [
        {
          "name": "nodeId",
          "$ref": "DOM.NodeId"
        }
      ],
      "returns": [
        {
          "name": "animationStyles",
          "description": "Styles coming from animations.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSAnimationStyle"
          }
        },
        {
          "name": "transitionsStyle",
          "description": "Style coming from transitions.",
          "optional": true,
          "$ref": "CSSStyle"
        },
        {
          "name": "inherited",
          "description": "Inherited style entries for animationsStyle and transitionsStyle from\nthe inheritance chain of the element.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "InheritedAnimatedStyleEntry"
          }
        }
      ]
    },
    {
      "name": "getMatchedStylesForNode",
      "description": "Returns requested styles for a DOM node identified by `nodeId`.",
      "parameters": [
        {
          "name": "nodeId",
          "$ref": "DOM.NodeId"
        }
      ],
      "returns": [
        {
          "name": "inlineStyle",
          "description": "Inline style for the specified DOM node.",
          "optional": true,
          "$ref": "CSSStyle"
        },
        {
          "name": "attributesStyle",
          "description": "Attribute-defined element style (e.g. resulting from \"width=20 height=100%\").",
          "optional": true,
          "$ref": "CSSStyle"
        },
        {
          "name": "matchedCSSRules",
          "description": "CSS rules matching this node, from all applicable stylesheets.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "RuleMatch"
          }
        },
        {
          "name": "pseudoElements",
          "description": "Pseudo style matches for this node.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "PseudoElementMatches"
          }
        },
        {
          "name": "inherited",
          "description": "A chain of inherited styles (from the immediate node parent up to the DOM tree root).",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "InheritedStyleEntry"
          }
        },
        {
          "name": "inheritedPseudoElements",
          "description": "A chain of inherited pseudo element styles (from the immediate node parent up to the DOM tree root).",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "InheritedPseudoElementMatches"
          }
        },
        {
          "name": "cssKeyframesRules",
          "description": "A list of CSS keyframed animations matching this node.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSKeyframesRule"
          }
        },
        {
          "name": "cssPositionTryRules",
          "description": "A list of CSS @position-try rules matching this node, based on the position-try-fallbacks property.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSPositionTryRule"
          }
        },
        {
          "name": "activePositionFallbackIndex",
          "description": "Index of the active fallback in the applied position-try-fallback property,\nwill not be set if there is no active position-try fallback.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "cssPropertyRules",
          "description": "A list of CSS at-property rules matching this node.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSPropertyRule"
          }
        },
        {
          "name": "cssPropertyRegistrations",
          "description": "A list of CSS property registrations matching this node.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSPropertyRegistration"
          }
        },
        {
          "name": "cssAtRules",
          "description": "A list of simple @rules matching this node or its pseudo-elements.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSAtRule"
          }
        },
        {
          "name": "parentLayoutNodeId",
          "description": "Id of the first parent element that does not have display: contents.",
          "experimental": true,
          "optional": true,
          "$ref": "DOM.NodeId"
        },
        {
          "name": "cssFunctionRules",
          "description": "A list of CSS at-function rules referenced by styles of this node.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CSSFunctionRule"
          }
        }
      ]
    },
    {
      "name": "getEnvironmentVariables",
      "description": "Returns the values of the default UA-defined environment variables used in env()",
      "experimental": true,
      "returns": [
        {
          "name": "environmentVariables",
          "type": "object"
        }
      ]
    },
    {
      "name": "getMediaQueries",
      "description": "Returns all media queries parsed by the rendering engine.",
      "returns": [
        {
          "name": "medias",
          "type": "array",
          "items": {
            "$ref": "CSSMedia"
          }
        }
      ]
    },
    {
      "name": "getPlatformFontsForNode",
      "description": "Requests information about platform fonts which we used to render child TextNodes in the given\nnode.",
      "parameters": [
        {
          "name": "nodeId",
          "$ref": "DOM.NodeId"
        }
      ],
      "returns": [
        {
          "name": "fonts",
          "description": "Usage statistics for every employed platform font.",
          "type": "array",
          "items": {
            "$ref": "PlatformFontUsage"
          }
        }
      ]
    },
    {
      "name": "getStyleSheetText",
      "description": "Returns the current textual content for a stylesheet.",
      "parameters": [
        {
          "name": "styleSheetId",
          "$ref": "DOM.StyleSheetId"
        }
      ],
      "returns": [
        {
          "name": "text",
          "description": "The stylesheet text.",
          "type": "string"
        }
      ]
    },
    {
      "name": "getLayersForNode",
      "description": "Returns all layers parsed by the rendering engine for the tree scope of a node.\nGiven a DOM element identified by nodeId, getLayersForNode returns the root\nlayer for the nearest ancestor document or shadow root. The layer root contains\nthe full layer tree for the tree scope and their ordering.",
      "experimental": true,
      "parameters": [
        {
          "name": "nodeId",
          "$ref": "DOM.NodeId"
        }
      ],
      "returns": [
        {
          "name": "rootLayer",
          "$ref": "CSSLayerData"
        }
      ]
    },
    {
      "name": "getLocationForSelector",
      "description": "Given a CSS selector text and a style sheet ID, getLocationForSelector\nreturns an array of locations of the CSS selector in the style sheet.",
      "experimental": true,
      "parameters": [
        {
          "name": "styleSheetId",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "selectorText",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "ranges",
          "type": "array",
          "items": {
            "$ref": "SourceRange"
          }
        }
      ]
    },
    {
      "name": "trackComputedStyleUpdatesForNode",
      "description": "Starts tracking the given node for the computed style updates\nand whenever the computed style is updated for node, it queues\na `computedStyleUpdated` event with throttling.\nThere can only be 1 node tracked for computed style updates\nso passing a new node id removes tracking from the previous node.\nPass `undefined` to disable tracking.",
      "experimental": true,
      "parameters": [
        {
          "name": "nodeId",
          "optional": true,
          "$ref": "DOM.NodeId"
        }
      ]
    },
    {
      "name": "trackComputedStyleUpdates",
      "description": "Starts tracking the given computed styles for updates. The specified array of properties\nreplaces the one previously specified. Pass empty array to disable tracking.\nUse takeComputedStyleUpdates to retrieve the list of nodes that had properties modified.\nThe changes to computed style properties are only tracked for nodes pushed to the front-end\nby the DOM agent. If no changes to the tracked properties occur after the node has been pushed\nto the front-end, no updates will be issued for the node.",
      "experimental": true,
      "parameters": [
        {
          "name": "propertiesToTrack",
          "type": "array",
          "items": {
            "$ref": "CSSComputedStyleProperty"
          }
        }
      ]
    },
    {
      "name": "takeComputedStyleUpdates",
      "description": "Polls the next batch of computed style updates.",
      "experimental": true,
      "returns": [
        {
          "name": "nodeIds",
          "description": "The list of node Ids that have their tracked computed styles updated.",
          "type": "array",
          "items": {
            "$ref": "DOM.NodeId"
          }
        }
      ]
    },
    {
      "name": "setEffectivePropertyValueForNode",
      "description": "Find a rule with the given active property for the given node and set the new value for this\nproperty",
      "parameters": [
        {
          "name": "nodeId",
          "description": "The element id for which to set property.",
          "$ref": "DOM.NodeId"
        },
        {
          "name": "propertyName",
          "type": "string"
        },
        {
          "name": "value",
          "type": "string"
        }
      ]
    },
    {
      "name": "setPropertyRulePropertyName",
      "description": "Modifies the property rule property name.",
      "parameters": [
        {
          "name": "styleSheetId",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "range",
          "$ref": "SourceRange"
        },
        {
          "name": "propertyName",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "propertyName",
          "description": "The resulting key text after modification.",
          "$ref": "Value"
        }
      ]
    },
    {
      "name": "setKeyframeKey",
      "description": "Modifies the keyframe rule key text.",
      "parameters": [
        {
          "name": "styleSheetId",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "range",
          "$ref": "SourceRange"
        },
        {
          "name": "keyText",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "keyText",
          "description": "The resulting key text after modification.",
          "$ref": "Value"
        }
      ]
    },
    {
      "name": "setMediaText",
      "description": "Modifies the rule selector.",
      "parameters": [
        {
          "name": "styleSheetId",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "range",
          "$ref": "SourceRange"
        },
        {
          "name": "text",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "media",
          "description": "The resulting CSS media rule after modification.",
          "$ref": "CSSMedia"
        }
      ]
    },
    {
      "name": "setContainerQueryText",
      "description": "Modifies the expression of a container query.",
      "experimental": true,
      "parameters": [
        {
          "name": "styleSheetId",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "range",
          "$ref": "SourceRange"
        },
        {
          "name": "text",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "containerQuery",
          "description": "The resulting CSS container query rule after modification.",
          "$ref": "CSSContainerQuery"
        }
      ]
    },
    {
      "name": "setSupportsText",
      "description": "Modifies the expression of a supports at-rule.",
      "experimental": true,
      "parameters": [
        {
          "name": "styleSheetId",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "range",
          "$ref": "SourceRange"
        },
        {
          "name": "text",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "supports",
          "description": "The resulting CSS Supports rule after modification.",
          "$ref": "CSSSupports"
        }
      ]
    },
    {
      "name": "setScopeText",
      "description": "Modifies the expression of a scope at-rule.",
      "experimental": true,
      "parameters": [
        {
          "name": "styleSheetId",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "range",
          "$ref": "SourceRange"
        },
        {
          "name": "text",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "scope",
          "description": "The resulting CSS Scope rule after modification.",
          "$ref": "CSSScope"
        }
      ]
    },
    {
      "name": "setRuleSelector",
      "description": "Modifies the rule selector.",
      "parameters": [
        {
          "name": "styleSheetId",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "range",
          "$ref": "SourceRange"
        },
        {
          "name": "selector",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "selectorList",
          "description": "The resulting selector list after modification.",
          "$ref": "SelectorList"
        }
      ]
    },
    {
      "name": "setStyleSheetText",
      "description": "Sets the new stylesheet text.",
      "parameters": [
        {
          "name": "styleSheetId",
          "$ref": "DOM.StyleSheetId"
        },
        {
          "name": "text",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "sourceMapURL",
          "description": "URL of source map associated with script (if any).",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "setStyleTexts",
      "description": "Applies specified style edits one after another in the given order.",
      "parameters": [
        {
          "name": "edits",
          "type": "array",
          "items": {
            "$ref": "StyleDeclarationEdit"
          }
        },
        {
          "name": "nodeForPropertySyntaxValidation",
          "description": "NodeId for the DOM node in whose context custom property declarations for registered properties should be\nvalidated. If omitted, declarations in the new rule text can only be validated statically, which may produce\nincorrect results if the declaration contains a var() for example.",
          "experimental": true,
          "optional": true,
          "$ref": "DOM.NodeId"
        }
      ],
      "returns": [
        {
          "name": "styles",
          "description": "The resulting styles after modification.",
          "type": "array",
          "items": {
            "$ref": "CSSStyle"
          }
        }
      ]
    },
    {
      "name": "startRuleUsageTracking",
      "description": "Enables the selector recording."
    },
    {
      "name": "stopRuleUsageTracking",
      "description": "Stop tracking rule usage and return the list of rules that were used since last call to\n`takeCoverageDelta` (or since start of coverage instrumentation).",
      "returns": [
        {
          "name": "ruleUsage",
          "type": "array",
          "items": {
            "$ref": "RuleUsage"
          }
        }
      ]
    },
    {
      "name": "takeCoverageDelta",
      "description": "Obtain list of rules that became used since last call to this method (or since start of coverage\ninstrumentation).",
      "returns": [
        {
          "name": "coverage",
          "type": "array",
          "items": {
            "$ref": "RuleUsage"
          }
        },
        {
          "name": "timestamp",
          "description": "Monotonically increasing time, in seconds.",
          "type": "number"
        }
      ]
    },
    {
      "name": "setLocalFontsEnabled",
      "description": "Enables/disables rendering of local CSS fonts (enabled by default).",
      "experimental": true,
      "parameters": [
        {
          "name": "enabled",
          "description": "Whether rendering of local fonts is enabled.",
          "type": "boolean"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "fontsUpdated",
      "description": "Fires whenever a web font is updated.  A non-empty font parameter indicates a successfully loaded\nweb font.",
      "parameters": [
        {
          "name": "font",
          "description": "The web font that has loaded.",
          "optional": true,
          "$ref": "FontFace"
        }
      ]
    },
    {
      "name": "mediaQueryResultChanged",
      "description": "Fires whenever a MediaQuery result changes (for example, after a browser window has been\nresized.) The current implementation considers only viewport-dependent media features."
    },
    {
      "name": "styleSheetAdded",
      "description": "Fired whenever an active document stylesheet is added.",
      "parameters": [
        {
          "name": "header",
          "description": "Added stylesheet metainfo.",
          "$ref": "CSSStyleSheetHeader"
        }
      ]
    },
    {
      "name": "styleSheetChanged",
      "description": "Fired whenever a stylesheet is changed as a result of the client operation.",
      "parameters": [
        {
          "name": "styleSheetId",
          "$ref": "DOM.StyleSheetId"
        }
      ]
    },
    {
      "name": "styleSheetRemoved",
      "description": "Fired whenever an active document stylesheet is removed.",
      "parameters": [
        {
          "name": "styleSheetId",
          "description": "Identifier of the removed stylesheet.",
          "$ref": "DOM.StyleSheetId"
        }
      ]
    },
    {
      "name": "computedStyleUpdated",
      "experimental": true,
      "parameters": [
        {
          "name": "nodeId",
          "description": "The node id that has updated computed styles.",
          "$ref": "DOM.NodeId"
        }
      ]
    }
  ]
}