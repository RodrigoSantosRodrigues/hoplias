# Hoplias v2.0.0 alpha

## Downloads

v2.0.0 alpha installers are attached to the GitHub release. They are not stored in this repository.

[![Windows](https://img.shields.io/badge/Windows-Download-blue?style=for-the-badge&logo=windows)](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v2.0.0-alpha/Hoplias%20gui%202.0.0-alpha.exe)
[![macOS](https://img.shields.io/badge/macOS-Download-silver?style=for-the-badge&logo=apple)](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v2.0.0-alpha/Hoplias%20gui-2.0.0-alpha-mac.zip)
[![Linux](https://img.shields.io/badge/Linux-Download-orange?style=for-the-badge&logo=linux)](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v2.0.0-alpha/hoplias-gui_2.0.0-alpha_amd64.deb)

| Platform | File | Download |
| --- | --- | --- |
| Windows | Portable exe | [Hoplias gui 2.0.0-alpha.exe](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v2.0.0-alpha/Hoplias%20gui%202.0.0-alpha.exe) |
| Windows | Zip | [Hoplias gui-2.0.0-alpha-win.zip](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v2.0.0-alpha/Hoplias%20gui-2.0.0-alpha-win.zip) |
| macOS | Zip | [Hoplias gui-2.0.0-alpha-mac.zip](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v2.0.0-alpha/Hoplias%20gui-2.0.0-alpha-mac.zip) |
| Linux | deb | [hoplias-gui_2.0.0-alpha_amd64.deb](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v2.0.0-alpha/hoplias-gui_2.0.0-alpha_amd64.deb) |
| Linux | tar.xz | [hoplias-gui-2.0.0-alpha.tar.xz](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v2.0.0-alpha/hoplias-gui-2.0.0-alpha.tar.xz) |

The app opens `http://127.0.0.1:3001/user/login`. Start the hoplias stack first so `hoplias-chatbot` is listening on that address.

## Development

Node 20 or newer. From this directory:

```bash
yarn install
yarn start
```

## Build

Docker builds the installer. The default target is Linux (`deb` and `tar.xz`).

```bash
docker build -t hoplias-gui-builder .
docker run --rm -v "$PWD/dist_linux:/output" hoplias-gui-builder
```

Windows (portable exe and zip). The NSIS installer is not produced on Linux: the Wine NSIS step rejects the path that contains a space.

```bash
docker build -t hoplias-gui-builder --build-arg BUILD_TARGET=win .
docker run --rm -v "$PWD/dist_win:/output" hoplias-gui-builder
```

macOS. The Linux build produces an unsigned zip. Signing and notarizing still happen on a Mac:

```bash
docker build -t hoplias-gui-builder --build-arg BUILD_TARGET=mac .
docker run --rm -v "$PWD/dist_mac:/output" hoplias-gui-builder
```

Copy the generated installer into the matching `dist_linux`, `dist_win`, or `dist_mac` folder. The commands above write straight into those folders.
