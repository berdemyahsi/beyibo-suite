# Beyibo Growth MCP Server

Connect seven app growth tools to a Model Context Protocol client. The server runs locally over standard input and output. Analyze reports, score creative ideas and model subscription economics without connecting a live ad account.

 [View source on GitHub ↗](https://github.com/berdemyahsi/beyibo-growth-mcp)  [Use the browser tools](https://beyibo.com/tools/)

## Setup for five MCP clients

- Install Node.js 18 or newer with npm and Git. Confirm node and npx are on the client’s PATH.
- Review the repository before running it. The npx command downloads code from GitHub. For a reviewed local checkout, use node and the absolute path to bin/beyibo-growth-mcp.mjs instead.
- Keep existing server entries when merging settings. Reload the client and check for seven tools.
Open Settings, Developer, Edit Config. Merge the entry into claude_desktop_config.json and fully restart Claude.

### Claude Desktop

~~~
{
  "mcpServers": {
    "beyibo-growth": {
      "command": "npx",
      "args": [
        "-y",
        "github:berdemyahsi/beyibo-growth-mcp"
      ]
    }
  }
}
~~~

Merge this entry into .cursor/mcp.json in the project. Enable the server in MCP settings.

### Cursor

~~~
{
  "mcpServers": {
    "beyibo-growth": {
      "command": "npx",
      "args": [
        "-y",
        "github:berdemyahsi/beyibo-growth-mcp"
      ]
    }
  }
}
~~~

Open the MCP configuration in Cascade and merge this entry into mcp_config.json. Refresh the server list.

### Windsurf

~~~
{
  "mcpServers": {
    "beyibo-growth": {
      "command": "npx",
      "args": [
        "-y",
        "github:berdemyahsi/beyibo-growth-mcp"
      ]
    }
  }
}
~~~

Save the project configuration in .mcp.json at the repository root. Review the server when Claude Code requests approval.

### Claude Code

~~~
{
  "mcpServers": {
    "beyibo-growth": {
      "command": "npx",
      "args": [
        "-y",
        "github:berdemyahsi/beyibo-growth-mcp"
      ]
    }
  }
}
~~~

The JSON below describes the launch command for integrations. For the Codex CLI use the TOML block in ~/.codex/config.toml or run the registration command below.

### Codex

~~~
{
  "command": "npx",
  "args": [
    "-y",
    "github:berdemyahsi/beyibo-growth-mcp"
  ]
}
~~~

### Codex TOML

~~~
[mcp_servers.beyibo-growth]
command = "npx"
args = ["-y", "github:berdemyahsi/beyibo-growth-mcp"]
~~~

### Codex CLI

~~~
codex mcp add beyibo-growth -- npx -y github:berdemyahsi/beyibo-growth-mcp
~~~

## Seven tools and input schemas

| Tool | Purpose | Example arguments |
| --- | --- | --- |
| analyze_apple_ads_bids | Rank Apple Ads bids, estimate weekly waste and export keyword updates. Include Keyword, Spend and Trials or Installs. | {"useSample":true,"targetCpa":7} |
| find_search_term_waste | Analyze Google Ads Search term, Cost and Conversions columns. Export scoped negatives and count each loss once. | {"useSample":true,"minSpend":20} |
| calculate_ppp_pricing | Model local subscription prices and VAT-exclusive net proceeds for 42 markets using bundled reference rates. | {"baseUsdPrice":9.99,"countries":["US","GB","IN"],"storeFeePercent":15} |
| score_ad_wedges | Rank creative angles, count hooks, CTAs and formats, and group similar copy within advertisers. Ad indices start at 1. | {"ads":[{"advertiser":"Pocket Notes","copy":"Save a note offline. Try it now."}]} |
| cluster_app_reviews | Rank 1–2 star complaint themes with evidence and product fix experiments. Include higher ratings for context. | {"reviews":[{"rating":1,"body":"Crashes on export."}]} |
| audit_aso_metadata | Check iOS and Android metadata limits, duplicate iOS tokens, potentially restricted wording and keyword frequency. | {"ios":{"title":"Pocket Notes","subtitle":"Notes for class"}} |
| calculate_paywall_unit_economics | Model monthly subscription cohorts. All rates are fractions. Return net LTV, payer CAC, payback and D365 cost ceilings. | {"cpi":2,"installToTrialRate":0.25,"trialToPaidRate":0.4,"price":10,"monthlyRetentionRate":0.8,"storeFeePercent":15} |

analyze_apple_ads_bids

### Example arguments

~~~
{
  "useSample": true,
  "targetCpa": 7
}
~~~

### JSON Schema

~~~
{
  "type": "object",
  "properties": {
    "csvText": {
      "type": "string",
      "description": "One currency per report. Include headers and up to 5000 data rows.",
      "maxLength": 1000000,
      "minLength": 1,
      "pattern": "\\S"
    },
    "targetCpt": {
      "type": "number",
      "description": "Maximum cost-per-tap bid in report currency.",
      "minimum": 0.01,
      "maximum": 1000
    },
    "targetCpa": {
      "type": "number",
      "description": "Target cost per trial or reported conversion. Default 7.",
      "minimum": 0.01,
      "maximum": 1000000
    },
    "minClicks": {
      "type": "integer",
      "description": "Hold below this many taps, even for pauses.",
      "minimum": 0,
      "maximum": 1000000
    },
    "brandTerms": {
      "type": "array",
      "description": "Whole phrases to protect from changes.",
      "items": {
        "type": "string",
        "description": "Brand",
        "maxLength": 100,
        "minLength": 1,
        "pattern": "\\S"
      },
      "maxItems": 50,
      "minItems": 1
    },
    "useSample": {
      "type": "boolean",
      "const": true,
      "description": "Use fictional inputs instead of supplying data."
    }
  },
  "required": [],
  "additionalProperties": false,
  "oneOf": [
    {
      "required": [
        "csvText"
      ]
    },
    {
      "required": [
        "useSample"
      ]
    }
  ]
}
~~~

find_search_term_waste

### Example arguments

~~~
{
  "useSample": true,
  "minSpend": 20
}
~~~

### JSON Schema

~~~
{
  "type": "object",
  "properties": {
    "csvText": {
      "type": "string",
      "description": "One currency per report. Include headers and up to 5000 data rows.",
      "maxLength": 1000000,
      "minLength": 1,
      "pattern": "\\S"
    },
    "minSpend": {
      "type": "number",
      "description": "Zero-conversion spend threshold. Wrong-intent matches can flag below it. Default 5.",
      "minimum": 0,
      "maximum": 1000000
    },
    "brandTerms": {
      "type": "array",
      "description": "Whole phrases to protect from changes.",
      "items": {
        "type": "string",
        "description": "Brand",
        "maxLength": 100,
        "minLength": 1,
        "pattern": "\\S"
      },
      "maxItems": 50,
      "minItems": 1
    },
    "maxNgrams": {
      "type": "integer",
      "description": "Maximum ranked phrases and suggested phrase negatives. Default 20.",
      "minimum": 1,
      "maximum": 100
    },
    "useSample": {
      "type": "boolean",
      "const": true,
      "description": "Use fictional inputs instead of supplying data."
    }
  },
  "required": [],
  "additionalProperties": false,
  "oneOf": [
    {
      "required": [
        "csvText"
      ]
    },
    {
      "required": [
        "useSample"
      ]
    }
  ]
}
~~~

calculate_ppp_pricing

### Example arguments

~~~
{
  "baseUsdPrice": 9.99,
  "countries": [
    "US",
    "GB",
    "IN"
  ],
  "storeFeePercent": 15
}
~~~

### JSON Schema

~~~
{
  "type": "object",
  "properties": {
    "baseUsdPrice": {
      "type": "number",
      "description": "US price per billing period, to cents.",
      "minimum": 0.01,
      "maximum": 100000
    },
    "billingPeriod": {
      "type": "string",
      "description": "Period the supplied price covers.",
      "enum": [
        "weekly",
        "monthly",
        "annual"
      ],
      "default": "monthly"
    },
    "storeFeePercent": {
      "type": "integer",
      "description": "Store commission in percentage points.",
      "enum": [
        15,
        30
      ],
      "default": 15
    },
    "arbitrageFloorRatio": {
      "type": "number",
      "description": "Minimum local USD equivalent as a fraction of US price.",
      "minimum": 0,
      "maximum": 1,
      "default": 0.35
    },
    "countries": {
      "type": "array",
      "description": "ISO alpha-2 market filter.",
      "items": {
        "type": "string",
        "description": "Country code",
        "maxLength": 2,
        "minLength": 1,
        "pattern": "\\S"
      },
      "maxItems": 42,
      "minItems": 1
    },
    "useSample": {
      "type": "boolean",
      "const": true,
      "description": "Use fictional inputs instead of supplying data."
    }
  },
  "required": [],
  "additionalProperties": false,
  "oneOf": [
    {
      "required": [
        "baseUsdPrice"
      ]
    },
    {
      "required": [
        "useSample"
      ]
    }
  ]
}
~~~

score_ad_wedges

### Example arguments

~~~
{
  "ads": [
    {
      "advertiser": "Pocket Notes",
      "copy": "Save a note offline. Try it now."
    }
  ]
}
~~~

### JSON Schema

~~~
{
  "type": "object",
  "properties": {
    "ads": {
      "type": "array",
      "description": "Ads in observation order.",
      "items": {
        "type": "object",
        "properties": {
          "advertiser": {
            "type": "string",
            "description": "Brand or advertiser",
            "maxLength": 200,
            "minLength": 1,
            "pattern": "\\S"
          },
          "copy": {
            "type": "string",
            "description": "Ad body",
            "maxLength": 5000,
            "minLength": 1,
            "pattern": "\\S"
          },
          "hook": {
            "type": "string",
            "description": "Opening line",
            "maxLength": 500,
            "minLength": 1,
            "pattern": "\\S"
          },
          "cta": {
            "type": "string",
            "description": "Call to action",
            "maxLength": 60,
            "minLength": 1,
            "pattern": "\\S"
          },
          "format": {
            "type": "string",
            "description": "Asset format",
            "maxLength": 60,
            "minLength": 1,
            "pattern": "\\S"
          },
          "daysActive": {
            "type": "integer",
            "description": "Observed active days",
            "minimum": 0,
            "maximum": 36500
          }
        },
        "required": [
          "advertiser",
          "copy"
        ],
        "additionalProperties": false
      },
      "maxItems": 500,
      "minItems": 1
    },
    "useSample": {
      "type": "boolean",
      "const": true,
      "description": "Use fictional inputs instead of supplying data."
    }
  },
  "required": [],
  "additionalProperties": false,
  "oneOf": [
    {
      "required": [
        "ads"
      ]
    },
    {
      "required": [
        "useSample"
      ]
    }
  ]
}
~~~

cluster_app_reviews

### Example arguments

~~~
{
  "reviews": [
    {
      "rating": 1,
      "body": "Crashes on export."
    }
  ]
}
~~~

### JSON Schema

~~~
{
  "type": "object",
  "properties": {
    "reviews": {
      "type": "array",
      "description": "Reviews in one language. Classifier targets English.",
      "items": {
        "type": "object",
        "properties": {
          "rating": {
            "type": "integer",
            "description": "Stars",
            "minimum": 1,
            "maximum": 5
          },
          "title": {
            "type": "string",
            "description": "Review title",
            "maxLength": 300,
            "minLength": 1,
            "pattern": "\\S"
          },
          "body": {
            "type": "string",
            "description": "Review text",
            "maxLength": 4000,
            "minLength": 1,
            "pattern": "\\S"
          },
          "version": {
            "type": "string",
            "description": "App version",
            "maxLength": 40,
            "minLength": 1,
            "pattern": "\\S"
          },
          "date": {
            "type": "string",
            "description": "UTC date",
            "maxLength": 10,
            "minLength": 1,
            "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
          }
        },
        "required": [
          "rating"
        ],
        "additionalProperties": false,
        "anyOf": [
          {
            "required": [
              "title"
            ]
          },
          {
            "required": [
              "body"
            ]
          }
        ]
      },
      "maxItems": 5000,
      "minItems": 1
    },
    "useSample": {
      "type": "boolean",
      "const": true,
      "description": "Use fictional inputs instead of supplying data."
    }
  },
  "required": [],
  "additionalProperties": false,
  "oneOf": [
    {
      "required": [
        "reviews"
      ]
    },
    {
      "required": [
        "useSample"
      ]
    }
  ]
}
~~~

audit_aso_metadata

### Example arguments

~~~
{
  "ios": {
    "title": "Pocket Notes",
    "subtitle": "Notes for class"
  }
}
~~~

### JSON Schema

~~~
{
  "type": "object",
  "properties": {
    "ios": {
      "type": "object",
      "properties": {
        "title": {
          "type": "string",
          "description": "title",
          "maxLength": 20000,
          "minLength": 1,
          "pattern": "\\S"
        },
        "subtitle": {
          "type": "string",
          "description": "subtitle",
          "maxLength": 20000,
          "minLength": 1,
          "pattern": "\\S"
        },
        "keywords": {
          "type": "string",
          "description": "keywords",
          "maxLength": 20000,
          "minLength": 1,
          "pattern": "\\S"
        }
      },
      "required": [],
      "additionalProperties": false,
      "minProperties": 1
    },
    "android": {
      "type": "object",
      "properties": {
        "title": {
          "type": "string",
          "description": "title",
          "maxLength": 20000,
          "minLength": 1,
          "pattern": "\\S"
        },
        "shortDescription": {
          "type": "string",
          "description": "shortDescription",
          "maxLength": 20000,
          "minLength": 1,
          "pattern": "\\S"
        },
        "fullDescription": {
          "type": "string",
          "description": "fullDescription",
          "maxLength": 20000,
          "minLength": 1,
          "pattern": "\\S"
        }
      },
      "required": [],
      "additionalProperties": false,
      "minProperties": 1
    },
    "useSample": {
      "type": "boolean",
      "const": true,
      "description": "Use fictional inputs instead of supplying data."
    }
  },
  "required": [],
  "additionalProperties": false,
  "oneOf": [
    {
      "anyOf": [
        {
          "required": [
            "ios"
          ]
        },
        {
          "required": [
            "android"
          ]
        }
      ]
    },
    {
      "required": [
        "useSample"
      ]
    }
  ]
}
~~~

calculate_paywall_unit_economics

### Example arguments

~~~
{
  "cpi": 2,
  "installToTrialRate": 0.25,
  "trialToPaidRate": 0.4,
  "price": 10,
  "monthlyRetentionRate": 0.8,
  "storeFeePercent": 15
}
~~~

### JSON Schema

~~~
{
  "type": "object",
  "properties": {
    "cpi": {
      "type": "number",
      "description": "Cost per install.",
      "minimum": 0.000001,
      "maximum": 1000000
    },
    "installToTrialRate": {
      "type": "number",
      "description": "Trials per install.",
      "minimum": 0,
      "maximum": 1
    },
    "trialToPaidRate": {
      "type": "number",
      "description": "First charges per trial.",
      "minimum": 0,
      "maximum": 1
    },
    "price": {
      "type": "number",
      "description": "Monthly price excluding tax.",
      "minimum": 0.01,
      "maximum": 1000000
    },
    "storeFeePercent": {
      "type": "integer",
      "description": "Store commission in percentage points.",
      "enum": [
        15,
        30
      ],
      "default": 15
    },
    "refundRate": {
      "type": "number",
      "description": "Share refunded per charge. Default 0.",
      "minimum": 0,
      "maximum": 1
    },
    "monthlyRetentionRate": {
      "type": "number",
      "description": "Conditional monthly renewal probability.",
      "minimum": 0,
      "maximum": 1
    },
    "periods": {
      "type": "integer",
      "description": "Fixed paid months including initial charge. Alternative to retention.",
      "minimum": 1,
      "maximum": 1200
    },
    "useSample": {
      "type": "boolean",
      "const": true,
      "description": "Use fictional inputs instead of supplying data."
    }
  },
  "required": [],
  "additionalProperties": false,
  "oneOf": [
    {
      "required": [
        "cpi",
        "installToTrialRate",
        "trialToPaidRate",
        "price"
      ],
      "oneOf": [
        {
          "required": [
            "monthlyRetentionRate"
          ]
        },
        {
          "required": [
            "periods"
          ]
        }
      ]
    },
    {
      "required": [
        "useSample"
      ],
      "maxProperties": 1
    }
  ]
}
~~~

## Test the connection

### First request

Run find_search_term_waste with useSample set to true. Show the distinct waste total, list overlapping phrases and explain why the phrase totals differ. Do not change any campaign.

- tools/list returns the input schemas. tools/call accepts a tool name and arguments. Inspect isError before using returned content.
- Use resources/list for guides and fictional reports, then resources/read with a URI such as beyibo://samples/apple.csv.
- Use prompts/list to discover six templates. Try prompts/get with name apple_bid_review and an optional context string.
- Enter retention and conversion rates as fractions, such as 0.25 for 25%. Enter storeFeePercent as 15 or 30. Check the time horizon and whether CPT means trial or tap before comparing outputs.

## Frequently asked questions
Does the server need an API key?
The local analysis tools accept supplied data or samples. Your AI client may require its own account.

Where do reports go?
The server computes locally. Your client may send prompts or results to its model provider, so remove sensitive information first.

Why are the tools missing?
Check that the client can find Node and Git, verify the repository is reachable and inspect the MCP logs. For an offline setup, point directly at a local checkout.

[Open Beyibo Growth MCP Server](https://beyibo.com/mcp/)
