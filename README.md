# Orbital Bounty Downloads

Official desktop and Android app installers for **Orbital Bounty** ([https://orbitalbounty.com](https://orbitalbounty.com)).

## Download

Get the latest installers from the [Releases page](https://github.com/VDWJasonYT/orbital-bounty-downloads/releases/latest):

| Platform | File |
| --- | --- |
| Windows 10/11 (64-bit) | [Orbital-Bounty-Setup.exe](https://github.com/VDWJasonYT/orbital-bounty-downloads/releases/latest/download/Orbital-Bounty-Setup.exe) |
| macOS (Intel and Apple Silicon) | [Orbital-Bounty.dmg](https://github.com/VDWJasonYT/orbital-bounty-downloads/releases/latest/download/Orbital-Bounty.dmg) |
| Android 7.0+ | [Orbital-Bounty.apk](https://github.com/VDWJasonYT/orbital-bounty-downloads/releases/latest/download/Orbital-Bounty.apk) |
| SHA-256 checksums | [SHA256SUMS.txt](https://github.com/VDWJasonYT/orbital-bounty-downloads/releases/latest/download/SHA256SUMS.txt) |

On iPhone and iPad, open [orbitalbounty.com](https://orbitalbounty.com) in Safari and use **Share → Add to Home Screen**.

## Verify your download

Compare the SHA-256 of the file you downloaded with the matching line in `SHA256SUMS.txt`:

- Windows (PowerShell): `Get-FileHash .\Orbital-Bounty-Setup.exe -Algorithm SHA256`
- macOS: `shasum -a 256 Orbital-Bounty.dmg`
- Android / Linux: `sha256sum Orbital-Bounty.apk`

## About the apps

- **Windows and macOS:** an Electron app that opens https://orbitalbounty.com in its own window. Links to other sites (block explorer, X, Telegram, wallet downloads) open in your default browser.
- **Android:** a lightweight app (package `com.orbitalbounty.app`) that shows https://orbitalbounty.com. It requests only the Internet permission. Wallet links (MetaMask, Trust Wallet, Coinbase Wallet, Phantom, OKX, Rainbow, WalletConnect) are handed to the wallet app installed on your phone.

The desktop builds are not yet signed with a paid Windows or Apple certificate, so Windows SmartScreen or macOS Gatekeeper may show an "unknown publisher" prompt the first time you open them.

## Building

Releases are built automatically by GitHub Actions (`.github/workflows/release.yml`) whenever a `v*` tag is pushed.
