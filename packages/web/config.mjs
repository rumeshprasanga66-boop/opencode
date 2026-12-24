const stage = process.env.SST_STAGE || "dev"

export default {
  url: stage === "production" ? "https://openwriter.ai" : `https://${stage}.openwriter.ai`,
  console: stage === "production" ? "https://openwriter.ai/auth" : `https://${stage}.openwriter.ai/auth`,
  email: "help@openwriter.ai",
  socialCard: "https://social-cards.sst.dev",
  github: "https://github.com/anomalyco/opencode",
  discord: "https://discord.gg/opencode",
  headerLinks: [
    { name: "app.header.home", url: "/" },
    { name: "app.header.docs", url: "/docs/" },
  ],
}
