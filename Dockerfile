# Tax-obligation limitation calculator — static site served by nginx.
#
# The base image tag is a floating one (stable-alpine). For stronger
# reproducibility you may pin an exact version (e.g. nginx:1.27-alpine) or a
# digest; bump it deliberately when you want to adopt a new nginx release.

FROM nginx:stable-alpine

# Start from an empty web root so the default nginx welcome/error pages are
# not shipped in the image.
RUN rm -rf /usr/share/nginx/html/*

# Copy the static site (HTML entry point + CSS/JS modules).
COPY index.html /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/

# Custom server block: security headers, gzip, asset caching.
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

# nginx:stable-alpine's entrypoint already starts nginx in the foreground.