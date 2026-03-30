# UsrQrReaderMobileModule

Starter TypeScript project for a Creatio Mobile remote module that:

- opens the native QR scanner via `BarcodeScanService`
- reads `rawContent`
- calls business process `UsrQRReader`

## Folder structure

```text
mobile/
  UsrQrReaderMobileModule/
    package.json
    README.md
    tsconfig.json
    webpack.config.js
    src/
      index.ts
```

## Install

```bash
cd mobile/UsrQrReaderMobileModule
npm install
```

## Build locally to `out/`

```bash
npm run build
```

This writes:

```text
mobile/UsrQrReaderMobileModule/out/mobile/UsrQrReaderMobileModule/main.js
```

## Build directly into a Creatio package

Set these environment variables before build:

- `CREATIO_WEBAPP_PATH` = full path to your Creatio web app root
- `CREATIO_PACKAGE_NAME` = target package name

Example:

```bash
export CREATIO_WEBAPP_PATH=/path/to/Creatio
export CREATIO_PACKAGE_NAME=UsrYourPackage
npm run build
```

Then webpack writes to:

```text
$CREATIO_WEBAPP_PATH/Terrasoft.Configuration/Pkg/$CREATIO_PACKAGE_NAME/Files/src/mobile/UsrQrReaderMobileModule/main.js
```

## What you must change

### 1. Mobile page scope
In `src/index.ts`, replace:

```ts
scopes: ["MobileFUIContactRecordPageSettingsDefaultWorkplace"]
```

with your real mobile page scope code.

### 2. Process URL or parameter names
If your process URL or parameter codes differ, update:

- `PROCESS_URL`
- `QrValue`
- `ScannedAt`
- `SourceApp`

### 3. Authentication/session behavior
The direct `fetch()` to `ProcessEngineService.svc` must be validated in your environment.
If it fails, use a backend Creatio service instead.
