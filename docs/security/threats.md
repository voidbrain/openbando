# Threat map: the AI assistant and its proxy

What can go wrong when text reaches a language model through OpenBando, what stops it, and what proves it. The risks are the OWASP Top 10 for LLM applications (2025). `npm run check:threat-map` checks each Evidence cell: the test it cites exists, the gap record it cites is open.

A test in the Evidence column proves the control beside it, not that the risk is gone. A gap record says what is missing, and its first step says who does it.

## What is exposed

- **The model** runs in the pilot's browser (WebLLM), or on a server the pilot chooses. It gets the pilot's message, the last six messages, and its buildings and structures: names, sizes and counts, but not the bando's own name (`src/app/core/ai-prompt.ts`). For a new block it gets only the description.
- **The tools** are the editor commands in `src/app/core/ai-commands.ts`, and block shapes. The model has no command that reads files, uses the network, shares or exports.
- **The keys** are the AI provider's key, held only by the host of `tools/ai-proxy.php`, and the proxy's token, which the pilot types and the browser keeps in local storage.

## Risks

| Risk | What reaches the model, a tool or a key | Control | Evidence |
|---|---|---|---|
| LLM01 Prompt injection | Names inside an imported bando or taken from the map go into the system message and can hold instructions | The names are not filtered. The answer can only become known commands with clamped numbers, on the open bando | `src/app/core/ai-commands.spec.ts` |
| LLM02 Sensitive information: the provider's key | A caller of the proxy could try to get the key | The key stays on the host. The proxy refuses to run with a placeholder or short token, refuses a wrong one, and passes on none of the provider's error texts | `tools/ai-proxy.test.mjs` |
| LLM02 Sensitive information: old keys | A key or token that leaked stays valid until someone changes it | None yet: no rotation date is recorded | gap [F-061](../work/records/F-061.md) |
| LLM02 Sensitive information: the bando's place | The bando's name can be an address; the names of its buildings and structures go to the server the pilot chose | The bando's own name is not sent. The panel says what is: the messages, and the buildings and structures with their names. The in-browser model sends nothing | `src/app/core/ai-prompt.spec.ts` |
| LLM03 Supply chain | Model files are downloaded from outside at run time | The WebLLM package is fixed in the lockfile; the files it downloads are not checked | gap [F-101](../work/records/F-101.md) |
| LLM05 Improper output handling: chat and commands | The model's text and names are shown and stored | Unknown commands and values are dropped and names are cut to 60 characters. The chat shows text through Angular, which escapes it | `src/app/core/ai-commands.spec.ts` |
| LLM05 Improper output handling: blocks | The model's shapes become a block in the pilot's library | The answer passes the same check as a block file, with limits on count and size | `src/app/core/ai-blocks.spec.ts`, `src/app/core/blocks.spec.ts` |
| LLM06 Excessive agency | One answer can change or remove several parts of a bando | All its commands are one undo step. An answer that arrives after an edit, or after another bando was opened, is not applied | `src/app/services/ai.service.spec.ts` |
| LLM09 Misinformation | The model can say it made a change it did not make | The chat reports what the app did, not the model's words | `src/app/core/ai-e2e.spec.ts`, `src/app/services/ai.service.spec.ts` |
| LLM10 Unbounded consumption | Whoever has the proxy's token spends the provider's allowance | The proxy limits the request size, the answer length, the requests per address and minute, and those of everybody together per day; with a key, the host chooses the model. A spending limit at the provider is the host's own task (the checklist in the proxy) | `tools/ai-proxy.test.mjs` |

## Risks that do not apply

| Risk | Why |
|---|---|
| LLM04 Data and model poisoning | OpenBando trains and tunes no model. Changed model files are under LLM03 |
| LLM07 System prompt leakage | The system prompt is public in this repository and holds no secret |
| LLM08 Vector and embedding weaknesses | OpenBando has no embeddings and no search index for a model |

## Keeping it in step

Change this page in the same pull request as a change to what the model receives, to the commands, to the proxy or to where a key is kept. When a gap record closes, its row cites the test that closed it.
