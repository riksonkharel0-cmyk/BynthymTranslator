# BynthymTranslator

A responsive, installable web app for the creator's Bynthym Code project.

## Features
- English to Bynthym Code and Bynthym Code to English letter conversion.
- Full A–Z mapping as confirmed for this release.
- Preserves punctuation and adds the required `(b)` sentence marker when encoding.
- Word Explorer uses the free Dictionary API for live English definitions.
- Responsive mobile layout and Progressive Web App (PWA) support.
- Service worker caches the website shell for repeat/offline opening. Online dictionary lookup still requires internet.

## Bynthym mapping
A–I = 1–9; J = 1+X; K–S = 1+1 through 1+9; T = 2+X; U–Z = 2+1 through 2+6.

## Important language note
This is a letter-based transliterator, not a grammar-aware machine translator. The creator remains the authority on all Bynthym rules. The English definitions come from the free Dictionary API; this project does not reproduce Oxford's copyrighted dictionary.

## Publish
GitHub Pages serves this static site from the repository root. After updates, allow GitHub Pages a short time to deploy.

## Install
On a compatible Android browser, open the live site and use the browser's **Install app** or **Add to Home screen** option. A standalone signed APK is a separate packaging step; PWA installation does not itself create an APK.
