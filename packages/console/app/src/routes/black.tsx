import { A, createAsync, RouteSectionProps } from "@solidjs/router"
import { Title, Meta } from "@solidjs/meta"
import { createMemo, createSignal } from "solid-js"
import { github } from "~/lib/github"
import { config } from "~/config"
import { useLanguage } from "~/context/language"
import { LanguagePicker } from "~/component/language-picker"
import { useI18n } from "~/context/i18n"
import Spotlight, { defaultConfig, type SpotlightAnimationState } from "~/component/spotlight"
import { LocaleLinks } from "~/component/locale-links"
import "./black.css"

export default function BlackLayout(props: RouteSectionProps) {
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

  const [spotlightAnimationState, setSpotlightAnimationState] = createSignal<SpotlightAnimationState>({
    time: 0,
    intensity: 0.5,
    pulseValue: 1,
  })

  const svgLightingValues = createMemo(() => {
    const state = spotlightAnimationState()
    const t = state.time

    const wave1 = Math.sin(t * 1.5) * 0.5 + 0.5
    const wave2 = Math.sin(t * 2.3 + 1.2) * 0.5 + 0.5
    const wave3 = Math.sin(t * 0.8 + 2.5) * 0.5 + 0.5

    const shimmerPos = Math.sin(t * 0.7) * 0.5 + 0.5
    const glowIntensity = Math.max(state.intensity * state.pulseValue * 0.35, 0.15)
    const fillOpacity = Math.max(0.1 + wave1 * 0.08 * state.pulseValue, 0.12)
    const strokeBrightness = Math.max(55 + wave2 * 25 * state.pulseValue, 60)

    const shimmerIntensity = Math.max(wave3 * 0.15 * state.pulseValue, 0.08)

    return {
      glowIntensity,
      fillOpacity,
      strokeBrightness,
      shimmerPos,
      shimmerIntensity,
    }
  })

  const svgLightingStyle = createMemo(() => {
    const values = svgLightingValues()
    return {
      "--hero-black-glow-intensity": values.glowIntensity.toFixed(3),
      "--hero-black-stroke-brightness": `${values.strokeBrightness.toFixed(0)}%`,
    } as Record<string, string>
  })

  const handleAnimationFrame = (state: SpotlightAnimationState) => {
    setSpotlightAnimationState(state)
  }

  const spotlightConfig = () => defaultConfig

  return (
    <div data-page="black">
      <Title>{i18n.t("black.meta.title")}</Title>
      <Meta name="description" content={i18n.t("black.meta.description")} />
      <LocaleLinks path="/black" />
      <Meta property="og:type" content="website" />
      <Meta property="og:url" content={`${config.baseUrl}${language.route("/black")}`} />
      <Meta property="og:title" content={i18n.t("black.meta.title")} />
      <Meta property="og:description" content={i18n.t("black.meta.description")} />
      <Meta property="og:image" content="/social-share-black.png" />
      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:title" content={i18n.t("black.meta.title")} />
      <Meta name="twitter:description" content={i18n.t("black.meta.description")} />
      <Meta name="twitter:image" content="/social-share-black.png" />

      <Spotlight config={spotlightConfig} class="header-spotlight" onAnimationFrame={handleAnimationFrame} />

      <header data-component="header">
        <A href={language.route("/")} data-component="header-logo">
          <svg xmlns="http://www.w3.org/2000/svg" width="179" height="32" viewBox="0 0 179 32" fill="none">
            <title>OpenWriter</title>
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
        </A>
      </header>
      <main data-component="content">
        <div data-slot="hero">
          <h1>{i18n.t("black.hero.title")}</h1>
          <p>{i18n.t("black.hero.subtitle")}</p>
        </div>
        <div data-slot="hero-black" style={svgLightingStyle()}>
          <svg width="591" height="90" viewBox="0 0 591 90" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient
                id="hero-black-fill-gradient"
                x1="290.82"
                y1="1.57422"
                x2="290.82"
                y2="87.0326"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="white" />
                <stop offset="1" stop-color="white" stop-opacity="0" />
              </linearGradient>

              <linearGradient
                id="hero-black-stroke-gradient"
                x1="290.82"
                y1="2.03255"
                x2="290.82"
                y2="87.0325"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color={`hsl(0 0% ${svgLightingValues().strokeBrightness}%)`} />
                <stop offset="1" stop-color="white" stop-opacity="0" />
              </linearGradient>

              <linearGradient
                id="hero-black-shimmer-gradient"
                x1="0"
                y1="0"
                x2="591"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset={Math.max(0, svgLightingValues().shimmerPos - 0.12)} stop-color="transparent" />
                <stop
                  offset={svgLightingValues().shimmerPos}
                  stop-color={`rgba(255, 255, 255, ${svgLightingValues().shimmerIntensity})`}
                />
                <stop offset={Math.min(1, svgLightingValues().shimmerPos + 0.12)} stop-color="transparent" />
              </linearGradient>

              <linearGradient
                id="hero-black-top-glow"
                x1="290.82"
                y1="0"
                x2="290.82"
                y2="45"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stop-color={`rgba(255, 255, 255, ${svgLightingValues().glowIntensity})`} />
                <stop offset="1" stop-color="transparent" />
              </linearGradient>

              <linearGradient
                id="hero-black-shimmer-mask"
                x1="290.82"
                y1="0"
                x2="290.82"
                y2="50"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stop-color="white" />
                <stop offset="0.8" stop-color="white" stop-opacity="0.5" />
                <stop offset="1" stop-color="white" stop-opacity="0" />
              </linearGradient>

              <mask id="shimmer-top-mask">
                <rect x="0" y="0" width="591" height="90" fill="url(#hero-black-shimmer-mask)" />
              </mask>
            </defs>
            <g transform="translate(44.8 0) scale(2.142857)" data-slot="black-base" fill="url(#hero-black-fill-gradient)" fill-opacity={svgLightingValues().fillOpacity} stroke="url(#hero-black-stroke-gradient)" stroke-width="0.7">
              <rect x="6.30" y="7.50" width="10.80" height="5.40"/>
<rect x="0.90" y="12.90" width="5.40" height="5.40"/>
<rect x="17.10" y="12.90" width="5.40" height="5.40"/>
<rect x="0.90" y="18.30" width="5.40" height="5.40"/>
<rect x="17.10" y="18.30" width="5.40" height="5.40"/>
<rect x="0.90" y="23.70" width="5.40" height="5.40"/>
<rect x="17.10" y="23.70" width="5.40" height="5.40"/>
<rect x="6.30" y="29.10" width="10.80" height="5.40"/>
<rect x="6.30" y="12.90" width="10.80" height="16.20"/>
<rect x="24.30" y="7.50" width="16.20" height="5.40"/>
<rect x="24.30" y="12.90" width="5.40" height="5.40"/>
<rect x="40.50" y="12.90" width="5.40" height="5.40"/>
<rect x="24.30" y="18.30" width="5.40" height="5.40"/>
<rect x="40.50" y="18.30" width="5.40" height="5.40"/>
<rect x="24.30" y="23.70" width="16.20" height="5.40"/>
<rect x="24.30" y="29.10" width="5.40" height="5.40"/>
<rect x="24.30" y="34.50" width="5.40" height="5.40"/>
<rect x="29.70" y="12.90" width="10.80" height="10.80"/>
<rect x="53.10" y="7.50" width="10.80" height="5.40"/>
<rect x="47.70" y="12.90" width="5.40" height="5.40"/>
<rect x="63.90" y="12.90" width="5.40" height="5.40"/>
<rect x="47.70" y="18.30" width="16.20" height="5.40"/>
<rect x="47.70" y="23.70" width="5.40" height="5.40"/>
<rect x="53.10" y="29.10" width="10.80" height="5.40"/>
<rect x="53.10" y="12.90" width="5.40" height="5.40"/>
<rect x="71.10" y="7.50" width="5.40" height="5.40"/>
<rect x="87.30" y="7.50" width="5.40" height="5.40"/>
<rect x="71.10" y="12.90" width="10.80" height="5.40"/>
<rect x="87.30" y="12.90" width="5.40" height="5.40"/>
<rect x="71.10" y="18.30" width="5.40" height="5.40"/>
<rect x="81.90" y="18.30" width="10.80" height="5.40"/>
<rect x="71.10" y="23.70" width="5.40" height="5.40"/>
<rect x="87.30" y="23.70" width="5.40" height="5.40"/>
<rect x="71.10" y="29.10" width="5.40" height="5.40"/>
<rect x="87.30" y="29.10" width="5.40" height="5.40"/>
<rect x="94.50" y="7.50" width="5.40" height="5.40"/>
<rect x="110.70" y="7.50" width="5.40" height="5.40"/>
<rect x="94.50" y="12.90" width="5.40" height="5.40"/>
<rect x="110.70" y="12.90" width="5.40" height="5.40"/>
<rect x="94.50" y="18.30" width="5.40" height="5.40"/>
<rect x="110.70" y="18.30" width="5.40" height="5.40"/>
<rect x="94.50" y="23.70" width="5.40" height="5.40"/>
<rect x="105.30" y="23.70" width="10.80" height="5.40"/>
<rect x="99.90" y="29.10" width="10.80" height="5.40"/>
<rect x="117.90" y="7.50" width="5.40" height="5.40"/>
<rect x="128.70" y="7.50" width="10.80" height="5.40"/>
<rect x="117.90" y="12.90" width="10.80" height="5.40"/>
<rect x="134.10" y="12.90" width="5.40" height="5.40"/>
<rect x="117.90" y="18.30" width="5.40" height="5.40"/>
<rect x="117.90" y="23.70" width="5.40" height="5.40"/>
<rect x="117.90" y="29.10" width="5.40" height="5.40"/>
<rect x="141.30" y="7.50" width="10.80" height="5.40"/>
<rect x="146.70" y="12.90" width="5.40" height="5.40"/>
<rect x="146.70" y="18.30" width="5.40" height="5.40"/>
<rect x="146.70" y="23.70" width="5.40" height="5.40"/>
<rect x="141.30" y="29.10" width="10.80" height="5.40"/>
<rect x="170.10" y="7.50" width="5.40" height="5.40"/>
<rect x="164.70" y="12.90" width="16.20" height="5.40"/>
<rect x="170.10" y="18.30" width="5.40" height="5.40"/>
<rect x="170.10" y="23.70" width="5.40" height="5.40"/>
<rect x="170.10" y="29.10" width="5.40" height="5.40"/>
<rect x="193.50" y="7.50" width="10.80" height="5.40"/>
<rect x="188.10" y="12.90" width="5.40" height="5.40"/>
<rect x="204.30" y="12.90" width="5.40" height="5.40"/>
<rect x="188.10" y="18.30" width="16.20" height="5.40"/>
<rect x="188.10" y="23.70" width="5.40" height="5.40"/>
<rect x="193.50" y="29.10" width="10.80" height="5.40"/>
<rect x="193.50" y="12.90" width="5.40" height="5.40"/>
<rect x="211.50" y="7.50" width="5.40" height="5.40"/>
<rect x="222.30" y="7.50" width="10.80" height="5.40"/>
<rect x="211.50" y="12.90" width="10.80" height="5.40"/>
<rect x="227.70" y="12.90" width="5.40" height="5.40"/>
<rect x="211.50" y="18.30" width="5.40" height="5.40"/>
<rect x="211.50" y="23.70" width="5.40" height="5.40"/>
<rect x="211.50" y="29.10" width="5.40" height="5.40"/>
            </g>
            <g transform="translate(44.8 0) scale(2.142857)" data-slot="black-glow" fill="url(#hero-black-top-glow)" stroke="none">
              <rect x="6.30" y="7.50" width="10.80" height="5.40"/>
<rect x="0.90" y="12.90" width="5.40" height="5.40"/>
<rect x="17.10" y="12.90" width="5.40" height="5.40"/>
<rect x="0.90" y="18.30" width="5.40" height="5.40"/>
<rect x="17.10" y="18.30" width="5.40" height="5.40"/>
<rect x="0.90" y="23.70" width="5.40" height="5.40"/>
<rect x="17.10" y="23.70" width="5.40" height="5.40"/>
<rect x="6.30" y="29.10" width="10.80" height="5.40"/>
<rect x="6.30" y="12.90" width="10.80" height="16.20"/>
<rect x="24.30" y="7.50" width="16.20" height="5.40"/>
<rect x="24.30" y="12.90" width="5.40" height="5.40"/>
<rect x="40.50" y="12.90" width="5.40" height="5.40"/>
<rect x="24.30" y="18.30" width="5.40" height="5.40"/>
<rect x="40.50" y="18.30" width="5.40" height="5.40"/>
<rect x="24.30" y="23.70" width="16.20" height="5.40"/>
<rect x="24.30" y="29.10" width="5.40" height="5.40"/>
<rect x="24.30" y="34.50" width="5.40" height="5.40"/>
<rect x="29.70" y="12.90" width="10.80" height="10.80"/>
<rect x="53.10" y="7.50" width="10.80" height="5.40"/>
<rect x="47.70" y="12.90" width="5.40" height="5.40"/>
<rect x="63.90" y="12.90" width="5.40" height="5.40"/>
<rect x="47.70" y="18.30" width="16.20" height="5.40"/>
<rect x="47.70" y="23.70" width="5.40" height="5.40"/>
<rect x="53.10" y="29.10" width="10.80" height="5.40"/>
<rect x="53.10" y="12.90" width="5.40" height="5.40"/>
<rect x="71.10" y="7.50" width="5.40" height="5.40"/>
<rect x="87.30" y="7.50" width="5.40" height="5.40"/>
<rect x="71.10" y="12.90" width="10.80" height="5.40"/>
<rect x="87.30" y="12.90" width="5.40" height="5.40"/>
<rect x="71.10" y="18.30" width="5.40" height="5.40"/>
<rect x="81.90" y="18.30" width="10.80" height="5.40"/>
<rect x="71.10" y="23.70" width="5.40" height="5.40"/>
<rect x="87.30" y="23.70" width="5.40" height="5.40"/>
<rect x="71.10" y="29.10" width="5.40" height="5.40"/>
<rect x="87.30" y="29.10" width="5.40" height="5.40"/>
<rect x="94.50" y="7.50" width="5.40" height="5.40"/>
<rect x="110.70" y="7.50" width="5.40" height="5.40"/>
<rect x="94.50" y="12.90" width="5.40" height="5.40"/>
<rect x="110.70" y="12.90" width="5.40" height="5.40"/>
<rect x="94.50" y="18.30" width="5.40" height="5.40"/>
<rect x="110.70" y="18.30" width="5.40" height="5.40"/>
<rect x="94.50" y="23.70" width="5.40" height="5.40"/>
<rect x="105.30" y="23.70" width="10.80" height="5.40"/>
<rect x="99.90" y="29.10" width="10.80" height="5.40"/>
<rect x="117.90" y="7.50" width="5.40" height="5.40"/>
<rect x="128.70" y="7.50" width="10.80" height="5.40"/>
<rect x="117.90" y="12.90" width="10.80" height="5.40"/>
<rect x="134.10" y="12.90" width="5.40" height="5.40"/>
<rect x="117.90" y="18.30" width="5.40" height="5.40"/>
<rect x="117.90" y="23.70" width="5.40" height="5.40"/>
<rect x="117.90" y="29.10" width="5.40" height="5.40"/>
<rect x="141.30" y="7.50" width="10.80" height="5.40"/>
<rect x="146.70" y="12.90" width="5.40" height="5.40"/>
<rect x="146.70" y="18.30" width="5.40" height="5.40"/>
<rect x="146.70" y="23.70" width="5.40" height="5.40"/>
<rect x="141.30" y="29.10" width="10.80" height="5.40"/>
<rect x="170.10" y="7.50" width="5.40" height="5.40"/>
<rect x="164.70" y="12.90" width="16.20" height="5.40"/>
<rect x="170.10" y="18.30" width="5.40" height="5.40"/>
<rect x="170.10" y="23.70" width="5.40" height="5.40"/>
<rect x="170.10" y="29.10" width="5.40" height="5.40"/>
<rect x="193.50" y="7.50" width="10.80" height="5.40"/>
<rect x="188.10" y="12.90" width="5.40" height="5.40"/>
<rect x="204.30" y="12.90" width="5.40" height="5.40"/>
<rect x="188.10" y="18.30" width="16.20" height="5.40"/>
<rect x="188.10" y="23.70" width="5.40" height="5.40"/>
<rect x="193.50" y="29.10" width="10.80" height="5.40"/>
<rect x="193.50" y="12.90" width="5.40" height="5.40"/>
<rect x="211.50" y="7.50" width="5.40" height="5.40"/>
<rect x="222.30" y="7.50" width="10.80" height="5.40"/>
<rect x="211.50" y="12.90" width="10.80" height="5.40"/>
<rect x="227.70" y="12.90" width="5.40" height="5.40"/>
<rect x="211.50" y="18.30" width="5.40" height="5.40"/>
<rect x="211.50" y="23.70" width="5.40" height="5.40"/>
<rect x="211.50" y="29.10" width="5.40" height="5.40"/>
            </g>
            <g transform="translate(44.8 0) scale(2.142857)" data-slot="black-shimmer" fill="url(#hero-black-shimmer-gradient)" stroke="none" mask="url(#shimmer-top-mask)" style={{ "mix-blend-mode": "overlay" }}>
              <rect x="6.30" y="7.50" width="10.80" height="5.40"/>
<rect x="0.90" y="12.90" width="5.40" height="5.40"/>
<rect x="17.10" y="12.90" width="5.40" height="5.40"/>
<rect x="0.90" y="18.30" width="5.40" height="5.40"/>
<rect x="17.10" y="18.30" width="5.40" height="5.40"/>
<rect x="0.90" y="23.70" width="5.40" height="5.40"/>
<rect x="17.10" y="23.70" width="5.40" height="5.40"/>
<rect x="6.30" y="29.10" width="10.80" height="5.40"/>
<rect x="6.30" y="12.90" width="10.80" height="16.20"/>
<rect x="24.30" y="7.50" width="16.20" height="5.40"/>
<rect x="24.30" y="12.90" width="5.40" height="5.40"/>
<rect x="40.50" y="12.90" width="5.40" height="5.40"/>
<rect x="24.30" y="18.30" width="5.40" height="5.40"/>
<rect x="40.50" y="18.30" width="5.40" height="5.40"/>
<rect x="24.30" y="23.70" width="16.20" height="5.40"/>
<rect x="24.30" y="29.10" width="5.40" height="5.40"/>
<rect x="24.30" y="34.50" width="5.40" height="5.40"/>
<rect x="29.70" y="12.90" width="10.80" height="10.80"/>
<rect x="53.10" y="7.50" width="10.80" height="5.40"/>
<rect x="47.70" y="12.90" width="5.40" height="5.40"/>
<rect x="63.90" y="12.90" width="5.40" height="5.40"/>
<rect x="47.70" y="18.30" width="16.20" height="5.40"/>
<rect x="47.70" y="23.70" width="5.40" height="5.40"/>
<rect x="53.10" y="29.10" width="10.80" height="5.40"/>
<rect x="53.10" y="12.90" width="5.40" height="5.40"/>
<rect x="71.10" y="7.50" width="5.40" height="5.40"/>
<rect x="87.30" y="7.50" width="5.40" height="5.40"/>
<rect x="71.10" y="12.90" width="10.80" height="5.40"/>
<rect x="87.30" y="12.90" width="5.40" height="5.40"/>
<rect x="71.10" y="18.30" width="5.40" height="5.40"/>
<rect x="81.90" y="18.30" width="10.80" height="5.40"/>
<rect x="71.10" y="23.70" width="5.40" height="5.40"/>
<rect x="87.30" y="23.70" width="5.40" height="5.40"/>
<rect x="71.10" y="29.10" width="5.40" height="5.40"/>
<rect x="87.30" y="29.10" width="5.40" height="5.40"/>
<rect x="94.50" y="7.50" width="5.40" height="5.40"/>
<rect x="110.70" y="7.50" width="5.40" height="5.40"/>
<rect x="94.50" y="12.90" width="5.40" height="5.40"/>
<rect x="110.70" y="12.90" width="5.40" height="5.40"/>
<rect x="94.50" y="18.30" width="5.40" height="5.40"/>
<rect x="110.70" y="18.30" width="5.40" height="5.40"/>
<rect x="94.50" y="23.70" width="5.40" height="5.40"/>
<rect x="105.30" y="23.70" width="10.80" height="5.40"/>
<rect x="99.90" y="29.10" width="10.80" height="5.40"/>
<rect x="117.90" y="7.50" width="5.40" height="5.40"/>
<rect x="128.70" y="7.50" width="10.80" height="5.40"/>
<rect x="117.90" y="12.90" width="10.80" height="5.40"/>
<rect x="134.10" y="12.90" width="5.40" height="5.40"/>
<rect x="117.90" y="18.30" width="5.40" height="5.40"/>
<rect x="117.90" y="23.70" width="5.40" height="5.40"/>
<rect x="117.90" y="29.10" width="5.40" height="5.40"/>
<rect x="141.30" y="7.50" width="10.80" height="5.40"/>
<rect x="146.70" y="12.90" width="5.40" height="5.40"/>
<rect x="146.70" y="18.30" width="5.40" height="5.40"/>
<rect x="146.70" y="23.70" width="5.40" height="5.40"/>
<rect x="141.30" y="29.10" width="10.80" height="5.40"/>
<rect x="170.10" y="7.50" width="5.40" height="5.40"/>
<rect x="164.70" y="12.90" width="16.20" height="5.40"/>
<rect x="170.10" y="18.30" width="5.40" height="5.40"/>
<rect x="170.10" y="23.70" width="5.40" height="5.40"/>
<rect x="170.10" y="29.10" width="5.40" height="5.40"/>
<rect x="193.50" y="7.50" width="10.80" height="5.40"/>
<rect x="188.10" y="12.90" width="5.40" height="5.40"/>
<rect x="204.30" y="12.90" width="5.40" height="5.40"/>
<rect x="188.10" y="18.30" width="16.20" height="5.40"/>
<rect x="188.10" y="23.70" width="5.40" height="5.40"/>
<rect x="193.50" y="29.10" width="10.80" height="5.40"/>
<rect x="193.50" y="12.90" width="5.40" height="5.40"/>
<rect x="211.50" y="7.50" width="5.40" height="5.40"/>
<rect x="222.30" y="7.50" width="10.80" height="5.40"/>
<rect x="211.50" y="12.90" width="10.80" height="5.40"/>
<rect x="227.70" y="12.90" width="5.40" height="5.40"/>
<rect x="211.50" y="18.30" width="5.40" height="5.40"/>
<rect x="211.50" y="23.70" width="5.40" height="5.40"/>
<rect x="211.50" y="29.10" width="5.40" height="5.40"/>
            </g>
          </svg>
        </div>
        {props.children}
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
