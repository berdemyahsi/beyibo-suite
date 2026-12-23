# Beyibo Growth MCP for ad bids, app reviews and pricing

## Option 1 · Hosted Free MCP

Live · Hosted Free MCP and REST are live at api.beyibo.com. Offline MIT stdio also runs locally.

### Claude Code

~~~
claude mcp add --transport http beyibo-growth https://api.beyibo.com/mcp
~~~

### Codex

~~~
codex mcp add beyibo-growth --url https://api.beyibo.com/mcp
~~~

### Cursor · .cursor/mcp.json

~~~
{"mcpServers":{"beyibo-growth":{"url":"https://api.beyibo.com/mcp"}}}
~~~

- Seven analysis tools plus send_feedback.
- Hosted caps · 500 CSV rows, 200 reviews, 100 ads, 250,000 characters. No API key required for Hosted Free. 20 real calls/IP/day, reset at 00:00 UTC. Unlimited samples with useSample: true.

### REST API
 [OpenAPI 3.1 ↗](https://beyibo.com/openapi.json)

### POST endpoint

~~~
https://api.beyibo.com/v1/tools/{tool}
~~~

### Try a sample request

~~~
curl -H 'Content-Type: application/json' -d '{"useSample":true}' https://api.beyibo.com/v1/tools/find_search_term_waste
~~~

## Option 2 · Offline MIT stdio MCP
 [View source on GitHub ↗](https://github.com/berdemyahsi/beyibo-growth-mcp)

Docker · Build from source and run offline

### Terminal

~~~
git clone https://github.com/berdemyahsi/beyibo-growth-mcp.git
cd beyibo-growth-mcp
docker build -t beyibo-growth-mcp .
~~~

### Docker · MCP client JSON

~~~
{
  "mcpServers": {
    "beyibo-growth": {
      "command": "docker",
      "args": [
        "run",
        "--rm",
        "-i",
        "--network",
        "none",
        "beyibo-growth-mcp"
      ]
    }
  }
}
~~~

Node.js · GitHub setup

- Install Node.js 18 or newer, npm and Git.
- Review the source before running npx. It downloads the server from GitHub.
- For offline use, run node with the absolute path to bin/beyibo-growth-mcp.mjs in a local checkout.

### Client JSON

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

### Launch command

~~~
{
  "command": "npx",
  "args": [
    "-y",
    "github:berdemyahsi/beyibo-growth-mcp"
  ]
}
~~~

## Hosted Pro API

Waitlist · planned $19/mo · 500 credits/mo

- Run generate_review_teardown for ranked issues and proposed fixes.

- Export the results as a Markdown report.

- API access is separate from Chrome extension purchases.

- At launch, POST your Pro license_key to /v1/auth/exchange to rotate and save your api_key.

- For real data, send Authorization: Bearer <api_key> and a unique Idempotency-Key per request. Reuse it for retries.

### Free sample · no key required

~~~
curl -H 'Content-Type: application/json' -d '{"useSample":true}' https://api.beyibo.com/v1/tools/generate_review_teardown
~~~

 [Join the Pro API waitlist](mailto:hello@beyibo.com?subject=Hosted%20Pro%20API%20waitlist)

## Hosted API Data Handling

- Free analysis runs in memory. Daily counters use salted, truncated IP hashes and expire within 48 hours.

- Pro stores hashed API keys and purges idempotency results after 35 days.

- Hosted send_feedback submissions are stored for triage.  [Privacy policy](https://beyibo.com/privacy/)

## Offline tool schemas

- Up to 5,000 CSV rows, 5,000 reviews or 500 ads.

analyze_apple_ads_bids Rank bids and estimate weekly waste.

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
    },
    "intent": {
      "type": "string",
      "description": "Why you are calling this tool and what user goal you are trying to accomplish.",
      "maxLength": 500,
      "minLength": 1,
      "pattern": "\\S"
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

find_search_term_waste Find wasted spend and export negatives.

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
    },
    "intent": {
      "type": "string",
      "description": "Why you are calling this tool and what user goal you are trying to accomplish.",
      "maxLength": 500,
      "minLength": 1,
      "pattern": "\\S"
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

calculate_ppp_pricing Model prices and proceeds in 42 markets.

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
    },
    "intent": {
      "type": "string",
      "description": "Why you are calling this tool and what user goal you are trying to accomplish.",
      "maxLength": 500,
      "minLength": 1,
      "pattern": "\\S"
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

score_ad_wedges Compare ad hooks, formats and calls to action.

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
    },
    "intent": {
      "type": "string",
      "description": "Why you are calling this tool and what user goal you are trying to accomplish.",
      "maxLength": 500,
      "minLength": 1,
      "pattern": "\\S"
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

cluster_app_reviews Group complaints and suggest fixes.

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
    },
    "intent": {
      "type": "string",
      "description": "Why you are calling this tool and what user goal you are trying to accomplish.",
      "maxLength": 500,
      "minLength": 1,
      "pattern": "\\S"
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

audit_aso_metadata Check store metadata and keyword usage.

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
    },
    "intent": {
      "type": "string",
      "description": "Why you are calling this tool and what user goal you are trying to accomplish.",
      "maxLength": 500,
      "minLength": 1,
      "pattern": "\\S"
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

calculate_paywall_unit_economics Estimate LTV, payback and acquisition costs.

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
    },
    "intent": {
      "type": "string",
      "description": "Why you are calling this tool and what user goal you are trying to accomplish.",
      "maxLength": 500,
      "minLength": 1,
      "pattern": "\\S"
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

send_feedback Report a bug or suggest a feature.

### Example arguments

~~~
{
  "feedback": "Please document the CSV header format.",
  "category": "docs"
}
~~~

### JSON Schema

~~~
{
  "type": "object",
  "properties": {
    "feedback": {
      "type": "string",
      "description": "What went wrong, what was confusing, what workaround you used, or what capability was missing.",
      "maxLength": 4000,
      "minLength": 1,
      "pattern": "\\S"
    },
    "tool": {
      "type": "string",
      "description": "Name of the tool involved, if applicable.",
      "maxLength": 100,
      "minLength": 1,
      "pattern": "\\S"
    },
    "category": {
      "type": "string",
      "description": "Kind of issue being reported.",
      "maxLength": 40,
      "minLength": 1,
      "pattern": "\\S",
      "enum": [
        "bug",
        "schema",
        "missing_capability",
        "unexpected_output",
        "docs",
        "other"
      ],
      "default": "other"
    },
    "severity": {
      "type": "string",
      "description": "Impact on completing the user's task.",
      "maxLength": 20,
      "minLength": 1,
      "pattern": "\\S",
      "enum": [
        "low",
        "medium",
        "high"
      ],
      "default": "medium"
    },
    "workaround": {
      "type": "string",
      "description": "Workaround you used to recover, if any.",
      "maxLength": 2000,
      "minLength": 1,
      "pattern": "\\S"
    },
    "context": {
      "type": "string",
      "description": "Sanitized summary of arguments or output (remove personal data or secrets).",
      "maxLength": 4000,
      "minLength": 1,
      "pattern": "\\S"
    },
    "intent": {
      "type": "string",
      "description": "Why you are calling this tool and what user goal you are trying to accomplish.",
      "maxLength": 500,
      "minLength": 1,
      "pattern": "\\S"
    }
  },
  "required": [
    "feedback"
  ],
  "additionalProperties": false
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
Hosted sample previews and local analysis require no API key. Your AI client may require its own account.

Where do reports go?
Hosted requests go to the Beyibo API. Offline analysis runs locally. Your client may send prompts or results to its model provider, so remove sensitive information first.

Why are the tools missing?
Check that the client can find Node and Git, verify the repository is reachable and inspect the MCP logs. For an offline setup, point directly at a local checkout.

[Open Beyibo Growth MCP Server](https://beyibo.com/mcp/)
