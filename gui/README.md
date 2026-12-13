# Hoplias v1.0.1 alpha

## Downloads

v1.0.1 alpha installers are attached to the GitHub release.

[![Windows](https://img.shields.io/badge/Windows-Download-blue?style=for-the-badge&logo=windows)](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v1.0.1-alpha/Hoplias%20gui%201.0.1-alpha.exe)
[![macOS](https://img.shields.io/badge/macOS-Download-silver?style=for-the-badge&logo=apple)](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v1.0.1-alpha/Hoplias%20gui-1.0.1-alpha-mac.zip)
[![Linux](https://img.shields.io/badge/Linux-Download-orange?style=for-the-badge&logo=linux)](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v1.0.1-alpha/hoplias-gui_1.0.1-alpha_amd64.deb)


### Specific versions
| Plataforma     | Arquivo    | Download                                                                                    |
|----------------|------------|---------------------------------------------------------------------------------------------|
| Windows .exe   | Portable   | [Hoplias gui 1.0.1-alpha.exe](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v1.0.1-alpha/Hoplias%20gui%201.0.1-alpha.exe) |
| Windows .zip   | Archive    | [Hoplias gui-1.0.1-alpha-win.zip](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v1.0.1-alpha/Hoplias%20gui-1.0.1-alpha-win.zip) |
| macOS  .zip    | Zip        | [Hoplias gui-1.0.1-alpha-mac.zip](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v1.0.1-alpha/Hoplias%20gui-1.0.1-alpha-mac.zip) |
| Linux .deb     | Package    | [hoplias-gui_1.0.1-alpha_amd64.deb](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v1.0.1-alpha/hoplias-gui_1.0.1-alpha_amd64.deb) |
| Linux .tar.xz  | Archive    | [hoplias-gui-1.0.1-alpha.tar.xz](https://github.com/RodrigoSantosRodrigues/hoplias/releases/download/v1.0.1-alpha/hoplias-gui-1.0.1-alpha.tar.xz) |



## Development mode
- Install `yarn`
- Starting server `yarn start`

## Notes
- Node >=20
- Required 

## 🚀 Deploys
## Option 1: Building default
- Required node >=20.
- comand `yarn build:win`.
- rename folder `dist` to `dist_win`

- comand `yarn build:linux`.
- rename folder `dist` to `dist_linux`

- comand `yarn build:mac`.
- rename folder `dist` to `dist_mac`

## Option 2: Buildinf with docker
- Required docker instaled.

## 🐧 Building Linux
### PowerShell
`docker build -t hoplias-gui-builder .`
`docker run --rm -v "${PWD}/dist:/output" hoplias-gui-builder`

### CMD (Command Prompt)
`docker build -t hoplias-gui-builder .`
`docker run --rm -v "%cd%\dist:/output" hoplias-gui-builder`


## 🍏 Building Mac
### PowerShell
`docker build -t hoplias-gui-builder --build-arg BUILD_TARGET=mac .`
`docker build -t hoplias-gui-builder .`

### CMD (Command Prompt)
`docker build -t hoplias-gui-builder --build-arg BUILD_TARGET=mac .`
`docker run --rm -v "%cd%\dist:/output" hoplias-gui-builder`


## 🖥️ Building Windows
### PowerShell
`docker build -t hoplias-gui-builder --build-arg BUILD_TARGET=mac .`
`docker build -t hoplias-gui-builder .`

### CMD (Command Prompt)
`docker build -t hoplias-gui-builder --build-arg BUILD_TARGET=win .`
`docker run --rm -v "%cd%\dist:/output" hoplias-gui-builder`
