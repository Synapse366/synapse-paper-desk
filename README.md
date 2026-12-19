# Synapse · Paper Desk

Replay a fictional trade with costs on both sides.

## Run locally

Download and extract the repository, then open **index.html** in a modern browser. No installation, account, wallet or API key. The initial result uses fictional data.

**Input** — Starting USD, entry price, exit price, fee %, slippage %

~~~
100,2,2.5,1,0.5
~~~

Replace the example with your own values. Processing stays in your browser. Refreshing clears edits.

## Interpreting results

Assumes one full fill each way. Network costs and failed orders are excluded. This tool cannot place orders. Examples are simulations, not investment advice.

## Optional partner link

[Explore GMGN](https://gmgn.ai/?ref=7Ps1PEV1) · [Pump.fun · VibeApeOrgan](https://pump.fun/u/VibeApeOrgan)

@Synapse366 may earn a share of trading fees from eligible referrals. Both links are optional. No account or wallet is needed to use this tool.

## Development

Run **node test.cjs** with Node 20 or newer. Calculations live in engine.js. The interface uses only standard browser APIs.
