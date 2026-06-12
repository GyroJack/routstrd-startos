import { setupManifest } from "@start9labs/start-sdk"
import { short, long, alertInstall } from "./i18n"

export const manifest = setupManifest({
  id: "routstr",
  title: "Routstr",
  license: "MIT",
  packageRepo: "https://github.com/routstr/routstrd-startos",
  upstreamRepo: "https://github.com/routstr/routstrd",
  marketingUrl: "https://github.com/routstr/routstrd",
  donationUrl: null,
  description: { short, long },
  volumes: ["main"],
  images: {
    routstrd: {
      source: { dockerBuild: {} },
      arch: ["x86_64", "aarch64"],
    },
  },
  alerts: {
    install: alertInstall,
    update: null,
    uninstall: null,
    restore: null,
    start: null,
    stop: null,
  },
  dependencies: {},
})
