# Packet Park

An interactive study lab for Network+ N10-009, Terraform Associate 004 and Akamai Delivery Manager. Switch between Plain English, Guided and Technical explanations as you study.

## Run locally

From the repository root, with Python 3 installed, run

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open [Packet Park](http://127.0.0.1:8080/) in your browser. No build step, package installation or credentials are required.

## Try a learning path

1. Start in Learn and explore subnetting with the interactive address blocks.
2. Open [the shopper journey](http://127.0.0.1:8080/#edge) and trace a request through DNS, TLS, edge policy and caching.
3. Work through [the Delivery Manager tickets](http://127.0.0.1:8080/#akamai-terraform) and compare a plan with its simulated result.
4. Try a different cache lifetime in [the version sandbox](http://127.0.0.1:8080/#versions) and practise rolling back.

## Hosting

Serve the contents of `dist/` at the site root. For Cloudflare Pages, select the `main` branch, no framework, no build command and `dist` as the build output directory. All scripts and styles are included.

Progress and explanation preferences use browser local storage. Each browser and site origin has its own saved progress. Changing hosts starts a separate record.

## Scope

The Terraform editor checks a limited set of exercise values. The labs simulate infrastructure, HTTP and DNS behaviour in the browser. They never require a real account or change live infrastructure. Use fictional inputs only.

Independent learning project with original practice questions. No affiliation with or endorsement by CompTIA, HashiCorp or Akamai.
