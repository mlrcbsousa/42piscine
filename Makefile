# Every exercise builds on its own (see each module's folder). These targets
# test them all and build the docs site with the runner.

test:		## every exercise: recorded runs under ASan, LSan and UBSan
			node tests/run.mjs

hub:		## collect every exercise into the runner and the docs pages
			node hub/collect.mjs

wasm:		## every C exercise to WebAssembly for the runner's Run button (needs emsdk)
			node hub/wasm.mjs

web:		hub  ## the runner (web/dist)
			cd web && npm ci && npm run build

docs:		web  ## docs site in site/ (runner at /demo/)
			cd website && npm ci && npm run build
			rm -rf site && cp -r website/out site

docs-serve:	web  ## live-reload docs at http://localhost:3000
			cd website && npm ci && npm run dev

e2e:		docs  ## Playwright on the built site (SITE_URL=... for the live one)
			cd web && npx playwright test

clean:		## remove build outputs
			rm -rf site .serve web/dist web/bin website/out website/.next web/src/data.gen.json

help:		## list targets
			@grep -E '^[a-z0-9-]+:.*##' Makefile | sed 's/:.*##/\t/' | expand -t 14

.PHONY:		test hub wasm web docs docs-serve e2e clean help
