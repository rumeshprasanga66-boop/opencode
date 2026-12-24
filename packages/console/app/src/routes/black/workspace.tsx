import { A, createAsync, useNavigate } from "@solidjs/router"
import "./workspace.css"
import { Title } from "@solidjs/meta"
import { github } from "~/lib/github"
import { createEffect, createMemo, For, onMount } from "solid-js"
import { config } from "~/config"
import { createList } from "solid-list"
import { useLanguage } from "~/context/language"
import { LanguagePicker } from "~/component/language-picker"
import { useI18n } from "~/context/i18n"

export default function BlackWorkspace() {
  const navigate = useNavigate()
  const language = useLanguage()
  const i18n = useI18n()
  const githubData = createAsync(() => github())
  const starCount = createMemo(() =>
    githubData()?.stars
      ? new Intl.NumberFormat(language.tag(language.locale()), {
          notation: "compact",
          compactDisplay: "short",
        }).format(githubData()!.stars!)
      : config.github.starsFormatted.compact,
  )

  // TODO: Frank, replace with real workspaces
  const workspaces = [
    { id: "wrk_123", n: 1 },
    { id: "wrk_456", n: 2 },
    { id: "wrk_789", n: 3 },
    { id: "wrk_111", n: 4 },
    { id: "wrk_222", n: 5 },
    { id: "wrk_333", n: 6 },
    { id: "wrk_444", n: 7 },
    { id: "wrk_555", n: 8 },
  ].map((workspace) => ({
    ...workspace,
    name: i18n.t("black.workspace.name", { n: workspace.n }),
  }))

  let listRef: HTMLUListElement | undefined

  const { active, setActive, onKeyDown } = createList({
    items: () => workspaces.map((w) => w.id),
    initialActive: workspaces[0]?.id ?? null,
    handleTab: true,
  })

  onMount(() => {
    listRef?.focus()
  })

  createEffect(() => {
    const id = active()
    if (!id || !listRef) return
    const el = listRef.querySelector(`[data-id="${id}"]`)
    el?.scrollIntoView({ block: "nearest" })
  })

  return (
    <div data-page="black">
      <Title>{i18n.t("black.workspace.title")}</Title>
      <div data-component="header-gradient" />
      <header data-component="header">
        <div data-component="header-logo">
          <svg xmlns="http://www.w3.org/2000/svg" width="179" height="32" viewBox="0 0 179 32" fill="none">
          <g transform="scale(0.7619)">
            <rect x="6.30" y="7.50" width="10.80" height="5.40" fill="#B7B1B1"/>
<rect x="0.90" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="17.10" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="0.90" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="17.10" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="0.90" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="17.10" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="6.30" y="29.10" width="10.80" height="5.40" fill="#B7B1B1"/>
<rect x="6.30" y="12.90" width="10.80" height="16.20" fill="#4B4646"/>
<rect x="24.30" y="7.50" width="16.20" height="5.40" fill="#B7B1B1"/>
<rect x="24.30" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="40.50" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="24.30" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="40.50" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="24.30" y="23.70" width="16.20" height="5.40" fill="#B7B1B1"/>
<rect x="24.30" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="24.30" y="34.50" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="29.70" y="12.90" width="10.80" height="10.80" fill="#4B4646"/>
<rect x="53.10" y="7.50" width="10.80" height="5.40" fill="#B7B1B1"/>
<rect x="47.70" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="63.90" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="47.70" y="18.30" width="16.20" height="5.40" fill="#B7B1B1"/>
<rect x="47.70" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="53.10" y="29.10" width="10.80" height="5.40" fill="#B7B1B1"/>
<rect x="53.10" y="12.90" width="5.40" height="5.40" fill="#4B4646"/>
<rect x="71.10" y="7.50" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="87.30" y="7.50" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="71.10" y="12.90" width="10.80" height="5.40" fill="#B7B1B1"/>
<rect x="87.30" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="71.10" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="81.90" y="18.30" width="10.80" height="5.40" fill="#B7B1B1"/>
<rect x="71.10" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="87.30" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="71.10" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="87.30" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="94.50" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="110.70" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="94.50" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="110.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="94.50" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="110.70" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="94.50" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="105.30" y="23.70" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="99.90" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="117.90" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="128.70" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="117.90" y="12.90" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="134.10" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="117.90" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="117.90" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="117.90" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="141.30" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="146.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="146.70" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="146.70" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="141.30" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="170.10" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="164.70" y="12.90" width="16.20" height="5.40" fill="#F1ECEC"/>
<rect x="170.10" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="170.10" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="170.10" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="193.50" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="188.10" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="204.30" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="188.10" y="18.30" width="16.20" height="5.40" fill="#F1ECEC"/>
<rect x="188.10" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="193.50" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="193.50" y="12.90" width="5.40" height="5.40" fill="#4B4646"/>
<rect x="211.50" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="222.30" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="211.50" y="12.90" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="227.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="211.50" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="211.50" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="211.50" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"/>
          </g>
        </svg>
        </div>
      </header>
      <main data-component="content">
        <div data-slot="hero-black">
          <svg width="900" height="136" viewBox="0 0 900 136" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(71 0) scale(3.2381)">
            <rect x="6.30" y="7.50" width="10.80" height="5.40" fill="#B7B1B1"/>
<rect x="0.90" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="17.10" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="0.90" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="17.10" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="0.90" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="17.10" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="6.30" y="29.10" width="10.80" height="5.40" fill="#B7B1B1"/>
<rect x="6.30" y="12.90" width="10.80" height="16.20" fill="#4B4646"/>
<rect x="24.30" y="7.50" width="16.20" height="5.40" fill="#B7B1B1"/>
<rect x="24.30" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="40.50" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="24.30" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="40.50" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="24.30" y="23.70" width="16.20" height="5.40" fill="#B7B1B1"/>
<rect x="24.30" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="24.30" y="34.50" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="29.70" y="12.90" width="10.80" height="10.80" fill="#4B4646"/>
<rect x="53.10" y="7.50" width="10.80" height="5.40" fill="#B7B1B1"/>
<rect x="47.70" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="63.90" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="47.70" y="18.30" width="16.20" height="5.40" fill="#B7B1B1"/>
<rect x="47.70" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="53.10" y="29.10" width="10.80" height="5.40" fill="#B7B1B1"/>
<rect x="53.10" y="12.90" width="5.40" height="5.40" fill="#4B4646"/>
<rect x="71.10" y="7.50" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="87.30" y="7.50" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="71.10" y="12.90" width="10.80" height="5.40" fill="#B7B1B1"/>
<rect x="87.30" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="71.10" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="81.90" y="18.30" width="10.80" height="5.40" fill="#B7B1B1"/>
<rect x="71.10" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="87.30" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="71.10" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="87.30" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"/>
<rect x="94.50" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="110.70" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="94.50" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="110.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="94.50" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="110.70" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="94.50" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="105.30" y="23.70" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="99.90" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="117.90" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="128.70" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="117.90" y="12.90" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="134.10" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="117.90" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="117.90" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="117.90" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="141.30" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="146.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="146.70" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="146.70" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="141.30" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="170.10" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="164.70" y="12.90" width="16.20" height="5.40" fill="#F1ECEC"/>
<rect x="170.10" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="170.10" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="170.10" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="193.50" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="188.10" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="204.30" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="188.10" y="18.30" width="16.20" height="5.40" fill="#F1ECEC"/>
<rect x="188.10" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="193.50" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="193.50" y="12.90" width="5.40" height="5.40" fill="#4B4646"/>
<rect x="211.50" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="222.30" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="211.50" y="12.90" width="10.80" height="5.40" fill="#F1ECEC"/>
<rect x="227.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="211.50" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="211.50" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"/>
<rect x="211.50" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"/>
          </g>
        </svg>
        </div>
        <section data-slot="select-workspace">
          <p data-slot="select-workspace-title">{i18n.t("black.workspace.selectPlan")}</p>
          <ul
            ref={listRef}
            data-slot="workspaces"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" && active()) {
                navigate(`/black/workspace/${active()}`)
              } else if (e.key === "Tab") {
                e.preventDefault()
                onKeyDown(e)
              } else {
                onKeyDown(e)
              }
            }}
          >
            <For each={workspaces}>
              {(workspace) => (
                <li
                  data-slot="workspace"
                  data-id={workspace.id}
                  data-active={active() === workspace.id}
                  onMouseEnter={() => setActive(workspace.id)}
                  onClick={() => navigate(`/black/workspace/${workspace.id}`)}
                >
                  <span data-slot="selected-icon">[*]</span>
                  <a href={`/black/workspace/${workspace.id}`}>{workspace.name}</a>
                </li>
              )}
            </For>
          </ul>
        </section>
      </main>
      <footer data-component="footer">
        <div data-slot="footer-content">
          <span data-slot="anomaly">
            ©{new Date().getFullYear()} <a href="https://anoma.ly">Anomaly</a>
          </span>
          <a href={config.github.repoUrl} target="_blank">
            {i18n.t("nav.github")} <span data-slot="github-stars">[{starCount()}]</span>
          </a>
          <a href={language.route("/docs")}>{i18n.t("nav.docs")}</a>
          <LanguagePicker align="right" />
          <span>
            <A href={language.route("/legal/privacy-policy")}>{i18n.t("legal.privacy")}</A>
          </span>
          <span>
            <A href={language.route("/legal/terms-of-service")}>{i18n.t("legal.terms")}</A>
          </span>
        </div>
        <span data-slot="anomaly-alt">
          ©{new Date().getFullYear()} <a href="https://anoma.ly">Anomaly</a>
        </span>
      </footer>
    </div>
  )
}
