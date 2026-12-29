FROM ghcr.io/gohugoio/hugo:v0.173.2@sha256:0529a63bdeefc210bf91fda7beb9db9a9a98bb385e3453b3e3936b6b33a992e1 AS build
USER root
WORKDIR /src
COPY . .
RUN ["hugo", "build", "--minify", "--panicOnWarning", "--destination", "/out"]

# Only the generated pages. The web server is not part of this repository.
FROM scratch
COPY --from=build /out /
