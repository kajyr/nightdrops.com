# nightdrops.com — common tasks. Run `just` to list recipes.

default:
    @just --list

# Install dependencies from the lockfile
install:
    npm ci

# Build the site into public/
build:
    npm run build

# Dev server with live reload (Eleventy + Tailwind watch)
dev:
    npm run watch

# Run unit tests
test:
    npm test

# Remove the build output
clean:
    rm -rf public

# Clean build from scratch
rebuild: clean build

# Install, test and build — what CI does
ci: install test build

# Replace the dive logbook with a new MacDive export, then rebuild
update-dives file:
    cp "{{file}}" content/dives/all.xml
    just build
