FROM ghcr.io/gohugoio/hugo:v0.173.2@sha256:0529a63bdeefc210bf91fda7beb9db9a9a98bb385e3453b3e3936b6b33a992e1 AS build
USER root
WORKDIR /src
COPY . .
# Details for the legal notice. Secrets, because build arguments would show up in
# the published provenance. Without them the page contains placeholders.
RUN --mount=type=secret,id=imprint_street,env=HUGO_IMPRINT_STREET \
    --mount=type=secret,id=imprint_city,env=HUGO_IMPRINT_CITY \
    --mount=type=secret,id=imprint_email,env=HUGO_IMPRINT_EMAIL \
    --mount=type=secret,id=imprint_phone,env=HUGO_IMPRINT_PHONE \
    ["hugo", "build", "--minify", "--panicOnWarning", "--destination", "/out"]

# Only the generated pages. The web server is not part of this repository.
FROM scratch
COPY --from=build /out /
