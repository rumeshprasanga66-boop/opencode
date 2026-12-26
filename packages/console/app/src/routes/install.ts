export async function GET() {
  const response = await fetch("https://opencode.ai/install")
  const script = (await response.text())
    .replaceAll("OpenCode", "OpenWriter")
    .replaceAll("https://opencode.ai/v2/install", "https://openwriter.ai/install")
    .replaceAll("https://opencode.ai/docs", "https://openwriter.ai/docs")
    .replace(
      /echo -e ""\necho -e "\$\{MUTED\}[^\n]*\necho -e "\$\{MUTED\}[^\n]*\necho -e "\$\{MUTED\}[^\n]*\necho -e "\$\{MUTED\}[^\n]*\necho -e ""\n/,
      'echo -e ""\necho -e "${MUTED}OpenWriter${NC}"\necho -e ""\n',
    )
  return new Response(script, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=300",
    },
  })
}
