# Scratch Project Loader

A small, dependency-free web app for loading Scratch projects by project ID or URL. It displays the project using Scratch's embedded player.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server. An internet connection is required to load the Scratch player.

Enter either a numeric project ID or a URL such as `https://scratch.mit.edu/projects/123456789/`. The selected project is also stored in the page URL as `?project=123456789`, so you can share a direct link.

This app embeds the project from Scratch; it does not download or execute project files locally.
