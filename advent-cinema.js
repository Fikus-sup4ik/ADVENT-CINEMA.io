/*!
 * ADVENT CINEMA 2026 — рождественский адвент-календарь для Lampa
 * Версия: 1.0.0
 * 31 день · 31 проверенный фильм TMDB · снегопад · звук · пульт ТВ
 * Установка: Lampa → Настройки → Плагины → Добавить плагин по ссылке
 * Исходники: см. README.md
 */
(function () {
'use strict';

var CSS_TEXT = "﻿/* =============================================================================\n   ADVENT CINEMA 2026 — stylesheet\n   Designed as a fixed 1920x1080 stage that JS scales to the viewport, so the\n   composition never breaks on odd resolutions. All motion is transform/opacity\n   based; nothing animates layout.\n   ============================================================================= */\n\n.ac-root {\n  position: fixed;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  overflow: hidden;\n  background: #02050c;\n  color: #eef4ff;\n  font-family: 'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;\n  font-size: 16px;\n  -webkit-font-smoothing: antialiased;\n  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);\n  user-select: none;\n  -webkit-user-select: none;\n  z-index: 800;\n}\n\n.ac-root * {\n  box-sizing: border-box;\n}\n\n.ac-stage {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 1920px;\n  height: 1080px;\n  transform-origin: 0 0;\n  overflow: hidden;\n}\n\n/* ------------------------------------------------------------------ scene -- */\n\n.ac-scene {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  background-image: url('none');\n  background-size: cover;\n  background-position: center center;\n  background-color: #06101f;\n  transform: translateZ(0);\n}\n\n.ac-scene-tint {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  background:\n    radial-gradient(ellipse 1240px 640px at 50% 48%, rgba(2, 7, 16, 0.42), rgba(2, 7, 16, 0) 72%),\n    linear-gradient(180deg, rgba(1, 4, 10, 0.34) 0%, rgba(1, 4, 10, 0) 24%, rgba(1, 4, 10, 0) 66%, rgba(1, 4, 10, 0.62) 100%);\n}\n\n.ac-aurora {\n  position: absolute;\n  left: -10%;\n  top: -18%;\n  width: 120%;\n  height: 62%;\n  background:\n    radial-gradient(ellipse 46% 42% at 32% 40%, rgba(61, 235, 176, 0.20), rgba(61, 235, 176, 0) 70%),\n    radial-gradient(ellipse 34% 34% at 56% 34%, rgba(139, 108, 255, 0.16), rgba(139, 108, 255, 0) 72%),\n    radial-gradient(ellipse 30% 26% at 72% 44%, rgba(94, 231, 245, 0.10), rgba(94, 231, 245, 0) 70%);\n  filter: blur(26px);\n  opacity: 0.95;\n  animation: acAurora 16s ease-in-out infinite alternate;\n  will-change: opacity, transform;\n  pointer-events: none;\n}\n\n@keyframes acAurora {\n  0% { opacity: 0.7; transform: translate3d(0, 0, 0) scale(1); }\n  100% { opacity: 1; transform: translate3d(-1.2%, 1.4%, 0) scale(1.04); }\n}\n\n.ac-bokeh {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  pointer-events: none;\n  overflow: hidden;\n}\n\n.ac-bokeh i {\n  position: absolute;\n  display: block;\n  border-radius: 50%;\n  background: radial-gradient(circle, rgba(255, 220, 160, 0.55), rgba(255, 190, 110, 0.14) 55%, rgba(255, 190, 110, 0) 72%);\n  filter: blur(2px);\n  animation: acFloat 14s ease-in-out infinite alternate;\n  opacity: 0.55;\n}\n\n.ac-bokeh i:nth-child(1) { left: 3%; top: 64%; width: 12px; height: 12px; animation-delay: -1s; }\n.ac-bokeh i:nth-child(2) { left: 8%; top: 72%; width: 8px; height: 8px; animation-delay: -4s; }\n.ac-bokeh i:nth-child(3) { left: 14%; top: 58%; width: 16px; height: 16px; animation-delay: -7s; opacity: 0.3; }\n.ac-bokeh i:nth-child(4) { right: 6%; top: 68%; width: 14px; height: 14px; animation-delay: -2s; }\n.ac-bokeh i:nth-child(5) { right: 12%; top: 76%; width: 9px; height: 9px; animation-delay: -5s; }\n.ac-bokeh i:nth-child(6) { right: 3%; top: 58%; width: 18px; height: 18px; animation-delay: -9s; opacity: 0.28; }\n.ac-bokeh i:nth-child(7) { left: 46%; top: 86%; width: 10px; height: 10px; animation-delay: -3s; opacity: 0.25; }\n.ac-bokeh i:nth-child(8) { left: 62%; top: 90%; width: 7px; height: 7px; animation-delay: -6s; opacity: 0.2; }\n\n@keyframes acFloat {\n  0% { transform: translate3d(0, 0, 0); opacity: 0.2; }\n  50% { opacity: 0.65; }\n  100% { transform: translate3d(6px, -22px, 0); opacity: 0.35; }\n}\n\n.ac-snow {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  z-index: 4;\n}\n\n.ac-vignette {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  pointer-events: none;\n  background:\n    radial-gradient(ellipse 80% 74% at 50% 46%, rgba(0, 0, 0, 0) 46%, rgba(0, 0, 0, 0.26) 80%, rgba(0, 0, 0, 0.52) 100%),\n    linear-gradient(180deg, rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0) 18%, rgba(0, 0, 0, 0) 80%, rgba(0, 0, 0, 0.5));\n  z-index: 5;\n}\n\n/* ------------------------------------------------------------------- top -- */\n\n.ac-top {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 1920px;\n  height: 216px;\n  z-index: 20;\n}\n\n.ac-brand {\n  position: absolute;\n  left: 44px;\n  top: 34px;\n  width: 232px;\n  color: #fff6e2;\n  line-height: 1;\n}\n\n.ac-brand__ico {\n  position: absolute;\n  left: 0;\n  top: 2px;\n  width: 40px;\n  height: 40px;\n  color: #cfe4ff;\n  opacity: 0.92;\n  filter: drop-shadow(0 0 10px rgba(160, 210, 255, 0.45));\n}\n\n.ac-brand__ico svg {\n  width: 40px;\n  height: 40px;\n}\n\n.ac-brand__txt {\n  display: block;\n  margin-left: 54px;\n  font-size: 17px;\n  font-weight: 800;\n  letter-spacing: 3.6px;\n  color: #eaf2ff;\n  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.7);\n}\n\n.ac-brand__txt b {\n  display: block;\n  font-weight: 800;\n  letter-spacing: 3.6px;\n}\n\n.ac-brand__sub {\n  display: block;\n  margin-left: 54px;\n  margin-top: 7px;\n  font-size: 10px;\n  letter-spacing: 3.4px;\n  font-weight: 600;\n  color: #9fb6d6;\n}\n\n.ac-titles::before {\n  content: '';\n  position: absolute;\n  left: 50%;\n  top: -40px;\n  width: 940px;\n  height: 240px;\n  margin-left: -470px;\n  background: radial-gradient(ellipse 50% 46% at 50% 42%, rgba(255, 198, 100, 0.22), rgba(255, 198, 100, 0.06) 48%, rgba(255, 198, 100, 0) 72%);\n  filter: blur(18px);\n  pointer-events: none;\n}\n\n.ac-titles {\n  position: absolute;\n  left: 50%;\n  top: 26px;\n  width: 1240px;\n  margin-left: -620px;\n  text-align: center;\n}\n\n.ac-title {\n  position: relative;\n  margin: 0;\n  font-size: 78px;\n  line-height: 1.02;\n  font-weight: 900;\n  letter-spacing: 7px;\n  padding-left: 7px;\n  white-space: nowrap;\n  font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;\n  background: linear-gradient(180deg, #ffffff 0%, #fff8e4 22%, #ffe8b4 42%, #f8cd7c 62%, #e0a63f 82%, #ffe9b8 100%);\n  -webkit-background-clip: text;\n  background-clip: text;\n  -webkit-text-fill-color: transparent;\n  color: #ffe9b8;\n  filter:\n    drop-shadow(0 2px 0 rgba(96, 56, 10, 0.9))\n    drop-shadow(0 5px 0 rgba(58, 30, 4, 0.75))\n    drop-shadow(0 9px 16px rgba(0, 0, 0, 0.55))\n    drop-shadow(0 0 38px rgba(255, 196, 96, 0.3));\n}\n\n\n.ac-title::after {\n  content: attr(data-text);\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  color: #ffffff;\n  -webkit-text-fill-color: #ffffff;\n  -webkit-clip-path: inset(0 0 55% 0);\n  clip-path: inset(0 0 55% 0);\n  opacity: 0.3;\n  filter: blur(0.8px);\n  pointer-events: none;\n}\n\n.ac-subtitle {\n  position: relative;\n  font-family: 'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;\n  display: inline-block;\n  margin-top: 8px;\n  padding: 6px 24px 7px;\n  font-size: 13.5px;\n  font-weight: 700;\n  letter-spacing: 4.2px;\n  text-transform: uppercase;\n  color: #ffe6b4;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);\n  background: linear-gradient(180deg, rgba(120, 24, 20, 0.72), rgba(72, 12, 12, 0.72));\n  border-top: 1px solid rgba(255, 214, 140, 0.55);\n  border-bottom: 1px solid rgba(255, 214, 140, 0.28);\n  border-radius: 4px;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);\n}\n\n.ac-clocks {\n  position: absolute;\n  right: 40px;\n  top: 30px;\n  display: flex;\n  align-items: stretch;\n  height: 88px;\n}\n\n.ac-clock {\n  position: relative;\n  display: flex;\n  align-items: center;\n  min-width: 208px;\n  height: 88px;\n  padding: 0 18px 0 14px;\n  margin-left: 12px;\n  border-radius: 16px;\n  background: linear-gradient(180deg, rgba(20, 34, 56, 0.92), rgba(7, 14, 26, 0.92));\n  border: 1px solid rgba(150, 186, 235, 0.16);\n  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.07);\n}\n\n.ac-clock__ico {\n  width: 40px;\n  height: 40px;\n  margin-right: 12px;\n  border-radius: 11px;\n  color: #ffd98a;\n  background: rgba(255, 196, 96, 0.08);\n  border: 1px solid rgba(255, 205, 120, 0.16);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex: 0 0 auto;\n}\n\n.ac-clock__label {\n  font-size: 11px;\n  letter-spacing: 1.6px;\n  text-transform: uppercase;\n  color: #9fb2ca;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\n.ac-clock__value {\n  margin-top: 4px;\n  font-size: 26px;\n  font-weight: 800;\n  letter-spacing: 1px;\n  color: #ffe1a0;\n  font-variant-numeric: tabular-nums;\n  text-shadow: 0 0 18px rgba(255, 190, 90, 0.35);\n  white-space: nowrap;\n}\n\n.ac-clock--date .ac-clock__value {\n  color: #eaf2ff;\n  font-size: 21px;\n  letter-spacing: 0.2px;\n  text-shadow: none;\n}\n\n/* ---------------------------------------------------------------- layout -- */\n\n.ac-content {\n  position: absolute;\n  left: 40px;\n  top: 222px;\n  width: 1840px;\n  height: 756px;\n  z-index: 20;\n  display: flex;\n  align-items: stretch;\n  justify-content: space-between;\n}\n\n.ac-side {\n  position: relative;\n  width: 276px;\n  flex: 0 0 276px;\n  padding: 8px;\n  border-radius: 22px;\n  background: linear-gradient(180deg, rgba(14, 25, 42, 0.72), rgba(6, 12, 23, 0.82));\n  border: 1px solid rgba(140, 176, 224, 0.12);\n  box-shadow: 0 28px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05);\n}\n\n.ac-nav {\n  display: flex;\n  flex-direction: column;\n}\n\n.ac-nav__item {\n  position: relative;\n  display: flex;\n  align-items: center;\n  height: 64px;\n  margin-bottom: 8px;\n  padding: 0 14px;\n  border: 1px solid rgba(255, 255, 255, 0);\n  border-radius: 14px;\n  color: #c9d8ec;\n  font-size: 19px;\n  font-weight: 600;\n  letter-spacing: 0.2px;\n  background: transparent;\n  cursor: pointer;\n  outline: none;\n  transition: background 0.22s ease, transform 0.22s ease, color 0.22s ease, box-shadow 0.22s ease;\n}\n\n.ac-nav__item:last-child {\n  margin-bottom: 0;\n}\n\n.ac-nav__item .ac-nav__ico {\n  width: 26px;\n  height: 26px;\n  margin-right: 14px;\n  color: #9fb6d6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex: 0 0 26px;\n  transition: color 0.22s ease;\n}\n\n.ac-nav__item.is-active {\n  color: #fff6e2;\n  background: linear-gradient(90deg, rgba(255, 196, 96, 0.16), rgba(255, 196, 96, 0.02));\n  border-color: rgba(255, 208, 130, 0.4);\n  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 236, 200, 0.14);\n}\n\n.ac-nav__item.is-active .ac-nav__ico {\n  color: #ffd98a;\n}\n\n.ac-nav__item.is-active::before {\n  content: '';\n  position: absolute;\n  left: 0;\n  top: 14px;\n  bottom: 14px;\n  width: 3px;\n  border-radius: 3px;\n  background: linear-gradient(180deg, #ffeab4, #e2ae4d);\n  box-shadow: 0 0 14px rgba(255, 196, 96, 0.7);\n}\n\n.ac-nav__item.is-focus {\n  transform: translateX(3px);\n  background: linear-gradient(90deg, rgba(255, 214, 140, 0.24), rgba(255, 196, 96, 0.06));\n  border-color: rgba(255, 224, 168, 0.95);\n  box-shadow: 0 0 0 2px rgba(255, 214, 140, 0.55), 0 12px 30px rgba(0, 0, 0, 0.45), 0 0 30px rgba(255, 190, 90, 0.22);\n}\n\n.ac-nav__item.is-focus .ac-nav__ico {\n  color: #ffe3a8;\n}\n\n.ac-nav__badge {\n  margin-left: auto;\n  min-width: 24px;\n  height: 24px;\n  padding: 0 7px;\n  border-radius: 12px;\n  background: linear-gradient(180deg, #f5d283, #c08a2c);\n  color: #2a1804;\n  font-size: 12px;\n  font-weight: 800;\n  font-style: normal;\n  display: none;\n  align-items: center;\n  justify-content: center;\n}\n\n.ac-nav__badge.is-on {\n  display: inline-flex;\n}\n\n.ac-side__note {\n  position: absolute;\n  left: 18px;\n  right: 18px;\n  bottom: 16px;\n  font-size: 12.5px;\n  line-height: 1.5;\n  color: #93a6bf;\n  letter-spacing: 0.3px;\n}\n\n.ac-main {\n  position: relative;\n  flex: 1 1 auto;\n  margin: 0 20px;\n  min-width: 0;\n}\n\n.ac-view {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n  display: none;\n}\n\n.ac-view.is-on {\n  display: block;\n}\n\n.ac-view--calendar {\n  padding-top: 2px;\n}\n\n/* ------------------------------------------------------------------ grid -- */\n\n.ac-grid {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: flex-start;\n  width: 1076px;\n}\n\n.ac-cell {\n  position: relative;\n  width: 146px;\n  height: 150px;\n  margin: 0 8px 0 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  outline: none;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 16px;\n  transition: transform 0.24s cubic-bezier(0.2, 0.7, 0.3, 1);\n}\n\n.ac-cell:nth-child(7n) {\n  margin-right: 0;\n}\n\n.ac-cell.is-focus {\n  transform: translateY(-4px) scale(1.05);\n}\n\n.ac-cell.is-focus::after {\n  content: '';\n  position: absolute;\n  left: 3px;\n  top: 3px;\n  right: 3px;\n  bottom: 3px;\n  border-radius: 20px;\n  border: 2px solid rgba(255, 231, 176, 0.8);\n  box-shadow: 0 0 0 4px rgba(255, 190, 90, 0.14), 0 0 34px rgba(255, 190, 90, 0.35), inset 0 0 24px rgba(255, 190, 90, 0.12);\n  pointer-events: none;\n}\n\n/* ------------------------------------------------------------------ gift -- */\n\n.ac-gift {\n  position: relative;\n  width: 136px;\n  height: 138px;\n  transform: perspective(720px) rotateY(-7deg) rotateX(2deg);\n  transform-style: preserve-3d;\n}\n\n.ac-gift__halo {\n  position: absolute;\n  left: -26px;\n  top: -24px;\n  right: -26px;\n  bottom: -16px;\n  border-radius: 50%;\n  background: radial-gradient(closest-side, rgba(255, 205, 120, 0.55), rgba(255, 165, 60, 0.16) 58%, rgba(255, 165, 60, 0) 76%);\n  opacity: 0;\n  transition: opacity 0.3s ease;\n  pointer-events: none;\n}\n\n.ac-cell.is-focus .ac-gift__halo,\n.ac-gift.is-today .ac-gift__halo {\n  opacity: 1;\n}\n\n.ac-gift__shadow {\n  position: absolute;\n  left: 8px;\n  right: 8px;\n  bottom: -2px;\n  height: 24px;\n  background: radial-gradient(closest-side, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0) 72%);\n  filter: blur(3px);\n}\n\n.ac-gift__body {\n  position: absolute;\n  left: 6px;\n  top: 48px;\n  width: 124px;\n  height: 86px;\n  border-radius: 6px;\n  background: linear-gradient(158deg, #e23a47 0%, #bd1729 34%, #92101f 68%, #5d0712 100%);\n  box-shadow:\n    inset 0 2px 0 rgba(255, 255, 255, 0.22),\n    inset -16px 0 24px rgba(0, 0, 0, 0.45),\n    inset 16px 0 20px rgba(255, 140, 130, 0.1),\n    0 12px 20px rgba(0, 0, 0, 0.5);\n}\n\n.ac-cell[data-pal='2'] .ac-gift__body {\n  background: linear-gradient(158deg, #cf2f46 0%, #a8132c 36%, #7d0d21 70%, #4d0611 100%);\n}\n\n.ac-cell[data-pal='3'] .ac-gift__body {\n  background: linear-gradient(158deg, #e8503f 0%, #c02026 34%, #94101c 68%, #5a0810 100%);\n}\n\n\n.ac-gift__body::after {\n  content: '';\n  position: absolute;\n  left: 50%;\n  top: -1px;\n  bottom: -1px;\n  width: 17px;\n  margin-left: -8.5px;\n  background: linear-gradient(90deg, #7d4f0f, #e6c179 24%, #fff3cf 46%, #d8a94e 68%, #744a0c);\n  box-shadow: 0 0 16px rgba(255, 205, 110, 0.28);\n}\n\n.ac-gift__lid {\n  position: absolute;\n  left: 0;\n  top: 32px;\n  width: 136px;\n  height: 28px;\n  border-radius: 6px;\n  background: linear-gradient(180deg, #f4686f 0%, #d42a3b 44%, #9c1022 100%);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42), 0 9px 14px rgba(0, 0, 0, 0.48);\n  transform: translateZ(6px) rotateX(-7deg);\n  transform-origin: 50% 100%;\n  transition: transform 0.28s ease;\n}\n\n.ac-gift__lid::before {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: -5px;\n  height: 12px;\n  border-radius: 8px 8px 6px 6px;\n  background:\n    radial-gradient(circle 4px at 7% 96%, #ffffff 96%, rgba(255, 255, 255, 0) 100%),\n    radial-gradient(circle 5px at 93% 96%, #ffffff 96%, rgba(255, 255, 255, 0) 100%),\n    linear-gradient(180deg, #ffffff 0%, #f4f9ff 52%, #dfeaf8 100%);\n  box-shadow: 0 2px 5px rgba(10, 18, 30, 0.18);\n  opacity: 0.92;\n}\n\n.ac-gift__lid::after {\n  content: '';\n  position: absolute;\n  left: 50%;\n  top: -8px;\n  width: 14px;\n  height: 44px;\n  margin-left: -7px;\n  background: linear-gradient(90deg, #7d4f0f, #f4dc9f 42%, #c9962f);\n  transform: translateZ(2px);\n}\n\n.ac-gift__bow {\n  position: absolute;\n  left: 50%;\n  top: -12px;\n  width: 92px;\n  height: 42px;\n  margin-left: -46px;\n  transform: translateZ(10px);\n  transition: transform 0.3s ease;\n  filter: drop-shadow(0 4px 5px rgba(0, 0, 0, 0.4));\n}\n\n.ac-gift__bow svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n.ac-gift__num {\n  position: absolute;\n  left: 4px;\n  width: 62px;\n  top: 56px;\n  text-align: center;\n  font-size: 44px;\n  font-weight: 900;\n  line-height: 1;\n  letter-spacing: -2.5px;\n  font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;\n  color: #ffe8ae;\n  text-shadow:\n    0 2px 0 #8a1a1f,\n    0 3px 0 #5e0d12,\n    0 5px 8px rgba(0, 0, 0, 0.55),\n    0 0 18px rgba(255, 200, 110, 0.28);\n}\n.ac-gift__state {\n  position: absolute;\n  right: 6px;\n  bottom: 8px;\n  width: 27px;\n  height: 27px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(10, 8, 10, 0.66);\n  border: 1px solid rgba(255, 216, 150, 0.4);\n  color: #ffd98a;\n  box-shadow: 0 2px 9px rgba(0, 0, 0, 0.5);\n}\n\n.ac-gift__state svg {\n  width: 15px;\n  height: 15px;\n}\n\n.ac-gift__state--open {\n  background: linear-gradient(180deg, rgba(255, 229, 168, 0.98), rgba(214, 164, 70, 0.98));\n  color: #3a2103;\n  border-color: rgba(255, 244, 210, 0.9);\n  box-shadow: 0 0 14px rgba(255, 210, 130, 0.4);\n}\n\n.ac-cell.is-locked .ac-gift__body {\n  background: linear-gradient(158deg, #8d2b33 0%, #6d1620 36%, #4d0d16 72%, #2e060c 100%);\n  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.1), inset -16px 0 24px rgba(0, 0, 0, 0.55), 0 10px 16px rgba(0, 0, 0, 0.5);\n}\n\n.ac-cell.is-locked .ac-gift__lid {\n  background: linear-gradient(180deg, #a83943 0%, #7f1a28 52%, #5a0e18 100%);\n}\n\n.ac-cell.is-locked .ac-gift__num {\n  color: #d9c8a6;\n  opacity: 0.85;\n  text-shadow:\n    0 2px 0 #4a0d11,\n    0 3px 0 #2f070a,\n    0 5px 8px rgba(0, 0, 0, 0.5);\n}\n\n.ac-cell.is-opened .ac-gift__body {\n  filter: saturate(0.9) brightness(0.96);\n}\n\n.ac-cell.is-today .ac-gift__halo {\n  animation: acPulse 2.6s ease-in-out infinite;\n}\n\n@keyframes acPulse {\n  0%, 100% { opacity: 0.5; transform: scale(0.96); }\n  50% { opacity: 1; transform: scale(1.05); }\n}\n\n.ac-cell.is-focus .ac-gift__lid {\n  transform: translateZ(6px) rotateX(-15deg) translateY(-1px);\n}\n\n.ac-cell.is-focus .ac-gift__bow {\n  transform: translateZ(10px) translateY(-3px) scale(1.06);\n}\n/* ---------------------------------------------------------------- detail -- */\n\n.ac-detail {\n  position: relative;\n  width: 424px;\n  flex: 0 0 424px;\n  border-radius: 22px;\n  background: linear-gradient(180deg, rgba(15, 27, 45, 0.86), rgba(6, 12, 22, 0.92));\n  border: 1px solid rgba(150, 186, 235, 0.14);\n  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.06);\n  overflow: hidden;\n}\n\n.ac-detail__sign {\n  font-family: 'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;\n  position: relative;\n  height: 62px;\n  margin: 12px 14px 0;\n  border-radius: 12px;\n  background: linear-gradient(180deg, #6d5326 0%, #8c6b32 26%, #6a4f24 60%, #4a3517 100%);\n  border: 1px solid rgba(255, 219, 150, 0.35);\n  box-shadow: inset 0 1px 0 rgba(255, 244, 210, 0.4), 0 10px 22px rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 26px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  text-transform: uppercase;\n  color: #fff6df;\n  text-shadow: 0 2px 0 rgba(60, 36, 6, 0.65), 0 0 18px rgba(255, 210, 130, 0.3);\n}\n\n.ac-detail__sign::before {\n  content: '';\n  position: absolute;\n  left: 6px;\n  right: 6px;\n  top: 3px;\n  height: 14px;\n  border-radius: 10px;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.85), rgba(235, 245, 255, 0.25) 60%, rgba(235, 245, 255, 0));\n  opacity: 0.7;\n}\n\n.ac-detail__sign::after {\n  content: '';\n  position: absolute;\n  left: 12px;\n  right: 12px;\n  bottom: 5px;\n  height: 2px;\n  background: linear-gradient(90deg, rgba(255, 226, 160, 0), rgba(255, 226, 160, 0.55), rgba(255, 226, 160, 0));\n}\n\n.ac-detail__body {\n  padding: 14px 18px 0;\n  height: 556px;\n}\n\n.ac-detail__poster-wrap {\n  position: relative;\n  width: 218px;\n  height: 318px;\n  margin: 0 auto 12px;\n  border-radius: 12px;\n  overflow: hidden;\n  background: linear-gradient(180deg, #16233a, #080f1c);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 200, 120, 0.12), 0 0 40px rgba(255, 170, 70, 0.12);\n}\n\n.ac-detail__poster-wrap img {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  z-index: 2;\n}\n\n.ac-poster-ph {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: rgba(255, 216, 150, 0.5);\n  background:\n    radial-gradient(ellipse 70% 60% at 50% 34%, rgba(60, 92, 138, 0.5), rgba(8, 15, 27, 0.9) 72%),\n    linear-gradient(180deg, #16233a, #080f1c);\n  z-index: 1;\n}\n\n.ac-poster-ph svg {\n  width: 46px;\n  height: 46px;\n  opacity: 0.75;\n}\n\n.ac-poster-ph span {\n  margin-top: 10px;\n  font-size: 10px;\n  letter-spacing: 3px;\n  text-transform: uppercase;\n  color: rgba(190, 208, 232, 0.55);\n}\n\n.ac-detail__poster-wrap img.is-loaded {\n  opacity: 1;\n}\n\n.ac-detail__poster-wrap.is-hidden img {\n  filter: blur(0);\n  display: none;\n}\n\n.ac-detail__poster-shade {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 46%;\n  background: linear-gradient(180deg, rgba(3, 8, 16, 0), rgba(3, 8, 16, 0.92));\n  pointer-events: none;\n}\n\n.ac-detail__poster-label {\n  position: absolute;\n  left: 12px;\n  right: 12px;\n  bottom: 10px;\n  font-size: 13px;\n  letter-spacing: 1.4px;\n  text-transform: uppercase;\n  color: #ffe1a6;\n  font-weight: 700;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);\n}\n\n.ac-detail__hidden {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  display: none;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  background: radial-gradient(ellipse at 50% 40%, rgba(30, 48, 74, 0.9), rgba(4, 8, 16, 0.96));\n}\n\n.ac-detail__poster-wrap.is-hidden .ac-detail__hidden {\n  display: flex;\n}\n\n.ac-detail__poster-wrap.is-hidden .ac-poster-ph {\n  display: none;\n}\n\n.ac-detail__hidden .ac-lock-big {\n  width: 76px;\n  height: 76px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #ffd98a;\n  background: rgba(255, 196, 96, 0.08);\n  border: 1px solid rgba(255, 205, 120, 0.28);\n  box-shadow: 0 0 40px rgba(255, 180, 80, 0.18);\n}\n\n.ac-detail__hidden .ac-lock-big svg {\n  width: 36px;\n  height: 36px;\n}\n\n.ac-detail__hidden span {\n  margin-top: 14px;\n  font-size: 12px;\n  letter-spacing: 2.4px;\n  text-transform: uppercase;\n  color: #b9c9df;\n}\n\n.ac-detail__genre {\n  margin: 2px 0 5px;\n  text-align: center;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 2.6px;\n  text-transform: uppercase;\n  color: #e9c581;\n  min-height: 14px;\n}\n\n.ac-detail__title {\n  margin: 0;\n  font-family: 'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;\n\n  font-size: 26px;\n  line-height: 1.14;\n  font-weight: 800;\n  color: #ffffff;\n  text-align: center;\n  letter-spacing: 0.2px;\n  min-height: 30px;\n  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.6);\n}\n\n.ac-detail__meta {\n  margin-top: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-wrap: wrap;\n  color: #c4d3e6;\n  font-size: 15px;\n  font-weight: 600;\n}\n\n.ac-detail__meta i {\n  display: inline-block;\n  width: 3px;\n  height: 3px;\n  margin: 0 9px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.35);\n  font-style: normal;\n}\n\n.ac-detail__meta .ac-star {\n  display: inline-flex;\n  align-items: center;\n  color: #ffd166;\n  font-weight: 800;\n}\n\n.ac-detail__meta .ac-star svg {\n  width: 15px;\n  height: 15px;\n  margin-right: 4px;\n}\n\n.ac-detail__tag {\n  margin-top: 10px;\n  font-size: 14.5px;\n  line-height: 1.42;\n  color: #e8dcc4;\n  text-align: center;\n  font-style: italic;\n  min-height: 20px;\n}\n\n.ac-detail__desc {\n  margin-top: 8px;\n  font-size: 13.5px;\n  line-height: 1.5;\n  color: #93a6bf;\n  text-align: center;\n  height: 58px;\n  overflow: hidden;\n}\n\n.ac-detail__actions {\n  position: absolute;\n  left: 18px;\n  right: 18px;\n  bottom: 16px;\n}\n\n.ac-btn {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 52px;\n  padding: 0 18px;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 13px;\n  background: rgba(255, 255, 255, 0.04);\n  color: #eaf2ff;\n  font-family: inherit;\n  font-size: 17px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  cursor: pointer;\n  outline: none;\n  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, border-color 0.2s ease;\n}\n\n.ac-btn + .ac-btn {\n  margin-top: 10px;\n}\n\n.ac-btn svg {\n  width: 21px;\n  height: 21px;\n  margin-right: 10px;\n  flex: 0 0 auto;\n}\n\n.ac-btn--gold {\n  border-color: rgba(255, 226, 168, 0.75);\n  background: linear-gradient(180deg, #f7dd9f 0%, #edc46c 42%, #cf9a37 100%);\n  color: #2c1a03;\n  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.45);\n  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.75), 0 0 26px rgba(255, 190, 90, 0.22);\n}\n\n.ac-btn--gold.is-focus {\n  box-shadow: 0 0 0 3px rgba(255, 231, 176, 0.95), 0 14px 34px rgba(0, 0, 0, 0.5), 0 0 40px rgba(255, 190, 90, 0.45);\n  transform: translateY(-2px) scale(1.015);\n}\n\n.ac-btn--glass {\n  background: linear-gradient(180deg, rgba(36, 52, 78, 0.9), rgba(16, 26, 42, 0.9));\n  border-color: rgba(150, 186, 235, 0.22);\n}\n\n.ac-btn--glass.is-focus {\n  border-color: rgba(255, 226, 168, 0.9);\n  box-shadow: 0 0 0 2px rgba(255, 226, 168, 0.45), 0 12px 28px rgba(0, 0, 0, 0.45);\n  transform: translateY(-2px);\n}\n\n.ac-btn--ghost {\n  height: 44px;\n  font-size: 14px;\n  background: transparent;\n  border-color: rgba(160, 190, 230, 0.2);\n  color: #c9d8ec;\n}\n\n.ac-btn.is-disabled {\n  opacity: 0.5;\n  filter: grayscale(0.4);\n}\n\n.ac-btn.is-fav {\n  color: #ffd9e4;\n  border-color: rgba(255, 150, 180, 0.45);\n  background: linear-gradient(180deg, rgba(96, 26, 48, 0.8), rgba(50, 12, 26, 0.85));\n}\n\n.ac-btn.is-fav.is-on {\n  color: #ffe1ec;\n  border-color: rgba(255, 170, 195, 0.9);\n  box-shadow: 0 0 0 2px rgba(255, 150, 180, 0.35), 0 0 26px rgba(255, 110, 160, 0.25);\n}\n\n.ac-detail__note {\n  position: absolute;\n  left: 18px;\n  right: 18px;\n  bottom: 16px;\n  display: none;\n  align-items: center;\n  justify-content: center;\n  height: 52px;\n  border-radius: 13px;\n  border: 1px dashed rgba(160, 190, 230, 0.24);\n  color: #93a6bf;\n  font-size: 13px;\n  text-align: center;\n  line-height: 1.35;\n  padding: 0 16px;\n}\n\n.ac-detail.is-locked .ac-detail__note {\n  display: flex;\n}\n\n.ac-detail.is-locked .ac-detail__actions {\n  display: none;\n}\n\n/* --------------------------------------------------------------- bottom -- */\n\n.ac-bottom {\n  position: absolute;\n  left: 40px;\n  bottom: 22px;\n  width: 1840px;\n  height: 66px;\n  z-index: 20;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 16px;\n  border-radius: 18px;\n  background: linear-gradient(180deg, rgba(14, 25, 42, 0.82), rgba(6, 12, 23, 0.9));\n  border: 1px solid rgba(140, 176, 224, 0.13);\n  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05);\n}\n\n.ac-progress {\n  display: flex;\n  align-items: center;\n  height: 100%;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.ac-progress__ico {\n  width: 34px;\n  height: 34px;\n  margin-right: 12px;\n  color: #ffd98a;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex: 0 0 auto;\n}\n\n.ac-progress__ico svg {\n  width: 26px;\n  height: 26px;\n}\n\n.ac-progress__label {\n  font-size: 16px;\n  color: #cddbee;\n  font-weight: 600;\n  letter-spacing: 0.2px;\n  white-space: nowrap;\n  margin-right: 16px;\n}\n\n.ac-progress__label b {\n  color: #ffe3a6;\n  font-weight: 800;\n}\n\n.ac-progress__track {\n  position: relative;\n  flex: 0 1 420px;\n  height: 9px;\n  border-radius: 6px;\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.55);\n  overflow: hidden;\n}\n\n.ac-progress__fill {\n  position: absolute;\n  left: 0;\n  top: 0;\n  bottom: 0;\n  width: 0%;\n  border-radius: 6px;\n  background: linear-gradient(90deg, #c08a2c, #f4d68a 55%, #ffeec4);\n  box-shadow: 0 0 16px rgba(255, 200, 110, 0.55);\n  transition: width 0.6s cubic-bezier(0.3, 0.8, 0.3, 1);\n}\n\n.ac-modes {\n  display: flex;\n  align-items: center;\n  flex: 0 0 auto;\n}\n\n.ac-mode {\n  display: flex;\n  align-items: center;\n  height: 44px;\n  padding: 0 16px;\n  margin-left: 10px;\n  border-radius: 12px;\n  border: 1px solid rgba(150, 186, 235, 0.18);\n  background: rgba(255, 255, 255, 0.03);\n  color: #a9bdd6;\n  font-family: inherit;\n  font-size: 14px;\n  font-weight: 600;\n  letter-spacing: 0.2px;\n  cursor: pointer;\n  outline: none;\n  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, color 0.2s ease;\n}\n\n.ac-mode svg {\n  width: 17px;\n  height: 17px;\n  margin-right: 8px;\n}\n\n.ac-mode.is-on {\n  color: #dff7e6;\n  border-color: rgba(96, 220, 140, 0.55);\n  background: linear-gradient(180deg, rgba(24, 74, 48, 0.75), rgba(10, 42, 26, 0.8));\n  box-shadow: 0 0 22px rgba(64, 210, 120, 0.18), inset 0 1px 0 rgba(180, 255, 210, 0.18);\n}\n\n.ac-mode[data-mode='test'].is-on {\n  color: #ffe8c2;\n  border-color: rgba(255, 196, 96, 0.6);\n  background: linear-gradient(180deg, rgba(88, 58, 16, 0.8), rgba(46, 28, 6, 0.85));\n  box-shadow: 0 0 22px rgba(255, 180, 70, 0.2), inset 0 1px 0 rgba(255, 226, 170, 0.2);\n}\n\n.ac-mode.is-focus {\n  transform: translateY(-2px);\n  box-shadow: 0 0 0 2px rgba(255, 226, 168, 0.6), 0 10px 24px rgba(0, 0, 0, 0.45);\n}\n\n/* ----------------------------------------------------------------- views -- */\n\n.ac-view-head {\n  display: flex;\n  align-items: baseline;\n  margin-bottom: 18px;\n}\n\n.ac-view-title {\n  margin: 0;\n  font-family: 'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;\n\n  font-size: 38px;\n  font-weight: 900;\n  letter-spacing: 1.2px;\n  color: #fff6e2;\n  text-shadow: 0 3px 16px rgba(0, 0, 0, 0.7);\n}\n\n.ac-view-sub {\n  margin-left: 16px;\n  font-size: 13px;\n  letter-spacing: 2px;\n  text-transform: uppercase;\n  color: #9fb2ca;\n  font-weight: 600;\n}\n\n/* favourites */\n\n.ac-favs {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: flex-start;\n  width: 100%;\n  max-height: 700px;\n  overflow: hidden;\n}\n\n.ac-fav-card {\n  position: relative;\n  width: 200px;\n  height: 372px;\n  margin: 0 18px 18px 0;\n  padding: 0;\n  border: 1px solid rgba(255, 255, 255, 0.09);\n  border-radius: 14px;\n  background: rgba(10, 18, 30, 0.7);\n  overflow: hidden;\n  cursor: pointer;\n  outline: none;\n  text-align: left;\n  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;\n}\n\n.ac-fav-card img {\n  position: relative;\n  z-index: 2;\n  width: 100%;\n  height: 272px;\n  object-fit: cover;\n  display: block;\n  background: linear-gradient(180deg, #16233a, #080f1c);\n}\n\n.ac-fav-card__t {\n  position: relative;\n  z-index: 3;\n  display: block;\n  padding: 8px 10px 0;\n  font-size: 13px;\n  font-weight: 700;\n  line-height: 1.25;\n  color: #eef4ff;\n  height: 44px;\n  overflow: hidden;\n}\n\n.ac-fav-card__m {\n  position: relative;\n  z-index: 3;\n  display: block;\n  padding: 2px 10px 0;\n  font-size: 11px;\n  color: #93a6bf;\n  letter-spacing: 0.3px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.ac-fav-card.is-focus {\n  transform: translateY(-4px) scale(1.03);\n  border-color: rgba(255, 226, 168, 0.9);\n  box-shadow: 0 0 0 2px rgba(255, 226, 168, 0.5), 0 18px 36px rgba(0, 0, 0, 0.55), 0 0 30px rgba(255, 190, 90, 0.2);\n}\n\n.ac-empty {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: #9fb2ca;\n  text-align: center;\n}\n\n.ac-empty__ico {\n  width: 96px;\n  height: 96px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgba(255, 216, 150, 0.55);\n  border: 1px solid rgba(255, 216, 150, 0.18);\n  background: rgba(255, 196, 96, 0.04);\n  margin-bottom: 18px;\n}\n\n.ac-empty__ico svg {\n  width: 44px;\n  height: 44px;\n}\n\n.ac-empty__title {\n  font-family: 'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;\n  font-size: 24px;\n  font-weight: 800;\n  color: #e8f0fb;\n  margin-bottom: 8px;\n}\n\n.ac-empty__text {\n  font-size: 15px;\n  line-height: 1.5;\n  max-width: 460px;\n}\n\n/* settings */\n\n.ac-settings {\n  width: 1180px;\n}\n\n.ac-set-row {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  height: 76px;\n  margin-bottom: 10px;\n  padding: 0 20px;\n  border-radius: 14px;\n  background: rgba(12, 21, 35, 0.66);\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  cursor: pointer;\n  outline: none;\n  transition: background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;\n}\n\n.ac-set-row.is-focus {\n  background: rgba(22, 36, 56, 0.85);\n  border-color: rgba(255, 226, 168, 0.85);\n  box-shadow: 0 0 0 2px rgba(255, 226, 168, 0.4), 0 12px 30px rgba(0, 0, 0, 0.45);\n  transform: translateX(3px);\n}\n\n.ac-set-label {\n  display: flex;\n  flex-direction: column;\n  min-width: 260px;\n}\n\n.ac-set-label b {\n  font-size: 18px;\n  font-weight: 700;\n  color: #eef4ff;\n}\n\n.ac-set-label span {\n  margin-top: 3px;\n  font-size: 12.5px;\n  color: #8fa3bd;\n  line-height: 1.35;\n}\n\n.ac-seg {\n  display: flex;\n  align-items: center;\n  padding: 4px;\n  border-radius: 11px;\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.07);\n}\n\n.ac-seg__opt {\n  min-width: 92px;\n  height: 38px;\n  padding: 0 12px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13.5px;\n  font-weight: 700;\n  color: #a9bdd6;\n  border: 1px solid transparent;\n}\n\n.ac-seg__opt.is-on {\n  color: #2b1a03;\n  background: linear-gradient(180deg, #f7dd9f, #d8a94e);\n  border-color: rgba(255, 244, 210, 0.8);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35), 0 0 18px rgba(255, 190, 90, 0.2);\n}\n\n.ac-slider {\n  display: flex;\n  align-items: center;\n  width: 420px;\n}\n\n.ac-slider__btn {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  border: 1px solid rgba(255, 255, 255, 0.13);\n  background: rgba(255, 255, 255, 0.05);\n  color: #eef4ff;\n  font-size: 22px;\n  font-weight: 700;\n  line-height: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: inherit;\n}\n\n.ac-slider__track {\n  position: relative;\n  flex: 1 1 auto;\n  height: 8px;\n  margin: 0 14px;\n  border-radius: 5px;\n  background: rgba(255, 255, 255, 0.09);\n  overflow: hidden;\n}\n\n.ac-slider__fill {\n  position: absolute;\n  left: 0;\n  top: 0;\n  bottom: 0;\n  border-radius: 5px;\n  background: linear-gradient(90deg, #c08a2c, #f4d68a);\n}\n\n.ac-slider__val {\n  width: 62px;\n  text-align: right;\n  font-size: 16px;\n  font-weight: 800;\n  color: #ffe3a6;\n  font-variant-numeric: tabular-nums;\n}\n\n.ac-toggle {\n  position: relative;\n  width: 66px;\n  height: 34px;\n  border-radius: 17px;\n  background: rgba(255, 255, 255, 0.12);\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  overflow: hidden;\n}\n\n.ac-toggle::after {\n  content: '';\n  position: absolute;\n  left: 3px;\n  top: 3px;\n  width: 26px;\n  height: 26px;\n  border-radius: 50%;\n  background: #e8f0fb;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);\n  transition: transform 0.22s ease, background 0.22s ease;\n}\n\n.ac-toggle.is-on {\n  background: linear-gradient(90deg, rgba(52, 150, 92, 0.8), rgba(80, 200, 130, 0.85));\n  border-color: rgba(140, 240, 180, 0.55);\n}\n\n.ac-toggle.is-on::after {\n  transform: translateX(30px);\n  background: #ffffff;\n}\n\n.ac-set-row--action {\n  justify-content: center;\n}\n\n.ac-set-row--action .ac-set-label {\n  align-items: center;\n  min-width: 0;\n}\n\n/* about */\n\n.ac-about {\n  width: 1180px;\n  color: #c9d8ec;\n}\n\n.ac-about__hero {\n  display: flex;\n  align-items: center;\n  margin-bottom: 20px;\n}\n\n.ac-about__mark {\n  width: 86px;\n  height: 86px;\n  border-radius: 22px;\n  margin-right: 22px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #ffe1a0;\n  background: linear-gradient(160deg, rgba(255, 196, 96, 0.16), rgba(255, 196, 96, 0.03));\n  border: 1px solid rgba(255, 216, 150, 0.28);\n  box-shadow: 0 0 40px rgba(255, 180, 80, 0.14);\n}\n\n.ac-about__mark svg {\n  width: 48px;\n  height: 48px;\n}\n\n.ac-about__name {\n  font-family: 'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 2px;\n  color: #fff6e2;\n}\n\n.ac-about__ver {\n  margin-top: 6px;\n  font-size: 13px;\n  letter-spacing: 2.4px;\n  text-transform: uppercase;\n  color: #93a6bf;\n}\n\n.ac-about__text {\n  font-size: 15.5px;\n  line-height: 1.62;\n  color: #b6c7dd;\n  max-width: 940px;\n  margin-bottom: 18px;\n}\n\n.ac-chips {\n  display: flex;\n  flex-wrap: wrap;\n  margin-bottom: 18px;\n}\n\n.ac-chip {\n  display: inline-flex;\n  align-items: center;\n  height: 40px;\n  padding: 0 16px;\n  margin: 0 10px 10px 0;\n  border-radius: 12px;\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(160, 190, 230, 0.16);\n  color: #d7e3f2;\n  font-size: 13.5px;\n  font-weight: 600;\n}\n\n.ac-chip svg {\n  width: 16px;\n  height: 16px;\n  margin-right: 8px;\n  color: #ffd98a;\n}\n\n.ac-about__grid {\n  display: flex;\n  flex-wrap: wrap;\n  width: 1180px;\n}\n\n.ac-about__item {\n  width: 330px;\n  margin: 0 16px 14px 0;\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: rgba(12, 21, 35, 0.6);\n  border: 1px solid rgba(255, 255, 255, 0.06);\n}\n\n.ac-about__item b {\n  display: block;\n  font-size: 14px;\n  color: #ffe3a6;\n  margin-bottom: 4px;\n}\n\n.ac-about__item span {\n  font-size: 13px;\n  line-height: 1.45;\n  color: #93a6bf;\n}\n\n.ac-about__foot {\n  margin-top: 4px;\n  font-size: 12px;\n  color: #7f95b3;\n  letter-spacing: 0.3px;\n}\n\n/* ------------------------------------------------------- opening overlay -- */\n\n.ac-open {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 1920px;\n  height: 1080px;\n  z-index: 40;\n  display: none;\n  overflow: hidden;\n}\n\n.ac-open.is-on {\n  display: block;\n}\n\n.ac-open__veil {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  background:\n    radial-gradient(ellipse 620px 520px at 50% 46%, rgba(255, 176, 76, 0.14), rgba(4, 8, 16, 0) 62%),\n    radial-gradient(ellipse 1000px 760px at 50% 48%, rgba(8, 14, 26, 0.94), rgba(2, 5, 12, 0.985) 76%);\n  opacity: 0;\n  transition: opacity 0.35s ease;\n}\n\n.ac-open.is-on .ac-open__veil {\n  opacity: 1;\n}\n\n.ac-open__scene {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n}\n\n.ac-open__beam {\n  position: absolute;\n  left: 50%;\n  top: 46%;\n  width: 1200px;\n  height: 900px;\n  margin-left: -600px;\n  margin-top: -450px;\n  background: radial-gradient(closest-side, rgba(255, 205, 130, 0.5), rgba(255, 165, 70, 0.18) 42%, rgba(255, 150, 50, 0) 72%);\n  opacity: 0;\n  transform: scale(0.5);\n  transition: opacity 0.6s ease, transform 0.9s cubic-bezier(0.2, 0.7, 0.3, 1);\n  pointer-events: none;\n}\n\n.ac-open.is-burst .ac-open__beam {\n  opacity: 1;\n  transform: scale(1.5);\n  animation: acBeamPulse 1.6s ease-in-out infinite alternate;\n}\n\n@keyframes acBeamPulse {\n  0% { opacity: 0.75; transform: scale(1.42); }\n  100% { opacity: 1; transform: scale(1.58); }\n}\n\n.ac-open__rays {\n  position: absolute;\n  left: 50%;\n  top: 47%;\n  width: 1400px;\n  height: 1400px;\n  margin-left: -700px;\n  margin-top: -700px;\n  background: conic-gradient(\n    from 0deg,\n    rgba(255, 220, 150, 0) 0deg,\n    rgba(255, 220, 150, 0.16) 8deg,\n    rgba(255, 220, 150, 0) 16deg,\n    rgba(255, 220, 150, 0) 40deg,\n    rgba(255, 220, 150, 0.12) 48deg,\n    rgba(255, 220, 150, 0) 56deg,\n    rgba(255, 220, 150, 0) 110deg,\n    rgba(255, 220, 150, 0.14) 118deg,\n    rgba(255, 220, 150, 0) 126deg,\n    rgba(255, 220, 150, 0) 200deg,\n    rgba(255, 220, 150, 0.1) 208deg,\n    rgba(255, 220, 150, 0) 216deg,\n    rgba(255, 220, 150, 0) 300deg,\n    rgba(255, 220, 150, 0.12) 308deg,\n    rgba(255, 220, 150, 0) 316deg\n  );\n  opacity: 0;\n  transition: opacity 0.8s ease;\n  -webkit-mask-image: radial-gradient(circle, rgba(0, 0, 0, 0.2) 12%, rgba(0, 0, 0, 0.85) 30%, rgba(0, 0, 0, 0) 62%);\n  mask-image: radial-gradient(circle, rgba(0, 0, 0, 0.2) 12%, rgba(0, 0, 0, 0.85) 30%, rgba(0, 0, 0, 0) 62%);\n  pointer-events: none;\n}\n\n.ac-open.is-burst .ac-open__rays {\n  opacity: 0.9;\n  animation: acSpin 26s linear infinite;\n}\n\n@keyframes acSpin {\n  0% { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n\n.ac-open__gift {\n  position: absolute;\n  left: 50%;\n  top: 45%;\n  width: 128px;\n  height: 120px;\n  margin-left: -64px;\n  margin-top: -60px;\n  transform: scale(0.2);\n  opacity: 0;\n  transition: transform 0.55s cubic-bezier(0.2, 0.8, 0.25, 1), opacity 0.4s ease;\n}\n\n.ac-open.is-zoom .ac-open__gift {\n  transform: scale(2.9);\n  opacity: 1;\n}\n\n.ac-open.is-shake .ac-open__gift {\n  animation: acShake 0.62s ease-in-out;\n}\n\n@keyframes acShake {\n  0% { transform: scale(2.9) rotate(0deg); }\n  18% { transform: scale(2.94) rotate(-2.6deg); }\n  36% { transform: scale(2.9) rotate(2.6deg); }\n  54% { transform: scale(2.96) rotate(-2deg); }\n  72% { transform: scale(2.9) rotate(1.6deg); }\n  100% { transform: scale(2.9) rotate(0deg); }\n}\n\n.ac-open .ac-gift__shadow {\n  opacity: 0;\n}\n\n.ac-open.is-lid .ac-open__gift .ac-gift__lid {\n  animation: acLidOff 0.85s cubic-bezier(0.3, 0.7, 0.4, 1) forwards;\n}\n\n@keyframes acLidOff {\n  0% { transform: perspective(460px) rotateX(-7deg) translate3d(0, 0, 0); }\n  22% { transform: perspective(460px) rotateX(-34deg) translate3d(0, -16px, 0); }\n  100% { transform: perspective(460px) rotateX(-72deg) translate3d(-8px, -120px, 0) rotateZ(-16deg); opacity: 0; }\n}\n\n.ac-open.is-lid .ac-open__gift .ac-gift__bow {\n  animation: acBowOff 0.8s ease forwards;\n}\n\n@keyframes acBowOff {\n  0% { transform: translateY(0); opacity: 1; }\n  100% { transform: translate3d(14px, -74px, 0) rotate(28deg); opacity: 0; }\n}\n\n.ac-open.is-lid .ac-open__gift .ac-gift__num {\n  animation: acNumGlow 0.8s ease forwards;\n}\n\n@keyframes acNumGlow {\n  0% { filter: drop-shadow(0 2px 0 rgba(60, 12, 8, 0.7)) drop-shadow(0 0 14px rgba(255, 200, 110, 0.3)); }\n  100% { filter: drop-shadow(0 2px 0 rgba(60, 12, 8, 0.25)) drop-shadow(0 0 40px rgba(255, 220, 150, 0.95)); opacity: 0.9; }\n}\n\n.ac-open__sparks {\n  position: absolute;\n  left: 50%;\n  top: 45%;\n  width: 0;\n  height: 0;\n  pointer-events: none;\n}\n\n.ac-open__sparks i {\n  position: absolute;\n  left: 0;\n  top: 0;\n  display: block;\n  border-radius: 50%;\n  background: radial-gradient(circle, #fff8e6 0%, #ffd98a 45%, rgba(255, 190, 90, 0) 72%);\n  opacity: 0;\n}\n\n.ac-open.is-burst .ac-open__sparks i {\n  animation: acSpark 1.5s cubic-bezier(0.15, 0.7, 0.3, 1) forwards;\n}\n\n@keyframes acSpark {\n  0% { opacity: 0; transform: translate3d(0, 0, 0) scale(0.4); }\n  12% { opacity: 1; }\n  100% { opacity: 0; transform: translate3d(var(--dx), var(--dy), 0) scale(var(--sc)); }\n}\n\n.ac-open__card {\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  width: 1280px;\n  height: 700px;\n  margin-left: -640px;\n  margin-top: -350px;\n  display: flex;\n  align-items: center;\n  opacity: 0;\n  transform: translateY(26px) scale(0.97);\n  transition: opacity 0.6s ease, transform 0.7s cubic-bezier(0.2, 0.8, 0.25, 1);\n  pointer-events: none;\n}\n\n.ac-open.is-card .ac-open__card {\n  opacity: 1;\n  transform: translateY(0) scale(1);\n  pointer-events: auto;\n}\n\n.ac-open.is-card .ac-open__gift,\n.ac-open.is-card .ac-open__sparks {\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.45s ease;\n}\n\n.ac-open.is-card .ac-open__gift {\n  transform: scale(3.4);\n}\n\n.ac-open.is-card .ac-open__beam {\n  animation: none;\n  opacity: 0.35;\n  transform: scale(1.45);\n}\n\n.ac-open.is-card .ac-open__rays {\n  opacity: 0.22;\n}\n\n.ac-open__poster {\n  position: relative;\n  width: 380px;\n  height: 566px;\n  flex: 0 0 380px;\n  border-radius: 18px;\n  overflow: hidden;\n  background: linear-gradient(180deg, #16233a, #080f1c);\n  border: 1px solid rgba(255, 226, 168, 0.35);\n  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.7), 0 0 70px rgba(255, 170, 70, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.15);\n  transform: translateY(14px);\n  transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.25, 1);\n}\n\n.ac-open.is-card .ac-open__poster {\n  transform: translateY(0);\n}\n\n.ac-open__poster img {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  z-index: 2;\n}\n\n.ac-open__poster::after {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 40%;\n  background: linear-gradient(180deg, rgba(3, 8, 16, 0), rgba(3, 8, 16, 0.55));\n}\n\n.ac-open__info {\n  flex: 1 1 auto;\n  padding: 0 0 0 54px;\n  min-width: 0;\n}\n\n.ac-open__day {\n  display: inline-flex;\n  align-items: center;\n  height: 36px;\n  padding: 0 16px;\n  border-radius: 10px;\n  background: linear-gradient(180deg, rgba(255, 196, 96, 0.18), rgba(255, 196, 96, 0.05));\n  border: 1px solid rgba(255, 216, 150, 0.4);\n  color: #ffe3a6;\n  font-size: 13px;\n  font-weight: 800;\n  letter-spacing: 2.4px;\n  text-transform: uppercase;\n}\n\n.ac-open__title {\n  margin: 16px 0 0;\n  font-family: 'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;\n\n  font-size: 50px;\n  line-height: 1.06;\n  max-height: 108px;\n  overflow: hidden;\n  font-weight: 900;\n  letter-spacing: 0.4px;\n  color: #fff8ea;\n  text-shadow: 0 6px 30px rgba(0, 0, 0, 0.75);\n}\n\n.ac-open__meta {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  margin-top: 14px;\n  font-size: 17px;\n  font-weight: 600;\n  color: #c5d4e8;\n}\n\n.ac-open__meta .ac-star {\n  display: inline-flex;\n  align-items: center;\n  color: #ffd166;\n  font-weight: 800;\n}\n\n.ac-open__meta .ac-star svg {\n  width: 19px;\n  height: 19px;\n  margin-right: 5px;\n}\n\n.ac-open__meta i {\n  width: 4px;\n  height: 4px;\n  margin: 0 12px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.35);\n  display: inline-block;\n}\n\n.ac-open__tag {\n  margin-top: 18px;\n  font-size: 20px;\n  line-height: 1.45;\n  font-style: italic;\n  color: #ffe2b3;\n  max-width: 720px;\n}\n\n.ac-open__desc {\n  margin-top: 14px;\n  font-size: 15.5px;\n  line-height: 1.62;\n  color: #a9bdd6;\n  max-width: 740px;\n  max-height: 152px;\n  overflow: hidden;\n}\n\n.ac-open__actions {\n  display: flex;\n  align-items: center;\n  margin-top: 30px;\n}\n\n.ac-open__actions .ac-btn {\n  width: auto;\n  min-width: 220px;\n  height: 58px;\n  padding: 0 28px;\n  font-size: 18px;\n}\n\n.ac-open__actions .ac-btn + .ac-btn {\n  margin-top: 0;\n  margin-left: 14px;\n}\n\n.ac-open__hint {\n  margin-top: 22px;\n  font-size: 12.5px;\n  letter-spacing: 1.6px;\n  text-transform: uppercase;\n  color: #7f95b3;\n}\n\n/* fast mode (settings: animations off / automated tests) */\n.ac-open.is-fast .ac-open__veil,\n.ac-open.is-fast .ac-open__beam,\n.ac-open.is-fast .ac-open__card,\n.ac-open.is-fast .ac-open__poster,\n.ac-open.is-fast .ac-open__gift {\n  transition-duration: 0.05s;\n}\n\n.ac-open.is-fast .ac-open__sparks i {\n  animation-duration: 0.25s;\n}\n\n/* ------------------------------------------------------------------ toast -- */\n\n.ac-toast {\n  position: absolute;\n  left: 50%;\n  bottom: 108px;\n  z-index: 60;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  transform: translateX(-50%) translateY(12px);\n  opacity: 0;\n  transition: opacity 0.25s ease, transform 0.25s ease;\n  pointer-events: none;\n  width: 900px;\n}\n\n.ac-toast.is-on {\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n\n.ac-toast__item {\n  margin-top: 8px;\n  padding: 11px 22px;\n  border-radius: 12px;\n  background: linear-gradient(180deg, rgba(22, 38, 60, 0.97), rgba(10, 18, 30, 0.97));\n  border: 1px solid rgba(255, 216, 150, 0.38);\n  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);\n  color: #f2f7ff;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: 0.2px;\n  text-align: center;\n}\n\n/* -------------------------------------------------------------- helpers -- */\n\n.ac-hidden {\n  display: none !important;\n}\n\n.ac-root.is-compact .ac-detail {\n  display: none;\n}\n\n.ac-root.is-compact .ac-grid {\n  width: 1220px;\n}\n\n.ac-root.is-empty-mode .ac-detail {\n  opacity: 0.4;\n  pointer-events: none;\n}\n\n/* ---------------------------------------------------- reduced motion / TV -- */\n\n@media (prefers-reduced-motion: reduce) {\n  .ac-aurora,\n  .ac-bokeh i,\n  .ac-open.is-burst .ac-open__rays,\n  .ac-cell.is-today .ac-gift__halo {\n    animation: none !important;\n  }\n}\n\n.ac-root.no-anim *,\n.ac-root.no-anim *::before,\n.ac-root.no-anim *::after {\n  animation-duration: 0.001s !important;\n  animation-iteration-count: 1 !important;\n  transition-duration: 0.08s !important;\n}\n\n/* focus rings never rely on outline (TV browsers may ignore it) */\n.ac-cell:focus,\n.ac-nav__item:focus,\n.ac-btn:focus,\n.ac-mode:focus,\n.ac-fav-card:focus,\n.ac-set-row:focus {\n  outline: none;\n}\n";

/* ======================= 00-core.js ======================= */
/*******************************************************************************
 * ADVENT CINEMA 2026 — Lampa plugin
 * Part 1/9: core constants, tiny DOM helpers, timers, date & text utilities.
 *
 * Everything is ES5 on purpose: the plugin runs on Android TV, Tizen, webOS and
 * old WebView builds where arrow functions / let / const / template strings are
 * not guaranteed. No external libraries, no runtime assets besides TMDB images.
 ******************************************************************************/

var VERSION = '1.0.0';
var PLUGIN_ID = 'advent_cinema_2026';
var COMPONENT = 'advent_cinema_2026';
var CONTROLLER = 'advent_cinema_2026';
var DAYS = 31;
var STORE_KEY_SETTINGS = 'ac26_settings';
var STORE_KEY_PROGRESS = 'ac26_progress';
var STORE_KEY_FAVS = 'ac26_favs';
var STORE_KEY_LAST = 'ac26_last_day';
var IMG_BASE = 'https://image.tmdb.org/t/p/';
var TMDB_FALLBACK_KEY = '4ef0d7355d9ffb5151e987764708ce96';
var TMDB_BASE = 'https://api.themoviedb.org/3/';
var DEBUG = false;

/* ------------------------------------------------------------------ utils -- */

function isFn(v) {
  return typeof v === 'function';
}

function isObj(v) {
  return !!v && typeof v === 'object';
}

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function toInt(v, def) {
  var n = parseInt(v, 10);
  return isNaN(n) ? def : n;
}

function pad2(n) {
  return (n < 10 ? '0' : '') + n;
}

function now() {
  return Date.now();
}

function el(tag, cls, text) {
  var node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null && text !== '') node.appendChild(document.createTextNode(String(text)));
  return node;
}

function addCls(node, cls) {
  if (!node || !cls) return node;
  var list = String(node.className || '').split(/\s+/);
  var parts = String(cls).split(/\s+/);
  for (var i = 0; i < parts.length; i++) {
    if (parts[i] && list.indexOf(parts[i]) < 0) list.push(parts[i]);
  }
  node.className = list.join(' ').replace(/^\s+|\s+$/g, '');
  return node;
}

function rmCls(node, cls) {
  if (!node) return node;
  var list = String(node.className || '').split(/\s+/);
  var parts = String(cls).split(/\s+/);
  var out = [];
  for (var i = 0; i < list.length; i++) {
    if (list[i] && parts.indexOf(list[i]) < 0) out.push(list[i]);
  }
  node.className = out.join(' ');
  return node;
}

function hasCls(node, cls) {
  if (!node) return false;
  return (' ' + String(node.className || '') + ' ').indexOf(' ' + cls + ' ') >= 0;
}

function setText(node, text) {
  if (!node) return;
  var value = text == null ? '' : String(text);
  if (node.textContent !== value) node.textContent = value;
}

function on(node, ev, fn) {
  if (!node || !node.addEventListener) return function () {};
  node.addEventListener(ev, fn, false);
  return function () {
    if (node.removeEventListener) node.removeEventListener(ev, fn, false);
  };
}

function stopEvent(e) {
  if (!e) return;
  if (e.preventDefault) e.preventDefault();
  if (e.stopPropagation) e.stopPropagation();
  if (e.stopImmediatePropagation) e.stopImmediatePropagation();
}

function parseJSON(raw, fallback) {
  if (raw == null) return fallback;
  if (typeof raw === 'object') return raw;
  try {
    var v = JSON.parse(String(raw));
    return v == null ? fallback : v;
  } catch (e) {
    return fallback;
  }
}

function shuffleSafe(arr) {
  var a = arr.slice(0);
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

/* ----------------------------------------------------------------- timers -- */

function Timers() {
  this._timeouts = [];
  this._intervals = [];
  this._disposed = false;
  this._self = this;
}

Timers.prototype.set = function (fn, ms) {
  if (this._disposed) return 0;
  var self = this;
  var id = setTimeout(function () {
    var idx = self._timeouts.indexOf(id);
    if (idx >= 0) self._timeouts.splice(idx, 1);
    if (!self._disposed) fn();
  }, ms);
  this._timeouts.push(id);
  return id;
};

Timers.prototype.every = function (fn, ms) {
  if (this._disposed) return 0;
  var id = setInterval(fn, ms);
  this._intervals.push(id);
  return id;
};

Timers.prototype.clearTimeout = function (id) {
  var idx = this._timeouts.indexOf(id);
  if (idx >= 0) this._timeouts.splice(idx, 1);
  clearTimeout(id);
};

Timers.prototype.clear = function () {
  var i;
  for (i = 0; i < this._timeouts.length; i++) clearTimeout(this._timeouts[i]);
  for (i = 0; i < this._intervals.length; i++) clearInterval(this._intervals[i]);
  this._timeouts = [];
  this._intervals = [];
};

Timers.prototype.dispose = function () {
  this.clear();
  this._disposed = true;
};

Timers.prototype.count = function () {
  return this._timeouts.length + this._intervals.length;
};

/* ------------------------------------------------------------ date & text -- */

var MONTHS_GEN = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];
var MONTHS_NOM = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];
var WEEKDAYS = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];

function dateLabel(date) {
  return date.getDate() + ' ' + MONTHS_GEN[date.getMonth()];
}

function monthLabel(date) {
  return MONTHS_NOM[date.getMonth()] + ' ' + date.getFullYear();
}

// 1..31 for December, 0 outside December (calendar not started).
function festivalDay(date) {
  return date.getMonth() === 11 ? date.getDate() : 0;
}

// Milliseconds until local midnight of the next day.
function msToMidnight(date) {
  var next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1, 0, 0, 0, 0);
  return Math.max(0, next.getTime() - date.getTime());
}

function countdownText(ms) {
  var total = Math.max(0, Math.floor(ms / 1000));
  var h = Math.floor(total / 3600);
  var m = Math.floor((total % 3600) / 60);
  var s = total % 60;
  return pad2(h) + ':' + pad2(m) + ':' + pad2(s);
}

function plural(n, one, few, many) {
  var n10 = n % 10;
  var n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return one;
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return few;
  return many;
}

function declOfNum(n, titles) {
  return titles[n % 10 === 1 && n % 100 !== 11 ? 0 : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 1 : 2];
}

function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function truncate(s, len) {
  s = String(s == null ? '' : s);
  if (s.length <= len) return s;
  var cut = s.slice(0, len);
  var space = cut.lastIndexOf(' ');
  if (space > len * 0.6) cut = cut.slice(0, space);
  return cut.replace(/[.,;:!?—-]+$/, '') + '…';
}

function movieById(id) {
  for (var i = 0; i < MOVIES.length; i++) if (MOVIES[i].id === id) return MOVIES[i];
  return null;
}

function movieByDay(day) {
  return MOVIES[clamp(day, 1, DAYS) - 1];
}

function posterUrl(path, size) {
  if (!path) return '';
  return IMG_BASE + (size || 'w500') + path;
}

function thumbUrl(path) {
  return posterUrl(path, 'w342');
}

function backdropUrl(path) {
  return path ? posterUrl(path, 'w1280') : '';
}


/* ======================= 05-icons.js ======================= */
﻿/*******************************************************************************
 * Part 2/9: inline vector icons.
 *
 * All icons are single-path line drawings with no <defs>, gradients or ids, so
 * the same icon can be rendered any number of times without id collisions.
 ******************************************************************************/

var ICONS = {
  snowflake:
    '<path d="M12 2v20M3.5 6.8l17 10.4M20.5 6.8l-17 10.4"/>' +
    '<path d="M12 6.2l2.6-2.6M12 6.2L9.4 3.6M12 17.8l2.6 2.6M12 17.8l-2.6 2.6"/>',
  home: '<path d="M3 10.6L12 3l9 7.6V21H3z"/><path d="M9.4 21v-6.6h5.2V21"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2.4"/>' +
    '<path d="M3 9.6h18M8 3v4M16 3v4"/>' +
    '<path d="M7.6 13.4h2.2M12 13.4h2.2M16.4 13.4h2.2M7.6 17.2h2.2M12 17.2h2.2"/>',
  heart:
    '<path d="M12 20.2C5.6 15.6 3 12.2 3 9.2A4.9 4.9 0 0 1 12 6.1a4.9 4.9 0 0 1 9 3.1c0 3-2.6 6.4-9 11z"/>',
  gear:
    '<circle cx="12" cy="12" r="3.1"/>' +
    '<path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6h.09A1.7 1.7 0 0 0 10 3.05V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.09a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 10.8V17"/><circle cx="12" cy="7.6" r="0.9" fill="currentColor" stroke="none"/>',
  lock: '<rect x="4.2" y="10" width="15.6" height="11" rx="2.2"/><path d="M8 10V7.4a4 4 0 0 1 8 0V10"/>',
  check: '<path d="M4.5 12.6l4.9 4.9L19.6 7.1"/>',
  play: '<path d="M8.2 4.8l11 7.2-11 7.2z" fill="currentColor" stroke="none"/>',
  star: '<path d="M12 3.2l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.7l6.1-.9z"/>',
  gift:
    '<rect x="3.2" y="9.4" width="17.6" height="11.6" rx="1.6"/>' +
    '<path d="M2.2 9.4h19.6M12 9.4V21"/>' +
    '<path d="M12 9.4C9.6 4.6 6.2 3.4 5 5.1c-1.2 1.7 1.4 4.3 7 4.3zM12 9.4c2.4-4.8 5.8-6 7-4.3 1.2 1.7-1.4 4.3-7 4.3z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6.8V12l3.6 2.2"/>',
  arrowLeft: '<path d="M14.4 4.8L7.2 12l7.2 7.2"/>',
  arrowRight: '<path d="M9.6 4.8L16.8 12l-7.2 7.2"/>',
  volume: '<path d="M4 9.4h3.4L12 5.2v13.6l-4.6-4.2H4z"/><path d="M15.6 9a4.2 4.2 0 0 1 0 6M18.4 6.4a7.8 7.8 0 0 1 0 11.2"/>',
  music: '<path d="M9 18.2V5.6l11-2v12.4"/><circle cx="6.6" cy="18.4" r="2.4"/><circle cx="17.6" cy="16" r="2.4"/>',
  sparkle:
    '<path d="M12 2.6l1.9 6.1 6.1 1.9-6.1 1.9L12 18.6l-1.9-6.1L4 10.6l6.1-1.9z"/>' +
    '<path d="M18.6 15.4l.8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8z"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevronRight: '<path d="M9.2 5.2L16 12l-6.8 6.8"/>',
  chevronLeft: '<path d="M14.8 5.2L8 12l6.8 6.8"/>',
  playCircle:
    '<circle cx="12" cy="12" r="9.2"/><path d="M9.8 7.6l7 4.4-7 4.4z" fill="currentColor" stroke="none"/>',
  refresh: '<path d="M20 12.4A8.2 8.2 0 1 1 17.4 6M20 3.6v4.2h-4.2"/>',
  film:
    '<rect x="3" y="4.4" width="18" height="15.2" rx="2"/><path d="M7.4 4.4v15.2M16.6 4.4v15.2M3 9.2h4.4M3 14.8h4.4M16.6 9.2H21M16.6 14.8H21"/>',
  tv: '<rect x="2.6" y="4.6" width="18.8" height="12.6" rx="2"/><path d="M8 21h8M12 17.2V21"/>',
  sound: '<path d="M4 9.4h3.4L12 5.2v13.6l-4.6-4.2H4z"/><path d="M15.6 9a4.2 4.2 0 0 1 0 6"/>',
  snow: '<path d="M12 3v18M4.6 6.9l14.8 8.2M19.4 6.9L4.6 15.1"/>',
  beaker:
    '<path d="M9 3h6M10 3v6.2L4.8 18a2.2 2.2 0 0 0 1.9 3.2h10.6a2.2 2.2 0 0 0 1.9-3.2L14 9.2V3"/>' +
    '<path d="M7.4 14.4h9.2"/>',
};

function icon(name, size, cls) {
  var body = ICONS[name] || ICONS.sparkle;
  var s = size || 24;
  return (
    '<svg class="ac-ico' + (cls ? ' ' + cls : '') + '" width="' + s + '" height="' + s +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    body +
    '</svg>'
  );
}

function iconNode(name, size, cls) {
  var box = el('span', 'ac-ico-box' + (cls ? ' ' + cls : ''));
  box.innerHTML = icon(name, size, '');
  return box;
}

// A volumetric gold bow as inline SVG. No <defs>/ids, so it can be repeated 31+ times.
var BOW_SVG =
  '<svg class="ac-bow-svg" viewBox="0 0 120 56" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
  '<path d="M54 42 C 52 47, 49 51, 45 54 L 59 54 C 60 50, 61 47, 62 42 Z" fill="#a9741f"/>' +
  '<path d="M66 42 C 68 47, 71 51, 75 54 L 61 54 C 60 50, 59 47, 58 42 Z" fill="#8f6316"/>' +
  '<path d="M58 33 C 44 9, 17 3, 7 18 C -2 32, 12 51, 40 47 C 51 45, 57 40, 58 33 Z" fill="#b07c22" stroke="#6d470f" stroke-width="1.2" stroke-opacity="0.65"/>' +
  '<path d="M56 32 C 46 15, 26 11, 17 21 C 9 29, 20 42, 40 40 C 48 39, 54 36, 56 32 Z" fill="#e8c073"/>' +
  '<path d="M52 27 C 42 15, 27 15, 20 22 C 14 28, 21 36, 34 37 C 42 37, 49 33, 52 27 Z" fill="#c99433" opacity="0.55"/>' +
  '<path d="M62 33 C 76 9, 103 3, 113 18 C 122 32, 108 51, 80 47 C 69 45, 63 40, 62 33 Z" fill="#a9741f" stroke="#6d470f" stroke-width="1.2" stroke-opacity="0.65"/>' +
  '<path d="M64 32 C 74 15, 94 11, 103 21 C 111 29, 100 42, 80 40 C 72 39, 66 36, 64 32 Z" fill="#dfb35f"/>' +
  '<path d="M68 27 C 78 15, 93 15, 100 22 C 106 28, 99 36, 86 37 C 78 37, 71 33, 68 27 Z" fill="#bd8729" opacity="0.55"/>' +
  '<path d="M16 22 C 24 16, 34 16, 41 21" stroke="#fff0c8" stroke-width="3" fill="none" opacity="0.45" stroke-linecap="round"/>' +
  '<path d="M104 22 C 96 16, 86 16, 79 21" stroke="#fff0c8" stroke-width="3" fill="none" opacity="0.35" stroke-linecap="round"/>' +
  '<ellipse cx="60" cy="35" rx="10.5" ry="12" fill="#b07c22"/>' +
  '<ellipse cx="60" cy="35" rx="7.6" ry="9" fill="#f3d38a"/>' +
  '<ellipse cx="58" cy="31.5" rx="3.4" ry="4.2" fill="#fff6da" opacity="0.9"/>' +
  '</svg>';

/* ======================= 10-movies.js ======================= */
// AUTO-GENERATED by tools/make-data.mjs — 31 verified TMDB titles.
// Fields: d=day, id=TMDB movie id, t=title, y=release year, g=genre, tag=short hook,
// p=poster_path, bg=backdrop_path, v=vote average, r=runtime, o=TMDB overview (ru-RU).
var MOVIES = [
  { d: 1, id: 771, t: "Один дома", y: 1990, g: "Семейная комедия",
    tag: "Кевин остался один дома — и это лучшие каникулы в его жизни.",
    p: "/e6TQfEJbaFqueq1CIvqfpse4yNF.jpg", bg: "/ih2xVgeMS8R5WUetYE8Mr9hVTlB.jpg", v: 7.5, r: 103,
    o: "Американское семейство отправляется из Чикаго в Европу, но в спешке сборов бестолковые родители забывают дома... одного из своих детей. Юное создание, однако, не теряется и демонстрирует чудеса изобретательности. И когда в дом залезают грабители, им приходится не раз пожалеть о встрече с милым крошкой." },
  { d: 2, id: 772, t: "Один дома 2: Затерянный в Нью-Йорке", y: 1992, g: "Семейная комедия",
    tag: "Нью-Йорк, отель «Плаза» и снова двое незадачливых грабителей.",
    p: "/tOpSeLYsZLL4h1N9tHcqRm1Y5t2.jpg", bg: "/8fnYJPoXxwAN4valDLgz2whMGTH.jpg", v: 6.8, r: 119,
    o: "Самый маленький герой Америки устраивает большой переполох в Нью Йорке! Кевин МакКалистер вернулся! Но теперь он один не дома, а в Нью Йорке и у него достаточно денег и кредитных карточек, чтобы превратить Большое Яблоко в собственную площадку для игр. Но, как всегда, Кевину не суждено быть долго одному, его старые приятели жулики Гарри и Марв сбежали из тюрьмы, куда они попали стараниями Кевина. И надо же им было попасть именно в тот город, где Кевин планировал поразвлечься. Новые западни и ловушки уже ждут горе бандитов." },
  { d: 3, id: 8871, t: "Гринч - Похититель Рождества", y: 2000, g: "Семейное фэнтези",
    tag: "Зелёный отшельник против самого шумного праздника в году.",
    p: "/kBwYWREL3MNw1tnB4akrfUFgxXh.jpg", bg: "/sy0vo1cmpKqwPRiMUiJ45jyLsX7.jpg", v: 6.8, r: 104,
    o: "Жил-был в городе Ктограде человечек, и звали его Гринч. Был он весь зеленый и волосатый, никто его не любил. Обиделся Гринч на ктовичей и ушел жить на одинокую, обдуваемую всеми ветрами гору. Сидел там в своей пещере и злился на весь свет. Больше всего Гринч ненавидел Рождество. В то время, как все население Ктограда веселилось от души, барометр и без того всегда плохого настроения Гринча показывал нечто ужасное.  Каждое Рождество становилось для зеленого отшельника страшной пыткой. И вот однажды злобный житель горы решил покончить с этим праздником раз и навсегда. Пока беззаботные ктовичи сладко спали в предпраздничную ночь, вероломный Гринч решил украсть у горожан их Рождество." },
  { d: 4, id: 5255, t: "Полярный Экспресс", y: 2004, g: "Анимационное приключение",
    tag: "Волшебный поезд отправляется к Северному полюсу.",
    p: "/g4f3rVaFgVjFTSSng6FgkqBNwmM.jpg", bg: "/jtOvTVlkF8TlaOq94oNXRc9u2yp.jpg", v: 6.7, r: 100,
    o: "Необыкновенное путешествие маленького мальчика на волшебном поезде \"Полярный экспресс\" на Северный полюс к Санта-Клаусу в канун Рождества." },
  { d: 5, id: 10719, t: "Эльф", y: 2003, g: "Семейная комедия",
    tag: "Эльф из мастерской Санты впервые попадает в Нью-Йорк.",
    p: "/13xe656nxTO8P6Vu9Q8NvZr0oLW.jpg", bg: "/5nhp41gx49vXjwXuDXJwQrRFsng.jpg", v: 6.7, r: 97,
    o: "Много лет назад игривый малыш спрятался в мешке Санта-Клауса и отправился на далёкий Северный Полюс.Очутившись среди эльфов, бедный мальчуган был усыновлён одним из них, получил имя Бадди и спустя годы пытается утвердиться в сложном мире волшебных пигмеев. Одна проблема — слишком уж он высок и заметен, чтобы стать настоящим эльфом…" },
  { d: 6, id: 17979, t: "Рождественская История", y: 2009, g: "Анимационная сказка",
    tag: "Скрудж и три духа, которые изменят его навсегда.",
    p: "/rgPEBq7GXtBJ3CB1ExbFgipiX4k.jpg", bg: "/uocpNfrP0Vvnf2UxykXuIR1HNUd.jpg", v: 6.9, r: 96,
    o: "История о старом и ожесточившемся скупердяе Эбенезере Скрудже, который в течение одной ночи переживает испытание глубокого очищения." },
  { d: 7, id: 1585, t: "Эта замечательная жизнь", y: 1946, g: "Рождественская классика",
    tag: "Что стало бы с городом, если бы Джордж Бейли не родился.",
    p: "/1LQttOFucBRi7yX6lAwXOm5ymgi.jpg", bg: "/ch3lDc4xQ9MpsNEpnRhvR8PIxxK.jpg", v: 8.3, r: 130,
    o: "Джордж Бейли, житель небольшого провинциального городка, всегда хотел повидать мир, но обстоятельства не давали ему покинуть родные места. Он жертвовал собой ради других, копил каждый цент, чтобы содержать семью, брал взаймы и защищал городок от злого банкира Поттера. И вот, в канун Рождества, расстроенный бесчисленными проблемами и терзаемый мыслями, что лучше бы и вовсе не рождаться, Джордж решается на отчаянный поступок. Но именно в этот момент к нему приходит ангел, чтобы показать мужчине, какой была бы жизнь, если бы он не родился." },
  { d: 8, id: 11881, t: "Чудо на 34-й улице", y: 1947, g: "Рождественская классика",
    tag: "Судебный процесс, который вернул веру в Санта-Клауса.",
    p: "/vehuIm3y6BeMI7mYjxzaA1H8M0k.jpg", bg: "/rSnMQ82mFlpBLRt2UvohO6sgemd.jpg", v: 7.4, r: 96,
    o: "Во время парада, устроенного крупным магазином в канун Рождества, актер, который был должен играть Санта Клауса, обнаружен встельку пьяным. Режиссер парада уговаривает прохожего старика Криса Крингла занять место Санты.  После успеха парада Крингл получает работу в магазине. Однако когда менеджер магазина говорит, чтобы Крис пытался продать детям залежавшиеся игрушки, тот приходит в негодование. Вместо этого он отсылает детей в другой магазин, принадлежащий их конкуренту. Это провоцирует большие неприятности. Но все усугубляется тем, что Крис настаивает, что он настоящий Санта-Клаус. Ему приходится доказывать это не только словом, но и делом, свидетелями чего становятся Дорис и ее скептически настроенная дочь Сюзан.  Растущая без отца Сюзан пытается сделать так, чтобы ее мать и их сосед, юрист, жили вместе. Крис, считающий самым главным на свете счастье детей, пытается помочь Сюзан в достижении ее цели. Постепенно он преодолевает недоверчивость Сюзан в своем настоящем происхождении..." },
  { d: 9, id: 11395, t: "Санта-Клаус", y: 1994, g: "Семейное фэнтези",
    tag: "Отец-одиночка случайно становится Санта-Клаусом.",
    p: "/lRHFHQzHoK1xl17Vy1cl4i81B50.jpg", bg: "/p89QeYRc2u0rX0eKKU4TLJStwHO.jpg", v: 6.5, r: 93,
    o: "Он соглашается, но одно дело — напялить на себя костюм и плясать с детишками, и совсем другое — быть настоящим Сантой, когда у тебя на самом деле растет борода, пузо, и на глазах седеют волосы. Такого веселого Рождества у него еще не было…" },
  { d: 10, id: 9021, t: "Санта Клаус 2", y: 2002, g: "Семейная комедия",
    tag: "Санта должен найти себе жену до наступления Рождества.",
    p: "/hU46ksMDlWtiBdpIHFcAxepwYZ0.jpg", bg: "/ycQyXPqcTOgBNVDCTBTHBqsAbOk.jpg", v: 6, r: 100,
    o: "Вот уже восемь лет Скотт Кэлвин работает Санта Клаусом не покладая рук и как следует вошел во вкус. Однако это не значит, что у него не осталось никаких забот. На подступах к очередному Новому году герой вдруг открывает, что его сын Чарли растет хулиганом, а сам он согласно контракту обязан безотлагательно найти себе миссис Клаус, потому что холостой Санта — нарушение всех мыслимых правил.  Вдобавок, пытаясь одновременно решить возникшие проблемы, он неосторожно поручает дела двойнику, который в его отсутствие превращает жизнь на полюсе в полный хаос!" },
  { d: 11, id: 508, t: "Реальная любовь", y: 2003, g: "Романтическая комедия",
    tag: "Девять историй о любви за неделю до Рождества.",
    p: "/bvgazyuurl8il9nYsXMU7aulWGL.jpg", bg: "/xUWf5xX0AnZgAnYXAMk03zTbsef.jpg", v: 7.1, r: 135,
    o: "Любовь незабываемая и недосягаемая, вызывающая сожаление и экстатическая, неожиданная и нежеланная, неудобная и необъяснимая, неизящная и неравная. Любовь поистине правит всеми вокруг. От премьер-министра, мгновенно влюбившегося в сотрудницу своего аппарата, — до писателя, сбежавшего на юг Франции, чтобы склеить свое разбитое сердце… От замужней женщины, подозревающей, что ее муж отдаляется от нее, — до женщины, только что вступившей в брак и почувствовавшей холодность лучшего друга своего мужа… От тинейджера, пытающегося завоевать внимание самой неприступной девочки в школе, — до овдовевшего отчима, пытающегося установить контакт с сыном, которого, как вдруг выясняется, он почти не знает… От страдающей из-за безнадежной любви юной американки, решившей не упустить своего шанса с сослуживцем, — до стареющего рок-певца, ставшего жертвой внезапно накатившего чувства… Любовь вносит хаос в жизнь каждого из них, но не случайно пути-дороги лондонцев сталкиваются в канун Рождества…" },
  { d: 12, id: 1581, t: "Отпуск по обмену", y: 2006, g: "Романтическая комедия",
    tag: "Две женщины меняются домами — и находят любовь.",
    p: "/s8nco4vYuVwWFvxXR3vyGmS5K7F.jpg", bg: "/9Ebn8atCcGk5OZrx4xmoTobAxoh.jpg", v: 7.1, r: 136,
    o: "Айрис Симпкинс, автор популярной свадебной колонки в лондонской «Daily Telegraph», живет в очаровательном коттедже в английской провинции. Она влюблена в мужчину, который любит другую. Далеко от нее в Южной Калифорнии живет Аманда Вудс, владелица процветающего рекламного агентства, занимающегося созданием роликов для фильмов. Она вдруг обнаруживает, что любимый человек ей изменяет.Две незнакомые друг с другом женщины, живущие на расстоянии 10 000 километров друг от друга, оказываются в сходной ситуации. И они находят друг друга. В Интернете, на сайте обмена жильем на время отпуска. Перед Рождеством Айрис и Аманда решают отдохнуть от своих проблем, договорившись поменяться континентами и пожить друг у друга в течение двух недель. Айрис переезжает в дом Аманды в солнечной Калифорнии, а Аманда приезжает в засыпанную снегом английскую провинцию…" },
  { d: 13, id: 562, t: "Крепкий орешек", y: 1988, g: "Боевик",
    tag: "Небоскрёб, корпоратив и один очень упрямый полицейский.",
    p: "/bIDUVu4QTAvNLEZqTml5vka8ElV.jpg", bg: "/bvk2AAH64lP2YZs02Q3jskfHT8j.jpg", v: 7.8, r: 133,
    o: "В суперсовременном небоскребе Лос-Анджелеса полицейский Джон Макклейн ведет смертельную схватку с бандой политических террористов, взявших в заложники два десятка человек, в число которых попадает и его жена. Началось все с того, что парень приехал в город к жене, оказался на рождественском приеме, а кончилось настоящей войной..." },
  { d: 14, id: 9479, t: "Кошмар перед Рождеством", y: 1993, g: "Анимационное фэнтези",
    tag: "Джек Скеллингтон решает устроить собственное Рождество.",
    p: "/xvqFn90FxKTJflG4n0spZY7vySu.jpg", bg: "/dSfrsjhqC6lYe7LYDYnzWeXZmEl.jpg", v: 7.9, r: 76,
    o: "Мультфильм рассказывает о царстве Хэллоуин, царстве страхов и кошмаров, где живут мертвецы, уродцы, чудовища во главе с царем ужасов Джеком Скелингтоном. Под рождество Джек случайно попадает в город Рождества, где узнает, что есть где-то радость, добро и веселье.Ему страшно захотелось испытать это чувство — дарить людям счастье — и он похитил Сэнди Клауса и занял его место. Результаты были, правда, самые плачевные, да и подарки его никому, мягко говоря, не понравились. Но он все понял и исправил свою ошибку." },
  { d: 15, id: 508965, t: "Клаус", y: 2019, g: "Анимационная сказка",
    tag: "Почтальон и лесной мастер создают легенду о Санте.",
    p: "/iQ4WqwaeYzL9Hiljji98AkwR8Ix.jpg", bg: "/cYQvXNPZLow73lhspVQ7CYlT3Mi.jpg", v: 8.2, r: 96,
    o: "Почтальон-эгоист и нелюдимый мастер-игрушечник заводят странную дружбу, принося чистую радость в тёмный и холодный город, которому не хватает надежды." },
  { d: 16, id: 9279, t: "Подарок на Рождество", y: 1996, g: "Семейная комедия",
    tag: "Папа любой ценой хочет достать игрушку-турбомена.",
    p: "/pvtBqCJTfrAgGk6GY1InurtsUiX.jpg", bg: "/rnn6sGMGPpM8VfVmCMFxsjKvz7q.jpg", v: 6.1, r: 89,
    o: "Ужасно занятый на работе отец постоянно опаздывает на семейные мероприятия. После очередной неявки на выступление собственного сына по карате он обещает купить ему на Рождество суперигрушку — Турбомена и, естественно, в суете рождественских хлопот благополучно забывает об обещании.  И вот начинается лихорадочная гонка за упомянутой игрушкой в самый последний день. Но уж больно много желающих, а игрушек осталось всего ничего." },
  { d: 17, id: 144602, t: "Снеговик-почтовик", y: 1955, g: "Мультфильм",
    tag: "Снеговик несёт письмо Деду Морозу — за ёлкой для ребят.",
    p: "/wP4NnPcrdjhR86e5DKE2KpfLK23.jpg", bg: "/dkLZ7B0ZNplhyUnh5KreVXHyni7.jpg", v: 7.4, r: 19,
    o: "Сказка о том, как дети слепили Снеговика и отправили его с письмом к Деду Морозу за елкой." },
  { d: 18, id: 43430, t: "Ирония судьбы, или С легким паром!", y: 1975, g: "Новогодняя комедия",
    tag: "Новогодняя ночь, баня и адрес, который совпал.",
    p: "/oqAwCig5JzaX896QImeVZCXXcpG.jpg", bg: "/1kShjfoNZe0wTF16jvPaX8OOel1.jpg", v: 7.3, r: 184,
    o: "Лирическая комедия о том, как четверо друзей под Новый год, по традиции, отправились в баню… А получился один из лучших фильмов отечественного кино за всю его историю. Эльдару Рязанову удалось в этой картине все - от мягкой новогодней интонации до великолепного актерского ансамбля: Андрей Мягков (Женя), Барбара Брыльска (Надя), Юрий Яковлев (Ипполит), Александр Ширвиндт (Павел), Георгий Бурков (Миша)…" },
  { d: 19, id: 63258, t: "Карнавальная ночь", y: 1956, g: "Новогодняя комедия",
    tag: "Молодой лектор против скучного новогоднего вечера.",
    p: "/yQ0Vk0FifhPr21K7oGqBSSkiXF9.jpg", bg: "/tbt8vxgw6Zkrzc1YvCKw4Rul8ef.jpg", v: 7, r: 73,
    o: "Молодые работники клуба готовятся к встрече Нового года. Директор клуба Огурцов, бюрократ и невежа, активно вмешивается в подготовку концерта, требуя убрать из программы все остроумные и талантливые выступления. Организаторы вечера в отчаянии. Но молодость, увлечённость, желание и умение веселиться помогают «обезвредить» Огурцова..." },
  { d: 20, id: 41977, t: "Чародеи", y: 1982, g: "Новогодняя сказка",
    tag: "Институт волшебства и Новый год под угрозой.",
    p: "/1wC5WNWYKxosp9jcKPZvk9Q8HiW.jpg", bg: "/a7sOwNj0uXTPE8PY2seDlsT41LN.jpg", v: 7, r: 160,
    o: "Новогодняя сказка о том, что настоящая любовь может творить чудеса. В институте «НУИНУ» (научный универсальный институт необыкновенных услуг) кипит бурная работа по изготовлению волшебной палочки. Презентация изобретения намечена на 31 декабря, в Новогодний вечер." },
  { d: 21, id: 20932, t: "Морозко", y: 1964, g: "Новогодняя сказка",
    tag: "Настенька в зимнем лесу встречает Деда Мороза.",
    p: "/bHZyAtkMFeJXpUYV9pcOofzQ1I6.jpg", bg: "/11G5rV9vCWTRykd4CG9SvOKUn4I.jpg", v: 6.2, r: 84,
    o: "Злая мачеха заставляла её работать, не давая продыху. Однажды она решила избавиться от падчерицы и отправила ту замерзать в зимний лес. В этих же краях жил паренёк Иван. Он полюбил Настеньку, да вот только был он большим хвастуном, потому лесной колдун и превратил его в медведя. И Настеньке, и Ивану пришлось пройти через много испытаний, прежде чем соединить свои судьбы." },
  { d: 22, id: 72201, t: "Двенадцать месяцев", y: 1972, g: "Новогодняя сказка",
    tag: "Подснежники в январе и двенадцать братьев-месяцев.",
    p: "/lNXDVrUOVc1lRZbdRoE1VimoSO8.jpg", bg: "/kGgp3EeVvnRtasqLOBtslkb5Yxw.jpg", v: 6.5, r: 135,
    o: "Сказка по пьесе С. Маршака. Однажды холодным зимним вечером — вечером, когда добрая хозяйка собаку из дома не выгонит, злая мачеха отправила свою падчерицу в лес, чтобы та набрала корзину подснежников. Бедной девочке ничего не оставалось делать, как отправиться исполнять прихоть мачехи…" },
  { d: 23, id: 145760, t: "Падал прошлогодний снег", y: 1983, g: "Мультфильм",
    tag: "Хитрый мужичок отправляется в лес за ёлкой.",
    p: "/xEpK6mFiqpWl7zf5SeFBEd8A8ne.jpg", bg: "/4rQeru1zh0KPAhESYRy7g1VC610.jpg", v: 7.4, r: 20,
    o: "Давненько когда-то, в одной весьма пластилиновой местности, жил да был орёл-мужчина, как-то под новый год послала его жена за ёлкой..." },
  { d: 24, id: 77762, t: "Зима в Простоквашино", y: 1984, g: "Мультфильм",
    tag: "Дядя Фёдор, пёс и кот едут в Простоквашино на каникулы.",
    p: "/pgi6rkXMfy1VHt719rLu45j7QgF.jpg", bg: "/tSFzbtykmAGOK0qjBF3sxaZfiMh.jpg", v: 7.7, r: 15,
    o: "Шарик купил себе на зиму вместо валенок кеды, Матроскин обозвал его балбесом, и друзья друг с другом не разговаривали. Дядя Фёдор тем временем ремонтировал с папой «запорожца», а маме всё надоело. А на Новый год папа с Фёдором решили поехать в Простоквашино проведать Шарика с Матроскиным, которые уже начали раздел имущества... Там все и встретили Новый год — даже мама на лыжах приехала!" },
  { d: 25, id: 72214, t: "Снежная королева", y: 1957, g: "Анимационная сказка",
    tag: "Герда отправляется спасать Кая из ледяного плена.",
    p: "/xVmUlQm0lc37LG3s10oF7SSJgAB.jpg", bg: "/b7g3wiSml2NoyGhfTf66Rvv1Dlh.jpg", v: 6.8, r: 64,
    o: "В один из морозных зимних вечеров, когда сквозь расписанные причудливым узором окна уютных, теплых ломов прокрадывается темнота, а во дворе тревожно завывает вьюга, Снежная королева умчала маленького Кая в свои ледяные владения и превратила его доброе отзывчивое сердце в осколок льдинки. Через множество испытаний пришлось пройти верной Герде, чтобы добраться до чертогов Снежной королевы и спасти мальчика, освободить его из ледового плена, где царят душевный холод и безразличие." },
  { d: 26, id: 57809, t: "Ёлки", y: 2010, g: "Новогодняя комедия",
    tag: "Новогоднее чудо для девочки из Воронежа.",
    p: "/3e3lGXn5nvJ42IN5CxXDdCh8AJa.jpg", bg: "/iTV9vaIehH1XHsxit1AmBWFWOTk.jpg", v: 6.4, r: 90,
    o: "События самой новогодней комедии ЁЛКИ происходят в 11 городах: Калиниграде, Казани, Перми, Уфе, Бавлах, Екатеринбурге, Красноярске, Якутске, Новосибирске, Санкт-Петербурге и Москве. Герои фильма — таксист и поп-дива, бизнесмен и актер, сноубордист и лыжник, студент и пенсионерка, пожарник и директриса, вор и милиционер, гастарбайтер и Президент России. Все они оказываются в самый канун Нового года в очень непростой ситуации, выйти из которой им поможет только чудо... или Теория шести рукопожатий, согласно которой каждый человек на земле знает другого через шесть знакомых." },
  { d: 27, id: 85317, t: "Ёлки 2", y: 2011, g: "Новогодняя комедия",
    tag: "Новогодние приключения по всей России.",
    p: "/GaTjRzfITdgkK2ARIQkE4mtoKo.jpg", bg: "/kJ2fIU3SPwZYSKMOkV6HjsVh9JD.jpg", v: 6.6, r: 106,
    o: "За этот год много чего произошло, но наступит день, который всё расставит на свои места. Продолжение новогодних историй, которые происходили в жизни героев в фильме «Ёлки»." },
  { d: 28, id: 109445, t: "Холодное сердце", y: 2013, g: "Анимационное приключение",
    tag: "Эльза, Анна и лето, которое спасёт королевство.",
    p: "/5LYjyQT4IP7oM5ibawHXyDzT2Pp.jpg", bg: "/rj58WQ9ImI0mYDptXdM7euX1Wjt.jpg", v: 7.2, r: 102,
    o: "Принцесса Эльза из королевства Эренделл, способная с помощью магии создавать снег и лед, из-за случайной ошибки едва не убила свою сестру Анну, после чего начала вести уединённый образ жизни, изо всех сил пытаясь подавить постоянно растущую магическую силу. Когда над волшебным королевством нависает опасность вечной зимы, Анна, объединившись с суровым Кристоффом и северным оленем Свеном, отправляется на опасные поиски единственного человека, способного спасти Эренделл от неминуемой гибели - её сестры Эльзы." },
  { d: 29, id: 671, t: "Гарри Поттер и философский камень", y: 2001, g: "Фэнтези",
    tag: "Первый год в Хогвартсе и Рождество в замке.",
    p: "/Z2CbhtMtbVaBEvhqBKMNB0p0ko.jpg", bg: "/lvOLivVeX3DVVcwfVkxKf0R22D8.jpg", v: 7.9, r: 152,
    o: "Жизнь десятилетнего Гарри Поттера нельзя назвать сладкой: родители умерли, едва ему исполнился год, а от дяди и тёти, взявших сироту на воспитание, достаются лишь тычки да подзатыльники. Но в одиннадцатый день рождения Гарри всё меняется. Странный гость, неожиданно появившийся на пороге, приносит письмо, из которого мальчик узнаёт, что на самом деле он - волшебник и зачислен в школу магии под названием Хогвартс. А уже через пару недель Гарри будет мчаться в поезде Хогвартс-экспресс навстречу новой жизни, где его ждут невероятные приключения, верные друзья и самое главное — ключ к разгадке тайны смерти его родителей." },
  { d: 30, id: 411, t: "Хроники Нарнии: Лев, Колдунья и Волшебный Шкаф", y: 2005, g: "Фэнтези",
    tag: "Шкаф, который приведёт в заснеженную Нарнию.",
    p: "/2XVYzz5n5UzAKfkvekP72SgpJ3B.jpg", bg: "/tuDhEdza074bA497bO9WFEPs6O6.jpg", v: 7.1, r: 143,
    o: "Когда Лондон начинает подвергаться бомбардировкам со стороны немецких военно-воздушных сил, четверых детей отправляют в деревню к старому другу семьи. В его доме дети обнаруживают таинственный шкаф, посредством которого они попадают в сказочную страну Нарнию, где обитают фантастические люди, животные и существа. Оказывается, что эта мирная страна находится под властью злой Колдуньи, из-за которой там вечная зима. Дети должны помочь царю Аслану победить Колдунью, разрушить заклинания и освободить жителей Нарнии..." },
  { d: 31, id: 84816, t: "Щелкунчик", y: 1973, g: "Мультфильм",
    tag: "Гофман, Чайковский и новогоднее чудо в мультфильме.",
    p: "/f84uf24aiBDgaY4VbvqDDkThgW4.jpg", bg: "/p6fLYYVOeAiu89Fm3OvLKshDaZr.jpg", v: 6.9, r: 27,
    o: "Щелку́нчик — мультипликационный фильм по мотивам сказки Э. Т. А. Гофмана и балета П. И. Чайковского." }
];


/* ======================= 20-store.js ======================= */
/*******************************************************************************
 * Part 3/9: persistent state.
 *
 * Settings, opened gifts and favourites live in Lampa.Storage when available,
 * with a graceful fallback to window.localStorage and finally to memory, so the
 * plugin keeps working in a plain browser preview and in restricted WebViews.
 * Every write is fail-safe: a storage error never breaks the UI.
 ******************************************************************************/

var DEFAULTS = {
  snow: 2,            // 0 = off, 1 = light, 2 = normal, 3 = heavy
  music: 12,          // background music volume, percent
  sfx: 45,            // sound effects volume, percent
  musicOn: true,
  animations: true,
  autoOpen: true,
  mode: 'festive',    // 'festive' = real calendar, 'test' = every day unlocked
};

var memoryStore = {};

function storageGet(key, def) {
  var raw;
  try {
    if (window.Lampa && Lampa.Storage && isFn(Lampa.Storage.get)) {
      raw = Lampa.Storage.get(key, def);
      if (raw !== undefined && raw !== null) return raw;
    }
  } catch (e) {}
  try {
    if (window.localStorage) {
      raw = window.localStorage.getItem(key);
      if (raw !== null) return raw;
    }
  } catch (e2) {}
  return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : def;
}

function storageSet(key, value) {
  memoryStore[key] = value;
  try {
    if (window.Lampa && Lampa.Storage && isFn(Lampa.Storage.set)) {
      Lampa.Storage.set(key, value);
      return true;
    }
  } catch (e) {}
  try {
    if (window.localStorage) {
      window.localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
      return true;
    }
  } catch (e2) {}
  return false;
}

function Bus() {
  this._map = {};
}

Bus.prototype.on = function (name, fn) {
  (this._map[name] || (this._map[name] = [])).push(fn);
  var self = this;
  return function () {
    self.off(name, fn);
  };
};

Bus.prototype.off = function (name, fn) {
  var arr = this._map[name];
  if (!arr) return;
  var i = arr.indexOf(fn);
  if (i >= 0) arr.splice(i, 1);
};

Bus.prototype.emit = function (name, payload) {
  var arr = (this._map[name] || []).slice(0);
  for (var i = 0; i < arr.length; i++) {
    try {
      arr[i](payload);
    } catch (e) {
      logError('bus:' + name, e);
    }
  }
};

var Store = {
  bus: new Bus(),
  _settings: null,

  settings: function () {
    if (this._settings) return this._settings;
    var saved = parseJSON(storageGet(STORE_KEY_SETTINGS, null), null);
    var out = {};
    var k;
    for (k in DEFAULTS) {
      if (!Object.prototype.hasOwnProperty.call(DEFAULTS, k)) continue;
      out[k] = saved && typeof saved[k] !== 'undefined' && saved[k] !== null ? saved[k] : DEFAULTS[k];
    }
    out.snow = clamp(toInt(out.snow, DEFAULTS.snow), 0, 3);
    out.music = clamp(toInt(out.music, DEFAULTS.music), 0, 100);
    out.sfx = clamp(toInt(out.sfx, DEFAULTS.sfx), 0, 100);
    out.musicOn = !!out.musicOn;
    out.animations = !!out.animations;
    out.autoOpen = !!out.autoOpen;
    out.mode = out.mode === 'test' ? 'test' : 'festive';
    this._settings = out;
    return out;
  },

  setSetting: function (key, value) {
    var s = this.settings();
    if (s[key] === value) return value;
    s[key] = value;
    var plain = {};
    for (var k in s) if (Object.prototype.hasOwnProperty.call(s, k)) plain[k] = s[k];
    storageSet(STORE_KEY_SETTINGS, plain);
    this.bus.emit('settings', { key: key, value: value });
    return value;
  },

  resetSettings: function () {
    this._settings = null;
    storageSet(STORE_KEY_SETTINGS, {});
    this._settings = null;
    this.bus.emit('settings', { key: '*', value: null });
  },

  /* ---------------------------------------------------------- progress -- */

  progressMap: function () {
    var raw = parseJSON(storageGet(STORE_KEY_PROGRESS, null), null);
    if (!isObj(raw)) return {};
    var out = {};
    for (var k in raw) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) continue;
      var day = toInt(k, 0);
      if (day >= 1 && day <= DAYS && raw[k]) out[day] = raw[k];
    }
    return out;
  },

  isOpened: function (day) {
    return !!this.progressMap()[day];
  },

  openedCount: function () {
    var map = this.progressMap();
    var n = 0;
    for (var k in map) if (Object.prototype.hasOwnProperty.call(map, k)) n++;
    return n;
  },

  markOpened: function (day) {
    if (day < 1 || day > DAYS) return false;
    var map = this.progressMap();
    if (map[day]) return false;
    map[day] = now();
    storageSet(STORE_KEY_PROGRESS, map);
    this.bus.emit('progress', { day: day, opened: this.openedCount() });
    return true;
  },

  resetProgress: function () {
    storageSet(STORE_KEY_PROGRESS, {});
    storageSet(STORE_KEY_LAST, 0);
    this.bus.emit('progress', { day: 0, opened: 0, reset: true });
  },

  lastDay: function () {
    return clamp(toInt(storageGet(STORE_KEY_LAST, 1), 1), 1, DAYS);
  },

  setLastDay: function (day) {
    storageSet(STORE_KEY_LAST, clamp(toInt(day, 1), 1, DAYS));
  },

  /* -------------------------------------------------------- favourites -- */

  favs: function () {
    var raw = parseJSON(storageGet(STORE_KEY_FAVS, []), []);
    if (!raw || typeof raw.length !== 'number') return [];
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      var id = toInt(raw[i], 0);
      if (id && out.indexOf(id) < 0 && movieById(id)) out.push(id);
    }
    return out;
  },

  isFav: function (id) {
    return this.favs().indexOf(toInt(id, 0)) >= 0;
  },

  toggleFav: function (id) {
    id = toInt(id, 0);
    if (!id) return false;
    var list = this.favs();
    var idx = list.indexOf(id);
    var added;
    if (idx >= 0) {
      list.splice(idx, 1);
      added = false;
    } else {
      list.push(id);
      added = true;
    }
    storageSet(STORE_KEY_FAVS, list);
    this.bus.emit('favs', { id: id, added: added, count: list.length });
    return added;
  },

  favMovies: function () {
    var ids = this.favs();
    var out = [];
    for (var i = 0; i < ids.length; i++) {
      var m = movieById(ids[i]);
      if (m) out.push(m);
    }
    return out;
  },
};


/* ======================= 25-tmdb.js ======================= */
/*******************************************************************************
 * Part 4/9: TMDB client.
 *
 * The plugin ships 31 verified TMDB ids/posters, so the calendar is fully
 * functional offline. This client only refreshes rating/overview/poster from
 * TMDB when the network is available, with a small cache, a request cap and
 * proper cancellation on screen destroy.
 ******************************************************************************/

var TMDB = {
  _cache: {},
  _ttl: 6 * 60 * 60 * 1000,
  _net: null,
  _pending: 0,
  _maxPending: 2,
  _destroyed: false,

  lang: function () {
    var stored = '';
    try {
      stored = String(storageGet('language', 'ru') || 'ru').toLowerCase();
    } catch (e) {}
    if (stored.indexOf('uk') === 0 || stored.indexOf('ua') === 0) return 'uk-UA';
    if (stored.indexOf('en') === 0) return 'en-US';
    return 'ru-RU';
  },

  key: function () {
    try {
      if (window.Lampa && Lampa.TMDB && isFn(Lampa.TMDB.key)) {
        var k = Lampa.TMDB.key();
        if (k) return k;
      }
      var stored = Lampa && Lampa.Storage ? Lampa.Storage.get('tmdb_api_key', '') : '';
      if (stored) return stored;
    } catch (e) {}
    return TMDB_FALLBACK_KEY;
  },

  movie: function (id, cb) {
    var cached = this._cache[id];
    if (cached && cached.data && now() - cached.time < this._ttl) {
      cb(cached.data, true);
      return;
    }
    if (this._destroyed) {
      cb(null, false);
      return;
    }
    var self = this;
    this.get('movie/' + id + '?language=' + encodeURIComponent(this.lang()), function (data) {
      if (isObj(data) && data.id) {
        self._cache[id] = { data: data, time: now() };
        cb(data, true);
      } else {
        cb(null, false);
      }
    }, function () {
      cb(null, false);
    });
  },

  get: function (path, ok, fail) {
    if (this._destroyed) {
      if (isFn(fail)) fail();
      return;
    }
    var url = TMDB_BASE + path + (path.indexOf('?') >= 0 ? '&' : '?') + 'api_key=' + encodeURIComponent(this.key());
    var done = false;
    var self = this;

    function finish(data, success) {
      if (done) return;
      done = true;
      self._pending = Math.max(0, self._pending - 1);
      if (success) {
        if (isFn(ok)) ok(data);
      } else if (isFn(fail)) fail();
    }

    this._pending++;

    // Lampa's own request wrapper: respects app proxies and is cancellable.
    if (window.Lampa && isFn(Lampa.Reguest)) {
      try {
        var net = new Lampa.Reguest();
        if (isFn(net.timeout)) net.timeout(8000);
        this._net = net;
        var settled = false;
        net.silent(
          url,
          function (data) {
            settled = true;
            finish(isObj(data) ? data : parseJSON(data, null), true);
          },
          function () {
            settled = true;
            finish(null, false);
          }
        );
        // Hard guard: if the wrapper never settles, free the slot.
        setTimeout(function () {
          if (!settled) finish(null, false);
        }, 9000);
        return;
      } catch (e) {
        this._pending = Math.max(0, this._pending - 1);
      }
    }

    // Plain XHR fallback (browser preview / WebView without Lampa.Reguest).
    try {
      var xhr = new XMLHttpRequest();
      var settled2 = false;
      xhr.open('GET', url, true);
      xhr.timeout = 8000;
      xhr.onload = function () {
        if (settled2) return;
        settled2 = true;
        if (xhr.status >= 200 && xhr.status < 300) {
          finish(parseJSON(xhr.responseText, null), true);
        } else {
          finish(null, false);
        }
      };
      xhr.onerror = function () {
        if (settled2) return;
        settled2 = true;
        finish(null, false);
      };
      xhr.ontimeout = function () {
        if (settled2) return;
        settled2 = true;
        finish(null, false);
      };
      xhr.send();
    } catch (e2) {
      this._pending = Math.max(0, this._pending - 1);
      if (isFn(fail)) fail();
    }
  },

  destroy: function () {
    this._destroyed = true;
    if (this._net && isFn(this._net.clear)) {
      try {
        this._net.clear();
      } catch (e) {}
    }
    this._net = null;
    this._cache = {};
  },

  reset: function () {
    this._destroyed = false;
    this._pending = 0;
    this._net = null;
  },
};

var AcLog = [];

function logError(where, err) {
  var msg = err && err.message ? err.message : String(err || 'unknown');
  AcLog.push({ t: now(), where: where, message: msg });
  if (AcLog.length > 40) AcLog.shift();
  try {
    if (window.console && console.warn) console.warn('[ADVENT CINEMA 2026][' + where + ']', msg);
  } catch (e) {}
}


/* ======================= 30-audio.js ======================= */
/*******************************************************************************
 * Part 5/9: sound.
 *
 * All audio is synthesised with WebAudio — no external mp3/ogg files, so the
 * plugin stays a single file and works offline. A quiet music-box loop plays
 * only after the first user interaction (browser autoplay rules), with separate
 * music / effects volume settings.
 ******************************************************************************/

var AcAudio = (function () {
  var ctx = null;
  var master = null;
  var musicGain = null;
  var sfxGain = null;
  var noiseBuffer = null;
  var musicTimer = null;
  var nextBarTime = 0;
  var barIndex = 0;
  var musicWanted = false;
  var playing = false;
  var unlocked = false;
  var destroyed = false;
  var musicVolume = 12;
  var sfxVolume = 45;

  // 8-bar gentle loop in A minor: Am, F, C, G, Am, F, C, G
  var CHORDS = [
    [220.0, 261.63, 329.63],
    [174.61, 220.0, 261.63],
    [261.63, 329.63, 392.0],
    [196.0, 246.94, 293.66],
    [220.0, 261.63, 329.63],
    [174.61, 220.0, 261.63],
    [261.63, 329.63, 392.0],
    [196.0, 246.94, 293.66],
  ];
  var BAR_SEC = 3.2; // ~75 bpm, 4 beats

  function ensureContext() {
    if (ctx || destroyed) return !!ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.9;
      master.connect(ctx.destination);

      musicGain = ctx.createGain();
      musicGain.gain.value = 0;
      musicGain.connect(master);

      sfxGain = ctx.createGain();
      sfxGain.gain.value = 0.5;
      sfxGain.connect(master);

      var len = Math.floor(ctx.sampleRate * 0.6);
      noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = noiseBuffer.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    } catch (e) {
      ctx = null;
      return false;
    }
    return true;
  }

  function applyVolumes() {
    if (!ctx) return;
    var m = Math.pow(clamp(musicVolume, 0, 100) / 100, 1.4) * 0.55;
    var s = Math.pow(clamp(sfxVolume, 0, 100) / 100, 1.2) * 1.1;
    try {
      musicGain.gain.value = m;
      sfxGain.gain.value = s;
    } catch (e) {}
  }

  function unlock() {
    if (destroyed) return;
    if (!ensureContext()) return;
    if (ctx.state === 'suspended' && isFn(ctx.resume)) {
      try {
        ctx.resume();
      } catch (e) {}
    }
    unlocked = true;
    applyVolumes();
    if (musicWanted && !playing) startMusic();
  }

  /* ------------------------------------------------------------- music -- */

  function pad(time, notes, dur) {
    for (var i = 0; i < notes.length; i++) {
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = notes[i];
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.16, time + 0.7);
      g.gain.linearRampToValueAtTime(0.0001, time + dur);
      osc.connect(g);
      g.connect(musicGain);
      osc.start(time);
      osc.stop(time + dur + 0.05);
    }
  }

  function pluck(time, freq, gain, decay) {
    var osc = ctx.createOscillator();
    var osc2 = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = 'triangle';
    osc2.type = 'sine';
    osc.frequency.value = freq;
    osc2.frequency.value = freq * 2;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(gain, time + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, time + decay);
    osc.connect(g);
    osc2.connect(g);
    g.connect(musicGain);
    osc.start(time);
    osc2.start(time);
    osc.stop(time + decay + 0.05);
    osc2.stop(time + decay + 0.05);
  }

  function scheduleBar(time, index) {
    var chord = CHORDS[index % CHORDS.length];
    pad(time, chord, BAR_SEC * 0.98);
    // music-box arpeggio, 4 notes per bar
    var pattern = [0, 2, 1, 2];
    for (var i = 0; i < 4; i++) {
      var note = chord[pattern[i] % chord.length] * 2;
      pluck(time + i * (BAR_SEC / 4), note, 0.13, 1.5);
    }
    // a soft high bell every other bar
    if (index % 2 === 0) {
      pluck(time + BAR_SEC * 0.5, chord[2] * 4, 0.05, 2.6);
    }
  }

  function pump() {
    if (!playing || destroyed) return;
    if (!ctx) return;
    while (nextBarTime < ctx.currentTime + 0.6) {
      scheduleBar(nextBarTime, barIndex);
      nextBarTime += BAR_SEC;
      barIndex++;
    }
  }

  function startMusic() {
    if (destroyed || !musicWanted) return;
    if (!ensureContext()) return;
    if (!unlocked) return;
    if (playing) return;
    playing = true;
    nextBarTime = ctx.currentTime + 0.15;
    if (musicTimer) clearInterval(musicTimer);
    musicTimer = setInterval(pump, 500);
    pump();
  }

  function stopMusic() {
    playing = false;
    if (musicTimer) clearInterval(musicTimer);
    musicTimer = null;
  }

  /* --------------------------------------------------------------- sfx -- */

  function tone(freq, dur, gain, type, sweepTo) {
    if (!ctx) return;
    var t = ctx.currentTime;
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (sweepTo) osc.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(sfxGain);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function noise(dur, gain, from, to, q) {
    if (!ctx || !noiseBuffer) return;
    var t = ctx.currentTime;
    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    var filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = q || 1.1;
    filter.frequency.setValueAtTime(from, t);
    filter.frequency.exponentialRampToValueAtTime(to, t + dur);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(sfxGain);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  function bell(time, freq, gain) {
    var partials = [1, 1.5, 2, 2.65];
    var gains = [1, 0.45, 0.28, 0.15];
    var decays = [1.4, 1.0, 0.8, 0.6];
    for (var i = 0; i < partials.length; i++) {
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq * partials[i];
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(gain * gains[i], time + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, time + decays[i]);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(time);
      osc.stop(time + decays[i] + 0.05);
    }
  }

  function play(name) {
    if (destroyed) return;
    unlock();
    if (!ctx) return;
    try {
      switch (name) {
        case 'nav':
          tone(520, 0.06, 0.07, 'sine', 600);
          break;
        case 'select':
          tone(660, 0.09, 0.14, 'triangle', 940);
          break;
        case 'open':
          noise(0.42, 0.16, 420, 2600, 1.2);
          tone(96, 0.3, 0.16, 'sine', 62);
          break;
        case 'unwrap':
          noise(0.55, 0.2, 300, 3400, 1.4);
          break;
        case 'bell':
          bell(ctx.currentTime, 1568, 0.16);
          break;
        case 'magic':
          bell(ctx.currentTime, 1046.5, 0.1);
          tone(1174, 0.5, 0.08, 'triangle', 1760);
          (function () {
            var notes = [1174.66, 1396.91, 1760.0, 2349.32];
            for (var i = 0; i < notes.length; i++) {
              var t = ctx.currentTime + 0.09 * i;
              var osc = ctx.createOscillator();
              var g = ctx.createGain();
              osc.type = 'sine';
              osc.frequency.value = notes[i];
              g.gain.setValueAtTime(0.0001, t);
              g.gain.linearRampToValueAtTime(0.1, t + 0.02);
              g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
              osc.connect(g);
              g.connect(sfxGain);
              osc.start(t);
              osc.stop(t + 1);
            }
          })();
          noise(0.6, 0.05, 4000, 8000, 0.7);
          break;
        case 'back':
          tone(440, 0.09, 0.08, 'sine', 300);
          break;
        case 'error':
          tone(220, 0.16, 0.1, 'square', 160);
          break;
        default:
          tone(700, 0.05, 0.06, 'sine');
      }
    } catch (e) {
      logError('audio:' + name, e);
    }
  }

  return {
    unlock: unlock,
    play: play,
    isUnlocked: function () {
      return unlocked;
    },
    setMusicVolume: function (v) {
      musicVolume = clamp(toInt(v, 12), 0, 100);
      applyVolumes();
    },
    setSfxVolume: function (v) {
      sfxVolume = clamp(toInt(v, 45), 0, 100);
      applyVolumes();
    },
    setMusicEnabled: function (on) {
      musicWanted = !!on;
      if (!musicWanted) stopMusic();
      else if (unlocked) startMusic();
    },
    startMusic: function () {
      musicWanted = true;
      if (unlocked) startMusic();
    },
    stopMusic: function () {
      musicWanted = false;
      stopMusic();
    },
    isMusicPlaying: function () {
      return playing;
    },
    // Releases CPU while the plugin screen is closed but keeps the context
    // reusable, so re-opening the activity does not need a new AudioContext.
    suspend: function () {
      stopMusic();
      try {
        if (ctx && isFn(ctx.suspend)) ctx.suspend();
      } catch (e) {}
    },
    resume: function () {
      if (!ctx || destroyed) return;
      try {
        if (ctx.state === 'suspended' && isFn(ctx.resume)) ctx.resume();
      } catch (e) {}
    },
    destroy: function () {
      destroyed = true;
      stopMusic();
      try {
        if (ctx && isFn(ctx.close)) ctx.close();
      } catch (e) {}
      ctx = null;
      master = null;
      musicGain = null;
      sfxGain = null;
      noiseBuffer = null;
      unlocked = false;
    },
  };
})();


/* ======================= 40-snow.js ======================= */
﻿/*******************************************************************************
 * Part 6/9: snowfall.
 *
 * One canvas, three depth layers, pre-rendered snowflake sprites and a single
 * requestAnimationFrame loop. The particle count adapts to the measured frame
 * time, so a weak TV box automatically gets fewer flakes instead of stutter.
 * Everything is paused when the tab/activity is hidden and fully released on
 * destroy (no leaked rAF or listeners).
 ******************************************************************************/

function SnowEngine(canvas) {
  this.canvas = canvas;
  this.ctx = null;
  this.particles = [];
  this.sprites = {};
  this.spriteOk = false;
  this.width = 0;
  this.height = 0;
  this.dpr = 1;
  this.intensity = 2;
  this.quality = 1;
  this.running = false;
  this.paused = false;
  this.active = true;
  this.raf = 0;
  this.lastTs = 0;
  this.elapsed = 0;
  this.wind = 0;
  this.frameCount = 0;
  this.frameAccum = 0;
  this.lowStreak = 0;
  this.highStreak = 0;
  this._onVisibility = null;
  this._destroyed = false;

  try {
    this.ctx = canvas.getContext('2d');
  } catch (e) {
    this.ctx = null;
  }
  this.resize();
  this.buildSprites();
  this.populate();
  this.bindVisibility();
  this.start();
}

SnowEngine.prototype.bindVisibility = function () {
  var self = this;
  this._onVisibility = function () {
    if (document.hidden) {
      self.pause();
    } else if (self.active) {
      self.resume();
    }
  };
  try {
    document.addEventListener('visibilitychange', this._onVisibility, false);
  } catch (e) {}
};

SnowEngine.prototype.resize = function () {
  if (!this.canvas) return;
  var w = this.canvas.clientWidth || window.innerWidth || 1920;
  var h = this.canvas.clientHeight || window.innerHeight || 1080;
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  this.width = Math.max(320, w);
  this.height = Math.max(240, h);
  this.dpr = dpr;
  try {
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
  } catch (e) {}
  if (this.ctx && isFn(this.ctx.setTransform)) {
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  this.areaFactor = clamp((this.width * this.height) / (1920 * 1080), 0.55, 1.6);
  this.populate();
};

SnowEngine.prototype.buildSprites = function () {
  var self = this;
  this.sprites = {};
  this.spriteOk = false;
  var radii = [2.4, 4.6, 8.2];
  var ok = true;
  for (var i = 0; i < radii.length; i++) {
    try {
      var r = radii[i];
      var size = Math.ceil(r * 5);
      var c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      var g = c.getContext('2d');
      var cx = size / 2;
      var cy = size / 2;
      g.clearRect(0, 0, size, size);
      // soft halo
      var halo = g.createRadialGradient(cx, cy, 0, cx, cy, r * 2.1);
      halo.addColorStop(0, 'rgba(255,255,255,0.55)');
      halo.addColorStop(0.45, 'rgba(226,240,255,0.18)');
      halo.addColorStop(1, 'rgba(226,240,255,0)');
      g.fillStyle = halo;
      g.beginPath();
      g.arc(cx, cy, r * 2.1, 0, Math.PI * 2);
      g.fill();
      // crystal arms
      g.strokeStyle = 'rgba(255,255,255,0.95)';
      g.lineWidth = Math.max(0.6, r * 0.18);
      g.lineCap = 'round';
      for (var a = 0; a < 6; a++) {
        var ang = (Math.PI / 3) * a;
        var dx = Math.cos(ang) * r;
        var dy = Math.sin(ang) * r;
        g.beginPath();
        g.moveTo(cx, cy);
        g.lineTo(cx + dx, cy + dy);
        g.stroke();
        // small side branches
        var bx = cx + dx * 0.62;
        var by = cy + dy * 0.62;
        var bAng = ang + Math.PI / 4;
        g.beginPath();
        g.moveTo(bx, by);
        g.lineTo(bx + Math.cos(bAng) * r * 0.34, by + Math.sin(bAng) * r * 0.34);
        g.stroke();
        g.beginPath();
        g.moveTo(bx, by);
        g.lineTo(bx + Math.cos(ang - Math.PI / 4) * r * 0.34, by + Math.sin(ang - Math.PI / 4) * r * 0.34);
        g.stroke();
      }
      g.fillStyle = 'rgba(255,255,255,0.95)';
      g.beginPath();
      g.arc(cx, cy, Math.max(0.8, r * 0.22), 0, Math.PI * 2);
      g.fill();
      self.sprites[i] = c;
    } catch (e) {
      ok = false;
    }
  }
  self.spriteOk = ok;
};

SnowEngine.prototype.layerConfig = function () {
  // depth: 0 far, 1 mid, 2 near
  return [
    { share: 0.56, rMin: 2.2, rMax: 4.0, speedMin: 14, speedMax: 30, alphaMin: 0.26, alphaMax: 0.48, sway: 9, sprite: 0 },
    { share: 0.30, rMin: 4.0, rMax: 6.8, speedMin: 30, speedMax: 52, alphaMin: 0.42, alphaMax: 0.70, sway: 14, sprite: 1 },
    { share: 0.14, rMin: 7.0, rMax: 12.0, speedMin: 54, speedMax: 92, alphaMin: 0.55, alphaMax: 0.88, sway: 20, sprite: 2 },
  ];
};

SnowEngine.prototype.countForIntensity = function () {
  var base = [0, 84, 165, 260][clamp(this.intensity, 0, 3)];
  return Math.round(base * (this.areaFactor || 1) * this.quality);
};

SnowEngine.prototype.makeParticle = function (layer, cfg, spread) {
  var scale = this.height / 1080;
  var depthScale = 0.75 + layer * 0.35;
  return {
    x: Math.random() * this.width,
    y: spread ? Math.random() * this.height : -20 - Math.random() * 40,
    r: (cfg.rMin + Math.random() * (cfg.rMax - cfg.rMin)) * Math.max(0.7, scale) * depthScale,
    vy: (cfg.speedMin + Math.random() * (cfg.speedMax - cfg.speedMin)) * Math.max(0.75, scale),
    sway: cfg.sway * (0.6 + Math.random() * 0.9),
    freq: 0.35 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
    alpha: cfg.alphaMin + Math.random() * (cfg.alphaMax - cfg.alphaMin),
    twinkle: 0.6 + Math.random() * 1.6,
    sprite: cfg.sprite,
    layer: layer,
  };
};

SnowEngine.prototype.populate = function () {
  this.particles = [];
  if (this.intensity <= 0) return;
  var total = this.countForIntensity();
  var layers = this.layerConfig();
  for (var l = 0; l < layers.length; l++) {
    var n = Math.round(total * layers[l].share);
    for (var i = 0; i < n; i++) {
      this.particles.push(this.makeParticle(l, layers[l], true));
    }
  }
};

SnowEngine.prototype.start = function () {
  if (this.running || this._destroyed || !this.ctx) return;
  var self = this;
  this.running = true;
  this.lastTs = 0;
  var tick = function (ts) {
    if (!self.running) return;
    self.raf = window.requestAnimationFrame(tick);
    self.frame(ts);
  };
  if (!isFn(window.requestAnimationFrame)) {
    this.running = false;
    return;
  }
  this.raf = window.requestAnimationFrame(tick);
};

SnowEngine.prototype.pause = function () {
  this.paused = true;
  this.running = false;
  if (this.raf && isFn(window.cancelAnimationFrame)) window.cancelAnimationFrame(this.raf);
  this.raf = 0;
};

SnowEngine.prototype.resume = function () {
  if (this.paused || !this.running) {
    this.paused = false;
    this.start();
  }
};

SnowEngine.prototype.setActive = function (active) {
  this.active = !!active;
  if (this.active) this.resume();
  else this.pause();
};

SnowEngine.prototype.setIntensity = function (n) {
  n = clamp(toInt(n, 2), 0, 3);
  if (n === this.intensity) return;
  this.intensity = n;
  this.populate();
};

SnowEngine.prototype.frame = function (ts) {
  if (!this.ctx) return;
  if (!this.lastTs) this.lastTs = ts;
  var dtMs = Math.min(50, Math.max(0, ts - this.lastTs));
  this.lastTs = ts;
  var dt = dtMs / 1000;
  this.elapsed += dt;
  this.wind = Math.sin(this.elapsed * 0.23) * 0.55 + Math.sin(this.elapsed * 0.07) * 0.35;

  var ctx = this.ctx;
  var w = this.width;
  var h = this.height;
  if (!w || !h) return;
  ctx.clearRect(0, 0, w, h);

  var list = this.particles;
  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    p.y += p.vy * dt;
    p.x += (this.wind * 26 * (0.5 + p.layer * 0.6) + Math.sin(this.elapsed * p.freq + p.phase) * p.sway) * dt;
    if (p.y - p.r > h) {
      p.y = -p.r * 2 - Math.random() * 30;
      p.x = Math.random() * w;
    }
    if (p.x - p.r > w) p.x = -p.r;
    else if (p.x + p.r < 0) p.x = w + p.r;

    var alpha = p.alpha * (0.82 + 0.18 * Math.sin(this.elapsed * p.twinkle + p.phase));
    ctx.globalAlpha = clamp(alpha, 0, 1);
    var size = p.r * 2.8;
    if (this.spriteOk && this.sprites[p.sprite]) {
      ctx.drawImage(this.sprites[p.sprite], p.x - size / 2, p.y - size / 2, size, size);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // adaptive quality: weak boxes lose flakes instead of frames
  this.frameCount++;
  this.frameAccum += dtMs;
  if (this.frameCount >= 90) {
    var avg = this.frameAccum / this.frameCount;
    this.frameCount = 0;
    this.frameAccum = 0;
    if (avg > 26 && this.quality > 0.5) {
      this.lowStreak++;
      if (this.lowStreak >= 2) {
        this.quality = Math.max(0.5, this.quality * 0.75);
        this.lowStreak = 0;
        this.populate();
      }
    } else if (avg < 15 && this.quality < 1) {
      this.highStreak++;
      if (this.highStreak >= 4) {
        this.quality = Math.min(1, this.quality + 0.15);
        this.highStreak = 0;
        this.populate();
      }
    } else {
      this.lowStreak = 0;
      this.highStreak = 0;
    }
  }
};

SnowEngine.prototype.destroy = function () {
  this._destroyed = true;
  this.pause();
  try {
    if (this._onVisibility) document.removeEventListener('visibilitychange', this._onVisibility, false);
  } catch (e) {}
  this._onVisibility = null;
  this.particles = [];
  this.sprites = {};
  if (this.ctx) {
    try {
      this.ctx.clearRect(0, 0, this.width, this.height);
    } catch (e2) {}
  }
  this.ctx = null;
  this.canvas = null;
};


/* ======================= 55-scene.js ======================= */
// AUTO-GENERATED by tools/make-scene.mjs — do not edit by hand.
window.__AC_SCENE_DATA_URI = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTIwIDEwODAiIHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIHNsaWNlIj48ZGVmcz4KICA8bGluZWFyR3JhZGllbnQgaWQ9InNreSIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDEwMzBhIi8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuMjYiIHN0b3AtY29sb3I9IiMwNTBlMjAiLz4KICAgIDxzdG9wIG9mZnNldD0iMC40OCIgc3RvcC1jb2xvcj0iIzA4MTcyZSIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjY0IiBzdG9wLWNvbG9yPSIjMGMyMTNjIi8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuNzgiIHN0b3AtY29sb3I9IiMxNDM0NTMiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzFhM2Y2MCIvPgogIDwvbGluZWFyR3JhZGllbnQ+CiAgPHJhZGlhbEdyYWRpZW50IGlkPSJtb29uR2xvdyIgY3g9IjAuNSIgY3k9IjAuNSIgcj0iMC41Ij4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2U2ZWZmZiIgc3RvcC1vcGFjaXR5PSIwLjYiLz4KICAgIDxzdG9wIG9mZnNldD0iMC4zMiIgc3RvcC1jb2xvcj0iI2I4ZDJmNyIgc3RvcC1vcGFjaXR5PSIwLjE3Ii8+CiAgICA8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM4ZmI0ZTgiIHN0b3Atb3BhY2l0eT0iMCIvPgogIDwvcmFkaWFsR3JhZGllbnQ+CiAgPGxpbmVhckdyYWRpZW50IGlkPSJhdXJvcmFHcmVlbiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjAiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMmVlNmE4IiBzdG9wLW9wYWNpdHk9IjAiLz4KICAgIDxzdG9wIG9mZnNldD0iMC40IiBzdG9wLWNvbG9yPSIjMzVlOWFlIiBzdG9wLW9wYWNpdHk9IjAuOCIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjcyIiBzdG9wLWNvbG9yPSIjOGRmN2NkIiBzdG9wLW9wYWNpdHk9IjAuNDUiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzJlZTZhOCIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9ImF1cm9yYVZpb2xldCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjAiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjN2M0ZGYwIiBzdG9wLW9wYWNpdHk9IjAiLz4KICAgIDxzdG9wIG9mZnNldD0iMC41IiBzdG9wLWNvbG9yPSIjYTc4YmZhIiBzdG9wLW9wYWNpdHk9IjAuNjIiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzZkM2VlOCIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9ImF1cm9yYVRlYWwiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIwIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzNmZDBlMCIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuNSIgc3RvcC1jb2xvcj0iIzZmZTlmNyIgc3RvcC1vcGFjaXR5PSIwLjYiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzJlYThjOCIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9ImZpZWxkIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+CiAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM3ZDk3YjciLz4KICAgIDxzdG9wIG9mZnNldD0iMC4xNCIgc3RvcC1jb2xvcj0iIzVmN2I5ZSIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjM0IiBzdG9wLWNvbG9yPSIjM2M1NTc1Ii8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuNTUiIHN0b3AtY29sb3I9IiMyYTQwNTkiLz4KICAgIDxzdG9wIG9mZnNldD0iMC43NSIgc3RvcC1jb2xvcj0iIzFlMzE0OCIvPgogICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMTUyNDM4Ii8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8cmFkaWFsR3JhZGllbnQgaWQ9Indhcm1HbG93IiBjeD0iMC41IiBjeT0iMC41IiByPSIwLjUiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZiNDVlIiBzdG9wLW9wYWNpdHk9IjAuNCIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjQ1IiBzdG9wLWNvbG9yPSIjZmY5NDM4IiBzdG9wLW9wYWNpdHk9IjAuMTQiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOGEyYiIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgPC9yYWRpYWxHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9Indpbkdsb3ciIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZDE4YyIgc3RvcC1vcGFjaXR5PSIwLjUiLz4KICAgIDxzdG9wIG9mZnNldD0iMC42IiBzdG9wLWNvbG9yPSIjZmY5ZjQzIiBzdG9wLW9wYWNpdHk9IjAuMjIiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOGEyYiIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9ImxhbnRlcm5HbGFzcyIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZmMGM2IiBzdG9wLW9wYWNpdHk9IjAuOTYiLz4KICAgIDxzdG9wIG9mZnNldD0iMC41NSIgc3RvcC1jb2xvcj0iI2ZmYzM2NyIgc3RvcC1vcGFjaXR5PSIwLjkiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOWMzNCIgc3RvcC1vcGFjaXR5PSIwLjcyIi8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8cmFkaWFsR3JhZGllbnQgaWQ9ImxhbnRlcm5HbG93IiBjeD0iMC41IiBjeT0iMC41IiByPSIwLjUiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZjZTdhIiBzdG9wLW9wYWNpdHk9IjAuMzYiLz4KICAgIDxzdG9wIG9mZnNldD0iMC41IiBzdG9wLWNvbG9yPSIjZmY5ZDNjIiBzdG9wLW9wYWNpdHk9IjAuMTEiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOGEyYiIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgPC9yYWRpYWxHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9IndhbGxTaGFkZSIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjAiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDAwIiBzdG9wLW9wYWNpdHk9IjAuNDUiLz4KICAgIDxzdG9wIG9mZnNldD0iMC41IiBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9IjAuMDMiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAwMCIgc3RvcC1vcGFjaXR5PSIwLjUiLz4KICA8L2xpbmVhckdyYWRpZW50PgogIDxsaW5lYXJHcmFkaWVudCBpZD0iZG9vckdsb3ciIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZDc5YiIgc3RvcC1vcGFjaXR5PSIwLjkiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOWY0MyIgc3RvcC1vcGFjaXR5PSIwLjE1Ii8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8cmFkaWFsR3JhZGllbnQgaWQ9InZpZ25ldHRlIiBjeD0iMC41IiBjeT0iMC40NiIgcj0iMC43OCI+CiAgICA8c3RvcCBvZmZzZXQ9IjAuNTUiIHN0b3AtY29sb3I9IiMwMDAwMDAiIHN0b3Atb3BhY2l0eT0iMCIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjgyIiBzdG9wLWNvbG9yPSIjMDAwMDAwIiBzdG9wLW9wYWNpdHk9IjAuMjIiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAwMDAwMCIgc3RvcC1vcGFjaXR5PSIwLjU1Ii8+CiAgPC9yYWRpYWxHcmFkaWVudD4KICA8ZmlsdGVyIGlkPSJkb2Y0IiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiPjxmZUdhdXNzaWFuQmx1ciBzdGREZXZpYXRpb249IjMuNCIvPjwvZmlsdGVyPgogIDxmaWx0ZXIgaWQ9ImRvZjciIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjE5MjAiIGhlaWdodD0iMTA4MCI+PGZlR2F1c3NpYW5CbHVyIHN0ZERldmlhdGlvbj0iNiIvPjwvZmlsdGVyPgogIDxmaWx0ZXIgaWQ9ImRvZjEwIiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiPjxmZUdhdXNzaWFuQmx1ciBzdGREZXZpYXRpb249IjEwIi8+PC9maWx0ZXI+CiAgPGZpbHRlciBpZD0iZG9mMTgiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjE5MjAiIGhlaWdodD0iMTA4MCI+PGZlR2F1c3NpYW5CbHVyIHN0ZERldmlhdGlvbj0iMTgiLz48L2ZpbHRlcj4KICA8ZmlsdGVyIGlkPSJkb2YyNCIgZmlsdGVyVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIyNCIvPjwvZmlsdGVyPgogIDxmaWx0ZXIgaWQ9ImRvZjQwIiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiPjxmZUdhdXNzaWFuQmx1ciBzdGREZXZpYXRpb249IjQwIi8+PC9maWx0ZXI+CjwvZGVmcz4KICA8cmVjdCB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiBmaWxsPSJ1cmwoI3NreSkiLz4KICA8ZyBmaWx0ZXI9InVybCgjZG9mNDApIiBvcGFjaXR5PSIwLjkiPgogICAgPHBhdGggZD0iTS0xMDAgMjAwIEMgMTYwIDEwMCwgMzgwIDI1MCwgNjQwIDE2MCBTIDEwMTAgNjAsIDEyNDAgMTQwIEwgMTI0MCAzMDAgQyAxMDEwIDIzNSwgODIwIDMzNSwgNjIwIDI4MCBTIDE2MCAzODUsIC0xMDAgNDI1IFoiIGZpbGw9InVybCgjYXVyb3JhR3JlZW4pIiBvcGFjaXR5PSIwLjUyIi8+CiAgICA8cGF0aCBkPSJNNDAgMzAwIEMgMjcwIDIxMCwgNDcwIDM0MCwgNjkwIDI3MCBTIDk4MCAxOTAsIDExNjAgMjQ1IEwgMTE2MCA0MDAgQyA5ODAgMzU1LCA4MDAgNDMwLCA2MDAgMzg1IFMgMjYwIDQ2NSwgNDAgNDk1IFoiIGZpbGw9InVybCgjYXVyb3JhVmlvbGV0KSIgb3BhY2l0eT0iMC4zNCIvPgogICAgPHBhdGggZD0iTTI2MCAxMjAgQyA0MzAgNjUsIDU3MCAxNTUsIDc3MCAxMDAgUyAxMDMwIDUwLCAxMTkwIDkwIEwgMTE5MCAxOTAgQyAxMDMwIDE1NSwgODcwIDIxNSwgNzEwIDE3NSBTIDQzMCAyNDUsIDI2MCAyNzUgWiIgZmlsbD0idXJsKCNhdXJvcmFUZWFsKSIgb3BhY2l0eT0iMC4xNSIvPgogIDwvZz4KICA8ZyBmaWx0ZXI9InVybCgjZG9mMjQpIiBvcGFjaXR5PSIwLjM0Ij4KICAgIDxwYXRoIGQ9Ik00NzAgMTAgQyA1MDUgMTUwLCA0ODAgMjcwLCA1NDAgMzkwIiBzdHJva2U9InVybCgjYXVyb3JhVGVhbCkiIHN0cm9rZS13aWR0aD0iNjAiIGZpbGw9Im5vbmUiIG9wYWNpdHk9IjAuMjIiLz4KICAgIDxwYXRoIGQ9Ik02MjggMCBDIDY2OCAxNDAsIDY1MiAyNTAsIDcwNiAzNzAiIHN0cm9rZT0idXJsKCNhdXJvcmFHcmVlbikiIHN0cm9rZS13aWR0aD0iMzgiIGZpbGw9Im5vbmUiIG9wYWNpdHk9IjAuMjAiLz4KICAgIDxwYXRoIGQ9Ik04NTIgMCBDIDg5NCAxMjAsIDg3MCAyNDAsIDkyOCAzNTAiIHN0cm9rZT0idXJsKCNhdXJvcmFWaW9sZXQpIiBzdHJva2Utd2lkdGg9IjQ0IiBmaWxsPSJub25lIiBvcGFjaXR5PSIwLjE0Ii8+CiAgPC9nPgogIDxjaXJjbGUgY3g9IjE2NDAiIGN5PSIxNTAiIHI9IjI2MCIgZmlsbD0idXJsKCNtb29uR2xvdykiIG9wYWNpdHk9IjAuNTUiLz4KICA8ZyBmaWx0ZXI9InVybCgjZG9mMTApIiBvcGFjaXR5PSIwLjUiPgogICAgPHBhdGggZD0iTTEyMCA0NzAgQyA0MjAgNDAwLCA3MDAgNDUyLCA5ODAgNDI0IEMgMTI2MCAzOTYsIDE1MjAgNDQyLCAxODAwIDQxOCIgc3Ryb2tlPSIjOWZjNGU4IiBzdHJva2Utd2lkdGg9IjI2IiBmaWxsPSJub25lIiBvcGFjaXR5PSIwLjEwIi8+CiAgICA8cGF0aCBkPSJNMjYwIDUyMCBDIDU2MCA0NzAsIDgyMCA1MDgsIDEwODAgNDg2IiBzdHJva2U9IiM4ZmI2ZGQiIHN0cm9rZS13aWR0aD0iMTgiIGZpbGw9Im5vbmUiIG9wYWNpdHk9IjAuMDgiLz4KICA8L2c+CiAgPGNpcmNsZSBjeD0iNjc2LjkiIGN5PSIyNjQuMiIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI0MzAuOCIgY3k9IjE2NC40IiByPSIwLjkiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjEwMC4yIiBjeT0iNTA2LjYiIHI9IjEuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTAwLjIiIGN5PSI1MDYuNiIgcj0iNi4xIiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTg3NC41IiBjeT0iOTguMyIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIxODc0LjUiIGN5PSI5OC4zIiByPSI1LjciIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjEzMzYuOCIgY3k9IjU0My45IiByPSIxLjIiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjUyMy42IiBjeT0iNDYiIHI9IjAuOCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iNDE1LjYiIGN5PSIzNDIuNSIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxMzA2LjkiIGN5PSIxNy43IiByPSIwLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9Ijc5OS42IiBjeT0iNTI3LjgiIHI9IjAuOCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTQ2OC4xIiBjeT0iMjExLjciIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTMzNS40IiBjeT0iNTMyLjEiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTMzNS40IiBjeT0iNTMyLjEiIHI9IjYiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjE0ODcuNSIgY3k9Ijk5LjciIHI9IjAuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTc0Mi4xIiBjeT0iNTQ3LjMiIHI9IjAuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTQuNiIgY3k9IjIyOC4yIiByPSIwLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE4ODguMyIgY3k9IjQ1MC40IiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjE4ODguMyIgY3k9IjQ1MC40IiByPSI1LjciIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjE4ODMuNCIgY3k9IjIwNy40IiByPSIxLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE4ODMuNCIgY3k9IjIwNy40IiByPSI2LjQiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSI0MjYuNyIgY3k9IjM0NS41IiByPSIwLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjE0NDAuOSIgY3k9IjE3MCIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNDQwLjkiIGN5PSIxNzAiIHI9IjYiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIxMjUzLjkiIGN5PSIyODguNiIgcj0iMC42IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI5OC4zIiBjeT0iMjkxLjgiIHI9IjAuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iNzIxLjMiIGN5PSIyNTkuMiIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMDU2IiBjeT0iMTEwLjEiIHI9IjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjE2MTUuNCIgY3k9IjQ2NS4xIiByPSIxLjIiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjExMzEuMyIgY3k9IjQxLjEiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTYwMiIgY3k9IjI3OS44IiByPSIwLjkiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjI4OC43IiBjeT0iNzguNSIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxODM5LjQiIGN5PSI0MjkuNiIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSI1NTkuNCIgY3k9IjIwNC4zIiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjU1OS40IiBjeT0iMjA0LjMiIHI9IjYiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSI4MDQuOCIgY3k9IjQzLjgiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTc0MC44IiBjeT0iMzc0LjkiIHI9IjEuMiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iNTk2LjciIGN5PSIxNDUuNCIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIzMTguNyIgY3k9IjI0NSIgcj0iMS40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIzMTguNyIgY3k9IjI0NSIgcj0iNi4zIiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iNDIzLjkiIGN5PSI1MDMuNyIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxMzE3LjQiIGN5PSIyOTcuMSIgcj0iMC4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNTUwLjYiIGN5PSIxODUiIHI9IjAuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTc3OC40IiBjeT0iMzc4LjMiIHI9IjAuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTY2Ny41IiBjeT0iMjk2LjQiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTY2Ny41IiBjeT0iMjk2LjQiIHI9IjUuOCIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjExOTgiIGN5PSI0OTAuNSIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSI2ODAuNSIgY3k9IjM2MS41IiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjE3MDQuMSIgY3k9IjIwOC4xIiByPSIxIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIxNjY0LjUiIGN5PSI0NTguNyIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNjY0LjUiIGN5PSI0NTguNyIgcj0iNiIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjExNjYuNSIgY3k9IjIzNiIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxMDgzIiBjeT0iMjc5LjUiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iNDIxLjEiIGN5PSI0NDEuOSIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxNjc3LjciIGN5PSI1NTQuMSIgcj0iMC44IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI4MTAuNiIgY3k9Ijc0LjQiIHI9IjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjExMjYuOSIgY3k9IjM5Ni4yIiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjEyNTguNSIgY3k9Ijk3LjIiIHI9IjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjEwMjYuNCIgY3k9IjQyOS44IiByPSIwLjkiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjExNTEuOCIgY3k9IjcuNSIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSI2NDUiIGN5PSIxNDMuOSIgcj0iMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTQ0Ni45IiBjeT0iMzkyLjIiIHI9IjAuOCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTMxNC42IiBjeT0iMzA5LjYiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMTMxNC42IiBjeT0iMzA5LjYiIHI9IjYiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjE2MTMuMSIgY3k9IjUxMS45IiByPSIwLjkiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjE3NzQuNyIgY3k9IjIxMSIgcj0iMC4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIyMjguMiIgY3k9IjM2Ni42IiByPSIwLjYiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjEyNjUuMSIgY3k9IjI2Ny42IiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE4Ny42IiBjeT0iNSIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxMTgxLjciIGN5PSIyMzQuNiIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIzOTEuOCIgY3k9IjI2NC41IiByPSIwLjgiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjM1LjMiIGN5PSI1My4zIiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjM1LjMiIGN5PSI1My4zIiByPSI1LjciIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjczMi41IiBjeT0iMzkxIiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjgxNC4xIiBjeT0iNDQyLjUiIHI9IjEuMiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iNDIwLjUiIGN5PSI1NTUuMiIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI0MjAuNSIgY3k9IjU1NS4yIiByPSI1LjgiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIxMTY0LjIiIGN5PSIyMjcuMiIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSI5NzcuMyIgY3k9IjI5Ni43IiByPSIwLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjYzOS42IiBjeT0iMjY4LjIiIHI9IjAuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTI0NCIgY3k9IjM0NCIgcj0iMC40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxNjY1LjIiIGN5PSIxMzguNSIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIxMDU3LjIiIGN5PSIzMzMuMSIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI4MjIuNSIgY3k9IjQ1My43IiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjgyMi41IiBjeT0iNDUzLjciIHI9IjUuOSIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjEzMTYuNiIgY3k9IjUwLjMiIHI9IjEuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTMxNi42IiBjeT0iNTAuMyIgcj0iNi4yIiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iOTM2LjQiIGN5PSIyOTEuMiIgcj0iMS4yIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNzQ1LjQiIGN5PSI1NTMuMSIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI1NjYuMiIgY3k9IjM3Ny41IiByPSIwLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjM1My45IiBjeT0iNDQwLjciIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMzUzLjkiIGN5PSI0NDAuNyIgcj0iNiIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTQ2NC44IiBjeT0iMjY0LjYiIHI9IjEuMiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iOTIyLjEiIGN5PSIyMzguNyIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI0MjQuMiIgY3k9IjQxMy43IiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjQyNC4yIiBjeT0iNDEzLjciIHI9IjUuOSIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjExMzQuOCIgY3k9IjEwMS42IiByPSIxIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxODU1LjIiIGN5PSI1NDYuOCIgcj0iMC40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI2NDUuNSIgY3k9IjQzNC45IiByPSIxLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjY0NS41IiBjeT0iNDM0LjkiIHI9IjYuMSIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMjg4LjIiIGN5PSI1NDguNyIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIyODguMiIgY3k9IjU0OC43IiByPSI1LjgiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjMxMy4xIiBjeT0iMzgxLjYiIHI9IjAuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTM5OC42IiBjeT0iNTEyLjQiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMzgxLjUiIGN5PSIzMjAuOCIgcj0iMC44IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSI5MDEuNiIgY3k9IjcyLjMiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMzMxLjEiIGN5PSI1MDciIHI9IjAuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTguMSIgY3k9Ijc3LjQiIHI9IjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjEzNDEuOCIgY3k9IjI2IiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEzNDEuOCIgY3k9IjI2IiByPSI1LjkiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIxODkiIGN5PSI0NjguNCIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxODQxLjEiIGN5PSI1MjMuNyIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSI0MzEiIGN5PSIzMzUuMSIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI4OTcuMiIgY3k9IjE4Ni40IiByPSIwLjYiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjEyMTguNiIgY3k9IjEyNi44IiByPSIwLjYiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjI2NS42IiBjeT0iMjciIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iOTg5LjUiIGN5PSIxOTguMyIgcj0iMS40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI5ODkuNSIgY3k9IjE5OC4zIiByPSI2LjMiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIxNzU1LjIiIGN5PSI0NTAuOSIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxNTQ5LjgiIGN5PSIxNTkiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTE2OCIgY3k9IjMxLjMiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMjU0LjMiIGN5PSIyNC4yIiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjMzOS4xIiBjeT0iMjM5IiByPSIxLjIiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjMwMC45IiBjeT0iMjUwLjEiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTc3MC44IiBjeT0iNDIuOCIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSI5ODciIGN5PSIxNjYiIHI9IjEuMiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTE1MC45IiBjeT0iMjkuNyIgcj0iMC42IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIxMzI4LjEiIGN5PSI1MTIiIHI9IjAuOCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTU4Ny42IiBjeT0iMzIxLjIiIHI9IjAuOCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iNDU1LjkiIGN5PSI0OTkuMyIgcj0iMC44IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNzkiIGN5PSIyMC42IiByPSIwLjYiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE5MDguOCIgY3k9IjM1Ny44IiByPSIwLjgiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjEwNDIuOSIgY3k9IjI2NS42IiByPSIwLjkiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjEyOTIuNyIgY3k9IjQ2Ny40IiByPSIxLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEyOTIuNyIgY3k9IjQ2Ny40IiByPSI2LjMiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIxNzE2IiBjeT0iMjU3LjYiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTcxNiIgY3k9IjI1Ny42IiByPSI1LjkiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIzNjcuNyIgY3k9IjEwNy44IiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjM5Ny41IiBjeT0iMjg3LjciIHI9IjAuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTIyOS45IiBjeT0iMTIzLjIiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTg1MS41IiBjeT0iMjQwLjUiIHI9IjAuNiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTA5OS4yIiBjeT0iNDg2LjUiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTA5OS4yIiBjeT0iNDg2LjUiIHI9IjUuOSIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjEwNzUuNyIgY3k9IjIyNS44IiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9Ijg2Ny42IiBjeT0iNTU4LjUiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iODY3LjYiIGN5PSI1NTguNSIgcj0iNS45IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTU4OC41IiBjeT0iMzMxLjkiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTgwNy4zIiBjeT0iMzQxLjIiIHI9IjAuNiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTMxOS42IiBjeT0iNTUwLjYiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTM0Ny4xIiBjeT0iMTczLjIiIHI9IjAuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNDAxLjkiIGN5PSIzNDQuOSIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIxNjQ3LjIiIGN5PSIyNTguNiIgcj0iMS41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNjQ3LjIiIGN5PSIyNTguNiIgcj0iNi42IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTQ2Mi41IiBjeT0iMjY4LjgiIHI9IjAuOCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTcwMy40IiBjeT0iMzcwLjkiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iNDEyLjEiIGN5PSIyMS43IiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjUxLjQiIGN5PSIzOTQuMSIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI4MjMuNiIgY3k9IjI2MS42IiByPSIwLjgiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjEzNDIuNyIgY3k9IjM0NC45IiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjExOTEuOCIgY3k9IjE3MSIgcj0iMS40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMTkxLjgiIGN5PSIxNzEiIHI9IjYuMiIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjExMTkuNSIgY3k9IjExNC4xIiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjExMTkuNSIgY3k9IjExNC4xIiByPSI1LjciIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIxODQ0LjgiIGN5PSIzOTcuNSIgcj0iMC44IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIxNzI5LjgiIGN5PSIzODYuMSIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI4NS4xIiBjeT0iMjkwLjYiIHI9IjAuOCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTUwOS4yIiBjeT0iMjcyLjciIHI9IjEuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTUwOS4yIiBjeT0iMjcyLjciIHI9IjYuMSIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9Ijg5NC45IiBjeT0iMjkzIiByPSIwLjYiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjExOC45IiBjeT0iMTI0LjYiIHI9IjAuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNTIwLjIiIGN5PSI1MDYuMyIgcj0iMC4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxOTA5LjUiIGN5PSIxODAuMiIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxOTA5LjUiIGN5PSIxODAuMiIgcj0iNiIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjE4ODguMiIgY3k9IjE1OSIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIzNTIuMSIgY3k9IjM4NS40IiByPSIwLjkiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE1MzUuNCIgY3k9IjEyNS42IiByPSIxLjIiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9Ijg2MC4xIiBjeT0iNTAxLjciIHI9IjEuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iODYwLjEiIGN5PSI1MDEuNyIgcj0iNi42IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iNTQwLjIiIGN5PSIxMjAuOCIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI4MjEuMSIgY3k9IjI3Ny4yIiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjE1OC42IiBjeT0iNTIuMiIgcj0iMC42IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSI5MzguNyIgY3k9IjM5MC40IiByPSIwLjkiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjExOTEuMSIgY3k9IjIwNS45IiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjExOTEuMSIgY3k9IjIwNS45IiByPSI1LjYiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjExODYuOSIgY3k9IjE0NC42IiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE4MjQuNyIgY3k9IjM3OC42IiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjEyNDMuNiIgY3k9IjM3Ni40IiByPSIxLjIiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjE1NTIuNCIgY3k9IjEyMy45IiByPSIwLjgiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjE5NS44IiBjeT0iMTQ3LjkiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iNTEuMyIgY3k9IjE4OS4xIiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjUxLjMiIGN5PSIxODkuMSIgcj0iNS43IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMzc5LjkiIGN5PSI0MTIuNSIgcj0iMC42IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxNDM3LjEiIGN5PSI1NTMuMSIgcj0iMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTAwMC4yIiBjeT0iMzg3LjciIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTMzMS4xIiBjeT0iMjAxLjMiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTI1OC4zIiBjeT0iNTI0LjkiIHI9IjEuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTI1OC4zIiBjeT0iNTI0LjkiIHI9IjYuNiIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTY1NC42IiBjeT0iMTA5LjgiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTU0NS4yIiBjeT0iNDUuNCIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI1NzUuNSIgY3k9IjQ2OS41IiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjgyLjkiIGN5PSIxNDMuOSIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSI5ODguNSIgY3k9IjE2Mi45IiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjEyOTEuNCIgY3k9IjIxOS41IiByPSIwLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjEwMzQuMyIgY3k9IjE0OSIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMDM0LjMiIGN5PSIxNDkiIHI9IjUuNyIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9Ijg4NC44IiBjeT0iNTUwLjQiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iOTU4LjIiIGN5PSIzMDkiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTA2MS43IiBjeT0iNTExLjMiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTU3NC41IiBjeT0iMjYzLjgiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iNTI0LjQiIGN5PSIxOTcuNiIgcj0iMS40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI1MjQuNCIgY3k9IjE5Ny42IiByPSI2LjMiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIxODI5LjEiIGN5PSI0OTAuOCIgcj0iMC44IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMzA3LjYiIGN5PSIyNjQuOCIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI1MzQuNCIgY3k9IjUxMy4yIiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjkyNi4xIiBjeT0iNTIyLjUiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMzkyLjMiIGN5PSIzNjMuNiIgcj0iMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTQwMC44IiBjeT0iMTAwLjciIHI9IjEuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTQwMC44IiBjeT0iMTAwLjciIHI9IjYuNCIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjE4NDcuMSIgY3k9IjUxMy4xIiByPSIwLjYiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE2OS43IiBjeT0iMzczLjYiIHI9IjAuNiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTIzMy44IiBjeT0iMi40IiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9Ijc0OS4xIiBjeT0iMjk5LjUiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTcxMi4xIiBjeT0iNDIyIiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjEzNTcuMiIgY3k9Ijg3LjYiIHI9IjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjU5MS44IiBjeT0iNDgxIiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjExMiIgY3k9IjM3My4xIiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjEyNzkuNCIgY3k9IjQxMC40IiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjIxMC42IiBjeT0iMTkuMiIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSI1NjEuMyIgY3k9IjQwNC4zIiByPSIwLjYiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjUzMC4xIiBjeT0iNDEzLjEiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iNzU3LjQiIGN5PSIyMzcuMiIgcj0iMC42IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIxNzM5LjEiIGN5PSIzNjguNiIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxNzM5LjEiIGN5PSIzNjguNiIgcj0iNS45IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxNDQ1LjYiIGN5PSIzMTUuOSIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSI3MDQuNiIgY3k9IjQwMC45IiByPSIwLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjEwNi44IiBjeT0iMzA0LjMiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTI4OS4zIiBjeT0iNTUwLjMiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMzU5IiBjeT0iMTY1LjciIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMTg4MC41IiBjeT0iNDQzLjgiIHI9IjEuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTg4MC41IiBjeT0iNDQzLjgiIHI9IjYuNSIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjE0LjkiIGN5PSIxODcuOCIgcj0iMS4yIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIzNjIuNCIgY3k9IjI5Ny4yIiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjEyNjIuOCIgY3k9IjIwNi4xIiByPSIwLjgiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEyNDUuNyIgY3k9Ijc1LjgiIHI9IjEuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTI0NS43IiBjeT0iNzUuOCIgcj0iNi4xIiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTc0MC43IiBjeT0iMjEwLjYiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTA4NS41IiBjeT0iMTA0LjMiIHI9IjEuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTA4NS41IiBjeT0iMTA0LjMiIHI9IjYuMyIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjIyNy41IiBjeT0iMjM3LjciIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iOTU2LjEiIGN5PSI0NzYuMyIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMTQwLjUiIGN5PSIzMjguMiIgcj0iMS4yIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxOTE0LjciIGN5PSIxMDcuMSIgcj0iMS4yIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI1MTcuMyIgY3k9IjI0LjkiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iNTE3LjMiIGN5PSIyNC45IiByPSI1LjciIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIxNDI5LjYiIGN5PSIzMzcuNSIgcj0iMC40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxNzg0LjEiIGN5PSIzMjkuOSIgcj0iMC4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIzMDYuMSIgY3k9IjU1NC41IiByPSIwLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9Ijc3My44IiBjeT0iNTkuOSIgcj0iMS40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI3NzMuOCIgY3k9IjU5LjkiIHI9IjYuMyIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjI3Ny42IiBjeT0iNDgwLjQiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTQ3Mi41IiBjeT0iMjQ5LjEiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTQ3Mi41IiBjeT0iMjQ5LjEiIHI9IjUuNyIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjEwOTMuNCIgY3k9IjI5Ny41IiByPSIxLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjEwOTMuNCIgY3k9IjI5Ny41IiByPSI2LjQiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9Ijc3Ni41IiBjeT0iMzAwLjQiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNzc2LjUiIGN5PSIzMDAuNCIgcj0iNS43IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGcgb3BhY2l0eT0iMC42Ij48Y2lyY2xlIGN4PSIyNzcuNCIgY3k9IjE5NS43IiByPSIxLjQiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjcwLjQgMTk1LjdIMjg0LjRNMjc3LjQgMTg4LjdWMjAyLjciIHN0cm9rZT0iI2RiZTlmZiIgc3Ryb2tlLXdpZHRoPSIwLjU1IiBvcGFjaXR5PSIwLjQ1Ii8+PC9nPjxnIG9wYWNpdHk9IjAuNiI+PGNpcmNsZSBjeD0iNTYyLjEiIGN5PSIyMjAuOCIgcj0iMS40IiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTU1NS4xIDIyMC44SDU2OS4xTTU2Mi4xIDIxMy44VjIyNy44IiBzdHJva2U9IiNkYmU5ZmYiIHN0cm9rZS13aWR0aD0iMC41NSIgb3BhY2l0eT0iMC40NSIvPjwvZz48ZyBvcGFjaXR5PSIwLjYiPjxjaXJjbGUgY3g9IjE4NS42IiBjeT0iMTI5LjgiIHI9IjEuNCIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0xNzguNiAxMjkuOEgxOTIuNk0xODUuNiAxMjIuOFYxMzYuOCIgc3Ryb2tlPSIjZGJlOWZmIiBzdHJva2Utd2lkdGg9IjAuNTUiIG9wYWNpdHk9IjAuNDUiLz48L2c+PGcgb3BhY2l0eT0iMC42Ij48Y2lyY2xlIGN4PSIyMjcuNyIgY3k9IjMwMi43IiByPSIxLjQiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjIwLjcgMzAyLjdIMjM0LjdNMjI3LjcgMjk1LjdWMzA5LjciIHN0cm9rZT0iI2RiZTlmZiIgc3Ryb2tlLXdpZHRoPSIwLjU1IiBvcGFjaXR5PSIwLjQ1Ii8+PC9nPjxnIGZpbHRlcj0idXJsKCNkb2Y3KSIgb3BhY2l0eT0iMC45Ij4KICA8cGF0aCBkPSJNLTgwIDY0MCBDIDYwIDU2MCwgMjIwIDU5MCwgMzgwIDYyMCBDIDU2MCA2NTQsIDcwMCA1OTYsIDg2MCA2MTAgQyAxMDMwIDYyNiwgMTE4MCA1OTAsIDEzNDAgNjE2IEMgMTUyMCA2NDYsIDE3MDAgNTk2LCAyMDAwIDYyNiBMMjAwMCA3ODAgTC04MCA3ODAgWiIgZmlsbD0iIzBhMTQyNCIvPgogIDxwYXRoIGQ9Ik0tODAgNjkwIEMgMTIwIDY0NiwgMzAwIDY3OCwgNDcwIDY2MCBDIDY2MCA2NDAsIDgyMCA2NzYsIDEwMDAgNjY0IEMgMTE5MCA2NTIsIDEzNjAgNjgyLCAxNTQwIDY2NiBDIDE3MjAgNjUwLCAxODYwIDY3MiwgMjAwMCA2NjIgTDIwMDAgODIwIEwtODAgODIwIFoiIGZpbGw9IiMwNzExMWQiIG9wYWNpdHk9IjAuOSIvPgo8L2c+PGcgb3BhY2l0eT0iMC43IiBmaWx0ZXI9InVybCgjZG9mNCkiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zLjUgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtMTEgTDUgLTExIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMS45IEMgLTEwLjIgLTYuNiAtMjAuNCAtMi40IC0yMi43IC0wLjEgTCAtMTEuOCAyLjggTCAwIDUuNSBMIDExLjggMi44IEwgMjIuNyAtMC4xIEMgMjAuNCAtMi40IDEwLjIgLTYuNiAwIC0xMS45IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTAuNSBDIC05LjEgLTYuOSAtMTcuNyAtMy40IC0yMC40IC0xLjIgTCAtMTIuNSAtMC4zIEwgMCAxIEwgMTIuNSAtMC4zIEwgMjAuNCAtMS4yIEMgMTcuNyAtMy40IDkuMSAtNi45IDAgLTEwLjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI3LjEgQyAtOC4zIC0yMS4yIC0xNi41IC0xNi42IC0xOC40IC0xNCBMIC05LjYgLTEwLjkgTCAwIC0xMC45IEwgOS42IC0xMC45IEwgMTguNCAtMTQgQyAxNi41IC0xNi42IDguMyAtMjEuMiAwIC0yNy4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjUuOCBDIC03LjMgLTIxLjYgLTE0LjMgLTE3LjcgLTE2LjUgLTE1LjMgTCAtMTAuMSAtMTQuMyBMIDAgLTE1LjEgTCAxMC4xIC0xNC4zIEwgMTYuNSAtMTUuMyBDIDE0LjMgLTE3LjcgNy4zIC0yMS42IDAgLTI1LjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQyLjMgQyAtNi41IC0zNi42IC0xMyAtMzIuMSAtMTQuNSAtMjkuNiBMIC03LjUgLTI2LjUgTCAwIC0yNy4zIEwgNy41IC0yNi41IEwgMTQuNSAtMjkuNiBDIDEzIC0zMi4xIDYuNSAtMzYuNiAwIC00Mi4zIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDEuMSBDIC01LjggLTM3IC0xMS4zIC0zMy4xIC0xMyAtMzAuOCBMIC03LjkgLTI5LjggTCAwIC0zMS4yIEwgNy45IC0yOS44IEwgMTMgLTMwLjggQyAxMS4zIC0zMy4xIDUuOCAtMzcgMCAtNDEuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTcuNSBDIC00LjMgLTUyLjQgLTguNSAtNDguNSAtOS41IC00Ni4yIEwgLTQuOSAtNDMuNSBMIDAgLTQzLjcgTCA0LjkgLTQzLjUgTCA5LjUgLTQ2LjIgQyA4LjUgLTQ4LjUgNC4zIC01Mi40IDAgLTU3LjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01Ni40IEMgLTMuOCAtNTIuOCAtNy40IC00OS40IC04LjUgLTQ3LjQgTCAtNS4yIC00Ni40IEwgMCAtNDcuMyBMIDUuMiAtNDYuNCBMIDguNSAtNDcuNCBDIDcuNCAtNDkuNCAzLjggLTUyLjggMCAtNTYuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzIuNyBDIC0yLjUgLTY4LjEgLTUuMSAtNjQuNSAtNS43IC02Mi41IEwgLTIuOSAtNjAgTCAwIC02MC4xIEwgMi45IC02MCBMIDUuNyAtNjIuNSBDIDUuMSAtNjQuNSAyLjUgLTY4LjEgMCAtNzIuNyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTcxLjcgQyAtMi4zIC02OC40IC00LjQgLTY1LjMgLTUuMSAtNjMuNSBMIC0zLjEgLTYyLjcgTCAwIC02My40IEwgMy4xIC02Mi43IEwgNS4xIC02My41IEMgNC40IC02NS4zIDIuMyAtNjguNCAwIC03MS43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04Ny45IEMgLTEuMSAtODMuNiAtMi4zIC04MC4zIC0yLjUgLTc4LjMgTCAtMS4zIC03NiBMIDAgLTc2LjUgTCAxLjMgLTc2IEwgMi41IC03OC4zIEMgMi4zIC04MC4zIDEuMSAtODMuNiAwIC04Ny45IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtODcgQyAtMSAtODMuOSAtMiAtODEgLTIuMyAtNzkuMyBMIC0xLjQgLTc4LjUgTCAwIC03OS41IEwgMS40IC03OC41IEwgMi4zIC03OS4zIEMgMiAtODEgMSAtODMuOSAwIC04NyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtOTEuNiBMLTEuMyAtODYuMSBMMS4zIC04Ni4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0NS44IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTguMiBMNSAtOC4yIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC04LjkgQyAtNi42IC0zLjcgLTEzLjMgMC40IC0xNC43IDIuNyBMIC03LjcgNS41IEwgMCA0LjEgTCA3LjcgNS41IEwgMTQuNyAyLjcgQyAxMy4zIDAuNCA2LjYgLTMuNyAwIC04LjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03LjggQyAtNS45IC00IC0xMS41IC0wLjUgLTEzLjMgMS41IEwgLTguMSAyLjUgTCAwIDAuNyBMIDguMSAyLjUgTCAxMy4zIDEuNSBDIDExLjUgLTAuNSA1LjkgLTQgMCAtNy44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yMC4yIEMgLTYuNiAtMTUuNyAtMTMuMyAtMTIuMyAtMTQuNyAtMTAuMyBMIC03LjcgLTggTCAwIC04LjEgTCA3LjcgLTggTCAxNC43IC0xMC4zIEMgMTMuMyAtMTIuMyA2LjYgLTE1LjcgMCAtMjAuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTE5LjIgQyAtNS45IC0xNiAtMTEuNSAtMTMuMSAtMTMuMyAtMTEuMyBMIC04LjEgLTEwLjUgTCAwIC0xMS4yIEwgOC4xIC0xMC41IEwgMTMuMyAtMTEuMyBDIDExLjUgLTEzLjEgNS45IC0xNiAwIC0xOS4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zMS41IEMgLTUuNSAtMjggLTEwLjkgLTI1LjIgLTEyLjEgLTIzLjcgTCAtNi4zIC0yMS44IEwgMCAtMjAuMyBMIDYuMyAtMjEuOCBMIDEyLjEgLTIzLjcgQyAxMC45IC0yNS4yIDUuNSAtMjggMCAtMzEuNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTMwLjYgQyAtNC44IC0yOC4yIC05LjQgLTI1LjkgLTEwLjkgLTI0LjUgTCAtNi43IC0yMy44IEwgMCAtMjMuMiBMIDYuNyAtMjMuOCBMIDEwLjkgLTI0LjUgQyA5LjQgLTI1LjkgNC44IC0yOC4yIDAgLTMwLjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQyLjggQyAtMy4xIC0zOSAtNi4zIC0zNi4xIC02LjkgLTM0LjQgTCAtMy42IC0zMi40IEwgMCAtMzIuNSBMIDMuNiAtMzIuNCBMIDYuOSAtMzQuNCBDIDYuMyAtMzYuMSAzLjEgLTM5IDAgLTQyLjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00MS45IEMgLTIuOCAtMzkuMyAtNS40IC0zNi44IC02LjMgLTM1LjMgTCAtMy44IC0zNC42IEwgMCAtMzUuMiBMIDMuOCAtMzQuNiBMIDYuMyAtMzUuMyBDIDUuNCAtMzYuOCAyLjggLTM5LjMgMCAtNDEuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTQuMSBDIC0yLjQgLTUxLjQgLTQuOCAtNDkuMyAtNS4zIC00OC4yIEwgLTIuOCAtNDYuNyBMIDAgLTQ0LjcgTCAyLjggLTQ2LjcgTCA1LjMgLTQ4LjIgQyA0LjggLTQ5LjMgMi40IC01MS40IDAgLTU0LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01My4zIEMgLTIuMSAtNTEuNiAtNC4xIC00OS44IC00LjggLTQ4LjcgTCAtMi45IC00OC4zIEwgMCAtNDcuMSBMIDIuOSAtNDguMyBMIDQuOCAtNDguNyBDIDQuMSAtNDkuOCAyLjEgLTUxLjYgMCAtNTMuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjUuNCBDIC0wLjggLTYyLjggLTEuNiAtNjAuOCAtMS44IC01OS42IEwgLTAuOSAtNTguMiBMIDAgLTU2LjkgTCAwLjkgLTU4LjIgTCAxLjggLTU5LjYgQyAxLjYgLTYwLjggMC44IC02Mi44IDAgLTY1LjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02NC43IEMgLTAuNyAtNjMgLTEuNCAtNjEuMiAtMS42IC02MC4yIEwgLTEgLTU5LjcgTCAwIC01OS4xIEwgMSAtNTkuNyBMIDEuNiAtNjAuMiBDIDEuNCAtNjEuMiAwLjcgLTYzIDAgLTY0LjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY4LjEgTC0xIC02NCBMMSAtNjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDExMC43IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTExIEw1IC0xMSBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTEuOSBDIC0xMS42IC01LjMgLTIzLjIgLTAuMSAtMjUuOCAyLjggTCAtMTMuNCA2LjQgTCAwIDUuNSBMIDEzLjQgNi40IEwgMjUuOCAyLjggQyAyMy4yIC0wLjEgMTEuNiAtNS4zIDAgLTExLjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMC41IEMgLTEwLjMgLTUuNyAtMjAuMSAtMS4zIC0yMy4yIDEuMyBMIC0xNC4yIDIuNSBMIDAgMSBMIDE0LjIgMi41IEwgMjMuMiAxLjMgQyAyMC4xIC0xLjMgMTAuMyAtNS43IDAgLTEwLjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI3LjEgQyAtNy43IC0yMi4yIC0xNS40IC0xOC4zIC0xNy4xIC0xNi4xIEwgLTguOSAtMTMuNSBMIDAgLTEwLjkgTCA4LjkgLTEzLjUgTCAxNy4xIC0xNi4xIEMgMTUuNCAtMTguMyA3LjcgLTIyLjIgMCAtMjcuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTI1LjggQyAtNi44IC0yMi41IC0xMy4zIC0xOS4yIC0xNS40IC0xNy4yIEwgLTkuNCAtMTYuMyBMIDAgLTE1LjEgTCA5LjQgLTE2LjMgTCAxNS40IC0xNy4yIEMgMTMuMyAtMTkuMiA2LjggLTIyLjUgMCAtMjUuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDIuNCBDIC01LjkgLTM3LjggLTExLjkgLTM0LjIgLTEzLjIgLTMyLjEgTCAtNi45IC0yOS43IEwgMCAtMjcuMyBMIDYuOSAtMjkuNyBMIDEzLjIgLTMyLjEgQyAxMS45IC0zNC4yIDUuOSAtMzcuOCAwIC00Mi40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDEuMiBDIC01LjMgLTM4LjEgLTEwLjMgLTM1IC0xMS45IC0zMy4yIEwgLTcuMiAtMzIuMyBMIDAgLTMxLjIgTCA3LjIgLTMyLjMgTCAxMS45IC0zMy4yIEMgMTAuMyAtMzUgNS4zIC0zOC4xIDAgLTQxLjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU3LjYgQyAtNC44IC01Mi41IC05LjYgLTQ4LjYgLTEwLjYgLTQ2LjMgTCAtNS41IC00My42IEwgMCAtNDMuNyBMIDUuNSAtNDMuNiBMIDEwLjYgLTQ2LjMgQyA5LjYgLTQ4LjYgNC44IC01Mi41IDAgLTU3LjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01Ni41IEMgLTQuMyAtNTIuOSAtOC4zIC00OS41IC05LjYgLTQ3LjUgTCAtNS45IC00Ni42IEwgMCAtNDcuMyBMIDUuOSAtNDYuNiBMIDkuNiAtNDcuNSBDIDguMyAtNDkuNSA0LjMgLTUyLjkgMCAtNTYuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzIuOCBDIC0yLjkgLTY4LjMgLTUuNyAtNjQuOCAtNi40IC02Mi44IEwgLTMuMyAtNjAuNCBMIDAgLTYwLjEgTCAzLjMgLTYwLjQgTCA2LjQgLTYyLjggQyA1LjcgLTY0LjggMi45IC02OC4zIDAgLTcyLjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03MS44IEMgLTIuNSAtNjguNiAtNSAtNjUuNiAtNS43IC02My44IEwgLTMuNSAtNjMgTCAwIC02My40IEwgMy41IC02MyBMIDUuNyAtNjMuOCBDIDUgLTY1LjYgMi41IC02OC42IDAgLTcxLjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTg4IEMgLTEuMSAtODQuMiAtMi4zIC04MS4yIC0yLjUgLTc5LjUgTCAtMS4zIC03Ny41IEwgMCAtNzYuNiBMIDEuMyAtNzcuNSBMIDIuNSAtNzkuNSBDIDIuMyAtODEuMiAxLjEgLTg0LjIgMCAtODggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04Ny4xIEMgLTEgLTg0LjUgLTIgLTgxLjkgLTIuMyAtODAuNCBMIC0xLjQgLTc5LjcgTCAwIC03OS41IEwgMS40IC03OS43IEwgMi4zIC04MC40IEMgMiAtODEuOSAxIC04NC41IDAgLTg3LjEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTkxLjcgTC0xLjMgLTg2LjIgTDEuMyAtODYuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTY4LjEgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtMTAuNyBMNSAtMTAuNyBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTEuNiBDIC0xMCAtNS44IC0yMC4xIC0xLjIgLTIyLjMgMS4zIEwgLTExLjYgNC40IEwgMCA1LjMgTCAxMS42IDQuNCBMIDIyLjMgMS4zIEMgMjAuMSAtMS4yIDEwIC01LjggMCAtMTEuNiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTEwLjIgQyAtOC45IC02LjIgLTE3LjQgLTIuMyAtMjAuMSAwIEwgLTEyLjMgMS4xIEwgMCAwLjkgTCAxMi4zIDEuMSBMIDIwLjEgMCBDIDE3LjQgLTIuMyA4LjkgLTYuMiAwIC0xMC4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yNi40IEMgLTkuMyAtMjIuMSAtMTguNyAtMTguOCAtMjAuOCAtMTYuOSBMIC0xMC44IC0xNC42IEwgMCAtMTAuNiBMIDEwLjggLTE0LjYgTCAyMC44IC0xNi45IEMgMTguNyAtMTguOCA5LjMgLTIyLjEgMCAtMjYuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTI1LjEgQyAtOC4zIC0yMi40IC0xNi4yIC0xOS42IC0xOC43IC0xNy45IEwgLTExLjQgLTE3LjEgTCAwIC0xNC43IEwgMTEuNCAtMTcuMSBMIDE4LjcgLTE3LjkgQyAxNi4yIC0xOS42IDguMyAtMjIuNCAwIC0yNS4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00MS4yIEMgLTUuNiAtMzUuNiAtMTEuMSAtMzEuMyAtMTIuMyAtMjguOCBMIC02LjQgLTI1LjggTCAwIC0yNi42IEwgNi40IC0yNS44IEwgMTIuMyAtMjguOCBDIDExLjEgLTMxLjMgNS42IC0zNS42IDAgLTQxLjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00MCBDIC00LjkgLTM2IC05LjYgLTMyLjIgLTExLjEgLTMwIEwgLTYuOCAtMjkgTCAwIC0zMC40IEwgNi44IC0yOSBMIDExLjEgLTMwIEMgOS42IC0zMi4yIDQuOSAtMzYgMCAtNDAgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU2IEMgLTQuOSAtNTEuMyAtOS44IC00Ny43IC0xMC45IC00NS42IEwgLTUuNiAtNDMuMSBMIDAgLTQyLjUgTCA1LjYgLTQzLjEgTCAxMC45IC00NS42IEMgOS44IC00Ny43IDQuOSAtNTEuMyAwIC01NiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTU0LjkgQyAtNC4zIC01MS42IC04LjUgLTQ4LjUgLTkuOCAtNDYuNyBMIC02IC00NS44IEwgMCAtNDYgTCA2IC00NS44IEwgOS44IC00Ni43IEMgOC41IC00OC41IDQuMyAtNTEuNiAwIC01NC45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03MC44IEMgLTIuNSAtNjcuMyAtNS4xIC02NC42IC01LjYgLTYzLjEgTCAtMi45IC02MS4yIEwgMCAtNTguNSBMIDIuOSAtNjEuMiBMIDUuNiAtNjMuMSBDIDUuMSAtNjQuNiAyLjUgLTY3LjMgMCAtNzAuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTY5LjggQyAtMi4zIC02Ny41IC00LjQgLTY1LjIgLTUuMSAtNjMuOCBMIC0zLjEgLTYzLjIgTCAwIC02MS43IEwgMy4xIC02My4yIEwgNS4xIC02My44IEMgNC40IC02NS4yIDIuMyAtNjcuNSAwIC02OS44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04NS42IEMgLTEgLTgxLjkgLTIuMSAtNzkgLTIuMyAtNzcuMyBMIC0xLjIgLTc1LjMgTCAwIC03NC40IEwgMS4yIC03NS4zIEwgMi4zIC03Ny4zIEMgMi4xIC03OSAxIC04MS45IDAgLTg1LjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04NC43IEMgLTAuOSAtODIuMSAtMS44IC03OS42IC0yLjEgLTc4LjIgTCAtMS4zIC03Ny41IEwgMCAtNzcuMyBMIDEuMyAtNzcuNSBMIDIuMSAtNzguMiBDIDEuOCAtNzkuNiAwLjkgLTgyLjEgMCAtODQuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODkuMSBMLTEuMiAtODMuOCBMMS4yIC04My44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMTguNSA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC04LjYgTDUgLTguNiBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtOS40IEMgLTcuNiAtNS4yIC0xNS4xIC0yIC0xNi44IC0wLjIgTCAtOC43IDIgTCAwIDQuMyBMIDguNyAyIEwgMTYuOCAtMC4yIEMgMTUuMSAtMiA3LjYgLTUuMiAwIC05LjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04LjMgQyAtNi43IC01LjUgLTEzLjEgLTIuOCAtMTUuMSAtMS4xIEwgLTkuMiAtMC40IEwgMCAwLjggTCA5LjIgLTAuNCBMIDE1LjEgLTEuMSBDIDEzLjEgLTIuOCA2LjcgLTUuNSAwIC04LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTIxLjMgQyAtNiAtMTcgLTEyIC0xMy43IC0xMy4zIC0xMS44IEwgLTYuOSAtOS42IEwgMCAtOC42IEwgNi45IC05LjYgTCAxMy4zIC0xMS44IEMgMTIgLTEzLjcgNiAtMTcgMCAtMjEuMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTIwLjMgQyAtNS4zIC0xNy4zIC0xMC40IC0xNC41IC0xMiAtMTIuOCBMIC03LjMgLTEyIEwgMCAtMTEuOSBMIDcuMyAtMTIgTCAxMiAtMTIuOCBDIDEwLjQgLTE0LjUgNS4zIC0xNy4zIDAgLTIwLjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTMzLjIgQyAtNS4yIC0yOS4zIC0xMC40IC0yNi4yIC0xMS42IC0yNC41IEwgLTYgLTIyLjQgTCAwIC0yMS40IEwgNiAtMjIuNCBMIDExLjYgLTI0LjUgQyAxMC40IC0yNi4yIDUuMiAtMjkuMyAwIC0zMy4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzIuMyBDIC00LjYgLTI5LjYgLTkuMSAtMjYuOSAtMTAuNCAtMjUuMyBMIC02LjQgLTI0LjYgTCAwIC0yNC41IEwgNi40IC0yNC42IEwgMTAuNCAtMjUuMyBDIDkuMSAtMjYuOSA0LjYgLTI5LjYgMCAtMzIuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDUuMiBDIC0zLjIgLTQyIC02LjQgLTM5LjYgLTcuMSAtMzguMiBMIC0zLjcgLTM2LjUgTCAwIC0zNC4zIEwgMy43IC0zNi41IEwgNy4xIC0zOC4yIEMgNi40IC0zOS42IDMuMiAtNDIgMCAtNDUuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQ0LjMgQyAtMi44IC00Mi4zIC01LjUgLTQwLjIgLTYuNCAtMzguOSBMIC0zLjkgLTM4LjQgTCAwIC0zNy4xIEwgMy45IC0zOC40IEwgNi40IC0zOC45IEMgNS41IC00MC4yIDIuOCAtNDIuMyAwIC00NC4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01Ny4xIEMgLTIuMiAtNTQgLTQuMyAtNTEuNSAtNC44IC01MC4xIEwgLTIuNSAtNDguNSBMIDAgLTQ3LjIgTCAyLjUgLTQ4LjUgTCA0LjggLTUwLjEgQyA0LjMgLTUxLjUgMi4yIC01NCAwIC01Ny4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTYuMyBDIC0xLjkgLTU0LjIgLTMuNyAtNTIuMSAtNC4zIC01MC44IEwgLTIuNiAtNTAuMyBMIDAgLTQ5LjggTCAyLjYgLTUwLjMgTCA0LjMgLTUwLjggQyAzLjcgLTUyLjEgMS45IC01NC4yIDAgLTU2LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY5LjEgQyAtMC44IC02NS40IC0xLjcgLTYyLjYgLTEuOSAtNjEgTCAtMSAtNTkuMSBMIDAgLTYwLjEgTCAxIC01OS4xIEwgMS45IC02MSBDIDEuNyAtNjIuNiAwLjggLTY1LjQgMCAtNjkuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTY4LjMgQyAtMC43IC02NS43IC0xLjUgLTYzLjMgLTEuNyAtNjEuOCBMIC0xIC02MS4yIEwgMCAtNjIuNCBMIDEgLTYxLjIgTCAxLjcgLTYxLjggQyAxLjUgLTYzLjMgMC43IC02NS43IDAgLTY4LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTcxLjkgTC0xIC02Ny42IEwxIC02Ny42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNzYuMyA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMS45IEw1IC0xMS45IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMi45IEMgLTExLjcgLTcgLTIzLjUgLTIuNCAtMjYuMSAwLjMgTCAtMTMuNiAzLjQgTCAwIDUuOSBMIDEzLjYgMy40IEwgMjYuMSAwLjMgQyAyMy41IC0yLjQgMTEuNyAtNyAwIC0xMi45IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTEuNCBDIC0xMC40IC03LjQgLTIwLjMgLTMuNCAtMjMuNSAtMSBMIC0xNC4zIDAgTCAwIDEuMSBMIDE0LjMgMCBMIDIzLjUgLTEgQyAyMC4zIC0zLjQgMTAuNCAtNy40IDAgLTExLjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI5LjQgQyAtOC40IC0yMy43IC0xNi44IC0xOS40IC0xOC43IC0xNi45IEwgLTkuNyAtMTMuOSBMIDAgLTExLjggTCA5LjcgLTEzLjkgTCAxOC43IC0xNi45IEMgMTYuOCAtMTkuNCA4LjQgLTIzLjcgMCAtMjkuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTI3LjkgQyAtNy41IC0yNC4xIC0xNC42IC0yMC40IC0xNi44IC0xOC4xIEwgLTEwLjMgLTE3LjEgTCAwIC0xNi40IEwgMTAuMyAtMTcuMSBMIDE2LjggLTE4LjEgQyAxNC42IC0yMC40IDcuNSAtMjQuMSAwIC0yNy45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00NS44IEMgLTYuMyAtMzkuOSAtMTIuNiAtMzUuMiAtMTQgLTMyLjYgTCAtNy4zIC0yOS40IEwgMCAtMjkuNiBMIDcuMyAtMjkuNCBMIDE0IC0zMi42IEMgMTIuNiAtMzUuMiA2LjMgLTM5LjkgMCAtNDUuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQ0LjUgQyAtNS42IC00MC4zIC0xMC45IC0zNi4zIC0xMi42IC0zMy45IEwgLTcuNyAtMzIuOSBMIDAgLTMzLjggTCA3LjcgLTMyLjkgTCAxMi42IC0zMy45IEMgMTAuOSAtMzYuMyA1LjYgLTQwLjMgMCAtNDQuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjIuMyBDIC01LjEgLTU3LjIgLTEwLjIgLTUzLjMgLTExLjMgLTUxLjEgTCAtNS45IC00OC40IEwgMCAtNDcuMyBMIDUuOSAtNDguNCBMIDExLjMgLTUxLjEgQyAxMC4yIC01My4zIDUuMSAtNTcuMiAwIC02Mi4zIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjEuMSBDIC00LjUgLTU3LjYgLTguOCAtNTQuMiAtMTAuMiAtNTIuMiBMIC02LjIgLTUxLjMgTCAwIC01MS4yIEwgNi4yIC01MS4zIEwgMTAuMiAtNTIuMiBDIDguOCAtNTQuMiA0LjUgLTU3LjYgMCAtNjEuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzguNyBDIC0zLjQgLTczLjkgLTYuOSAtNzAuMSAtNy42IC02OCBMIC00IC02NS40IEwgMCAtNjUuMSBMIDQgLTY1LjQgTCA3LjYgLTY4IEMgNi45IC03MC4xIDMuNCAtNzMuOSAwIC03OC43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNzcuNiBDIC0zLjEgLTc0LjIgLTYgLTcxIC02LjkgLTY5LjEgTCAtNC4yIC02OC4yIEwgMCAtNjguNiBMIDQuMiAtNjguMiBMIDYuOSAtNjkuMSBDIDYgLTcxIDMuMSAtNzQuMiAwIC03Ny42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC05NS4yIEMgLTEuMiAtOTAuNCAtMi41IC04Ni43IC0yLjcgLTg0LjYgTCAtMS40IC04MiBMIDAgLTgyLjggTCAxLjQgLTgyIEwgMi43IC04NC42IEMgMi41IC04Ni43IDEuMiAtOTAuNCAwIC05NS4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOTQuMiBDIC0xLjEgLTkwLjcgLTIuMSAtODcuNiAtMi41IC04NS43IEwgLTEuNSAtODQuOCBMIDAgLTg2IEwgMS41IC04NC44IEwgMi41IC04NS43IEMgMi4xIC04Ny42IDEuMSAtOTAuNyAwIC05NC4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC05OS4yIEwtMS40IC05My4yIEwxLjQgLTkzLjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMyNi4xIDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTcuOCBMNSAtNy44IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC04LjQgQyAtNi4yIC00LjIgLTEyLjQgLTEgLTEzLjggMC45IEwgLTcuMiAzLjEgTCAwIDMuOSBMIDcuMiAzLjEgTCAxMy44IDAuOSBDIDEyLjQgLTEgNi4yIC00LjIgMCAtOC40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNy40IEMgLTUuNSAtNC41IC0xMC44IC0xLjcgLTEyLjQgLTAuMSBMIC03LjYgMC43IEwgMCAwLjcgTCA3LjYgMC43IEwgMTIuNCAtMC4xIEMgMTAuOCAtMS43IDUuNSAtNC41IDAgLTcuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMTkuMSBDIC01LjcgLTE1LjEgLTExLjQgLTExLjkgLTEyLjcgLTEwLjEgTCAtNi42IC03LjkgTCAwIC03LjcgTCA2LjYgLTcuOSBMIDEyLjcgLTEwLjEgQyAxMS40IC0xMS45IDUuNyAtMTUuMSAwIC0xOS4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTguMiBDIC01LjEgLTE1LjMgLTkuOSAtMTIuNiAtMTEuNCAtMTEgTCAtNyAtMTAuMyBMIDAgLTEwLjcgTCA3IC0xMC4zIEwgMTEuNCAtMTEgQyA5LjkgLTEyLjYgNS4xIC0xNS4zIDAgLTE4LjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI5LjkgQyAtNS4zIC0yNi4zIC0xMC42IC0yMy40IC0xMS44IC0yMS44IEwgLTYuMSAtMTkuOSBMIDAgLTE5LjMgTCA2LjEgLTE5LjkgTCAxMS44IC0yMS44IEMgMTAuNiAtMjMuNCA1LjMgLTI2LjMgMCAtMjkuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTI5IEMgLTQuNyAtMjYuNSAtOS4yIC0yNC4xIC0xMC42IC0yMi42IEwgLTYuNSAtMjIgTCAwIC0yMiBMIDYuNSAtMjIgTCAxMC42IC0yMi42IEMgOS4yIC0yNC4xIDQuNyAtMjYuNSAwIC0yOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDAuNiBDIC0zLjUgLTM3LjIgLTcgLTM0LjUgLTcuOCAtMzMgTCAtNC4xIC0zMS4yIEwgMCAtMzAuOSBMIDQuMSAtMzEuMiBMIDcuOCAtMzMgQyA3IC0zNC41IDMuNSAtMzcuMiAwIC00MC42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzkuOCBDIC0zLjEgLTM3LjQgLTYuMSAtMzUuMSAtNyAtMzMuOCBMIC00LjMgLTMzLjEgTCAwIC0zMy40IEwgNC4zIC0zMy4xIEwgNyAtMzMuOCBDIDYuMSAtMzUuMSAzLjEgLTM3LjQgMCAtMzkuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTEuNCBDIC0xLjkgLTQ4LjIgLTMuOCAtNDUuNyAtNC4yIC00NC4zIEwgLTIuMiAtNDIuNiBMIDAgLTQyLjQgTCAyLjIgLTQyLjYgTCA0LjIgLTQ0LjMgQyAzLjggLTQ1LjcgMS45IC00OC4yIDAgLTUxLjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01MC42IEMgLTEuNyAtNDguNCAtMy4zIC00Ni4yIC0zLjggLTQ1IEwgLTIuMyAtNDQuNCBMIDAgLTQ0LjggTCAyLjMgLTQ0LjQgTCAzLjggLTQ1IEMgMy4zIC00Ni4yIDEuNyAtNDguNCAwIC01MC42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02Mi4xIEMgLTAuNyAtNTkuMyAtMS4zIC01Ny4xIC0xLjUgLTU1LjggTCAtMC44IC01NC4zIEwgMCAtNTQgTCAwLjggLTU0LjMgTCAxLjUgLTU1LjggQyAxLjMgLTU3LjEgMC43IC01OS4zIDAgLTYyLjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02MS40IEMgLTAuNiAtNTkuNSAtMS4yIC01Ny42IC0xLjMgLTU2LjUgTCAtMC44IC01NiBMIDAgLTU2LjEgTCAwLjggLTU2IEwgMS4zIC01Ni41IEMgMS4yIC01Ny42IDAuNiAtNTkuNSAwIC02MS40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02NC43IEwtMC45IC02MC44IEwwLjkgLTYwLjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDM2Ny4yIDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTExLjMgTDUgLTExLjMgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTEyLjIgQyAtOS43IC02LjYgLTE5LjUgLTIuMyAtMjEuNiAwLjIgTCAtMTEuMiAzLjEgTCAwIDUuNiBMIDExLjIgMy4xIEwgMjEuNiAwLjIgQyAxOS41IC0yLjMgOS43IC02LjYgMCAtMTIuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTEwLjggQyAtOC42IC03IC0xNi45IC0zLjMgLTE5LjUgLTEuMSBMIC0xMS45IC0wLjEgTCAwIDEgTCAxMS45IC0wLjEgTCAxOS41IC0xLjEgQyAxNi45IC0zLjMgOC42IC03IDAgLTEwLjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI3LjggQyAtOS45IC0yMyAtMTkuOSAtMTkuMyAtMjIuMSAtMTcuMiBMIC0xMS41IC0xNC42IEwgMCAtMTEuMiBMIDExLjUgLTE0LjYgTCAyMi4xIC0xNy4yIEMgMTkuOSAtMTkuMyA5LjkgLTIzIDAgLTI3LjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yNi41IEMgLTguOCAtMjMuMyAtMTcuMiAtMjAuMSAtMTkuOSAtMTguMiBMIC0xMi4xIC0xNy40IEwgMCAtMTUuNSBMIDEyLjEgLTE3LjQgTCAxOS45IC0xOC4yIEMgMTcuMiAtMjAuMSA4LjggLTIzLjMgMCAtMjYuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDMuNCBDIC01LjggLTM4LjggLTExLjUgLTM1LjIgLTEyLjggLTMzLjIgTCAtNi43IC0zMC44IEwgMCAtMjggTCA2LjcgLTMwLjggTCAxMi44IC0zMy4yIEMgMTEuNSAtMzUuMiA1LjggLTM4LjggMCAtNDMuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQyLjIgQyAtNS4xIC0zOS4xIC0xMCAtMzYuMSAtMTEuNSAtMzQuMiBMIC03IC0zMy40IEwgMCAtMzIgTCA3IC0zMy40IEwgMTEuNSAtMzQuMiBDIDEwIC0zNi4xIDUuMSAtMzkuMSAwIC00Mi4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01OSBDIC00LjYgLTUzLjMgLTkuMSAtNDguOCAtMTAuMSAtNDYuMyBMIC01LjMgLTQzLjMgTCAwIC00NC44IEwgNS4zIC00My4zIEwgMTAuMSAtNDYuMyBDIDkuMSAtNDguOCA0LjYgLTUzLjMgMCAtNTkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01Ny45IEMgLTQuMSAtNTMuNyAtNy45IC00OS45IC05LjEgLTQ3LjYgTCAtNS42IC00Ni42IEwgMCAtNDguNSBMIDUuNiAtNDYuNiBMIDkuMSAtNDcuNiBDIDcuOSAtNDkuOSA0LjEgLTUzLjcgMCAtNTcuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzQuNiBDIC0zLjEgLTY5LjYgLTYuMyAtNjUuNiAtNyAtNjMuNCBMIC0zLjYgLTYwLjcgTCAwIC02MS42IEwgMy42IC02MC43IEwgNyAtNjMuNCBDIDYuMyAtNjUuNiAzLjEgLTY5LjYgMCAtNzQuNiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTczLjYgQyAtMi44IC02OS45IC01LjQgLTY2LjUgLTYuMyAtNjQuNSBMIC0zLjggLTYzLjYgTCAwIC02NSBMIDMuOCAtNjMuNiBMIDYuMyAtNjQuNSBDIDUuNCAtNjYuNSAyLjggLTY5LjkgMCAtNzMuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtOTAuMiBDIC0xLjEgLTg2LjcgLTIuMiAtODMuOSAtMi41IC04Mi4zIEwgLTEuMyAtODAuNCBMIDAgLTc4LjUgTCAxLjMgLTgwLjQgTCAyLjUgLTgyLjMgQyAyLjIgLTgzLjkgMS4xIC04Ni43IDAgLTkwLjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04OS4zIEMgLTEgLTg2LjkgLTEuOSAtODQuNSAtMi4yIC04My4xIEwgLTEuNCAtODIuNSBMIDAgLTgxLjUgTCAxLjQgLTgyLjUgTCAyLjIgLTgzLjEgQyAxLjkgLTg0LjUgMSAtODYuOSAwIC04OS4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC05NCBMLTEuMyAtODguMyBMMS4zIC04OC4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0MjYuMiA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC03LjkgTDUgLTcuOSBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtOC41IEMgLTguMSAtNC41IC0xNi4xIC0xLjMgLTE3LjkgMC41IEwgLTkuMyAyLjYgTCAwIDMuOSBMIDkuMyAyLjYgTCAxNy45IDAuNSBDIDE2LjEgLTEuMyA4LjEgLTQuNSAwIC04LjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03LjUgQyAtNy4yIC00LjcgLTE0IC0yLjEgLTE2LjEgLTAuNCBMIC05LjggMC4zIEwgMCAwLjcgTCA5LjggMC4zIEwgMTYuMSAtMC40IEMgMTQgLTIuMSA3LjIgLTQuNyAwIC03LjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTE5LjQgQyAtNS45IC0xNS4zIC0xMS44IC0xMi4yIC0xMy4xIC0xMC40IEwgLTYuOCAtOC4yIEwgMCAtNy44IEwgNi44IC04LjIgTCAxMy4xIC0xMC40IEMgMTEuOCAtMTIuMiA1LjkgLTE1LjMgMCAtMTkuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTE4LjUgQyAtNS4yIC0xNS42IC0xMC4yIC0xMi45IC0xMS44IC0xMS4zIEwgLTcuMiAtMTAuNiBMIDAgLTEwLjggTCA3LjIgLTEwLjYgTCAxMS44IC0xMS4zIEMgMTAuMiAtMTIuOSA1LjIgLTE1LjYgMCAtMTguNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzAuMyBDIC01LjEgLTI2LjggLTEwLjMgLTI0IC0xMS40IC0yMi41IEwgLTUuOSAtMjAuNiBMIDAgLTE5LjUgTCA1LjkgLTIwLjYgTCAxMS40IC0yMi41IEMgMTAuMyAtMjQgNS4xIC0yNi44IDAgLTMwLjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yOS40IEMgLTQuNiAtMjcgLTguOSAtMjQuNyAtMTAuMyAtMjMuMyBMIC02LjMgLTIyLjYgTCAwIC0yMi4zIEwgNi4zIC0yMi42IEwgMTAuMyAtMjMuMyBDIDguOSAtMjQuNyA0LjYgLTI3IDAgLTI5LjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQxLjIgQyAtMyAtMzcuOSAtNiAtMzUuMyAtNi43IC0zMy44IEwgLTMuNSAtMzIuMSBMIDAgLTMxLjMgTCAzLjUgLTMyLjEgTCA2LjcgLTMzLjggQyA2IC0zNS4zIDMgLTM3LjkgMCAtNDEuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQwLjQgQyAtMi43IC0zOC4xIC01LjIgLTM1LjkgLTYgLTM0LjYgTCAtMy43IC0zNCBMIDAgLTMzLjggTCAzLjcgLTM0IEwgNiAtMzQuNiBDIDUuMiAtMzUuOSAyLjcgLTM4LjEgMCAtNDAuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTIgQyAtMS44IC00OS4zIC0zLjYgLTQ3LjIgLTQgLTQ2IEwgLTIuMSAtNDQuNiBMIDAgLTQzIEwgMi4xIC00NC42IEwgNCAtNDYgQyAzLjYgLTQ3LjIgMS44IC00OS4zIDAgLTUyIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTEuMyBDIC0xLjYgLTQ5LjUgLTMuMSAtNDcuNyAtMy42IC00Ni42IEwgLTIuMiAtNDYuMiBMIDAgLTQ1LjMgTCAyLjIgLTQ2LjIgTCAzLjYgLTQ2LjYgQyAzLjEgLTQ3LjcgMS42IC00OS41IDAgLTUxLjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTYyLjkgQyAtMC44IC02MC4yIC0xLjYgLTU4LjIgLTEuOCAtNTcgTCAtMC45IC01NS41IEwgMCAtNTQuNyBMIDAuOSAtNTUuNSBMIDEuOCAtNTcgQyAxLjYgLTU4LjIgMC44IC02MC4yIDAgLTYyLjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02Mi4zIEMgLTAuNyAtNjAuNCAtMS40IC01OC42IC0xLjYgLTU3LjYgTCAtMSAtNTcuMSBMIDAgLTU2LjkgTCAxIC01Ny4xIEwgMS42IC01Ny42IEMgMS40IC01OC42IDAuNyAtNjAuNCAwIC02Mi4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02NS41IEwtMC45IC02MS42IEwwLjkgLTYxLjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ4Ni4yIDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTExLjIgTDUgLTExLjIgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTEyLjEgQyAtMTEuMiAtNS42IC0yMi40IC0wLjYgLTI0LjkgMi4zIEwgLTEyLjkgNS44IEwgMCA1LjYgTCAxMi45IDUuOCBMIDI0LjkgMi4zIEMgMjIuNCAtMC42IDExLjIgLTUuNiAwIC0xMi4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTAuNyBDIC0xMCAtNi4xIC0xOS40IC0xLjcgLTIyLjQgMC45IEwgLTEzLjcgMiBMIDAgMSBMIDEzLjcgMiBMIDIyLjQgMC45IEMgMTkuNCAtMS43IDEwIC02LjEgMCAtMTAuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjcuNiBDIC05IC0yMSAtMTggLTE2IC0yMCAtMTMgTCAtMTAuNCAtOS42IEwgMCAtMTEuMSBMIDEwLjQgLTkuNiBMIDIwIC0xMyBDIDE4IC0xNiA5IC0yMSAwIC0yNy42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjYuMyBDIC04IC0yMS41IC0xNS42IC0xNy4xIC0xOCAtMTQuNSBMIC0xMSAtMTMuMyBMIDAgLTE1LjQgTCAxMSAtMTMuMyBMIDE4IC0xNC41IEMgMTUuNiAtMTcuMSA4IC0yMS41IDAgLTI2LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQzIEMgLTYuNSAtMzYuOSAtMTMuMSAtMzIuMSAtMTQuNSAtMjkuNCBMIC03LjYgLTI2LjEgTCAwIC0yNy44IEwgNy42IC0yNi4xIEwgMTQuNSAtMjkuNCBDIDEzLjEgLTMyLjEgNi41IC0zNi45IDAgLTQzIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDEuOCBDIC01LjggLTM3LjMgLTExLjMgLTMzLjIgLTEzLjEgLTMwLjcgTCAtOCAtMjkuNiBMIDAgLTMxLjcgTCA4IC0yOS42IEwgMTMuMSAtMzAuNyBDIDExLjMgLTMzLjIgNS44IC0zNy4zIDAgLTQxLjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU4LjUgQyAtNC40IC01My43IC04LjkgLTUwIC05LjkgLTQ3LjggTCAtNS4xIC00NS4zIEwgMCAtNDQuNCBMIDUuMSAtNDUuMyBMIDkuOSAtNDcuOCBDIDguOSAtNTAgNC40IC01My43IDAgLTU4LjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01Ny40IEMgLTMuOSAtNTQgLTcuNyAtNTAuOCAtOC45IC00OC45IEwgLTUuNCAtNDguMSBMIDAgLTQ4LjEgTCA1LjQgLTQ4LjEgTCA4LjkgLTQ4LjkgQyA3LjcgLTUwLjggMy45IC01NCAwIC01Ny40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03NCBDIC0yLjYgLTY5LjcgLTUuMiAtNjYuMyAtNS43IC02NC40IEwgLTMgLTYyLjEgTCAwIC02MS4xIEwgMyAtNjIuMSBMIDUuNyAtNjQuNCBDIDUuMiAtNjYuMyAyLjYgLTY5LjcgMCAtNzQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03MyBDIC0yLjMgLTcwIC00LjUgLTY3LjEgLTUuMiAtNjUuNCBMIC0zLjIgLTY0LjYgTCAwIC02NC41IEwgMy4yIC02NC42IEwgNS4yIC02NS40IEMgNC41IC02Ny4xIDIuMyAtNzAgMCAtNzMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTg5LjUgQyAtMSAtODUuMiAtMiAtODEuOSAtMi4yIC04MCBMIC0xLjEgLTc3LjcgTCAwIC03Ny44IEwgMS4xIC03Ny43IEwgMi4yIC04MCBDIDIgLTgxLjkgMSAtODUuMiAwIC04OS41IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtODguNSBDIC0wLjkgLTg1LjUgLTEuNyAtODIuNiAtMiAtODAuOSBMIC0xLjIgLTgwLjIgTCAwIC04MC44IEwgMS4yIC04MC4yIEwgMiAtODAuOSBDIDEuNyAtODIuNiAwLjkgLTg1LjUgMCAtODguNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtOTMuMiBMLTEuMyAtODcuNiBMMS4zIC04Ny42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1MjguNyA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMC44IEw1IC0xMC44IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMS43IEMgLTkgLTUgLTE4LjEgMC4yIC0yMC4xIDMuMiBMIC0xMC40IDYuOCBMIDAgNS40IEwgMTAuNCA2LjggTCAyMC4xIDMuMiBDIDE4LjEgMC4yIDkgLTUgMCAtMTEuNyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTEwLjQgQyAtOCAtNS41IC0xNS42IC0xIC0xOC4xIDEuNyBMIC0xMSAyLjkgTCAwIDEgTCAxMSAyLjkgTCAxOC4xIDEuNyBDIDE1LjYgLTEgOCAtNS41IDAgLTEwLjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI2LjcgQyAtOC44IC0yMS4zIC0xNy41IC0xNyAtMTkuNSAtMTQuNiBMIC0xMC4xIC0xMS43IEwgMCAtMTAuNyBMIDEwLjEgLTExLjcgTCAxOS41IC0xNC42IEMgMTcuNSAtMTcgOC44IC0yMS4zIDAgLTI2LjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yNS41IEMgLTcuOCAtMjEuNiAtMTUuMiAtMTggLTE3LjUgLTE1LjggTCAtMTAuNyAtMTQuOSBMIDAgLTE0LjkgTCAxMC43IC0xNC45IEwgMTcuNSAtMTUuOCBDIDE1LjIgLTE4IDcuOCAtMjEuNiAwIC0yNS41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00MS43IEMgLTcgLTM2LjUgLTEzLjkgLTMyLjUgLTE1LjUgLTMwLjIgTCAtOCAtMjcuNCBMIDAgLTI2LjkgTCA4IC0yNy40IEwgMTUuNSAtMzAuMiBDIDEzLjkgLTMyLjUgNyAtMzYuNSAwIC00MS43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDAuNSBDIC02LjIgLTM2LjkgLTEyLjEgLTMzLjQgLTEzLjkgLTMxLjQgTCAtOC41IC0zMC40IEwgMCAtMzAuOCBMIDguNSAtMzAuNCBMIDEzLjkgLTMxLjQgQyAxMi4xIC0zMy40IDYuMiAtMzYuOSAwIC00MC41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01Ni43IEMgLTQuNCAtNTIuNiAtOC45IC00OS4zIC05LjkgLTQ3LjUgTCAtNS4xIC00NS4zIEwgMCAtNDMuMSBMIDUuMSAtNDUuMyBMIDkuOSAtNDcuNSBDIDguOSAtNDkuMyA0LjQgLTUyLjYgMCAtNTYuNyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTU1LjYgQyAtNCAtNTIuOCAtNy43IC01MC4xIC04LjkgLTQ4LjQgTCAtNS40IC00Ny43IEwgMCAtNDYuNiBMIDUuNCAtNDcuNyBMIDguOSAtNDguNCBDIDcuNyAtNTAuMSA0IC01Mi44IDAgLTU1LjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTcxLjcgQyAtMy4yIC02Ny42IC02LjQgLTY0LjQgLTcuMSAtNjIuNiBMIC0zLjcgLTYwLjQgTCAwIC01OS4yIEwgMy43IC02MC40IEwgNy4xIC02Mi42IEMgNi40IC02NC40IDMuMiAtNjcuNiAwIC03MS43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNzAuNyBDIC0yLjggLTY3LjkgLTUuNSAtNjUuMSAtNi40IC02My41IEwgLTMuOSAtNjIuOCBMIDAgLTYyLjUgTCAzLjkgLTYyLjggTCA2LjQgLTYzLjUgQyA1LjUgLTY1LjEgMi44IC02Ny45IDAgLTcwLjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTg2LjcgQyAtMS4xIC04Mi43IC0yLjEgLTc5LjcgLTIuMyAtNzcuOSBMIC0xLjIgLTc1LjggTCAwIC03NS40IEwgMS4yIC03NS44IEwgMi4zIC03Ny45IEMgMi4xIC03OS43IDEuMSAtODIuNyAwIC04Ni43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtODUuOCBDIC0wLjkgLTgzIC0xLjggLTgwLjQgLTIuMSAtNzguOCBMIC0xLjMgLTc4LjEgTCAwIC03OC4zIEwgMS4zIC03OC4xIEwgMi4xIC03OC44IEMgMS44IC04MC40IDAuOSAtODMgMCAtODUuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtOTAuMyBMLTEuMyAtODQuOSBMMS4zIC04NC45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1OTEuMyA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMi4yIEw1IC0xMi4yIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMy4yIEMgLTEyLjkgLTYuMyAtMjUuOCAtMC45IC0yOC42IDIuMiBMIC0xNC45IDUuOSBMIDAgNi4xIEwgMTQuOSA1LjkgTCAyOC42IDIuMiBDIDI1LjggLTAuOSAxMi45IC02LjMgMCAtMTMuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTExLjcgQyAtMTEuNSAtNi43IC0yMi4zIC0yLjEgLTI1LjggMC43IEwgLTE1LjggMS45IEwgMCAxLjEgTCAxNS44IDEuOSBMIDI1LjggMC43IEMgMjIuMyAtMi4xIDExLjUgLTYuNyAwIC0xMS43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zMC4xIEMgLTguMiAtMjQuNCAtMTYuNCAtMTkuOSAtMTguMiAtMTcuNCBMIC05LjUgLTE0LjMgTCAwIC0xMi4xIEwgOS41IC0xNC4zIEwgMTguMiAtMTcuNCBDIDE2LjQgLTE5LjkgOC4yIC0yNC40IDAgLTMwLjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yOC43IEMgLTcuMyAtMjQuOCAtMTQuMiAtMjAuOSAtMTYuNCAtMTguNiBMIC0xMCAtMTcuNiBMIDAgLTE2LjggTCAxMCAtMTcuNiBMIDE2LjQgLTE4LjYgQyAxNC4yIC0yMC45IDcuMyAtMjQuOCAwIC0yOC43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00NyBDIC03LjUgLTQxLjUgLTE0LjkgLTM3LjIgLTE2LjYgLTM0LjggTCAtOC42IC0zMS44IEwgMCAtMzAuMyBMIDguNiAtMzEuOCBMIDE2LjYgLTM0LjggQyAxNC45IC0zNy4yIDcuNSAtNDEuNSAwIC00NyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQ1LjYgQyAtNi42IC00MS45IC0xMyAtMzguMiAtMTQuOSAtMzYgTCAtOS4xIC0zNSBMIDAgLTM0LjYgTCA5LjEgLTM1IEwgMTQuOSAtMzYgQyAxMyAtMzguMiA2LjYgLTQxLjkgMCAtNDUuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjMuOSBDIC01LjIgLTU5LjEgLTEwLjMgLTU1LjQgLTExLjUgLTUzLjMgTCAtNiAtNTAuNyBMIDAgLTQ4LjUgTCA2IC01MC43IEwgMTEuNSAtNTMuMyBDIDEwLjMgLTU1LjQgNS4yIC01OS4xIDAgLTYzLjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02Mi42IEMgLTQuNiAtNTkuNCAtOSAtNTYuMiAtMTAuMyAtNTQuMyBMIC02LjMgLTUzLjUgTCAwIC01Mi41IEwgNi4zIC01My41IEwgMTAuMyAtNTQuMyBDIDkgLTU2LjIgNC42IC01OS40IDAgLTYyLjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTgwLjcgQyAtMy4zIC03NS40IC02LjcgLTcxLjIgLTcuNCAtNjguOCBMIC0zLjkgLTY1LjkgTCAwIC02Ni43IEwgMy45IC02NS45IEwgNy40IC02OC44IEMgNi43IC03MS4yIDMuMyAtNzUuNCAwIC04MC43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNzkuNiBDIC0zIC03NS43IC01LjggLTcyLjEgLTYuNyAtNzAgTCAtNC4xIC02OSBMIDAgLTcwLjQgTCA0LjEgLTY5IEwgNi43IC03MCBDIDUuOCAtNzIuMSAzIC03NS43IDAgLTc5LjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTk3LjYgQyAtMS4zIC05My44IC0yLjUgLTkwLjggLTIuOCAtODkuMSBMIC0xLjQgLTg3LjEgTCAwIC04NC45IEwgMS40IC04Ny4xIEwgMi44IC04OS4xIEMgMi41IC05MC44IDEuMyAtOTMuOCAwIC05Ny42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOTYuNiBDIC0xLjEgLTk0LjEgLTIuMiAtOTEuNSAtMi41IC05MCBMIC0xLjUgLTg5LjMgTCAwIC04OC4yIEwgMS41IC04OS4zIEwgMi41IC05MCBDIDIuMiAtOTEuNSAxLjEgLTk0LjEgMCAtOTYuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMTAxLjcgTC0xLjQgLTk1LjYgTDEuNCAtOTUuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjU0LjEgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtMTEuNCBMNSAtMTEuNCBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTIuNCBDIC0xMS43IC02LjIgLTIzLjQgLTEuNCAtMjYgMS4zIEwgLTEzLjUgNC42IEwgMCA1LjcgTCAxMy41IDQuNiBMIDI2IDEuMyBDIDIzLjQgLTEuNCAxMS43IC02LjIgMCAtMTIuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTEwLjkgQyAtMTAuNCAtNi42IC0yMC4zIC0yLjUgLTIzLjQgMCBMIC0xNC4zIDEgTCAwIDEgTCAxNC4zIDEgTCAyMy40IDAgQyAyMC4zIC0yLjUgMTAuNCAtNi42IDAgLTEwLjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI4LjIgQyAtOCAtMjIgLTE2LjEgLTE3LjIgLTE3LjggLTE0LjUgTCAtOS4zIC0xMS4yIEwgMCAtMTEuMyBMIDkuMyAtMTEuMiBMIDE3LjggLTE0LjUgQyAxNi4xIC0xNy4yIDggLTIyIDAgLTI4LjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yNi45IEMgLTcuMSAtMjIuNCAtMTMuOSAtMTguMyAtMTYuMSAtMTUuOSBMIC05LjggLTE0LjggTCAwIC0xNS43IEwgOS44IC0xNC44IEwgMTYuMSAtMTUuOSBDIDEzLjkgLTE4LjMgNy4xIC0yMi40IDAgLTI2LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQ0IEMgLTYuOCAtMzggLTEzLjUgLTMzLjMgLTE1IC0zMC42IEwgLTcuOCAtMjcuNCBMIDAgLTI4LjQgTCA3LjggLTI3LjQgTCAxNSAtMzAuNiBDIDEzLjUgLTMzLjMgNi44IC0zOCAwIC00NCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQyLjggQyAtNiAtMzguNCAtMTEuNyAtMzQuNCAtMTMuNSAtMzEuOSBMIC04LjMgLTMwLjkgTCAwIC0zMi41IEwgOC4zIC0zMC45IEwgMTMuNSAtMzEuOSBDIDExLjcgLTM0LjQgNiAtMzguNCAwIC00Mi44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01OS44IEMgLTQuMyAtNTUuMiAtOC42IC01MS42IC05LjUgLTQ5LjYgTCAtNSAtNDcuMSBMIDAgLTQ1LjUgTCA1IC00Ny4xIEwgOS41IC00OS42IEMgOC42IC01MS42IDQuMyAtNTUuMiAwIC01OS44IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTguNyBDIC0zLjggLTU1LjUgLTcuNCAtNTIuNCAtOC42IC01MC42IEwgLTUuMiAtNDkuOCBMIDAgLTQ5LjIgTCA1LjIgLTQ5LjggTCA4LjYgLTUwLjYgQyA3LjQgLTUyLjQgMy44IC01NS41IDAgLTU4LjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTc1LjcgQyAtMi45IC03MS40IC01LjggLTY4IC02LjQgLTY2LjEgTCAtMy4zIC02My44IEwgMCAtNjIuNSBMIDMuMyAtNjMuOCBMIDYuNCAtNjYuMSBDIDUuOCAtNjggMi45IC03MS40IDAgLTc1LjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03NC42IEMgLTIuNiAtNzEuNyAtNSAtNjguOCAtNS44IC02Ny4xIEwgLTMuNSAtNjYuMyBMIDAgLTY1LjkgTCAzLjUgLTY2LjMgTCA1LjggLTY3LjEgQyA1IC02OC44IDIuNiAtNzEuNyAwIC03NC42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC05MS41IEMgLTEgLTg3LjUgLTIgLTg0LjQgLTIuMiAtODIuNiBMIC0xLjIgLTgwLjUgTCAwIC03OS42IEwgMS4yIC04MC41IEwgMi4yIC04Mi42IEMgMiAtODQuNCAxIC04Ny41IDAgLTkxLjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC05MC41IEMgLTAuOSAtODcuOCAtMS43IC04NS4xIC0yIC04My41IEwgLTEuMiAtODIuOCBMIDAgLTgyLjcgTCAxLjIgLTgyLjggTCAyIC04My41IEMgMS43IC04NS4xIDAuOSAtODcuOCAwIC05MC41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC05NS4zIEwtMS4zIC04OS42IEwxLjMgLTg5LjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDY5NC40IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTEwLjYgTDUgLTEwLjYgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTExLjUgQyAtOS44IC02LjIgLTE5LjUgLTIgLTIxLjcgMC4zIEwgLTExLjMgMy4yIEwgMCA1LjMgTCAxMS4zIDMuMiBMIDIxLjcgMC4zIEMgMTkuNSAtMiA5LjggLTYuMiAwIC0xMS41IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTAuMSBDIC04LjcgLTYuNSAtMTYuOSAtMyAtMTkuNSAtMC44IEwgLTExLjkgMC4xIEwgMCAwLjkgTCAxMS45IDAuMSBMIDE5LjUgLTAuOCBDIDE2LjkgLTMgOC43IC02LjUgMCAtMTAuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjYuMSBDIC03LjQgLTIwLjMgLTE0LjggLTE1LjcgLTE2LjQgLTEzLjEgTCAtOC41IC0xMCBMIDAgLTEwLjUgTCA4LjUgLTEwIEwgMTYuNCAtMTMuMSBDIDE0LjggLTE1LjcgNy40IC0yMC4zIDAgLTI2LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yNC45IEMgLTYuNiAtMjAuNyAtMTIuOCAtMTYuOCAtMTQuOCAtMTQuNCBMIC05IC0xMy40IEwgMCAtMTQuNiBMIDkgLTEzLjQgTCAxNC44IC0xNC40IEMgMTIuOCAtMTYuOCA2LjYgLTIwLjcgMCAtMjQuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDAuOCBDIC01LjUgLTM2LjggLTExIC0zMy43IC0xMi4yIC0zMS45IEwgLTYuMyAtMjkuNyBMIDAgLTI2LjMgTCA2LjMgLTI5LjcgTCAxMi4yIC0zMS45IEMgMTEgLTMzLjcgNS41IC0zNi44IDAgLTQwLjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zOS43IEMgLTQuOSAtMzcuMSAtOS41IC0zNC40IC0xMSAtMzIuOCBMIC02LjcgLTMyIEwgMCAtMzAuMSBMIDYuNyAtMzIgTCAxMSAtMzIuOCBDIDkuNSAtMzQuNCA0LjkgLTM3LjEgMCAtMzkuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTUuNSBDIC00LjMgLTUwLjcgLTguNiAtNDcgLTkuNSAtNDQuOSBMIC01IC00Mi4zIEwgMCAtNDIuMSBMIDUgLTQyLjMgTCA5LjUgLTQ0LjkgQyA4LjYgLTQ3IDQuMyAtNTAuNyAwIC01NS41IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTQuNCBDIC0zLjggLTUxIC03LjQgLTQ3LjkgLTguNiAtNDUuOSBMIC01LjIgLTQ1LjEgTCAwIC00NS42IEwgNS4yIC00NS4xIEwgOC42IC00NS45IEMgNy40IC00Ny45IDMuOCAtNTEgMCAtNTQuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzAuMSBDIC0yLjQgLTY2LjUgLTQuOSAtNjMuNyAtNS40IC02MiBMIC0yLjggLTYwLjEgTCAwIC01Ny45IEwgMi44IC02MC4xIEwgNS40IC02MiBDIDQuOSAtNjMuNyAyLjQgLTY2LjUgMCAtNzAuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTY5LjIgQyAtMi4yIC02Ni43IC00LjIgLTY0LjMgLTQuOSAtNjIuOSBMIC0zIC02Mi4yIEwgMCAtNjEuMSBMIDMgLTYyLjIgTCA0LjkgLTYyLjkgQyA0LjIgLTY0LjMgMi4yIC02Ni43IDAgLTY5LjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTg0LjggQyAtMS4xIC04MC41IC0yLjMgLTc3LjEgLTIuNSAtNzUuMiBMIC0xLjMgLTcyLjkgTCAwIC03My44IEwgMS4zIC03Mi45IEwgMi41IC03NS4yIEMgMi4zIC03Ny4xIDEuMSAtODAuNSAwIC04NC44IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtODMuOSBDIC0xIC04MC44IC0yIC03Ny45IC0yLjMgLTc2LjIgTCAtMS40IC03NS40IEwgMCAtNzYuNiBMIDEuNCAtNzUuNCBMIDIuMyAtNzYuMiBDIDIgLTc3LjkgMSAtODAuOCAwIC04My45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04OC4zIEwtMS4yIC04MyBMMS4yIC04MyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNzU0LjcgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtOC45IEw1IC04LjkgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTkuNyBDIC05LjQgLTUuOCAtMTguOCAtMi43IC0yMC45IC0xIEwgLTEwLjkgMS4xIEwgMCA0LjUgTCAxMC45IDEuMSBMIDIwLjkgLTEgQyAxOC44IC0yLjcgOS40IC01LjggMCAtOS43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOC42IEMgLTguMyAtNiAtMTYuMyAtMy40IC0xOC44IC0xLjkgTCAtMTEuNSAtMS4yIEwgMCAwLjggTCAxMS41IC0xLjIgTCAxOC44IC0xLjkgQyAxNi4zIC0zLjQgOC4zIC02IDAgLTguNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjIgQyAtNi4yIC0xOC4yIC0xMi40IC0xNS4zIC0xMy44IC0xMy42IEwgLTcuMiAtMTEuNSBMIDAgLTguOSBMIDcuMiAtMTEuNSBMIDEzLjggLTEzLjYgQyAxMi40IC0xNS4zIDYuMiAtMTguMiAwIC0yMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTIxIEMgLTUuNSAtMTguNSAtMTAuNyAtMTUuOSAtMTIuNCAtMTQuNCBMIC03LjYgLTEzLjcgTCAwIC0xMi4zIEwgNy42IC0xMy43IEwgMTIuNCAtMTQuNCBDIDEwLjcgLTE1LjkgNS41IC0xOC41IDAgLTIxIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zNC40IEMgLTUuOSAtMzAuNiAtMTEuNyAtMjcuNiAtMTMgLTI1LjggTCAtNi44IC0yMy44IEwgMCAtMjIuMiBMIDYuOCAtMjMuOCBMIDEzIC0yNS44IEMgMTEuNyAtMjcuNiA1LjkgLTMwLjYgMCAtMzQuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTMzLjQgQyAtNS4yIC0zMC44IC0xMC4xIC0yOC4yIC0xMS43IC0yNi43IEwgLTcuMiAtMjYgTCAwIC0yNS40IEwgNy4yIC0yNiBMIDExLjcgLTI2LjcgQyAxMC4xIC0yOC4yIDUuMiAtMzAuOCAwIC0zMy40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00Ni44IEMgLTMuOSAtNDMuNiAtNy43IC00MS4xIC04LjYgLTM5LjcgTCAtNC41IC0zOCBMIDAgLTM1LjUgTCA0LjUgLTM4IEwgOC42IC0zOS43IEMgNy43IC00MS4xIDMuOSAtNDMuNiAwIC00Ni44IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDUuOSBDIC0zLjQgLTQzLjggLTYuNyAtNDEuNyAtNy43IC00MC40IEwgLTQuNyAtMzkuOCBMIDAgLTM4LjUgTCA0LjcgLTM5LjggTCA3LjcgLTQwLjQgQyA2LjcgLTQxLjcgMy40IC00My44IDAgLTQ1LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU5LjEgQyAtMi41IC01NS42IC01LjEgLTUyLjkgLTUuNiAtNTEuMyBMIC0yLjkgLTQ5LjQgTCAwIC00OC45IEwgMi45IC00OS40IEwgNS42IC01MS4zIEMgNS4xIC01Mi45IDIuNSAtNTUuNiAwIC01OS4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTguMyBDIC0yLjIgLTU1LjggLTQuNCAtNTMuNSAtNS4xIC01Mi4xIEwgLTMuMSAtNTEuNCBMIDAgLTUxLjUgTCAzLjEgLTUxLjQgTCA1LjEgLTUyLjEgQyA0LjQgLTUzLjUgMi4yIC01NS44IDAgLTU4LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTcxLjUgQyAtMC45IC02OC41IC0xLjggLTY2LjIgLTIgLTY0LjggTCAtMS4xIC02My4yIEwgMCAtNjIuMiBMIDEuMSAtNjMuMiBMIDIgLTY0LjggQyAxLjggLTY2LjIgMC45IC02OC41IDAgLTcxLjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03MC44IEMgLTAuOCAtNjguNyAtMS42IC02Ni43IC0xLjggLTY1LjUgTCAtMS4xIC02NSBMIDAgLTY0LjYgTCAxLjEgLTY1IEwgMS44IC02NS41IEMgMS42IC02Ni43IDAuOCAtNjguNyAwIC03MC44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03NC41IEwtMSAtNzAgTDEgLTcwIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4MDMuNCA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC05LjggTDUgLTkuOCBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTAuNiBDIC05LjggLTUuNyAtMTkuNyAtMS45IC0yMS45IDAuMyBMIC0xMS40IDIuOSBMIDAgNC45IEwgMTEuNCAyLjkgTCAyMS45IDAuMyBDIDE5LjcgLTEuOSA5LjggLTUuNyAwIC0xMC42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOS4zIEMgLTguOCAtNiAtMTcuMSAtMi43IC0xOS43IC0wLjggTCAtMTIgMC4xIEwgMCAwLjkgTCAxMiAwLjEgTCAxOS43IC0wLjggQyAxNy4xIC0yLjcgOC44IC02IDAgLTkuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjQuMSBDIC04LjQgLTE4LjUgLTE2LjggLTE0LjIgLTE4LjcgLTExLjcgTCAtOS43IC04LjcgTCAwIC05LjcgTCA5LjcgLTguNyBMIDE4LjcgLTExLjcgQyAxNi44IC0xNC4yIDguNCAtMTguNSAwIC0yNC4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjIuOSBDIC03LjUgLTE4LjkgLTE0LjYgLTE1LjEgLTE2LjggLTEyLjkgTCAtMTAuMyAtMTEuOSBMIDAgLTEzLjQgTCAxMC4zIC0xMS45IEwgMTYuOCAtMTIuOSBDIDE0LjYgLTE1LjEgNy41IC0xOC45IDAgLTIyLjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTM3LjYgQyAtNi41IC0zMi45IC0xMyAtMjkuMiAtMTQuNSAtMjcuMSBMIC03LjUgLTI0LjYgTCAwIC0yNC4yIEwgNy41IC0yNC42IEwgMTQuNSAtMjcuMSBDIDEzIC0yOS4yIDYuNSAtMzIuOSAwIC0zNy42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzYuNSBDIC01LjggLTMzLjIgLTExLjMgLTMwLjEgLTEzIC0yOC4yIEwgLTggLTI3LjMgTCAwIC0yNy43IEwgOCAtMjcuMyBMIDEzIC0yOC4yIEMgMTEuMyAtMzAuMSA1LjggLTMzLjIgMCAtMzYuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTEuMSBDIC00IC00Ni41IC03LjkgLTQzIC04LjggLTQxIEwgLTQuNiAtMzguNiBMIDAgLTM4LjggTCA0LjYgLTM4LjYgTCA4LjggLTQxIEMgNy45IC00MyA0IC00Ni41IDAgLTUxLjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01MC4xIEMgLTMuNSAtNDYuOCAtNi45IC00My44IC03LjkgLTQyIEwgLTQuOSAtNDEuMiBMIDAgLTQyIEwgNC45IC00MS4yIEwgNy45IC00MiBDIDYuOSAtNDMuOCAzLjUgLTQ2LjggMCAtNTAuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjQuNiBDIC0yLjggLTYxLjUgLTUuNyAtNTkuMiAtNi4zIC01Ny44IEwgLTMuMyAtNTYuMiBMIDAgLTUzLjQgTCAzLjMgLTU2LjIgTCA2LjMgLTU3LjggQyA1LjcgLTU5LjIgMi44IC02MS41IDAgLTY0LjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02My43IEMgLTIuNSAtNjEuNyAtNC45IC01OS43IC01LjcgLTU4LjUgTCAtMy41IC01OCBMIDAgLTU2LjMgTCAzLjUgLTU4IEwgNS43IC01OC41IEMgNC45IC01OS43IDIuNSAtNjEuNyAwIC02My43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03OC4xIEMgLTAuOSAtNzQuNCAtMS44IC03MS42IC0yIC03MCBMIC0xIC02OCBMIDAgLTY3LjkgTCAxIC02OCBMIDIgLTcwIEMgMS44IC03MS42IDAuOSAtNzQuNCAwIC03OC4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNzcuMyBDIC0wLjggLTc0LjcgLTEuNSAtNzIuMiAtMS44IC03MC44IEwgLTEuMSAtNzAuMSBMIDAgLTcwLjYgTCAxLjEgLTcwLjEgTCAxLjggLTcwLjggQyAxLjUgLTcyLjIgMC44IC03NC43IDAgLTc3LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTgxLjMgTC0xLjEgLTc2LjUgTDEuMSAtNzYuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODQ1LjcgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtNy44IEw1IC03LjggTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTguNCBDIC02LjQgLTMuNyAtMTIuNyAwLjEgLTE0LjIgMi4yIEwgLTcuNCA0LjcgTCAwIDMuOSBMIDcuNCA0LjcgTCAxNC4yIDIuMiBDIDEyLjcgMC4xIDYuNCAtMy43IDAgLTguNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTcuNSBDIC01LjcgLTQgLTExIC0wLjggLTEyLjcgMS4xIEwgLTcuOCAyIEwgMCAwLjcgTCA3LjggMiBMIDEyLjcgMS4xIEMgMTEgLTAuOCA1LjcgLTQgMCAtNy41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0xOS4yIEMgLTUuMiAtMTUuNCAtMTAuMyAtMTIuNCAtMTEuNSAtMTAuNyBMIC02IC04LjcgTCAwIC03LjcgTCA2IC04LjcgTCAxMS41IC0xMC43IEMgMTAuMyAtMTIuNCA1LjIgLTE1LjQgMCAtMTkuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTE4LjMgQyAtNC42IC0xNS43IC05IC0xMy4xIC0xMC4zIC0xMS42IEwgLTYuMyAtMTAuOSBMIDAgLTEwLjcgTCA2LjMgLTEwLjkgTCAxMC4zIC0xMS42IEMgOSAtMTMuMSA0LjYgLTE1LjcgMCAtMTguMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzAgQyAtNC44IC0yNi4yIC05LjYgLTIzLjMgLTEwLjcgLTIxLjYgTCAtNS42IC0xOS42IEwgMCAtMTkuNCBMIDUuNiAtMTkuNiBMIDEwLjcgLTIxLjYgQyA5LjYgLTIzLjMgNC44IC0yNi4yIDAgLTMwIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjkuMiBDIC00LjMgLTI2LjUgLTguMyAtMjMuOSAtOS42IC0yMi40IEwgLTUuOSAtMjEuOCBMIDAgLTIyLjEgTCA1LjkgLTIxLjggTCA5LjYgLTIyLjQgQyA4LjMgLTIzLjkgNC4zIC0yNi41IDAgLTI5LjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQwLjggQyAtMy42IC0zNy43IC03LjMgLTM1LjMgLTguMSAtMzQgTCAtNC4yIC0zMi40IEwgMCAtMzEgTCA0LjIgLTMyLjQgTCA4LjEgLTM0IEMgNy4zIC0zNS4zIDMuNiAtMzcuNyAwIC00MC44IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDAgQyAtMy4yIC0zNy45IC02LjMgLTM1LjkgLTcuMyAtMzQuNyBMIC00LjUgLTM0LjEgTCAwIC0zMy41IEwgNC41IC0zNC4xIEwgNy4zIC0zNC43IEMgNi4zIC0zNS45IDMuMiAtMzcuOSAwIC00MCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTEuNiBDIC0yIC00OC4yIC00IC00NS42IC00LjUgLTQ0LjEgTCAtMi4zIC00Mi4zIEwgMCAtNDIuNiBMIDIuMyAtNDIuMyBMIDQuNSAtNDQuMSBDIDQgLTQ1LjYgMiAtNDguMiAwIC01MS42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTAuOSBDIC0xLjggLTQ4LjUgLTMuNSAtNDYuMiAtNCAtNDQuOSBMIC0yLjUgLTQ0LjMgTCAwIC00NC45IEwgMi41IC00NC4zIEwgNCAtNDQuOSBDIDMuNSAtNDYuMiAxLjggLTQ4LjUgMCAtNTAuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjIuNCBDIC0wLjcgLTU5LjEgLTEuNCAtNTYuNiAtMS42IC01NS4xIEwgLTAuOCAtNTMuNCBMIDAgLTU0LjIgTCAwLjggLTUzLjQgTCAxLjYgLTU1LjEgQyAxLjQgLTU2LjYgMC43IC01OS4xIDAgLTYyLjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02MS43IEMgLTAuNiAtNTkuMyAtMS4yIC01Ny4yIC0xLjQgLTU1LjggTCAtMC45IC01NS4zIEwgMCAtNTYuNCBMIDAuOSAtNTUuMyBMIDEuNCAtNTUuOCBDIDEuMiAtNTcuMiAwLjYgLTU5LjMgMCAtNjEuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjUgTC0wLjkgLTYxLjEgTDAuOSAtNjEuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTIzIDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTguNSBMNSAtOC41IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC05LjIgQyAtOC4xIC01LjIgLTE2LjEgLTIuMSAtMTcuOSAtMC4zIEwgLTkuMyAxLjggTCAwIDQuMiBMIDkuMyAxLjggTCAxNy45IC0wLjMgQyAxNi4xIC0yLjEgOC4xIC01LjIgMCAtOS4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOC4xIEMgLTcuMiAtNS40IC0xNCAtMi44IC0xNi4xIC0xLjIgTCAtOS45IC0wLjUgTCAwIDAuNyBMIDkuOSAtMC41IEwgMTYuMSAtMS4yIEMgMTQgLTIuOCA3LjIgLTUuNCAwIC04LjEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTIwLjkgQyAtNi43IC0xNS45IC0xMy40IC0xMi4xIC0xNC44IC05LjkgTCAtNy43IC03LjIgTCAwIC04LjQgTCA3LjcgLTcuMiBMIDE0LjggLTkuOSBDIDEzLjQgLTEyLjEgNi43IC0xNS45IDAgLTIwLjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0xOS45IEMgLTUuOSAtMTYuMiAtMTEuNiAtMTIuOSAtMTMuNCAtMTEgTCAtOC4yIC0xMC4xIEwgMCAtMTEuNiBMIDguMiAtMTAuMSBMIDEzLjQgLTExIEMgMTEuNiAtMTIuOSA1LjkgLTE2LjIgMCAtMTkuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzIuNiBDIC01LjQgLTI4LjcgLTEwLjcgLTI1LjcgLTExLjkgLTI0IEwgLTYuMiAtMjEuOSBMIDAgLTIxIEwgNi4yIC0yMS45IEwgMTEuOSAtMjQgQyAxMC43IC0yNS43IDUuNCAtMjguNyAwIC0zMi42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzEuNyBDIC00LjggLTI5IC05LjMgLTI2LjQgLTEwLjcgLTI0LjkgTCAtNi42IC0yNC4yIEwgMCAtMjQgTCA2LjYgLTI0LjIgTCAxMC43IC0yNC45IEMgOS4zIC0yNi40IDQuOCAtMjkgMCAtMzEuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDQuMyBDIC0zLjggLTQxLjMgLTcuNiAtMzkgLTguNSAtMzcuNyBMIC00LjQgLTM2LjEgTCAwIC0zMy43IEwgNC40IC0zNi4xIEwgOC41IC0zNy43IEMgNy42IC0zOSAzLjggLTQxLjMgMCAtNDQuMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQzLjUgQyAtMy40IC00MS41IC02LjYgLTM5LjUgLTcuNiAtMzguMyBMIC00LjcgLTM3LjggTCAwIC0zNi40IEwgNC43IC0zNy44IEwgNy42IC0zOC4zIEMgNi42IC0zOS41IDMuNCAtNDEuNSAwIC00My41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01NiBDIC0yLjMgLTUyLjcgLTQuNiAtNTAuMSAtNS4xIC00OC42IEwgLTIuNyAtNDYuOSBMIDAgLTQ2LjMgTCAyLjcgLTQ2LjkgTCA1LjEgLTQ4LjYgQyA0LjYgLTUwLjEgMi4zIC01Mi43IDAgLTU2IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTUuMiBDIC0yIC01Mi45IC00IC01MC43IC00LjYgLTQ5LjQgTCAtMi44IC00OC44IEwgMCAtNDguOCBMIDIuOCAtNDguOCBMIDQuNiAtNDkuNCBDIDQgLTUwLjcgMiAtNTIuOSAwIC01NS4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02Ny43IEMgLTAuOCAtNjQuNyAtMS42IC02Mi4zIC0xLjggLTYxIEwgLTAuOSAtNTkuMyBMIDAgLTU4LjkgTCAwLjkgLTU5LjMgTCAxLjggLTYxIEMgMS42IC02Mi4zIDAuOCAtNjQuNyAwIC02Ny43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjcgQyAtMC43IC02NC45IC0xLjQgLTYyLjkgLTEuNiAtNjEuNiBMIC0xIC02MS4xIEwgMCAtNjEuMiBMIDEgLTYxLjEgTCAxLjYgLTYxLjYgQyAxLjQgLTYyLjkgMC43IC02NC45IDAgLTY3IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03MC42IEwtMSAtNjYuMyBMMSAtNjYuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTYwIDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTguNiBMNSAtOC42IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC05LjMgQyAtOC4zIC01LjUgLTE2LjUgLTIuNSAtMTguNCAtMC44IEwgLTkuNSAxLjIgTCAwIDQuMyBMIDkuNSAxLjIgTCAxOC40IC0wLjggQyAxNi41IC0yLjUgOC4zIC01LjUgMCAtOS4zIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOC4yIEMgLTcuMyAtNS44IC0xNC4zIC0zLjIgLTE2LjUgLTEuNyBMIC0xMC4xIC0xIEwgMCAwLjggTCAxMC4xIC0xIEwgMTYuNSAtMS43IEMgMTQuMyAtMy4yIDcuMyAtNS44IDAgLTguMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjEuMyBDIC02IC0xNi45IC0xMS45IC0xMy41IC0xMy4yIC0xMS42IEwgLTYuOSAtOS4zIEwgMCAtOC42IEwgNi45IC05LjMgTCAxMy4yIC0xMS42IEMgMTEuOSAtMTMuNSA2IC0xNi45IDAgLTIxLjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yMC4zIEMgLTUuMyAtMTcuMiAtMTAuMyAtMTQuMyAtMTEuOSAtMTIuNiBMIC03LjMgLTExLjggTCAwIC0xMS45IEwgNy4zIC0xMS44IEwgMTEuOSAtMTIuNiBDIDEwLjMgLTE0LjMgNS4zIC0xNy4yIDAgLTIwLjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTMzLjIgQyAtNS4zIC0yOS45IC0xMC42IC0yNy40IC0xMS44IC0yNS45IEwgLTYuMSAtMjQuMiBMIDAgLTIxLjQgTCA2LjEgLTI0LjIgTCAxMS44IC0yNS45IEMgMTAuNiAtMjcuNCA1LjMgLTI5LjkgMCAtMzMuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTMyLjMgQyAtNC43IC0zMC4xIC05LjIgLTI4IC0xMC42IC0yNi42IEwgLTYuNSAtMjYuMSBMIDAgLTI0LjUgTCA2LjUgLTI2LjEgTCAxMC42IC0yNi42IEMgOS4yIC0yOCA0LjcgLTMwLjEgMCAtMzIuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDUuMSBDIC00LjEgLTQxLjkgLTguMiAtMzkuNCAtOS4xIC0zOCBMIC00LjcgLTM2LjMgTCAwIC0zNC4zIEwgNC43IC0zNi4zIEwgOS4xIC0zOCBDIDguMiAtMzkuNCA0LjEgLTQxLjkgMCAtNDUuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQ0LjMgQyAtMy42IC00Mi4xIC03LjEgLTQwIC04LjIgLTM4LjcgTCAtNSAtMzguMSBMIDAgLTM3LjEgTCA1IC0zOC4xIEwgOC4yIC0zOC43IEMgNy4xIC00MCAzLjYgLTQyLjEgMCAtNDQuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTcuMSBDIC0yIC01My44IC00IC01MS4zIC00LjQgLTQ5LjkgTCAtMi4zIC00OC4yIEwgMCAtNDcuMSBMIDIuMyAtNDguMiBMIDQuNCAtNDkuOSBDIDQgLTUxLjMgMiAtNTMuOCAwIC01Ny4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTYuMyBDIC0xLjggLTU0IC0zLjQgLTUxLjkgLTQgLTUwLjYgTCAtMi40IC01MCBMIDAgLTQ5LjcgTCAyLjQgLTUwIEwgNCAtNTAuNiBDIDMuNCAtNTEuOSAxLjggLTU0IDAgLTU2LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY5IEMgLTAuNyAtNjUuNiAtMS40IC02MyAtMS42IC02MS41IEwgLTAuOCAtNTkuNiBMIDAgLTYwIEwgMC44IC01OS42IEwgMS42IC02MS41IEMgMS40IC02MyAwLjcgLTY1LjYgMCAtNjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02OC4zIEMgLTAuNiAtNjUuOCAtMS4yIC02My42IC0xLjQgLTYyLjIgTCAtMC45IC02MS42IEwgMCAtNjIuMyBMIDAuOSAtNjEuNiBMIDEuNCAtNjIuMiBDIDEuMiAtNjMuNiAwLjYgLTY1LjggMCAtNjguMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzEuOSBMLTEgLTY3LjUgTDEgLTY3LjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzMgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtOS44IEw1IC05LjggTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTEwLjYgQyAtOC41IC01LjIgLTE2LjkgLTAuOSAtMTguOCAxLjUgTCAtOS44IDQuNCBMIDAgNC45IEwgOS44IDQuNCBMIDE4LjggMS41IEMgMTYuOSAtMC45IDguNSAtNS4yIDAgLTEwLjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC05LjQgQyAtNy41IC01LjUgLTE0LjcgLTEuOSAtMTYuOSAwLjMgTCAtMTAuMyAxLjIgTCAwIDAuOSBMIDEwLjMgMS4yIEwgMTYuOSAwLjMgQyAxNC43IC0xLjkgNy41IC01LjUgMCAtOS40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yNC4xIEMgLTguMSAtMTguOSAtMTYuMiAtMTQuOCAtMTggLTEyLjUgTCAtOS40IC05LjcgTCAwIC05LjcgTCA5LjQgLTkuNyBMIDE4IC0xMi41IEMgMTYuMiAtMTQuOCA4LjEgLTE4LjkgMCAtMjQuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTIzIEMgLTcuMiAtMTkuMyAtMTQuMSAtMTUuOCAtMTYuMiAtMTMuNyBMIC05LjkgLTEyLjggTCAwIC0xMy41IEwgOS45IC0xMi44IEwgMTYuMiAtMTMuNyBDIDE0LjEgLTE1LjggNy4yIC0xOS4zIDAgLTIzIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zNy43IEMgLTUuMSAtMzMuNyAtMTAuMyAtMzAuNiAtMTEuNCAtMjguOCBMIC01LjkgLTI2LjcgTCAwIC0yNC4zIEwgNS45IC0yNi43IEwgMTEuNCAtMjguOCBDIDEwLjMgLTMwLjYgNS4xIC0zMy43IDAgLTM3LjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zNi42IEMgLTQuNiAtMzQgLTguOSAtMzEuMyAtMTAuMyAtMjkuNyBMIC02LjMgLTI5IEwgMCAtMjcuOCBMIDYuMyAtMjkgTCAxMC4zIC0yOS43IEMgOC45IC0zMS4zIDQuNiAtMzQgMCAtMzYuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTEuMiBDIC00LjEgLTQ2LjkgLTguMiAtNDMuNSAtOS4yIC00MS41IEwgLTQuOCAtMzkuMiBMIDAgLTM4LjkgTCA0LjggLTM5LjIgTCA5LjIgLTQxLjUgQyA4LjIgLTQzLjUgNC4xIC00Ni45IDAgLTUxLjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01MC4yIEMgLTMuNyAtNDcuMiAtNy4xIC00NC4zIC04LjIgLTQyLjUgTCAtNSAtNDEuNyBMIDAgLTQyLjEgTCA1IC00MS43IEwgOC4yIC00Mi41IEMgNy4xIC00NC4zIDMuNyAtNDcuMiAwIC01MC4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02NC43IEMgLTIuMiAtNjAuNSAtNC40IC01Ny4yIC00LjkgLTU1LjMgTCAtMi41IC01MyBMIDAgLTUzLjUgTCAyLjUgLTUzIEwgNC45IC01NS4zIEMgNC40IC01Ny4yIDIuMiAtNjAuNSAwIC02NC43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjMuOCBDIC0xLjkgLTYwLjggLTMuOCAtNTcuOSAtNC40IC01Ni4yIEwgLTIuNyAtNTUuNSBMIDAgLTU2LjQgTCAyLjcgLTU1LjUgTCA0LjQgLTU2LjIgQyAzLjggLTU3LjkgMS45IC02MC44IDAgLTYzLjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTc4LjMgQyAtMC44IC03NC42IC0xLjcgLTcxLjggLTEuOSAtNzAuMSBMIC0xIC02OC4yIEwgMCAtNjguMSBMIDEgLTY4LjIgTCAxLjkgLTcwLjEgQyAxLjcgLTcxLjggMC44IC03NC42IDAgLTc4LjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03Ny41IEMgLTAuOCAtNzQuOSAtMS41IC03Mi40IC0xLjcgLTcxIEwgLTEgLTcwLjMgTCAwIC03MC43IEwgMSAtNzAuMyBMIDEuNyAtNzEgQyAxLjUgLTcyLjQgMC44IC03NC45IDAgLTc3LjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTgxLjUgTC0xLjEgLTc2LjcgTDEuMSAtNzYuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTA3My41IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTkuNyBMNSAtOS43IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMC41IEMgLTguNiAtNS42IC0xNy4xIC0xLjggLTE5IDAuNCBMIC05LjkgMyBMIDAgNC45IEwgOS45IDMgTCAxOSAwLjQgQyAxNy4xIC0xLjggOC42IC01LjYgMCAtMTAuNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTkuMyBDIC03LjYgLTYgLTE0LjkgLTIuNyAtMTcuMSAtMC43IEwgLTEwLjUgMC4yIEwgMCAwLjkgTCAxMC41IDAuMiBMIDE3LjEgLTAuNyBDIDE0LjkgLTIuNyA3LjYgLTYgMCAtOS4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yNCBDIC04LjIgLTE4LjcgLTE2LjQgLTE0LjcgLTE4LjIgLTEyLjMgTCAtOS41IC05LjUgTCAwIC05LjYgTCA5LjUgLTkuNSBMIDE4LjIgLTEyLjMgQyAxNi40IC0xNC43IDguMiAtMTguNyAwIC0yNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTIyLjggQyAtNy4zIC0xOS4xIC0xNC4yIC0xNS42IC0xNi40IC0xMy41IEwgLTEwIC0xMi42IEwgMCAtMTMuNCBMIDEwIC0xMi42IEwgMTYuNCAtMTMuNSBDIDE0LjIgLTE1LjYgNy4zIC0xOS4xIDAgLTIyLjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTM3LjQgQyAtNS4yIC0zMy42IC0xMC40IC0zMC42IC0xMS42IC0yOC45IEwgLTYgLTI2LjggTCAwIC0yNC4yIEwgNiAtMjYuOCBMIDExLjYgLTI4LjkgQyAxMC40IC0zMC42IDUuMiAtMzMuNiAwIC0zNy40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzYuNCBDIC00LjYgLTMzLjkgLTkgLTMxLjMgLTEwLjQgLTI5LjggTCAtNi40IC0yOS4xIEwgMCAtMjcuNiBMIDYuNCAtMjkuMSBMIDEwLjQgLTI5LjggQyA5IC0zMS4zIDQuNiAtMzMuOSAwIC0zNi40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01MC45IEMgLTQuNiAtNDcgLTkuMyAtNDQgLTEwLjMgLTQyLjMgTCAtNS40IC00MC4zIEwgMCAtMzguNyBMIDUuNCAtNDAuMyBMIDEwLjMgLTQyLjMgQyA5LjMgLTQ0IDQuNiAtNDcgMCAtNTAuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQ5LjkgQyAtNC4xIC00Ny4zIC04IC00NC43IC05LjMgLTQzLjIgTCAtNS43IC00Mi41IEwgMCAtNDEuOCBMIDUuNyAtNDIuNSBMIDkuMyAtNDMuMiBDIDggLTQ0LjcgNC4xIC00Ny4zIDAgLTQ5LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY0LjQgQyAtMi42IC02MS4yIC01LjIgLTU4LjggLTUuOCAtNTcuNCBMIC0zIC01NS43IEwgMCAtNTMuMiBMIDMgLTU1LjcgTCA1LjggLTU3LjQgQyA1LjIgLTU4LjggMi42IC02MS4yIDAgLTY0LjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02My41IEMgLTIuMyAtNjEuNCAtNC41IC01OS4zIC01LjIgLTU4LjEgTCAtMy4yIC01Ny41IEwgMCAtNTYuMSBMIDMuMiAtNTcuNSBMIDUuMiAtNTguMSBDIDQuNSAtNTkuMyAyLjMgLTYxLjQgMCAtNjMuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzcuOCBDIC0wLjggLTc0LjkgLTEuNiAtNzIuNiAtMS44IC03MS4zIEwgLTAuOSAtNjkuOCBMIDAgLTY3LjcgTCAwLjkgLTY5LjggTCAxLjggLTcxLjMgQyAxLjYgLTcyLjYgMC44IC03NC45IDAgLTc3LjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03NyBDIC0wLjcgLTc1LjEgLTEuNCAtNzMuMSAtMS42IC03MiBMIC0xIC03MS40IEwgMCAtNzAuMyBMIDEgLTcxLjQgTCAxLjYgLTcyIEMgMS40IC03My4xIDAuNyAtNzUuMSAwIC03NyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODEgTC0xLjEgLTc2LjIgTDEuMSAtNzYuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTE0My44IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTkuOSBMNSAtOS45IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMC43IEMgLTEwLjIgLTUuMiAtMjAuNSAtMC45IC0yMi44IDEuNSBMIC0xMS44IDQuNCBMIDAgNC45IEwgMTEuOCA0LjQgTCAyMi44IDEuNSBDIDIwLjUgLTAuOSAxMC4yIC01LjIgMCAtMTAuNyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTkuNSBDIC05LjEgLTUuNiAtMTcuNyAtMS45IC0yMC41IDAuMyBMIC0xMi41IDEuMiBMIDAgMC45IEwgMTIuNSAxLjIgTCAyMC41IDAuMyBDIDE3LjcgLTEuOSA5LjEgLTUuNiAwIC05LjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI0LjQgQyAtNy43IC0yMC4zIC0xNS40IC0xNy4xIC0xNy4xIC0xNS4yIEwgLTguOSAtMTMgTCAwIC05LjggTCA4LjkgLTEzIEwgMTcuMSAtMTUuMiBDIDE1LjQgLTE3LjEgNy43IC0yMC4zIDAgLTI0LjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yMy4yIEMgLTYuOSAtMjAuNSAtMTMuNCAtMTcuOCAtMTUuNCAtMTYuMSBMIC05LjQgLTE1LjQgTCAwIC0xMy42IEwgOS40IC0xNS40IEwgMTUuNCAtMTYuMSBDIDEzLjQgLTE3LjggNi45IC0yMC41IDAgLTIzLjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTM4LjEgQyAtNS40IC0zNC4zIC0xMC43IC0zMS40IC0xMS45IC0yOS44IEwgLTYuMiAtMjcuOCBMIDAgLTI0LjYgTCA2LjIgLTI3LjggTCAxMS45IC0yOS44IEMgMTAuNyAtMzEuNCA1LjQgLTM0LjMgMCAtMzguMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTM3IEMgLTQuOCAtMzQuNiAtOS4zIC0zMi4xIC0xMC43IC0zMC42IEwgLTYuNiAtMjkuOSBMIDAgLTI4LjEgTCA2LjYgLTI5LjkgTCAxMC43IC0zMC42IEMgOS4zIC0zMi4xIDQuOCAtMzQuNiAwIC0zNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTEuOCBDIC00LjggLTQ3IC05LjYgLTQzLjMgLTEwLjcgLTQxLjIgTCAtNS42IC0zOC43IEwgMCAtMzkuMyBMIDUuNiAtMzguNyBMIDEwLjcgLTQxLjIgQyA5LjYgLTQzLjMgNC44IC00NyAwIC01MS44IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTAuOCBDIC00LjMgLTQ3LjMgLTguMyAtNDQuMiAtOS42IC00Mi4zIEwgLTUuOSAtNDEuNCBMIDAgLTQyLjUgTCA1LjkgLTQxLjQgTCA5LjYgLTQyLjMgQyA4LjMgLTQ0LjIgNC4zIC00Ny4zIDAgLTUwLjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY1LjQgQyAtMi40IC02MS4xIC00LjggLTU3LjggLTUuMyAtNTUuOSBMIC0yLjggLTUzLjYgTCAwIC01NC4xIEwgMi44IC01My42IEwgNS4zIC01NS45IEMgNC44IC01Ny44IDIuNCAtNjEuMSAwIC02NS40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjQuNSBDIC0yLjEgLTYxLjQgLTQuMiAtNTguNiAtNC44IC01Ni44IEwgLTIuOSAtNTYuMSBMIDAgLTU3IEwgMi45IC01Ni4xIEwgNC44IC01Ni44IEMgNC4yIC01OC42IDIuMSAtNjEuNCAwIC02NC41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03OS4xIEMgLTEgLTc2LjEgLTIgLTczLjcgLTIuMiAtNzIuNCBMIC0xLjIgLTcwLjggTCAwIC02OC44IEwgMS4yIC03MC44IEwgMi4yIC03Mi40IEMgMiAtNzMuNyAxIC03Ni4xIDAgLTc5LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03OC4zIEMgLTAuOSAtNzYuMyAtMS43IC03NC4zIC0yIC03My4xIEwgLTEuMiAtNzIuNSBMIDAgLTcxLjUgTCAxLjIgLTcyLjUgTCAyIC03My4xIEMgMS43IC03NC4zIDAuOSAtNzYuMyAwIC03OC4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04Mi40IEwtMS4yIC03Ny41IEwxLjIgLTc3LjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDExODUuNSA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMC4yIEw1IC0xMC4yIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMSBDIC0xMC44IC00LjcgLTIxLjUgMC4zIC0yMy45IDMuMiBMIC0xMi40IDYuNiBMIDAgNS4xIEwgMTIuNCA2LjYgTCAyMy45IDMuMiBDIDIxLjUgMC4zIDEwLjggLTQuNyAwIC0xMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTkuOCBDIC05LjYgLTUuMSAtMTguNyAtMC44IC0yMS41IDEuNyBMIC0xMy4yIDIuOSBMIDAgMC45IEwgMTMuMiAyLjkgTCAyMS41IDEuNyBDIDE4LjcgLTAuOCA5LjYgLTUuMSAwIC05LjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI1LjEgQyAtNi44IC0yMSAtMTMuNSAtMTcuOCAtMTUgLTE2IEwgLTcuOCAtMTMuOCBMIDAgLTEwLjEgTCA3LjggLTEzLjggTCAxNSAtMTYgQyAxMy41IC0xNy44IDYuOCAtMjEgMCAtMjUuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTIzLjkgQyAtNiAtMjEuMyAtMTEuNyAtMTguNiAtMTMuNSAtMTYuOSBMIC04LjMgLTE2LjIgTCAwIC0xNCBMIDguMyAtMTYuMiBMIDEzLjUgLTE2LjkgQyAxMS43IC0xOC42IDYgLTIxLjMgMCAtMjMuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzkuMiBDIC01LjQgLTM1IC0xMC44IC0zMS43IC0xMiAtMjkuOSBMIC02LjIgLTI3LjYgTCAwIC0yNS4zIEwgNi4yIC0yNy42IEwgMTIgLTI5LjkgQyAxMC44IC0zMS43IDUuNCAtMzUgMCAtMzkuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTM4LjEgQyAtNC44IC0zNS4zIC05LjQgLTMyLjUgLTEwLjggLTMwLjggTCAtNi42IC0zMC4xIEwgMCAtMjguOSBMIDYuNiAtMzAuMSBMIDEwLjggLTMwLjggQyA5LjQgLTMyLjUgNC44IC0zNS4zIDAgLTM4LjEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTUzLjMgQyAtNC44IC00OS44IC05LjcgLTQ3IC0xMC43IC00NS40IEwgLTUuNiAtNDMuNSBMIDAgLTQwLjUgTCA1LjYgLTQzLjUgTCAxMC43IC00NS40IEMgOS43IC00NyA0LjggLTQ5LjggMCAtNTMuMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTUyLjMgQyAtNC4zIC01MCAtOC40IC00Ny42IC05LjcgLTQ2LjIgTCAtNS45IC00NS42IEwgMCAtNDMuOSBMIDUuOSAtNDUuNiBMIDkuNyAtNDYuMiBDIDguNCAtNDcuNiA0LjMgLTUwIDAgLTUyLjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY3LjQgQyAtMi43IC02My42IC01LjUgLTYwLjYgLTYuMSAtNTguOSBMIC0zLjIgLTU2LjkgTCAwIC01NS43IEwgMy4yIC01Ni45IEwgNi4xIC01OC45IEMgNS41IC02MC42IDIuNyAtNjMuNiAwIC02Ny40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjYuNSBDIC0yLjQgLTYzLjkgLTQuOCAtNjEuMyAtNS41IC01OS44IEwgLTMuNCAtNTkuMSBMIDAgLTU4LjggTCAzLjQgLTU5LjEgTCA1LjUgLTU5LjggQyA0LjggLTYxLjMgMi40IC02My45IDAgLTY2LjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTgxLjYgQyAtMC44IC03OC40IC0xLjcgLTc1LjkgLTEuOCAtNzQuNSBMIC0xIC03Mi44IEwgMCAtNzAuOSBMIDEgLTcyLjggTCAxLjggLTc0LjUgQyAxLjcgLTc1LjkgMC44IC03OC40IDAgLTgxLjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04MC43IEMgLTAuNyAtNzguNiAtMS40IC03Ni41IC0xLjcgLTc1LjIgTCAtMSAtNzQuNyBMIDAgLTczLjcgTCAxIC03NC43IEwgMS43IC03NS4yIEMgMS40IC03Ni41IDAuNyAtNzguNiAwIC04MC43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04NC45IEwtMS4yIC03OS45IEwxLjIgLTc5LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyNDcgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtOC44IEw1IC04LjggTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTkuNSBDIC04LjEgLTQuMSAtMTYuMSAwLjIgLTE3LjkgMi42IEwgLTkuMyA1LjUgTCAwIDQuNCBMIDkuMyA1LjUgTCAxNy45IDIuNiBDIDE2LjEgMC4yIDguMSAtNC4xIDAgLTkuNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTguNCBDIC03LjIgLTQuNCAtMTQgLTAuOCAtMTYuMSAxLjQgTCAtOS45IDIuNCBMIDAgMC44IEwgOS45IDIuNCBMIDE2LjEgMS40IEMgMTQgLTAuOCA3LjIgLTQuNCAwIC04LjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTIxLjcgQyAtNy4yIC0xNy45IC0xNC40IC0xNC45IC0xNiAtMTMuMiBMIC04LjMgLTExLjIgTCAwIC04LjcgTCA4LjMgLTExLjIgTCAxNiAtMTMuMiBDIDE0LjQgLTE0LjkgNy4yIC0xNy45IDAgLTIxLjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yMC43IEMgLTYuNCAtMTguMSAtMTIuNSAtMTUuNiAtMTQuNCAtMTQuMSBMIC04LjggLTEzLjQgTCAwIC0xMi4xIEwgOC44IC0xMy40IEwgMTQuNCAtMTQuMSBDIDEyLjUgLTE1LjYgNi40IC0xOC4xIDAgLTIwLjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTMzLjkgQyAtNiAtMzAgLTExLjkgLTI3IC0xMy4yIC0yNS4zIEwgLTYuOSAtMjMuMiBMIDAgLTIxLjggTCA2LjkgLTIzLjIgTCAxMy4yIC0yNS4zIEMgMTEuOSAtMjcgNiAtMzAgMCAtMzMuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTMyLjkgQyAtNS4zIC0zMC4zIC0xMC4zIC0yNy43IC0xMS45IC0yNi4yIEwgLTcuMyAtMjUuNSBMIDAgLTI1IEwgNy4zIC0yNS41IEwgMTEuOSAtMjYuMiBDIDEwLjMgLTI3LjcgNS4zIC0zMC4zIDAgLTMyLjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQ2IEMgLTMuNSAtNDEuNyAtNi45IC0zOC40IC03LjcgLTM2LjUgTCAtNCAtMzQuMiBMIDAgLTM1IEwgNCAtMzQuMiBMIDcuNyAtMzYuNSBDIDYuOSAtMzguNCAzLjUgLTQxLjcgMCAtNDYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00NS4xIEMgLTMuMSAtNDIgLTYgLTM5LjIgLTYuOSAtMzcuNSBMIC00LjIgLTM2LjcgTCAwIC0zNy44IEwgNC4yIC0zNi43IEwgNi45IC0zNy41IEMgNiAtMzkuMiAzLjEgLTQyIDAgLTQ1LjEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU4LjIgQyAtMi4zIC01NC45IC00LjUgLTUyLjQgLTUgLTUwLjkgTCAtMi42IC00OS4xIEwgMCAtNDguMSBMIDIuNiAtNDkuMSBMIDUgLTUwLjkgQyA0LjUgLTUyLjQgMi4zIC01NC45IDAgLTU4LjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01Ny40IEMgLTIgLTU1LjEgLTMuOSAtNTIuOSAtNC41IC01MS42IEwgLTIuOCAtNTEgTCAwIC01MC43IEwgMi44IC01MSBMIDQuNSAtNTEuNiBDIDMuOSAtNTIuOSAyIC01NS4xIDAgLTU3LjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTcwLjMgQyAtMC45IC02Ny41IC0xLjkgLTY1LjMgLTIuMSAtNjQuMSBMIC0xLjEgLTYyLjYgTCAwIC02MS4yIEwgMS4xIC02Mi42IEwgMi4xIC02NC4xIEMgMS45IC02NS4zIDAuOSAtNjcuNSAwIC03MC4zIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjkuNiBDIC0wLjggLTY3LjcgLTEuNiAtNjUuOCAtMS45IC02NC43IEwgLTEuMSAtNjQuMiBMIDAgLTYzLjYgTCAxLjEgLTY0LjIgTCAxLjkgLTY0LjcgQyAxLjYgLTY1LjggMC44IC02Ny43IDAgLTY5LjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTczLjMgTC0xIC02OC45IEwxIC02OC45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMjkzLjQgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtMTEuNSBMNSAtMTEuNSBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTIuNCBDIC05LjUgLTcuNCAtMTkgLTMuNSAtMjEuMSAtMS4zIEwgLTExIDEuNCBMIDAgNS43IEwgMTEgMS40IEwgMjEuMSAtMS4zIEMgMTkgLTMuNSA5LjUgLTcuNCAwIC0xMi40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTEgQyAtOC40IC03LjcgLTE2LjQgLTQuNCAtMTkgLTIuNCBMIC0xMS42IC0xLjUgTCAwIDEgTCAxMS42IC0xLjUgTCAxOSAtMi40IEMgMTYuNCAtNC40IDguNCAtNy43IDAgLTExIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yOC4zIEMgLTguOSAtMjEuOCAtMTcuNyAtMTYuOCAtMTkuNyAtMTMuOSBMIC0xMC4yIC0xMC41IEwgMCAtMTEuNCBMIDEwLjIgLTEwLjUgTCAxOS43IC0xMy45IEMgMTcuNyAtMTYuOCA4LjkgLTIxLjggMCAtMjguMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTI3IEMgLTcuOSAtMjIuMyAtMTUuNCAtMTggLTE3LjcgLTE1LjQgTCAtMTAuOCAtMTQuMiBMIDAgLTE1LjggTCAxMC44IC0xNC4yIEwgMTcuNyAtMTUuNCBDIDE1LjQgLTE4IDcuOSAtMjIuMyAwIC0yNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDQuMiBDIC03LjUgLTM5LjkgLTE1IC0zNi41IC0xNi43IC0zNC42IEwgLTguNyAtMzIuMiBMIDAgLTI4LjUgTCA4LjcgLTMyLjIgTCAxNi43IC0zNC42IEMgMTUgLTM2LjUgNy41IC0zOS45IDAgLTQ0LjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00Mi45IEMgLTYuNyAtNDAuMSAtMTMgLTM3LjMgLTE1IC0zNS41IEwgLTkuMiAtMzQuNyBMIDAgLTMyLjYgTCA5LjIgLTM0LjcgTCAxNSAtMzUuNSBDIDEzIC0zNy4zIDYuNyAtNDAuMSAwIC00Mi45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02MC4xIEMgLTQuNSAtNTUuMyAtOSAtNTEuNyAtMTAgLTQ5LjYgTCAtNS4yIC00NyBMIDAgLTQ1LjYgTCA1LjIgLTQ3IEwgMTAgLTQ5LjYgQyA5IC01MS43IDQuNSAtNTUuMyAwIC02MC4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTguOSBDIC00IC01NS43IC03LjggLTUyLjUgLTkgLTUwLjYgTCAtNS41IC00OS44IEwgMCAtNDkuNCBMIDUuNSAtNDkuOCBMIDkgLTUwLjYgQyA3LjggLTUyLjUgNCAtNTUuNyAwIC01OC45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03NiBDIC0zLjEgLTcyLjIgLTYuMiAtNjkuNCAtNi45IC02Ny43IEwgLTMuNiAtNjUuNyBMIDAgLTYyLjggTCAzLjYgLTY1LjcgTCA2LjkgLTY3LjcgQyA2LjIgLTY5LjQgMy4xIC03Mi4yIDAgLTc2IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNzQuOSBDIC0yLjcgLTcyLjUgLTUuNCAtNzAgLTYuMiAtNjguNSBMIC0zLjggLTY3LjkgTCAwIC02Ni4yIEwgMy44IC02Ny45IEwgNi4yIC02OC41IEMgNS40IC03MCAyLjcgLTcyLjUgMCAtNzQuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtOTEuOCBDIC0xLjIgLTg3LjQgLTIuMyAtODMuOSAtMi42IC04MS45IEwgLTEuMyAtNzkuNSBMIDAgLTc5LjkgTCAxLjMgLTc5LjUgTCAyLjYgLTgxLjkgQyAyLjMgLTgzLjkgMS4yIC04Ny40IDAgLTkxLjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC05MC45IEMgLTEgLTg3LjcgLTIgLTg0LjcgLTIuMyAtODIuOSBMIC0xLjQgLTgyLjEgTCAwIC04MyBMIDEuNCAtODIuMSBMIDIuMyAtODIuOSBDIDIgLTg0LjcgMSAtODcuNyAwIC05MC45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC05NS43IEwtMS4zIC04OS45IEwxLjMgLTg5LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEzNTcuNyA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMC4xIEw1IC0xMC4xIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMSBDIC0xMC4zIC02LjMgLTIwLjYgLTIuNiAtMjIuOSAtMC41IEwgLTExLjkgMiBMIDAgNS4xIEwgMTEuOSAyIEwgMjIuOSAtMC41IEMgMjAuNiAtMi42IDEwLjMgLTYuMyAwIC0xMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTkuNyBDIC05LjEgLTYuNiAtMTcuOCAtMy40IC0yMC42IC0xLjUgTCAtMTIuNiAtMC43IEwgMCAwLjkgTCAxMi42IC0wLjcgTCAyMC42IC0xLjUgQyAxNy44IC0zLjQgOS4xIC02LjYgMCAtOS43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yNSBDIC03IC0yMC43IC0xNC4xIC0xNy40IC0xNS42IC0xNS41IEwgLTguMSAtMTMuMiBMIDAgLTEwLjEgTCA4LjEgLTEzLjIgTCAxNS42IC0xNS41IEMgMTQuMSAtMTcuNCA3IC0yMC43IDAgLTI1IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjMuOCBDIC02LjIgLTIxIC0xMi4yIC0xOC4yIC0xNC4xIC0xNi40IEwgLTguNiAtMTUuNyBMIDAgLTE0IEwgOC42IC0xNS43IEwgMTQuMSAtMTYuNCBDIDEyLjIgLTE4LjIgNi4yIC0yMSAwIC0yMy44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zOS4xIEMgLTUuNSAtMzQuNSAtMTEgLTMxIC0xMi4yIC0yOSBMIC02LjQgLTI2LjYgTCAwIC0yNS4yIEwgNi40IC0yNi42IEwgMTIuMiAtMjkgQyAxMSAtMzEgNS41IC0zNC41IDAgLTM5LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zOCBDIC00LjkgLTM0LjggLTkuNSAtMzEuOCAtMTEgLTMwIEwgLTYuNyAtMjkuMiBMIDAgLTI4LjggTCA2LjcgLTI5LjIgTCAxMSAtMzAgQyA5LjUgLTMxLjggNC45IC0zNC44IDAgLTM4IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01My4xIEMgLTMuOCAtNDkuNCAtNy42IC00Ni42IC04LjUgLTQ1IEwgLTQuNCAtNDMgTCAwIC00MC4zIEwgNC40IC00MyBMIDguNSAtNDUgQyA3LjYgLTQ2LjYgMy44IC00OS40IDAgLTUzLjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01Mi4xIEMgLTMuNCAtNDkuNyAtNi42IC00Ny4yIC03LjYgLTQ1LjggTCAtNC43IC00NS4xIEwgMCAtNDMuNyBMIDQuNyAtNDUuMSBMIDcuNiAtNDUuOCBDIDYuNiAtNDcuMiAzLjQgLTQ5LjcgMCAtNTIuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjcuMiBDIC0yLjggLTYzLjQgLTUuNyAtNjAuNCAtNi4zIC01OC43IEwgLTMuMyAtNTYuNyBMIDAgLTU1LjUgTCAzLjMgLTU2LjcgTCA2LjMgLTU4LjcgQyA1LjcgLTYwLjQgMi44IC02My40IDAgLTY3LjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02Ni4yIEMgLTIuNSAtNjMuNiAtNC45IC02MS4xIC01LjcgLTU5LjYgTCAtMy41IC01OC45IEwgMCAtNTguNSBMIDMuNSAtNTguOSBMIDUuNyAtNTkuNiBDIDQuOSAtNjEuMSAyLjUgLTYzLjYgMCAtNjYuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODEuMiBDIC0xIC03Ny42IC0yIC03NC45IC0yLjIgLTczLjMgTCAtMS4yIC03MS40IEwgMCAtNzAuNiBMIDEuMiAtNzEuNCBMIDIuMiAtNzMuMyBDIDIgLTc0LjkgMSAtNzcuNiAwIC04MS4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtODAuNCBDIC0wLjkgLTc3LjkgLTEuNyAtNzUuNSAtMiAtNzQuMSBMIC0xLjIgLTczLjQgTCAwIC03My40IEwgMS4yIC03My40IEwgMiAtNzQuMSBDIDEuNyAtNzUuNSAwLjkgLTc3LjkgMCAtODAuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODQuNiBMLTEuMiAtNzkuNSBMMS4yIC03OS41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMzk3IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTkuNyBMNSAtOS43IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMC41IEMgLTguOSAtNiAtMTcuOCAtMi40IC0xOS44IC0wLjQgTCAtMTAuMyAyIEwgMCA0LjkgTCAxMC4zIDIgTCAxOS44IC0wLjQgQyAxNy44IC0yLjQgOC45IC02IDAgLTEwLjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC05LjMgQyAtNy45IC02LjMgLTE1LjQgLTMuMiAtMTcuOCAtMS40IEwgLTEwLjkgLTAuNiBMIDAgMC45IEwgMTAuOSAtMC42IEwgMTcuOCAtMS40IEMgMTUuNCAtMy4yIDcuOSAtNi4zIDAgLTkuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjQgQyAtNy44IC0xOS45IC0xNS42IC0xNi44IC0xNy4zIC0xNSBMIC05IC0xMi44IEwgMCAtOS42IEwgOSAtMTIuOCBMIDE3LjMgLTE1IEMgMTUuNiAtMTYuOCA3LjggLTE5LjkgMCAtMjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yMi44IEMgLTYuOSAtMjAuMiAtMTMuNSAtMTcuNSAtMTUuNiAtMTUuOSBMIC05LjUgLTE1LjIgTCAwIC0xMy40IEwgOS41IC0xNS4yIEwgMTUuNiAtMTUuOSBDIDEzLjUgLTE3LjUgNi45IC0yMC4yIDAgLTIyLjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTM3LjQgQyAtNi4yIC0zMi44IC0xMi40IC0yOS4zIC0xMy44IC0yNy4yIEwgLTcuMiAtMjQuOCBMIDAgLTI0LjEgTCA3LjIgLTI0LjggTCAxMy44IC0yNy4yIEMgMTIuNCAtMjkuMyA2LjIgLTMyLjggMCAtMzcuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTM2LjQgQyAtNS41IC0zMy4xIC0xMC44IC0zMC4xIC0xMi40IC0yOC4zIEwgLTcuNiAtMjcuNCBMIDAgLTI3LjYgTCA3LjYgLTI3LjQgTCAxMi40IC0yOC4zIEMgMTAuOCAtMzAuMSA1LjUgLTMzLjEgMCAtMzYuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTAuOSBDIC0zLjYgLTQ3LjIgLTcuMiAtNDQuNCAtOC4xIC00Mi44IEwgLTQuMiAtNDAuOCBMIDAgLTM4LjYgTCA0LjIgLTQwLjggTCA4LjEgLTQyLjggQyA3LjIgLTQ0LjQgMy42IC00Ny4yIDAgLTUwLjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00OS45IEMgLTMuMiAtNDcuNSAtNi4zIC00NSAtNy4yIC00My42IEwgLTQuNCAtNDIuOSBMIDAgLTQxLjggTCA0LjQgLTQyLjkgTCA3LjIgLTQzLjYgQyA2LjMgLTQ1IDMuMiAtNDcuNSAwIC00OS45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02NC4zIEMgLTIuNSAtNjAuMiAtNSAtNTcgLTUuNiAtNTUuMSBMIC0yLjkgLTUyLjkgTCAwIC01My4yIEwgMi45IC01Mi45IEwgNS42IC01NS4xIEMgNSAtNTcgMi41IC02MC4yIDAgLTY0LjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02My40IEMgLTIuMiAtNjAuNSAtNC40IC01Ny43IC01IC01NiBMIC0zLjEgLTU1LjMgTCAwIC01Ni4xIEwgMy4xIC01NS4zIEwgNSAtNTYgQyA0LjQgLTU3LjcgMi4yIC02MC41IDAgLTYzLjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTc3LjggQyAtMSAtNzQuNiAtMi4xIC03Mi4yIC0yLjMgLTcwLjggTCAtMS4yIC02OS4xIEwgMCAtNjcuNyBMIDEuMiAtNjkuMSBMIDIuMyAtNzAuOCBDIDIuMSAtNzIuMiAxIC03NC42IDAgLTc3LjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03NyBDIC0wLjkgLTc0LjggLTEuOCAtNzIuNyAtMi4xIC03MS41IEwgLTEuMyAtNzAuOSBMIDAgLTcwLjMgTCAxLjMgLTcwLjkgTCAyLjEgLTcxLjUgQyAxLjggLTcyLjcgMC45IC03NC44IDAgLTc3IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04MSBMLTEuMSAtNzYuMiBMMS4xIC03Ni4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNDU0IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTguNCBMNSAtOC40IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC05LjEgQyAtNy40IC00LjcgLTE0LjggLTEuMyAtMTYuNSAwLjYgTCAtOC42IDMgTCAwIDQuMiBMIDguNiAzIEwgMTYuNSAwLjYgQyAxNC44IC0xLjMgNy40IC00LjcgMCAtOS4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOCBDIC02LjYgLTUgLTEyLjkgLTIuMSAtMTQuOCAtMC4zIEwgLTkuMSAwLjQgTCAwIDAuNyBMIDkuMSAwLjQgTCAxNC44IC0wLjMgQyAxMi45IC0yLjEgNi42IC01IDAgLTggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTIwLjcgQyAtNi41IC0xNi44IC0xMyAtMTMuNyAtMTQuNSAtMTIgTCAtNy41IC05LjkgTCAwIC04LjMgTCA3LjUgLTkuOSBMIDE0LjUgLTEyIEMgMTMgLTEzLjcgNi41IC0xNi44IDAgLTIwLjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0xOS43IEMgLTUuOCAtMTcgLTExLjMgLTE0LjQgLTEzIC0xMi45IEwgLTggLTEyLjIgTCAwIC0xMS41IEwgOCAtMTIuMiBMIDEzIC0xMi45IEMgMTEuMyAtMTQuNCA1LjggLTE3IDAgLTE5LjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTMyLjMgQyAtNC45IC0yNy43IC05LjggLTI0LjEgLTEwLjkgLTIyLjEgTCAtNS43IC0xOS42IEwgMCAtMjAuOCBMIDUuNyAtMTkuNiBMIDEwLjkgLTIyLjEgQyA5LjggLTI0LjEgNC45IC0yNy43IDAgLTMyLjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zMS40IEMgLTQuMyAtMjggLTguNSAtMjQuOSAtOS44IC0yMy4xIEwgLTYgLTIyLjMgTCAwIC0yMy44IEwgNiAtMjIuMyBMIDkuOCAtMjMuMSBDIDguNSAtMjQuOSA0LjMgLTI4IDAgLTMxLjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQzLjkgQyAtMy42IC0zOS43IC03LjIgLTM2LjUgLTggLTM0LjcgTCAtNC4xIC0zMi41IEwgMCAtMzMuMyBMIDQuMSAtMzIuNSBMIDggLTM0LjcgQyA3LjIgLTM2LjUgMy42IC0zOS43IDAgLTQzLjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00MyBDIC0zLjIgLTQwIC02LjIgLTM3LjMgLTcuMiAtMzUuNiBMIC00LjQgLTM0LjkgTCAwIC0zNi4xIEwgNC40IC0zNC45IEwgNy4yIC0zNS42IEMgNi4yIC0zNy4zIDMuMiAtNDAgMCAtNDMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU1LjUgQyAtMi4zIC01Mi4yIC00LjcgLTQ5LjYgLTUuMiAtNDguMSBMIC0yLjcgLTQ2LjQgTCAwIC00NS44IEwgMi43IC00Ni40IEwgNS4yIC00OC4xIEMgNC43IC00OS42IDIuMyAtNTIuMiAwIC01NS41IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTQuNyBDIC0yLjEgLTUyLjQgLTQuMSAtNTAuMiAtNC43IC00OC45IEwgLTIuOSAtNDguMyBMIDAgLTQ4LjMgTCAyLjkgLTQ4LjMgTCA0LjcgLTQ4LjkgQyA0LjEgLTUwLjIgMi4xIC01Mi40IDAgLTU0LjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY3LjEgQyAtMC45IC02NC40IC0xLjggLTYyLjMgLTIgLTYxLjEgTCAtMSAtNTkuNyBMIDAgLTU4LjMgTCAxIC01OS43IEwgMiAtNjEuMSBDIDEuOCAtNjIuMyAwLjkgLTY0LjQgMCAtNjcuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTY2LjQgQyAtMC44IC02NC42IC0xLjYgLTYyLjggLTEuOCAtNjEuNyBMIC0xLjEgLTYxLjIgTCAwIC02MC42IEwgMS4xIC02MS4yIEwgMS44IC02MS43IEMgMS42IC02Mi44IDAuOCAtNjQuNiAwIC02Ni40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02OS44IEwtMSAtNjUuNyBMMSAtNjUuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTUwMyA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC04LjQgTDUgLTguNCBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtOS4xIEMgLTcuMSAtNC4yIC0xNC4yIC0wLjQgLTE1LjggMS44IEwgLTguMiA0LjQgTCAwIDQuMiBMIDguMiA0LjQgTCAxNS44IDEuOCBDIDE0LjIgLTAuNCA3LjEgLTQuMiAwIC05LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04IEMgLTYuMyAtNC41IC0xMi4zIC0xLjMgLTE0LjIgMC43IEwgLTguNyAxLjYgTCAwIDAuNyBMIDguNyAxLjYgTCAxNC4yIDAuNyBDIDEyLjMgLTEuMyA2LjMgLTQuNSAwIC04IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yMC44IEMgLTYuNyAtMTYuMiAtMTMuNCAtMTIuNyAtMTQuOSAtMTAuNyBMIC03LjcgLTguMyBMIDAgLTguMyBMIDcuNyAtOC4zIEwgMTQuOSAtMTAuNyBDIDEzLjQgLTEyLjcgNi43IC0xNi4yIDAgLTIwLjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0xOS44IEMgLTYgLTE2LjUgLTExLjYgLTEzLjUgLTEzLjQgLTExLjcgTCAtOC4yIC0xMC45IEwgMCAtMTEuNiBMIDguMiAtMTAuOSBMIDEzLjQgLTExLjcgQyAxMS42IC0xMy41IDYgLTE2LjUgMCAtMTkuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzIuNCBDIC01LjMgLTI3LjkgLTEwLjYgLTI0LjUgLTExLjcgLTIyLjUgTCAtNi4xIC0yMC4xIEwgMCAtMjAuOSBMIDYuMSAtMjAuMSBMIDExLjcgLTIyLjUgQyAxMC42IC0yNC41IDUuMyAtMjcuOSAwIC0zMi40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzEuNSBDIC00LjcgLTI4LjIgLTkuMiAtMjUuMiAtMTAuNiAtMjMuNSBMIC02LjUgLTIyLjcgTCAwIC0yMy45IEwgNi41IC0yMi43IEwgMTAuNiAtMjMuNSBDIDkuMiAtMjUuMiA0LjcgLTI4LjIgMCAtMzEuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDQgQyAtMy44IC00MCAtNy42IC0zNi44IC04LjUgLTM1IEwgLTQuNCAtMzIuOCBMIDAgLTMzLjQgTCA0LjQgLTMyLjggTCA4LjUgLTM1IEMgNy42IC0zNi44IDMuOCAtNDAgMCAtNDQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00My4yIEMgLTMuNCAtNDAuMiAtNi42IC0zNy41IC03LjYgLTM1LjkgTCAtNC43IC0zNS4yIEwgMCAtMzYuMiBMIDQuNyAtMzUuMiBMIDcuNiAtMzUuOSBDIDYuNiAtMzcuNSAzLjQgLTQwLjIgMCAtNDMuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTUuNyBDIC0xLjkgLTUyLjEgLTMuOCAtNDkuNCAtNC4zIC00Ny44IEwgLTIuMiAtNDUuOSBMIDAgLTQ2IEwgMi4yIC00NS45IEwgNC4zIC00Ny44IEMgMy44IC00OS40IDEuOSAtNTIuMSAwIC01NS43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTQuOSBDIC0xLjcgLTUyLjQgLTMuMyAtNTAgLTMuOCAtNDguNiBMIC0yLjMgLTQ3LjkgTCAwIC00OC41IEwgMi4zIC00Ny45IEwgMy44IC00OC42IEMgMy4zIC01MCAxLjcgLTUyLjQgMCAtNTQuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjcuMyBDIC0wLjcgLTY0LjcgLTEuNCAtNjIuOCAtMS41IC02MS42IEwgLTAuOCAtNjAuMyBMIDAgLTU4LjUgTCAwLjggLTYwLjMgTCAxLjUgLTYxLjYgQyAxLjQgLTYyLjggMC43IC02NC43IDAgLTY3LjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02Ni42IEMgLTAuNiAtNjQuOSAtMS4yIC02My4yIC0xLjQgLTYyLjIgTCAtMC44IC02MS43IEwgMCAtNjAuOCBMIDAuOCAtNjEuNyBMIDEuNCAtNjIuMiBDIDEuMiAtNjMuMiAwLjYgLTY0LjkgMCAtNjYuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzAuMSBMLTEgLTY1LjkgTDEgLTY1LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE1NjcuNCA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMC4xIEw1IC0xMC4xIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMSBDIC04LjggLTYuMSAtMTcuNSAtMi4yIC0xOS41IDAgTCAtMTAuMSAyLjYgTCAwIDUuMSBMIDEwLjEgMi42IEwgMTkuNSAwIEMgMTcuNSAtMi4yIDguOCAtNi4xIDAgLTExIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOS43IEMgLTcuOCAtNi40IC0xNS4yIC0zLjEgLTE3LjUgLTEuMSBMIC0xMC43IC0wLjMgTCAwIDAuOSBMIDEwLjcgLTAuMyBMIDE3LjUgLTEuMSBDIDE1LjIgLTMuMSA3LjggLTYuNCAwIC05LjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI1IEMgLTcuNiAtMTkuNSAtMTUuMyAtMTUuMiAtMTcgLTEyLjcgTCAtOC44IC05LjcgTCAwIC0xMC4xIEwgOC44IC05LjcgTCAxNyAtMTIuNyBDIDE1LjMgLTE1LjIgNy42IC0xOS41IDAgLTI1IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjMuOCBDIC02LjggLTE5LjkgLTEzLjIgLTE2LjIgLTE1LjMgLTEzLjkgTCAtOS4zIC0xMi45IEwgMCAtMTQgTCA5LjMgLTEyLjkgTCAxNS4zIC0xMy45IEMgMTMuMiAtMTYuMiA2LjggLTE5LjkgMCAtMjMuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzkuMSBDIC01LjIgLTMzLjYgLTEwLjUgLTI5LjMgLTExLjYgLTI2LjkgTCAtNi4xIC0yNCBMIDAgLTI1LjIgTCA2LjEgLTI0IEwgMTEuNiAtMjYuOSBDIDEwLjUgLTI5LjMgNS4yIC0zMy42IDAgLTM5LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zOCBDIC00LjcgLTM0IC05LjEgLTMwLjMgLTEwLjUgLTI4LjEgTCAtNi40IC0yNy4xIEwgMCAtMjguOCBMIDYuNCAtMjcuMSBMIDEwLjUgLTI4LjEgQyA5LjEgLTMwLjMgNC43IC0zNCAwIC0zOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTMuMSBDIC00LjkgLTQ4LjYgLTkuOSAtNDUuMSAtMTEgLTQzLjEgTCAtNS43IC00MC43IEwgMCAtNDAuMyBMIDUuNyAtNDAuNyBMIDExIC00My4xIEMgOS45IC00NS4xIDQuOSAtNDguNiAwIC01My4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTIuMSBDIC00LjQgLTQ4LjkgLTguNiAtNDUuOSAtOS45IC00NC4xIEwgLTYgLTQzLjMgTCAwIC00My43IEwgNiAtNDMuMyBMIDkuOSAtNDQuMSBDIDguNiAtNDUuOSA0LjQgLTQ4LjkgMCAtNTIuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjcuMSBDIC0zIC02My40IC02LjEgLTYwLjUgLTYuNyAtNTguOSBMIC0zLjUgLTU2LjkgTCAwIC01NS41IEwgMy41IC01Ni45IEwgNi43IC01OC45IEMgNi4xIC02MC41IDMgLTYzLjQgMCAtNjcuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTY2LjIgQyAtMi43IC02My43IC01LjMgLTYxLjIgLTYuMSAtNTkuNyBMIC0zLjcgLTU5IEwgMCAtNTguNSBMIDMuNyAtNTkgTCA2LjEgLTU5LjcgQyA1LjMgLTYxLjIgMi43IC02My43IDAgLTY2LjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTgxLjIgQyAtMSAtNzcuNyAtMiAtNzQuOSAtMi4yIC03My40IEwgLTEuMiAtNzEuNSBMIDAgLTcwLjYgTCAxLjIgLTcxLjUgTCAyLjIgLTczLjQgQyAyIC03NC45IDEgLTc3LjcgMCAtODEuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTgwLjMgQyAtMC45IC03Ny45IC0xLjcgLTc1LjUgLTIgLTc0LjEgTCAtMS4yIC03My41IEwgMCAtNzMuNCBMIDEuMiAtNzMuNSBMIDIgLTc0LjEgQyAxLjcgLTc1LjUgMC45IC03Ny45IDAgLTgwLjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTg0LjYgTC0xLjIgLTc5LjUgTDEuMiAtNzkuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTYyNSA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC04LjYgTDUgLTguNiBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtOS4zIEMgLTYuOSAtMy45IC0xMy44IDAuMyAtMTUuNCAyLjcgTCAtOCA1LjYgTCAwIDQuMyBMIDggNS42IEwgMTUuNCAyLjcgQyAxMy44IDAuMyA2LjkgLTMuOSAwIC05LjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04LjIgQyAtNi4xIC00LjIgLTEyIC0wLjYgLTEzLjggMS41IEwgLTguNCAyLjUgTCAwIDAuOCBMIDguNCAyLjUgTCAxMy44IDEuNSBDIDEyIC0wLjYgNi4xIC00LjIgMCAtOC4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yMS4xIEMgLTcuMSAtMTcuMiAtMTQuMiAtMTQuMSAtMTUuOCAtMTIuNCBMIC04LjIgLTEwLjMgTCAwIC04LjUgTCA4LjIgLTEwLjMgTCAxNS44IC0xMi40IEMgMTQuMiAtMTQuMSA3LjEgLTE3LjIgMCAtMjEuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTIwLjEgQyAtNi4zIC0xNy40IC0xMi4zIC0xNC44IC0xNC4yIC0xMy4yIEwgLTguNyAtMTIuNSBMIDAgLTExLjggTCA4LjcgLTEyLjUgTCAxNC4yIC0xMy4yIEMgMTIuMyAtMTQuOCA2LjMgLTE3LjQgMCAtMjAuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzMgQyAtNC42IC0yOS4xIC05LjIgLTI2LjEgLTEwLjIgLTI0LjQgTCAtNS4zIC0yMi4zIEwgMCAtMjEuMyBMIDUuMyAtMjIuMyBMIDEwLjIgLTI0LjQgQyA5LjIgLTI2LjEgNC42IC0yOS4xIDAgLTMzIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzIgQyAtNC4xIC0yOS40IC03LjkgLTI2LjggLTkuMiAtMjUuMiBMIC01LjYgLTI0LjYgTCAwIC0yNC4zIEwgNS42IC0yNC42IEwgOS4yIC0yNS4yIEMgNy45IC0yNi44IDQuMSAtMjkuNCAwIC0zMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDQuOCBDIC0zLjMgLTQwLjkgLTYuNiAtMzcuOCAtNy4zIC0zNi4xIEwgLTMuOCAtMzQgTCAwIC0zNCBMIDMuOCAtMzQgTCA3LjMgLTM2LjEgQyA2LjYgLTM3LjggMy4zIC00MC45IDAgLTQ0LjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00NCBDIC0yLjkgLTQxLjEgLTUuNyAtMzguNSAtNi42IC0zNi45IEwgLTQgLTM2LjIgTCAwIC0zNi44IEwgNCAtMzYuMiBMIDYuNiAtMzYuOSBDIDUuNyAtMzguNSAyLjkgLTQxLjEgMCAtNDQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU2LjcgQyAtMiAtNTMuOCAtNC4xIC01MS41IC00LjUgLTUwLjIgTCAtMi4zIC00OC43IEwgMCAtNDYuOCBMIDIuMyAtNDguNyBMIDQuNSAtNTAuMiBDIDQuMSAtNTEuNSAyIC01My44IDAgLTU2LjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01NS45IEMgLTEuOCAtNTQgLTMuNSAtNTIgLTQuMSAtNTAuOSBMIC0yLjUgLTUwLjQgTCAwIC00OS40IEwgMi41IC01MC40IEwgNC4xIC01MC45IEMgMy41IC01MiAxLjggLTU0IDAgLTU1LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY4LjUgQyAtMC45IC02NS4zIC0xLjggLTYyLjggLTIgLTYxLjMgTCAtMSAtNTkuNiBMIDAgLTU5LjYgTCAxIC01OS42IEwgMiAtNjEuMyBDIDEuOCAtNjIuOCAwLjkgLTY1LjMgMCAtNjguNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTY3LjggQyAtMC44IC02NS41IC0xLjYgLTYzLjMgLTEuOCAtNjIgTCAtMS4xIC02MS41IEwgMCAtNjEuOSBMIDEuMSAtNjEuNSBMIDEuOCAtNjIgQyAxLjYgLTYzLjMgMC44IC02NS41IDAgLTY3LjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTcxLjQgTC0xIC02Ny4xIEwxIC02Ny4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNjYyLjMgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtOS45IEw1IC05LjkgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTEwLjcgQyAtMTAuNyAtNiAtMjEuMyAtMi4zIC0yMy43IC0wLjEgTCAtMTIuMyAyLjQgTCAwIDUgTCAxMi4zIDIuNCBMIDIzLjcgLTAuMSBDIDIxLjMgLTIuMyAxMC43IC02IDAgLTEwLjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC05LjUgQyAtOS41IC02LjMgLTE4LjUgLTMuMSAtMjEuMyAtMS4yIEwgLTEzIC0wLjQgTCAwIDAuOSBMIDEzIC0wLjQgTCAyMS4zIC0xLjIgQyAxOC41IC0zLjEgOS41IC02LjMgMCAtOS41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yNC40IEMgLTguNSAtMTkuMSAtMTYuOSAtMTQuOSAtMTguOCAtMTIuNiBMIC05LjggLTkuNyBMIDAgLTkuOCBMIDkuOCAtOS43IEwgMTguOCAtMTIuNiBDIDE2LjkgLTE0LjkgOC41IC0xOS4xIDAgLTI0LjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yMy4zIEMgLTcuNSAtMTkuNSAtMTQuNyAtMTUuOSAtMTYuOSAtMTMuNyBMIC0xMC40IC0xMi44IEwgMCAtMTMuNiBMIDEwLjQgLTEyLjggTCAxNi45IC0xMy43IEMgMTQuNyAtMTUuOSA3LjUgLTE5LjUgMCAtMjMuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzguMiBDIC02LjUgLTMzLjcgLTEyLjkgLTMwLjMgLTE0LjMgLTI4LjMgTCAtNy41IC0yNiBMIDAgLTI0LjYgTCA3LjUgLTI2IEwgMTQuMyAtMjguMyBDIDEyLjkgLTMwLjMgNi41IC0zMy43IDAgLTM4LjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zNy4xIEMgLTUuNyAtMzQgLTExLjIgLTMxLjEgLTEyLjkgLTI5LjMgTCAtNy45IC0yOC41IEwgMCAtMjguMSBMIDcuOSAtMjguNSBMIDEyLjkgLTI5LjMgQyAxMS4yIC0zMS4xIDUuNyAtMzQgMCAtMzcuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTEuOSBDIC0zLjkgLTQ4IC03LjkgLTQ1LjEgLTguNyAtNDMuNCBMIC00LjUgLTQxLjMgTCAwIC0zOS40IEwgNC41IC00MS4zIEwgOC43IC00My40IEMgNy45IC00NS4xIDMuOSAtNDggMCAtNTEuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTUwLjkgQyAtMy41IC00OC4zIC02LjggLTQ1LjggLTcuOSAtNDQuMiBMIC00LjggLTQzLjYgTCAwIC00Mi42IEwgNC44IC00My42IEwgNy45IC00NC4yIEMgNi44IC00NS44IDMuNSAtNDguMyAwIC01MC45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02NS42IEMgLTIuNyAtNjEuMiAtNS40IC01Ny44IC02IC01NS45IEwgLTMuMSAtNTMuNSBMIDAgLTU0LjIgTCAzLjEgLTUzLjUgTCA2IC01NS45IEMgNS40IC01Ny44IDIuNyAtNjEuMiAwIC02NS42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjQuNyBDIC0yLjQgLTYxLjUgLTQuNyAtNTguNiAtNS40IC01Ni44IEwgLTMuMyAtNTYuMSBMIDAgLTU3LjEgTCAzLjMgLTU2LjEgTCA1LjQgLTU2LjggQyA0LjcgLTU4LjYgMi40IC02MS41IDAgLTY0LjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTc5LjMgQyAtMC44IC03NiAtMS42IC03My41IC0xLjggLTcyIEwgLTAuOSAtNzAuMyBMIDAgLTY5IEwgMC45IC03MC4zIEwgMS44IC03MiBDIDEuNiAtNzMuNSAwLjggLTc2IDAgLTc5LjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03OC41IEMgLTAuNyAtNzYuMiAtMS40IC03NC4xIC0xLjYgLTcyLjggTCAtMSAtNzIuMiBMIDAgLTcxLjYgTCAxIC03Mi4yIEwgMS42IC03Mi44IEMgMS40IC03NC4xIDAuNyAtNzYuMiAwIC03OC41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04Mi42IEwtMS4yIC03Ny42IEwxLjIgLTc3LjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE3MzEuMyA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMC41IEw1IC0xMC41IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMS40IEMgLTkuNyAtNi44IC0xOS41IC0zLjMgLTIxLjYgLTEuMyBMIC0xMS4zIDEuMSBMIDAgNS4yIEwgMTEuMyAxLjEgTCAyMS42IC0xLjMgQyAxOS41IC0zLjMgOS43IC02LjggMCAtMTEuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTEwIEMgLTguNyAtNy4xIC0xNi45IC00LjEgLTE5LjUgLTIuMyBMIC0xMS45IC0xLjUgTCAwIDAuOSBMIDExLjkgLTEuNSBMIDE5LjUgLTIuMyBDIDE2LjkgLTQuMSA4LjcgLTcuMSAwIC0xMCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjUuOSBDIC04LjUgLTIxLjMgLTE2LjkgLTE3LjggLTE4LjggLTE1LjggTCAtOS44IC0xMy4zIEwgMCAtMTAuNCBMIDkuOCAtMTMuMyBMIDE4LjggLTE1LjggQyAxNi45IC0xNy44IDguNSAtMjEuMyAwIC0yNS45IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjQuNiBDIC03LjUgLTIxLjYgLTE0LjcgLTE4LjYgLTE2LjkgLTE2LjggTCAtMTAuMyAtMTYgTCAwIC0xNC40IEwgMTAuMyAtMTYgTCAxNi45IC0xNi44IEMgMTQuNyAtMTguNiA3LjUgLTIxLjYgMCAtMjQuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDAuNCBDIC03LjEgLTM1LjEgLTE0LjEgLTMxLjEgLTE1LjcgLTI4LjggTCAtOC4yIC0yNiBMIDAgLTI2IEwgOC4yIC0yNiBMIDE1LjcgLTI4LjggQyAxNC4xIC0zMS4xIDcuMSAtMzUuMSAwIC00MC40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzkuMiBDIC02LjMgLTM1LjUgLTEyLjIgLTMyIC0xNC4xIC0yOS45IEwgLTguNiAtMjkgTCAwIC0yOS44IEwgOC42IC0yOSBMIDE0LjEgLTI5LjkgQyAxMi4yIC0zMiA2LjMgLTM1LjUgMCAtMzkuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTQuOSBDIC00LjIgLTUwLjQgLTguMyAtNDYuOSAtOS4zIC00NC45IEwgLTQuOCAtNDIuNSBMIDAgLTQxLjcgTCA0LjggLTQyLjUgTCA5LjMgLTQ0LjkgQyA4LjMgLTQ2LjkgNC4yIC01MC40IDAgLTU0LjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01My44IEMgLTMuNyAtNTAuNyAtNy4yIC00Ny43IC04LjMgLTQ1LjkgTCAtNS4xIC00NS4xIEwgMCAtNDUuMSBMIDUuMSAtNDUuMSBMIDguMyAtNDUuOSBDIDcuMiAtNDcuNyAzLjcgLTUwLjcgMCAtNTMuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjkuNCBDIC0yLjggLTY1LjQgLTUuNSAtNjIuMiAtNi4yIC02MC41IEwgLTMuMiAtNTguMyBMIDAgLTU3LjMgTCAzLjIgLTU4LjMgTCA2LjIgLTYwLjUgQyA1LjUgLTYyLjIgMi44IC02NS40IDAgLTY5LjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02OC40IEMgLTIuNSAtNjUuNiAtNC44IC02MyAtNS41IC02MS4zIEwgLTMuNCAtNjAuNiBMIDAgLTYwLjUgTCAzLjQgLTYwLjYgTCA1LjUgLTYxLjMgQyA0LjggLTYzIDIuNSAtNjUuNiAwIC02OC40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04My45IEMgLTEuMSAtNzkuOSAtMi4yIC03Ni44IC0yLjQgLTc1IEwgLTEuMyAtNzIuOSBMIDAgLTczIEwgMS4zIC03Mi45IEwgMi40IC03NSBDIDIuMiAtNzYuOCAxLjEgLTc5LjkgMCAtODMuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTgzIEMgLTEgLTgwLjIgLTEuOSAtNzcuNSAtMi4yIC03NS45IEwgLTEuMyAtNzUuMiBMIDAgLTc1LjggTCAxLjMgLTc1LjIgTCAyLjIgLTc1LjkgQyAxLjkgLTc3LjUgMSAtODAuMiAwIC04MyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODcuNCBMLTEuMiAtODIuMiBMMS4yIC04Mi4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNzg3LjEgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtNy41IEw1IC03LjUgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTguMiBDIC04IC0zLjYgLTE1LjkgMCAtMTcuNyAyIEwgLTkuMiA0LjQgTCAwIDMuOCBMIDkuMiA0LjQgTCAxNy43IDIgQyAxNS45IDAgOCAtMy42IDAgLTguMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTcuMiBDIC03LjEgLTMuOSAtMTMuOCAtMC44IC0xNS45IDEgTCAtOS43IDEuOCBMIDAgMC43IEwgOS43IDEuOCBMIDE1LjkgMSBDIDEzLjggLTAuOCA3LjEgLTMuOSAwIC03LjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTE4LjYgQyAtNS4yIC0xNS40IC0xMC40IC0xMi44IC0xMS41IC0xMS40IEwgLTYgLTkuNyBMIDAgLTcuNSBMIDYgLTkuNyBMIDExLjUgLTExLjQgQyAxMC40IC0xMi44IDUuMiAtMTUuNCAwIC0xOC42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTcuNyBDIC00LjYgLTE1LjYgLTkgLTEzLjQgLTEwLjQgLTEyLjEgTCAtNi4zIC0xMS41IEwgMCAtMTAuNCBMIDYuMyAtMTEuNSBMIDEwLjQgLTEyLjEgQyA5IC0xMy40IDQuNiAtMTUuNiAwIC0xNy43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yOS4xIEMgLTQuOCAtMjUuOCAtOS41IC0yMy4yIC0xMC42IC0yMS43IEwgLTUuNSAtMjAgTCAwIC0xOC43IEwgNS41IC0yMCBMIDEwLjYgLTIxLjcgQyA5LjUgLTIzLjIgNC44IC0yNS44IDAgLTI5LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yOC4yIEMgLTQuMiAtMjYgLTguMyAtMjMuOCAtOS41IC0yMi41IEwgLTUuOCAtMjEuOSBMIDAgLTIxLjQgTCA1LjggLTIxLjkgTCA5LjUgLTIyLjUgQyA4LjMgLTIzLjggNC4yIC0yNiAwIC0yOC4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zOS41IEMgLTMuNCAtMzYuNiAtNi43IC0zNC4zIC03LjUgLTMzIEwgLTMuOSAtMzEuNCBMIDAgLTMwIEwgMy45IC0zMS40IEwgNy41IC0zMyBDIDYuNyAtMzQuMyAzLjQgLTM2LjYgMCAtMzkuNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTM4LjcgQyAtMyAtMzYuOCAtNS44IC0zNC44IC02LjcgLTMzLjYgTCAtNC4xIC0zMy4xIEwgMCAtMzIuNSBMIDQuMSAtMzMuMSBMIDYuNyAtMzMuNiBDIDUuOCAtMzQuOCAzIC0zNi44IDAgLTM4LjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQ5LjkgQyAtMi4yIC00Ny4zIC00LjQgLTQ1LjMgLTQuOSAtNDQuMiBMIC0yLjYgLTQyLjggTCAwIC00MS4zIEwgMi42IC00Mi44IEwgNC45IC00NC4yIEMgNC40IC00NS4zIDIuMiAtNDcuMyAwIC00OS45IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDkuMiBDIC0yIC00Ny41IC0zLjggLTQ1LjggLTQuNCAtNDQuNyBMIC0yLjcgLTQ0LjMgTCAwIC00My41IEwgMi43IC00NC4zIEwgNC40IC00NC43IEMgMy44IC00NS44IDIgLTQ3LjUgMCAtNDkuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjAuNCBDIC0wLjggLTU3LjcgLTEuNiAtNTUuNiAtMS43IC01NC40IEwgLTAuOSAtNTIuOSBMIDAgLTUyLjUgTCAwLjkgLTUyLjkgTCAxLjcgLTU0LjQgQyAxLjYgLTU1LjYgMC44IC01Ny43IDAgLTYwLjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01OS43IEMgLTAuNyAtNTcuOSAtMS40IC01Ni4xIC0xLjYgLTU1IEwgLTEgLTU0LjUgTCAwIC01NC42IEwgMSAtNTQuNSBMIDEuNiAtNTUgQyAxLjQgLTU2LjEgMC43IC01Ny45IDAgLTU5LjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTYyLjkgTC0wLjkgLTU5LjEgTDAuOSAtNTkuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTgyNy42IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTkuMiBMNSAtOS4yIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC05LjkgQyAtOS4yIC01LjYgLTE4LjQgLTIuMyAtMjAuNSAtMC40IEwgLTEwLjYgMS45IEwgMCA0LjYgTCAxMC42IDEuOSBMIDIwLjUgLTAuNCBDIDE4LjQgLTIuMyA5LjIgLTUuNiAwIC05LjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04LjggQyAtOC4yIC01LjkgLTE2IC0zIC0xOC40IC0xLjMgTCAtMTEuMyAtMC41IEwgMCAwLjggTCAxMS4zIC0wLjUgTCAxOC40IC0xLjMgQyAxNiAtMyA4LjIgLTUuOSAwIC04LjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTIyLjYgQyAtNy4zIC0xNy41IC0xNC42IC0xMy41IC0xNi4yIC0xMS4zIEwgLTguNCAtOC41IEwgMCAtOS4xIEwgOC40IC04LjUgTCAxNi4yIC0xMS4zIEMgMTQuNiAtMTMuNSA3LjMgLTE3LjUgMCAtMjIuNiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTIxLjYgQyAtNi41IC0xNy45IC0xMi43IC0xNC40IC0xNC42IC0xMi40IEwgLTguOSAtMTEuNSBMIDAgLTEyLjYgTCA4LjkgLTExLjUgTCAxNC42IC0xMi40IEMgMTIuNyAtMTQuNCA2LjUgLTE3LjkgMCAtMjEuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzUuMyBDIC02LjIgLTMxLjggLTEyLjMgLTI5LjEgLTEzLjcgLTI3LjUgTCAtNy4xIC0yNS42IEwgMCAtMjIuOCBMIDcuMSAtMjUuNiBMIDEzLjcgLTI3LjUgQyAxMi4zIC0yOS4xIDYuMiAtMzEuOCAwIC0zNS4zIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzQuMyBDIC01LjUgLTMyLjEgLTEwLjcgLTI5LjcgLTEyLjMgLTI4LjMgTCAtNy41IC0yNy43IEwgMCAtMjYuMSBMIDcuNSAtMjcuNyBMIDEyLjMgLTI4LjMgQyAxMC43IC0yOS43IDUuNSAtMzIuMSAwIC0zNC4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00OC4xIEMgLTQuMiAtNDMuOSAtOC41IC00MC42IC05LjQgLTM4LjggTCAtNC45IC0zNi41IEwgMCAtMzYuNSBMIDQuOSAtMzYuNSBMIDkuNCAtMzguOCBDIDguNSAtNDAuNiA0LjIgLTQzLjkgMCAtNDguMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQ3LjEgQyAtMy44IC00NC4xIC03LjMgLTQxLjQgLTguNSAtMzkuNyBMIC01LjIgLTM4LjkgTCAwIC0zOS41IEwgNS4yIC0zOC45IEwgOC41IC0zOS43IEMgNy4zIC00MS40IDMuOCAtNDQuMSAwIC00Ny4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02MC44IEMgLTIuMSAtNTYuOSAtNC4zIC01NCAtNC44IC01Mi4zIEwgLTIuNSAtNTAuMyBMIDAgLTUwLjIgTCAyLjUgLTUwLjMgTCA0LjggLTUyLjMgQyA0LjMgLTU0IDIuMSAtNTYuOSAwIC02MC44IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTkuOSBDIC0xLjkgLTU3LjIgLTMuNyAtNTQuNyAtNC4zIC01My4xIEwgLTIuNiAtNTIuNSBMIDAgLTUyLjkgTCAyLjYgLTUyLjUgTCA0LjMgLTUzLjEgQyAzLjcgLTU0LjcgMS45IC01Ny4yIDAgLTU5LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTczLjUgQyAtMC45IC02OS45IC0xLjcgLTY3LjIgLTEuOSAtNjUuNiBMIC0xIC02My43IEwgMCAtNjMuOSBMIDEgLTYzLjcgTCAxLjkgLTY1LjYgQyAxLjcgLTY3LjIgMC45IC02OS45IDAgLTczLjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03Mi43IEMgLTAuOCAtNzAuMiAtMS41IC02Ny44IC0xLjcgLTY2LjQgTCAtMSAtNjUuOCBMIDAgLTY2LjQgTCAxIC02NS44IEwgMS43IC02Ni40IEMgMS41IC02Ny44IDAuOCAtNzAuMiAwIC03Mi43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03Ni41IEwtMS4xIC03MS45IEwxLjEgLTcxLjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE4NzIuMyA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMC44IEw1IC0xMC44IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMS43IEMgLTguOSAtNi44IC0xNy45IC0zLjEgLTE5LjkgLTAuOSBMIC0xMC4zIDEuNyBMIDAgNS40IEwgMTAuMyAxLjcgTCAxOS45IC0wLjkgQyAxNy45IC0zLjEgOC45IC02LjggMCAtMTEuNyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTEwLjMgQyAtNy45IC03LjIgLTE1LjUgLTMuOSAtMTcuOSAtMiBMIC0xMC45IC0xLjEgTCAwIDEgTCAxMC45IC0xLjEgTCAxNy45IC0yIEMgMTUuNSAtMy45IDcuOSAtNy4yIDAgLTEwLjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI2LjYgQyAtOC44IC0yMS4zIC0xNy42IC0xNy4xIC0xOS42IC0xNC43IEwgLTEwLjIgLTExLjkgTCAwIC0xMC43IEwgMTAuMiAtMTEuOSBMIDE5LjYgLTE0LjcgQyAxNy42IC0xNy4xIDguOCAtMjEuMyAwIC0yNi42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjUuNCBDIC03LjggLTIxLjYgLTE1LjMgLTE4LjEgLTE3LjYgLTE1LjkgTCAtMTAuOCAtMTUgTCAwIC0xNC45IEwgMTAuOCAtMTUgTCAxNy42IC0xNS45IEMgMTUuMyAtMTguMSA3LjggLTIxLjYgMCAtMjUuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDEuNiBDIC02IC0zNyAtMTIgLTMzLjQgLTEzLjMgLTMxLjMgTCAtNi45IC0yOC45IEwgMCAtMjYuOCBMIDYuOSAtMjguOSBMIDEzLjMgLTMxLjMgQyAxMiAtMzMuNCA2IC0zNyAwIC00MS42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDAuNCBDIC01LjMgLTM3LjMgLTEwLjQgLTM0LjIgLTEyIC0zMi4zIEwgLTcuMyAtMzEuNSBMIDAgLTMwLjcgTCA3LjMgLTMxLjUgTCAxMiAtMzIuMyBDIDEwLjQgLTM0LjIgNS4zIC0zNy4zIDAgLTQwLjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU2LjUgQyAtNC43IC01Mi4zIC05LjQgLTQ5LjEgLTEwLjQgLTQ3LjIgTCAtNS40IC00NSBMIDAgLTQyLjkgTCA1LjQgLTQ1IEwgMTAuNCAtNDcuMiBDIDkuNCAtNDkuMSA0LjcgLTUyLjMgMCAtNTYuNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTU1LjQgQyAtNC4yIC01Mi42IC04LjEgLTQ5LjggLTkuNCAtNDguMSBMIC01LjcgLTQ3LjQgTCAwIC00Ni41IEwgNS43IC00Ny40IEwgOS40IC00OC4xIEMgOC4xIC00OS44IDQuMiAtNTIuNiAwIC01NS40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03MS41IEMgLTIuNyAtNjcuMiAtNS41IC02My45IC02LjEgLTYyIEwgLTMuMiAtNTkuOCBMIDAgLTU5IEwgMy4yIC01OS44IEwgNi4xIC02MiBDIDUuNSAtNjMuOSAyLjcgLTY3LjIgMCAtNzEuNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTcwLjUgQyAtMi40IC02Ny41IC00LjcgLTY0LjcgLTUuNSAtNjMgTCAtMy4zIC02Mi4yIEwgMCAtNjIuMyBMIDMuMyAtNjIuMiBMIDUuNSAtNjMgQyA0LjcgLTY0LjcgMi40IC02Ny41IDAgLTcwLjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTg2LjQgQyAtMSAtODMuMSAtMiAtODAuNSAtMi4yIC03OSBMIC0xLjEgLTc3LjIgTCAwIC03NS4yIEwgMS4xIC03Ny4yIEwgMi4yIC03OSBDIDIgLTgwLjUgMSAtODMuMSAwIC04Ni40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtODUuNSBDIC0wLjkgLTgzLjMgLTEuNyAtODEuMSAtMiAtNzkuNyBMIC0xLjIgLTc5LjEgTCAwIC03OC4xIEwgMS4yIC03OS4xIEwgMiAtNzkuNyBDIDEuNyAtODEuMSAwLjkgLTgzLjMgMCAtODUuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtOTAgTC0xLjMgLTg0LjYgTDEuMyAtODQuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTkzNS4zIDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTEwLjUgTDUgLTEwLjUgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTExLjQgQyAtOC40IC02LjIgLTE2LjggLTIuMiAtMTguNyAwLjEgTCAtOS43IDIuOSBMIDAgNS4yIEwgOS43IDIuOSBMIDE4LjcgMC4xIEMgMTYuOCAtMi4yIDguNCAtNi4yIDAgLTExLjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMCBDIC03LjUgLTYuNSAtMTQuNiAtMy4xIC0xNi44IC0xIEwgLTEwLjMgLTAuMSBMIDAgMC45IEwgMTAuMyAtMC4xIEwgMTYuOCAtMSBDIDE0LjYgLTMuMSA3LjUgLTYuNSAwIC0xMCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjUuOCBDIC03LjQgLTIwLjIgLTE0LjkgLTE1LjkgLTE2LjUgLTEzLjQgTCAtOC42IC0xMC40IEwgMCAtMTAuNCBMIDguNiAtMTAuNCBMIDE2LjUgLTEzLjQgQyAxNC45IC0xNS45IDcuNCAtMjAuMiAwIC0yNS44IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjQuNiBDIC02LjYgLTIwLjYgLTEyLjkgLTE2LjkgLTE0LjkgLTE0LjYgTCAtOS4xIC0xMy42IEwgMCAtMTQuNCBMIDkuMSAtMTMuNiBMIDE0LjkgLTE0LjYgQyAxMi45IC0xNi45IDYuNiAtMjAuNiAwIC0yNC42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00MC4zIEMgLTUuOSAtMzUgLTExLjcgLTMwLjggLTEzIC0yOC41IEwgLTYuOCAtMjUuNiBMIDAgLTI2IEwgNi44IC0yNS42IEwgMTMgLTI4LjUgQyAxMS43IC0zMC44IDUuOSAtMzUgMCAtNDAuMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTM5LjIgQyAtNS4yIC0zNS40IC0xMC4xIC0zMS44IC0xMS43IC0yOS42IEwgLTcuMiAtMjguNyBMIDAgLTI5LjcgTCA3LjIgLTI4LjcgTCAxMS43IC0yOS42IEMgMTAuMSAtMzEuOCA1LjIgLTM1LjQgMCAtMzkuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTQuOCBDIC0zLjkgLTQ5LjYgLTcuNyAtNDUuNSAtOC42IC00My4xIEwgLTQuNSAtNDAuMyBMIDAgLTQxLjYgTCA0LjUgLTQwLjMgTCA4LjYgLTQzLjEgQyA3LjcgLTQ1LjUgMy45IC00OS42IDAgLTU0LjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01My44IEMgLTMuNCAtNDkuOSAtNi43IC00Ni40IC03LjcgLTQ0LjMgTCAtNC43IC00My40IEwgMCAtNDUuMSBMIDQuNyAtNDMuNCBMIDcuNyAtNDQuMyBDIDYuNyAtNDYuNCAzLjQgLTQ5LjkgMCAtNTMuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjkuMyBDIC0yLjcgLTY1LjEgLTUuNSAtNjEuOCAtNi4xIC02MCBMIC0zLjIgLTU3LjcgTCAwIC01Ny4zIEwgMy4yIC01Ny43IEwgNi4xIC02MCBDIDUuNSAtNjEuOCAyLjcgLTY1LjEgMCAtNjkuMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTY4LjQgQyAtMi40IC02NS40IC00LjggLTYyLjYgLTUuNSAtNjAuOSBMIC0zLjQgLTYwLjIgTCAwIC02MC40IEwgMy40IC02MC4yIEwgNS41IC02MC45IEMgNC44IC02Mi42IDIuNCAtNjUuNCAwIC02OC40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04My44IEMgLTEuMSAtNzkuNCAtMi4zIC03NiAtMi41IC03NCBMIC0xLjMgLTcxLjcgTCAwIC03Mi45IEwgMS4zIC03MS43IEwgMi41IC03NCBDIDIuMyAtNzYgMS4xIC03OS40IDAgLTgzLjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04MyBDIC0xIC03OS43IC0yIC03Ni44IC0yLjMgLTc1IEwgLTEuNCAtNzQuMiBMIDAgLTc1LjcgTCAxLjQgLTc0LjIgTCAyLjMgLTc1IEMgMiAtNzYuOCAxIC03OS43IDAgLTgzIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04Ny4zIEwtMS4yIC04Mi4xIEwxLjIgLTgyLjEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5NzkuOSA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMS4xIEw1IC0xMS4xIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMi4xIEMgLTguOSAtNiAtMTcuNyAtMS4zIC0xOS43IDEuMyBMIC0xMC4zIDQuNSBMIDAgNS42IEwgMTAuMyA0LjUgTCAxOS43IDEuMyBDIDE3LjcgLTEuMyA4LjkgLTYgMCAtMTIuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTEwLjYgQyAtNy45IC02LjQgLTE1LjQgLTIuNCAtMTcuNyAwIEwgLTEwLjggMS4xIEwgMCAxIEwgMTAuOCAxLjEgTCAxNy43IDAgQyAxNS40IC0yLjQgNy45IC02LjQgMCAtMTAuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjcuNCBDIC03LjcgLTIxLjQgLTE1LjQgLTE2LjcgLTE3LjEgLTE0IEwgLTguOSAtMTAuOCBMIDAgLTExIEwgOC45IC0xMC44IEwgMTcuMSAtMTQgQyAxNS40IC0xNi43IDcuNyAtMjEuNCAwIC0yNy40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjYuMSBDIC02LjggLTIxLjggLTEzLjMgLTE3LjggLTE1LjQgLTE1LjQgTCAtOS40IC0xNC4zIEwgMCAtMTUuMyBMIDkuNCAtMTQuMyBMIDE1LjQgLTE1LjQgQyAxMy4zIC0xNy44IDYuOCAtMjEuOCAwIC0yNi4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00Mi44IEMgLTUuOSAtMzYuOSAtMTEuOCAtMzIuMyAtMTMuMSAtMjkuNiBMIC02LjggLTI2LjQgTCAwIC0yNy42IEwgNi44IC0yNi40IEwgMTMuMSAtMjkuNiBDIDExLjggLTMyLjMgNS45IC0zNi45IDAgLTQyLjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00MS42IEMgLTUuMyAtMzcuMyAtMTAuMiAtMzMuMyAtMTEuOCAtMzAuOSBMIC03LjIgLTI5LjkgTCAwIC0zMS42IEwgNy4yIC0yOS45IEwgMTEuOCAtMzAuOSBDIDEwLjIgLTMzLjMgNS4zIC0zNy4zIDAgLTQxLjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU4LjIgQyAtNC40IC01NC4zIC04LjggLTUxLjMgLTkuOCAtNDkuNiBMIC01LjEgLTQ3LjUgTCAwIC00NC4yIEwgNS4xIC00Ny41IEwgOS44IC00OS42IEMgOC44IC01MS4zIDQuNCAtNTQuMyAwIC01OC4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTcuMSBDIC0zLjkgLTU0LjYgLTcuNiAtNTIgLTguOCAtNTAuNCBMIC01LjQgLTQ5LjcgTCAwIC00Ny45IEwgNS40IC00OS43IEwgOC44IC01MC40IEMgNy42IC01MiAzLjkgLTU0LjYgMCAtNTcuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzMuNiBDIC0yLjkgLTY4LjYgLTUuNyAtNjQuOCAtNi40IC02Mi41IEwgLTMuMyAtNTkuOSBMIDAgLTYwLjggTCAzLjMgLTU5LjkgTCA2LjQgLTYyLjUgQyA1LjcgLTY0LjggMi45IC02OC42IDAgLTczLjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03Mi42IEMgLTIuNSAtNjkgLTUgLTY1LjYgLTUuNyAtNjMuNiBMIC0zLjUgLTYyLjggTCAwIC02NC4xIEwgMy41IC02Mi44IEwgNS43IC02My42IEMgNSAtNjUuNiAyLjUgLTY5IDAgLTcyLjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTg5IEMgLTAuOSAtODQuOSAtMS44IC04MS43IC0yIC03OS45IEwgLTEgLTc3LjcgTCAwIC03Ny40IEwgMSAtNzcuNyBMIDIgLTc5LjkgQyAxLjggLTgxLjcgMC45IC04NC45IDAgLTg5IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtODguMSBDIC0wLjggLTg1LjIgLTEuNiAtODIuNSAtMS44IC04MC44IEwgLTEuMSAtODAuMSBMIDAgLTgwLjQgTCAxLjEgLTgwLjEgTCAxLjggLTgwLjggQyAxLjYgLTgyLjUgMC44IC04NS4yIDAgLTg4LjEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTkyLjcgTC0xLjMgLTg3LjEgTDEuMyAtODcuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PC9nPjxwYXRoIGQ9Ik0wIDcwMCBDIDI1MCA2NzYsIDQ4MCA3MTIsIDczMCA2OTIgQyA5OTAgNjcwLCAxMjEwIDcwNiwgMTQ1MCA2ODYgQyAxNjcwIDY2OCwgMTgzMCA3MDAsIDE5MjAgNjkwIEwxOTIwIDEwODAgTDAgMTA4MCBaIiBmaWxsPSJ1cmwoI2ZpZWxkKSIvPjxnIGZpbHRlcj0idXJsKCNkb2Y0KSI+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTYgNzEyKSI+PGVsbGlwc2UgY3g9IjAiIGN5PSItaCAqIDAuMiIgcng9IjIwNCIgcnk9Ijk3LjIiIGZpbGw9InVybCgjd2FybUdsb3cpIiBvcGFjaXR5PSIwLjU1Ii8+PHJlY3QgeD0iLTY4IiB5PSItMTA4IiB3aWR0aD0iMTM2IiBoZWlnaHQ9IjExOCIgZmlsbD0iIzBkMTYyNiIvPjxyZWN0IHg9Ii02OCIgeT0iLTEwOCIgd2lkdGg9IjEzNiIgaGVpZ2h0PSIxMTgiIGZpbGw9InVybCgjd2FsbFNoYWRlKSIvPjxwYXRoIGQ9Ik0tODMgLTEwOCBMMCAtMTc1IEw4MyAtMTA4IFoiIGZpbGw9IiMwODBmMWEiLz48cGF0aCBkPSJNLTg1LjcgLTEwNCBMMCAtMTc1IEw4NS43IC0xMDQgTDc3LjUgLTk2IEwwIC0xNTUgTC03Ny41IC05NiBaIiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjg4Ii8+PHBhdGggZD0iTS05MS4xIC0xMDUgUSAtNzQuOCAtODYgLTUwLjMgLTEwMSBRIC0yMC40IC04MyA0LjEgLTEwMCBRIDMxLjMgLTgzIDU1LjggLTEwMiBRIDc2LjIgLTg4IDkxLjEgLTEwNSBMIDgxLjYgLTkxIFEgNjggLTc1IDQ2LjIgLTkwIFEgMjEuOCAtNzMgMCAtODkgUSAtMjEuOCAtNzMgLTQ2LjIgLTkwIFEgLTY4IC03NSAtODEuNiAtOTEgWiIgZmlsbD0iI2YzZjlmZiIgb3BhY2l0eT0iMC42MiIvPjxyZWN0IHg9IjMyLjgiIHk9Ii0xNzEuNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjQwLjIiIGZpbGw9IiMwNzBkMTYiLz48cmVjdCB4PSIzMC44IiB5PSItMTc1IiB3aWR0aD0iMjAiIGhlaWdodD0iNiIgZmlsbD0iI2U5ZjJmZCIgb3BhY2l0eT0iMC43Ii8+PGcgZmlsdGVyPSJ1cmwoI2RvZjE4KSIgb3BhY2l0eT0iMC4xOCIgZmlsbD0iI2QzZGZlZSI+CiAgICAgIDxlbGxpcHNlIGN4PSI0Ni44IiBjeT0iLTIwOSIgcng9IjE0IiByeT0iMTAiLz4KICAgICAgPGVsbGlwc2UgY3g9IjYwLjgiIGN5PSItMjM5IiByeD0iMjAiIHJ5PSIxMyIvPgogICAgICA8ZWxsaXBzZSBjeD0iNTIuOCIgY3k9Ii0yNzUiIHJ4PSIyNyIgcnk9IjE3Ii8+PC9nPjxyZWN0IHg9Ii02NS41IiB5PSItOTIuNSIgd2lkdGg9IjQwLjMiIGhlaWdodD0iNDkiIGZpbGw9InVybCgjd2luR2xvdykiIG9wYWNpdHk9IjAuOTUiLz48cmVjdCB4PSItNTYuNSIgeT0iLTgzLjUiIHdpZHRoPSIyMi4zIiBoZWlnaHQ9IjMxIiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTS01Ni41IC02OEgtMzQuMk0tNDUuMyAtODMuNVYtNTIuNSIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iMjUuMiIgeT0iLTkyLjUiIHdpZHRoPSI0MC4zIiBoZWlnaHQ9IjQ5IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iMzQuMiIgeT0iLTgzLjUiIHdpZHRoPSIyMi4zIiBoZWlnaHQ9IjMxIiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTTM0LjIgLTY4SDU2LjVNNDUuMyAtODMuNVYtNTIuNSIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iLTgiIHk9Ii0zOC45IiB3aWR0aD0iMTYiIGhlaWdodD0iNDIuOSIgcng9IjEiIGZpbGw9IiMxYTExMDkiLz48cmVjdCB4PSItOCIgeT0iLTM4LjkiIHdpZHRoPSIxNiIgaGVpZ2h0PSI0Mi45IiByeD0iMSIgZmlsbD0idXJsKCNkb29yR2xvdykiIG9wYWNpdHk9IjAuNjgiLz48cGF0aCBkPSJNLTMwIDMuMiBMMzAgMy4yIEw3NCAxNy4zIEwtNzQgMTcuMyBaIiBmaWxsPSIjZmZiYjZkIiBvcGFjaXR5PSIwLjEyIiBmaWx0ZXI9InVybCgjZG9mMTApIi8+PC9nPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIyNCA3MjIpIj48ZWxsaXBzZSBjeD0iMCIgY3k9Ii1oICogMC4yIiByeD0iMTUzIiByeT0iNzMuOCIgZmlsbD0idXJsKCN3YXJtR2xvdykiIG9wYWNpdHk9IjAuNTUiLz48cmVjdCB4PSItNTEiIHk9Ii04MiIgd2lkdGg9IjEwMiIgaGVpZ2h0PSI5MiIgZmlsbD0iIzBkMTYyNiIvPjxyZWN0IHg9Ii01MSIgeT0iLTgyIiB3aWR0aD0iMTAyIiBoZWlnaHQ9IjkyIiBmaWxsPSJ1cmwoI3dhbGxTaGFkZSkiLz48cGF0aCBkPSJNLTYyLjIgLTgyIEwwIC0xMzEuMiBMNjIuMiAtODIgWiIgZmlsbD0iIzA4MGYxYSIvPjxwYXRoIGQ9Ik0tNjQuMyAtNzggTDAgLTEzMS4yIEw2NC4zIC03OCBMNTguMSAtNzAgTDAgLTExMS4yIEwtNTguMSAtNzAgWiIgZmlsbD0iI2U5ZjJmZCIgb3BhY2l0eT0iMC44OCIvPjxwYXRoIGQ9Ik0tNjguMyAtNzkgUSAtNTYuMSAtNjAgLTM3LjcgLTc1IFEgLTE1LjMgLTU3IDMuMSAtNzQgUSAyMy41IC01NyA0MS44IC03NiBRIDU3LjEgLTYyIDY4LjMgLTc5IEwgNjEuMiAtNjUgUSA1MSAtNDkgMzQuNyAtNjQgUSAxNi4zIC00NyAwIC02MyBRIC0xNi4zIC00NyAtMzQuNyAtNjQgUSAtNTEgLTQ5IC02MS4yIC02NSBaIiBmaWxsPSIjZjNmOWZmIiBvcGFjaXR5PSIwLjYyIi8+PHJlY3QgeD0iMjIuNiIgeT0iLTEyOC43IiB3aWR0aD0iMTYiIGhlaWdodD0iMjkuNSIgZmlsbD0iIzA3MGQxNiIvPjxyZWN0IHg9IjIwLjYiIHk9Ii0xMzEuMiIgd2lkdGg9IjIwIiBoZWlnaHQ9IjYiIGZpbGw9IiNlOWYyZmQiIG9wYWNpdHk9IjAuNyIvPjxnIGZpbHRlcj0idXJsKCNkb2YxOCkiIG9wYWNpdHk9IjAuMTgiIGZpbGw9IiNkM2RmZWUiPgogICAgICA8ZWxsaXBzZSBjeD0iMzYuNiIgY3k9Ii0xNjUuMiIgcng9IjE0IiByeT0iMTAiLz4KICAgICAgPGVsbGlwc2UgY3g9IjUwLjYiIGN5PSItMTk1LjIiIHJ4PSIyMCIgcnk9IjEzIi8+CiAgICAgIDxlbGxpcHNlIGN4PSI0Mi42IiBjeT0iLTIzMS4yIiByeD0iMjciIHJ5PSIxNyIvPjwvZz48cmVjdCB4PSItNDQuNSIgeT0iLTc0LjYiIHdpZHRoPSIzOC4xIiBoZWlnaHQ9IjQ1LjkiIGZpbGw9InVybCgjd2luR2xvdykiIG9wYWNpdHk9IjAuOTUiLz48cmVjdCB4PSItMzUuNSIgeT0iLTY1LjYiIHdpZHRoPSIyMC4xIiBoZWlnaHQ9IjI3LjkiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNLTM1LjUgLTUxLjdILTE1LjVNLTI1LjUgLTY1LjZWLTM3LjciIHN0cm9rZT0iIzNiMjYxMSIgc3Ryb2tlLXdpZHRoPSIxLjIiIG9wYWNpdHk9IjAuNSIvPjxyZWN0IHg9IjYuNSIgeT0iLTc0LjYiIHdpZHRoPSIzOC4xIiBoZWlnaHQ9IjQ1LjkiIGZpbGw9InVybCgjd2luR2xvdykiIG9wYWNpdHk9IjAuOTUiLz48cmVjdCB4PSIxNS41IiB5PSItNjUuNiIgd2lkdGg9IjIwLjEiIGhlaWdodD0iMjcuOSIgcng9IjEuNCIgZmlsbD0iI2ZmYzI3YSIvPjxwYXRoIGQ9Ik0xNS41IC01MS43SDM1LjVNMjUuNSAtNjUuNlYtMzcuNyIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iLTgiIHk9Ii0yOS41IiB3aWR0aD0iMTYiIGhlaWdodD0iMzMuNSIgcng9IjEiIGZpbGw9IiMxYTExMDkiLz48cmVjdCB4PSItOCIgeT0iLTI5LjUiIHdpZHRoPSIxNiIgaGVpZ2h0PSIzMy41IiByeD0iMSIgZmlsbD0idXJsKCNkb29yR2xvdykiIG9wYWNpdHk9IjAuNjgiLz48cGF0aCBkPSJNLTMwIDIuNSBMMzAgMi41IEw3NCAxMy4xIEwtNzQgMTMuMSBaIiBmaWxsPSIjZmZiYjZkIiBvcGFjaXR5PSIwLjEyIiBmaWx0ZXI9InVybCgjZG9mMTApIi8+PC9nPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMyMCA3MzIpIj48ZWxsaXBzZSBjeD0iMCIgY3k9Ii1oICogMC4yIiByeD0iMTIwIiByeT0iNTcuNiIgZmlsbD0idXJsKCN3YXJtR2xvdykiIG9wYWNpdHk9IjAuNTUiLz48cmVjdCB4PSItNDAiIHk9Ii02NCIgd2lkdGg9IjgwIiBoZWlnaHQ9Ijc0IiBmaWxsPSIjMGQxNjI2Ii8+PHJlY3QgeD0iLTQwIiB5PSItNjQiIHdpZHRoPSI4MCIgaGVpZ2h0PSI3NCIgZmlsbD0idXJsKCN3YWxsU2hhZGUpIi8+PHBhdGggZD0iTS00OC44IC02NCBMMCAtMTA1IEw0OC44IC02NCBaIiBmaWxsPSIjMDgwZjFhIi8+PHBhdGggZD0iTS01MC40IC02MCBMMCAtMTA1IEw1MC40IC02MCBMNDUuNiAtNTIgTDAgLTg1IEwtNDUuNiAtNTIgWiIgZmlsbD0iI2U5ZjJmZCIgb3BhY2l0eT0iMC44OCIvPjxwYXRoIGQ9Ik0tNTMuNiAtNjEgUSAtNDQgLTQyIC0yOS42IC01NyBRIC0xMiAtMzkgMi40IC01NiBRIDE4LjQgLTM5IDMyLjggLTU4IFEgNDQuOCAtNDQgNTMuNiAtNjEgTCA0OCAtNDcgUSA0MCAtMzEgMjcuMiAtNDYgUSAxMi44IC0yOSAwIC00NSBRIC0xMi44IC0yOSAtMjcuMiAtNDYgUSAtNDAgLTMxIC00OCAtNDcgWiIgZmlsbD0iI2YzZjlmZiIgb3BhY2l0eT0iMC42MiIvPjxyZWN0IHg9IjE2IiB5PSItMTAyLjkiIHdpZHRoPSIxNiIgaGVpZ2h0PSIyNC42IiBmaWxsPSIjMDcwZDE2Ii8+PHJlY3QgeD0iMTQiIHk9Ii0xMDUiIHdpZHRoPSIyMCIgaGVpZ2h0PSI2IiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjciLz48ZyBmaWx0ZXI9InVybCgjZG9mMTgpIiBvcGFjaXR5PSIwLjE4IiBmaWxsPSIjZDNkZmVlIj4KICAgICAgPGVsbGlwc2UgY3g9IjMwIiBjeT0iLTEzOSIgcng9IjE0IiByeT0iMTAiLz4KICAgICAgPGVsbGlwc2UgY3g9IjQ0IiBjeT0iLTE2OSIgcng9IjIwIiByeT0iMTMiLz4KICAgICAgPGVsbGlwc2UgY3g9IjM2IiBjeT0iLTIwNSIgcng9IjI3IiByeT0iMTciLz48L2c+PHJlY3QgeD0iLTM2LjgiIHk9Ii02MC4yIiB3aWR0aD0iMzMuNyIgaGVpZ2h0PSIzOS44IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iLTI3LjgiIHk9Ii01MS4yIiB3aWR0aD0iMTUuNyIgaGVpZ2h0PSIyMS44IiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTS0yNy44IC00MC4zSC0xMi4yTS0yMCAtNTEuMlYtMjkuNCIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iMy4yIiB5PSItNjAuMiIgd2lkdGg9IjMzLjciIGhlaWdodD0iMzkuOCIgZmlsbD0idXJsKCN3aW5HbG93KSIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHg9IjEyLjIiIHk9Ii01MS4yIiB3aWR0aD0iMTUuNyIgaGVpZ2h0PSIyMS44IiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTTEyLjIgLTQwLjNIMjcuOE0yMCAtNTEuMlYtMjkuNCIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iLTgiIHk9Ii0yMyIgd2lkdGg9IjE2IiBoZWlnaHQ9IjI3IiByeD0iMSIgZmlsbD0iIzFhMTEwOSIvPjxyZWN0IHg9Ii04IiB5PSItMjMiIHdpZHRoPSIxNiIgaGVpZ2h0PSIyNyIgcng9IjEiIGZpbGw9InVybCgjZG9vckdsb3cpIiBvcGFjaXR5PSIwLjY4Ii8+PHBhdGggZD0iTS0zMCAxLjkgTDMwIDEuOSBMNzQgMTAuMiBMLTc0IDEwLjIgWiIgZmlsbD0iI2ZmYmI2ZCIgb3BhY2l0eT0iMC4xMiIgZmlsdGVyPSJ1cmwoI2RvZjEwKSIvPjwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNCA3NDYpIj48ZWxsaXBzZSBjeD0iMCIgY3k9Ii1oICogMC4yIiByeD0iMTMyIiByeT0iNTkuNCIgZmlsbD0idXJsKCN3YXJtR2xvdykiIG9wYWNpdHk9IjAuNTUiLz48cmVjdCB4PSItNDQiIHk9Ii02NiIgd2lkdGg9Ijg4IiBoZWlnaHQ9Ijc2IiBmaWxsPSIjMGQxNjI2Ii8+PHJlY3QgeD0iLTQ0IiB5PSItNjYiIHdpZHRoPSI4OCIgaGVpZ2h0PSI3NiIgZmlsbD0idXJsKCN3YWxsU2hhZGUpIi8+PHBhdGggZD0iTS01My43IC02NiBMMCAtMTA1LjYgTDUzLjcgLTY2IFoiIGZpbGw9IiMwODBmMWEiLz48cGF0aCBkPSJNLTU1LjQgLTYyIEwwIC0xMDUuNiBMNTUuNCAtNjIgTDUwLjIgLTU0IEwwIC04NS42IEwtNTAuMiAtNTQgWiIgZmlsbD0iI2U5ZjJmZCIgb3BhY2l0eT0iMC44OCIvPjxwYXRoIGQ9Ik0tNTkgLTYzIFEgLTQ4LjQgLTQ0IC0zMi42IC01OSBRIC0xMy4yIC00MSAyLjYgLTU4IFEgMjAuMiAtNDEgMzYuMSAtNjAgUSA0OS4zIC00NiA1OSAtNjMgTCA1Mi44IC00OSBRIDQ0IC0zMyAyOS45IC00OCBRIDE0LjEgLTMxIDAgLTQ3IFEgLTE0LjEgLTMxIC0yOS45IC00OCBRIC00NCAtMzMgLTUyLjggLTQ5IFoiIGZpbGw9IiNmM2Y5ZmYiIG9wYWNpdHk9IjAuNjIiLz48cmVjdCB4PSIxOC40IiB5PSItMTAzLjYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIyMy44IiBmaWxsPSIjMDcwZDE2Ii8+PHJlY3QgeD0iMTYuNCIgeT0iLTEwNS42IiB3aWR0aD0iMjAiIGhlaWdodD0iNiIgZmlsbD0iI2U5ZjJmZCIgb3BhY2l0eT0iMC43Ii8+PHJlY3QgeD0iLTM5LjEiIHk9Ii02MS44IiB3aWR0aD0iMzQuMiIgaGVpZ2h0PSI0MC40IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iLTMwLjEiIHk9Ii01Mi44IiB3aWR0aD0iMTYuMiIgaGVpZ2h0PSIyMi40IiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTS0zMC4xIC00MS42SC0xMy45TS0yMiAtNTIuOFYtMzAuNCIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iNC45IiB5PSItNjEuOCIgd2lkdGg9IjM0LjIiIGhlaWdodD0iNDAuNCIgZmlsbD0idXJsKCN3aW5HbG93KSIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHg9IjEzLjkiIHk9Ii01Mi44IiB3aWR0aD0iMTYuMiIgaGVpZ2h0PSIyMi40IiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTTEzLjkgLTQxLjZIMzAuMU0yMiAtNTIuOFYtMzAuNCIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iLTgiIHk9Ii0yMy44IiB3aWR0aD0iMTYiIGhlaWdodD0iMjcuOCIgcng9IjEiIGZpbGw9IiMxYTExMDkiLz48cmVjdCB4PSItOCIgeT0iLTIzLjgiIHdpZHRoPSIxNiIgaGVpZ2h0PSIyNy44IiByeD0iMSIgZmlsbD0idXJsKCNkb29yR2xvdykiIG9wYWNpdHk9IjAuNjgiLz48cGF0aCBkPSJNLTMwIDIgTDMwIDIgTDc0IDEwLjYgTC03NCAxMC42IFoiIGZpbGw9IiNmZmJiNmQiIG9wYWNpdHk9IjAuMTIiIGZpbHRlcj0idXJsKCNkb2YxMCkiLz48L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzk0IDc1MCkiPjxlbGxpcHNlIGN4PSIwIiBjeT0iLWggKiAwLjIiIHJ4PSI4NCIgcnk9IjQxLjQiIGZpbGw9InVybCgjd2FybUdsb3cpIiBvcGFjaXR5PSIwLjU1Ii8+PHJlY3QgeD0iLTI4IiB5PSItNDYiIHdpZHRoPSI1NiIgaGVpZ2h0PSI1NiIgZmlsbD0iIzBkMTYyNiIvPjxyZWN0IHg9Ii0yOCIgeT0iLTQ2IiB3aWR0aD0iNTYiIGhlaWdodD0iNTYiIGZpbGw9InVybCgjd2FsbFNoYWRlKSIvPjxwYXRoIGQ9Ik0tMzQuMiAtNDYgTDAgLTc2LjQgTDM0LjIgLTQ2IFoiIGZpbGw9IiMwODBmMWEiLz48cGF0aCBkPSJNLTM1LjMgLTQyIEwwIC03Ni40IEwzNS4zIC00MiBMMzEuOSAtMzQgTDAgLTU2LjQgTC0zMS45IC0zNCBaIiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjg4Ii8+PHBhdGggZD0iTS0zNy41IC00MyBRIC0zMC44IC0yNCAtMjAuNyAtMzkgUSAtOC40IC0yMSAxLjcgLTM4IFEgMTIuOSAtMjEgMjMgLTQwIFEgMzEuNCAtMjYgMzcuNSAtNDMgTCAzMy42IC0yOSBRIDI4IC0xMyAxOSAtMjggUSA5IC0xMSAwIC0yNyBRIC05IC0xMSAtMTkgLTI4IFEgLTI4IC0xMyAtMzMuNiAtMjkgWiIgZmlsbD0iI2YzZjlmZiIgb3BhY2l0eT0iMC42MiIvPjxyZWN0IHg9IjguOCIgeT0iLTc0LjgiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxOC4yIiBmaWxsPSIjMDcwZDE2Ii8+PHJlY3QgeD0iNi44IiB5PSItNzYuNCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjYiIGZpbGw9IiNlOWYyZmQiIG9wYWNpdHk9IjAuNyIvPjxyZWN0IHg9Ii0yOC42IiB5PSItNDUuOCIgd2lkdGg9IjI5LjMiIGhlaWdodD0iMzMuNiIgZmlsbD0idXJsKCN3aW5HbG93KSIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHg9Ii0xOS42IiB5PSItMzYuOCIgd2lkdGg9IjExLjMiIGhlaWdodD0iMTUuNiIgcng9IjEuNCIgZmlsbD0iI2ZmYzI3YSIvPjxwYXRoIGQ9Ik0tMTkuNiAtMjlILTguNE0tMTQgLTM2LjhWLTIxLjIiIHN0cm9rZT0iIzNiMjYxMSIgc3Ryb2tlLXdpZHRoPSIxLjIiIG9wYWNpdHk9IjAuNSIvPjxyZWN0IHg9Ii0wLjYiIHk9Ii00NS44IiB3aWR0aD0iMjkuMyIgaGVpZ2h0PSIzMy42IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iOC40IiB5PSItMzYuOCIgd2lkdGg9IjExLjMiIGhlaWdodD0iMTUuNiIgcng9IjEuNCIgZmlsbD0iI2ZmYzI3YSIvPjxwYXRoIGQ9Ik04LjQgLTI5SDE5LjZNMTQgLTM2LjhWLTIxLjIiIHN0cm9rZT0iIzNiMjYxMSIgc3Ryb2tlLXdpZHRoPSIxLjIiIG9wYWNpdHk9IjAuNSIvPjxyZWN0IHg9Ii04IiB5PSItMTYuNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjIwLjYiIHJ4PSIxIiBmaWxsPSIjMWExMTA5Ii8+PHJlY3QgeD0iLTgiIHk9Ii0xNi42IiB3aWR0aD0iMTYiIGhlaWdodD0iMjAuNiIgcng9IjEiIGZpbGw9InVybCgjZG9vckdsb3cpIiBvcGFjaXR5PSIwLjY4Ii8+PHBhdGggZD0iTS0zMCAxLjQgTDMwIDEuNCBMNzQgNy40IEwtNzQgNy40IFoiIGZpbGw9IiNmZmJiNmQiIG9wYWNpdHk9IjAuMTIiIGZpbHRlcj0idXJsKCNkb2YxMCkiLz48L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTgwOCA3MDYpIj48ZWxsaXBzZSBjeD0iMCIgY3k9Ii1oICogMC4yIiByeD0iMjE2IiByeT0iMTA0LjQiIGZpbGw9InVybCgjd2FybUdsb3cpIiBvcGFjaXR5PSIwLjU1Ii8+PHJlY3QgeD0iLTcyIiB5PSItMTE2IiB3aWR0aD0iMTQ0IiBoZWlnaHQ9IjEyNiIgZmlsbD0iIzBkMTYyNiIvPjxyZWN0IHg9Ii03MiIgeT0iLTExNiIgd2lkdGg9IjE0NCIgaGVpZ2h0PSIxMjYiIGZpbGw9InVybCgjd2FsbFNoYWRlKSIvPjxwYXRoIGQ9Ik0tODcuOCAtMTE2IEwwIC0xODUuNiBMODcuOCAtMTE2IFoiIGZpbGw9IiMwODBmMWEiLz48cGF0aCBkPSJNLTkwLjcgLTExMiBMMCAtMTg1LjYgTDkwLjcgLTExMiBMODIuMSAtMTA0IEwwIC0xNjUuNiBMLTgyLjEgLTEwNCBaIiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjg4Ii8+PHBhdGggZD0iTS05Ni41IC0xMTMgUSAtNzkuMiAtOTQgLTUzLjMgLTEwOSBRIC0yMS42IC05MSA0LjMgLTEwOCBRIDMzLjEgLTkxIDU5IC0xMTAgUSA4MC42IC05NiA5Ni41IC0xMTMgTCA4Ni40IC05OSBRIDcyIC04MyA0OSAtOTggUSAyMyAtODEgMCAtOTcgUSAtMjMgLTgxIC00OSAtOTggUSAtNzIgLTgzIC04Ni40IC05OSBaIiBmaWxsPSIjZjNmOWZmIiBvcGFjaXR5PSIwLjYyIi8+PHJlY3QgeD0iMzUuMiIgeT0iLTE4Mi4xIiB3aWR0aD0iMTYiIGhlaWdodD0iNDEuOCIgZmlsbD0iIzA3MGQxNiIvPjxyZWN0IHg9IjMzLjIiIHk9Ii0xODUuNiIgd2lkdGg9IjIwIiBoZWlnaHQ9IjYiIGZpbGw9IiNlOWYyZmQiIG9wYWNpdHk9IjAuNyIvPjxnIGZpbHRlcj0idXJsKCNkb2YxOCkiIG9wYWNpdHk9IjAuMTgiIGZpbGw9IiNkM2RmZWUiPgogICAgICA8ZWxsaXBzZSBjeD0iNDkuMiIgY3k9Ii0yMTkuNiIgcng9IjE0IiByeT0iMTAiLz4KICAgICAgPGVsbGlwc2UgY3g9IjYzLjIiIGN5PSItMjQ5LjYiIHJ4PSIyMCIgcnk9IjEzIi8+CiAgICAgIDxlbGxpcHNlIGN4PSI1NS4yIiBjeT0iLTI4NS42IiByeD0iMjciIHJ5PSIxNyIvPjwvZz48cmVjdCB4PSItNjguMiIgeT0iLTk3LjYiIHdpZHRoPSI0MC4zIiBoZWlnaHQ9IjQ5IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iLTU5LjIiIHk9Ii04OC42IiB3aWR0aD0iMjIuMyIgaGVpZ2h0PSIzMSIgcng9IjEuNCIgZmlsbD0iI2ZmYzI3YSIvPjxwYXRoIGQ9Ik0tNTkuMiAtNzMuMUgtMzYuOE0tNDggLTg4LjZWLTU3LjYiIHN0cm9rZT0iIzNiMjYxMSIgc3Ryb2tlLXdpZHRoPSIxLjIiIG9wYWNpdHk9IjAuNSIvPjxyZWN0IHg9IjI3LjgiIHk9Ii05Ny42IiB3aWR0aD0iNDAuMyIgaGVpZ2h0PSI0OSIgZmlsbD0idXJsKCN3aW5HbG93KSIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHg9IjM2LjgiIHk9Ii04OC42IiB3aWR0aD0iMjIuMyIgaGVpZ2h0PSIzMSIgcng9IjEuNCIgZmlsbD0iI2ZmYzI3YSIvPjxwYXRoIGQ9Ik0zNi44IC03My4xSDU5LjJNNDggLTg4LjZWLTU3LjYiIHN0cm9rZT0iIzNiMjYxMSIgc3Ryb2tlLXdpZHRoPSIxLjIiIG9wYWNpdHk9IjAuNSIvPjxyZWN0IHg9Ii04IiB5PSItNDEuOCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjQ1LjgiIHJ4PSIxIiBmaWxsPSIjMWExMTA5Ii8+PHJlY3QgeD0iLTgiIHk9Ii00MS44IiB3aWR0aD0iMTYiIGhlaWdodD0iNDUuOCIgcng9IjEiIGZpbGw9InVybCgjZG9vckdsb3cpIiBvcGFjaXR5PSIwLjY4Ii8+PHBhdGggZD0iTS0zMCAzLjUgTDMwIDMuNSBMNzQgMTguNiBMLTc0IDE4LjYgWiIgZmlsbD0iI2ZmYmI2ZCIgb3BhY2l0eT0iMC4xMiIgZmlsdGVyPSJ1cmwoI2RvZjEwKSIvPjwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNjkwIDcyNCkiPjxlbGxpcHNlIGN4PSIwIiBjeT0iLWggKiAwLjIiIHJ4PSIxNDciIHJ5PSI3MC4yIiBmaWxsPSJ1cmwoI3dhcm1HbG93KSIgb3BhY2l0eT0iMC41NSIvPjxyZWN0IHg9Ii00OSIgeT0iLTc4IiB3aWR0aD0iOTgiIGhlaWdodD0iODgiIGZpbGw9IiMwZDE2MjYiLz48cmVjdCB4PSItNDkiIHk9Ii03OCIgd2lkdGg9Ijk4IiBoZWlnaHQ9Ijg4IiBmaWxsPSJ1cmwoI3dhbGxTaGFkZSkiLz48cGF0aCBkPSJNLTU5LjggLTc4IEwwIC0xMjYuNCBMNTkuOCAtNzggWiIgZmlsbD0iIzA4MGYxYSIvPjxwYXRoIGQ9Ik0tNjEuNyAtNzQgTDAgLTEyNi40IEw2MS43IC03NCBMNTUuOSAtNjYgTDAgLTEwNi40IEwtNTUuOSAtNjYgWiIgZmlsbD0iI2U5ZjJmZCIgb3BhY2l0eT0iMC44OCIvPjxwYXRoIGQ9Ik0tNjUuNyAtNzUgUSAtNTMuOSAtNTYgLTM2LjMgLTcxIFEgLTE0LjcgLTUzIDIuOSAtNzAgUSAyMi41IC01MyA0MC4yIC03MiBRIDU0LjkgLTU4IDY1LjcgLTc1IEwgNTguOCAtNjEgUSA0OSAtNDUgMzMuMyAtNjAgUSAxNS43IC00MyAwIC01OSBRIC0xNS43IC00MyAtMzMuMyAtNjAgUSAtNDkgLTQ1IC01OC44IC02MSBaIiBmaWxsPSIjZjNmOWZmIiBvcGFjaXR5PSIwLjYyIi8+PHJlY3QgeD0iMjEuNCIgeT0iLTEyMy45IiB3aWR0aD0iMTYiIGhlaWdodD0iMjkiIGZpbGw9IiMwNzBkMTYiLz48cmVjdCB4PSIxOS40IiB5PSItMTI2LjQiIHdpZHRoPSIyMCIgaGVpZ2h0PSI2IiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjciLz48ZyBmaWx0ZXI9InVybCgjZG9mMTgpIiBvcGFjaXR5PSIwLjE4IiBmaWxsPSIjZDNkZmVlIj4KICAgICAgPGVsbGlwc2UgY3g9IjM1LjQiIGN5PSItMTYwLjQiIHJ4PSIxNCIgcnk9IjEwIi8+CiAgICAgIDxlbGxpcHNlIGN4PSI0OS40IiBjeT0iLTE5MC40IiByeD0iMjAiIHJ5PSIxMyIvPgogICAgICA8ZWxsaXBzZSBjeD0iNDEuNCIgY3k9Ii0yMjYuNCIgcng9IjI3IiByeT0iMTciLz48L2c+PHJlY3QgeD0iLTQzIiB5PSItNzEuNCIgd2lkdGg9IjM3LjEiIGhlaWdodD0iNDQuNSIgZmlsbD0idXJsKCN3aW5HbG93KSIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHg9Ii0zNCIgeT0iLTYyLjQiIHdpZHRoPSIxOS4xIiBoZWlnaHQ9IjI2LjUiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNLTM0IC00OS4xSC0xNU0tMjQuNSAtNjIuNFYtMzUuOSIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iNiIgeT0iLTcxLjQiIHdpZHRoPSIzNy4xIiBoZWlnaHQ9IjQ0LjUiIGZpbGw9InVybCgjd2luR2xvdykiIG9wYWNpdHk9IjAuOTUiLz48cmVjdCB4PSIxNSIgeT0iLTYyLjQiIHdpZHRoPSIxOS4xIiBoZWlnaHQ9IjI2LjUiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNMTUgLTQ5LjFIMzRNMjQuNSAtNjIuNFYtMzUuOSIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iLTgiIHk9Ii0yOC4xIiB3aWR0aD0iMTYiIGhlaWdodD0iMzIuMSIgcng9IjEiIGZpbGw9IiMxYTExMDkiLz48cmVjdCB4PSItOCIgeT0iLTI4LjEiIHdpZHRoPSIxNiIgaGVpZ2h0PSIzMi4xIiByeD0iMSIgZmlsbD0idXJsKCNkb29yR2xvdykiIG9wYWNpdHk9IjAuNjgiLz48cGF0aCBkPSJNLTMwIDIuMyBMMzAgMi4zIEw3NCAxMi41IEwtNzQgMTIuNSBaIiBmaWxsPSIjZmZiYjZkIiBvcGFjaXR5PSIwLjEyIiBmaWx0ZXI9InVybCgjZG9mMTApIi8+PC9nPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE2MDggNzM2KSI+PGVsbGlwc2UgY3g9IjAiIGN5PSItaCAqIDAuMiIgcng9IjEwMiIgcnk9IjQ4LjYiIGZpbGw9InVybCgjd2FybUdsb3cpIiBvcGFjaXR5PSIwLjU1Ii8+PHJlY3QgeD0iLTM0IiB5PSItNTQiIHdpZHRoPSI2OCIgaGVpZ2h0PSI2NCIgZmlsbD0iIzBkMTYyNiIvPjxyZWN0IHg9Ii0zNCIgeT0iLTU0IiB3aWR0aD0iNjgiIGhlaWdodD0iNjQiIGZpbGw9InVybCgjd2FsbFNoYWRlKSIvPjxwYXRoIGQ9Ik0tNDEuNSAtNTQgTDAgLTg4LjYgTDQxLjUgLTU0IFoiIGZpbGw9IiMwODBmMWEiLz48cGF0aCBkPSJNLTQyLjggLTUwIEwwIC04OC42IEw0Mi44IC01MCBMMzguOCAtNDIgTDAgLTY4LjYgTC0zOC44IC00MiBaIiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjg4Ii8+PHBhdGggZD0iTS00NS42IC01MSBRIC0zNy40IC0zMiAtMjUuMiAtNDcgUSAtMTAuMiAtMjkgMiAtNDYgUSAxNS42IC0yOSAyNy45IC00OCBRIDM4LjEgLTM0IDQ1LjYgLTUxIEwgNDAuOCAtMzcgUSAzNCAtMjEgMjMuMSAtMzYgUSAxMC45IC0xOSAwIC0zNSBRIC0xMC45IC0xOSAtMjMuMSAtMzYgUSAtMzQgLTIxIC00MC44IC0zNyBaIiBmaWxsPSIjZjNmOWZmIiBvcGFjaXR5PSIwLjYyIi8+PHJlY3QgeD0iMTIuNCIgeT0iLTg2LjgiIHdpZHRoPSIxNiIgaGVpZ2h0PSIyMC43IiBmaWxsPSIjMDcwZDE2Ii8+PHJlY3QgeD0iMTAuNCIgeT0iLTg4LjYiIHdpZHRoPSIyMCIgaGVpZ2h0PSI2IiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjciLz48cmVjdCB4PSItMzIuNiIgeT0iLTUyLjIiIHdpZHRoPSIzMS4yIiBoZWlnaHQ9IjM2LjQiIGZpbGw9InVybCgjd2luR2xvdykiIG9wYWNpdHk9IjAuOTUiLz48cmVjdCB4PSItMjMuNiIgeT0iLTQzLjIiIHdpZHRoPSIxMy4yIiBoZWlnaHQ9IjE4LjQiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNLTIzLjYgLTM0SC0xMC40TS0xNyAtNDMuMlYtMjQuOCIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iMS40IiB5PSItNTIuMiIgd2lkdGg9IjMxLjIiIGhlaWdodD0iMzYuNCIgZmlsbD0idXJsKCN3aW5HbG93KSIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHg9IjEwLjQiIHk9Ii00My4yIiB3aWR0aD0iMTMuMiIgaGVpZ2h0PSIxOC40IiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTTEwLjQgLTM0SDIzLjZNMTcgLTQzLjJWLTI0LjgiIHN0cm9rZT0iIzNiMjYxMSIgc3Ryb2tlLXdpZHRoPSIxLjIiIG9wYWNpdHk9IjAuNSIvPjxyZWN0IHg9Ii04IiB5PSItMTkuNCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjIzLjQiIHJ4PSIxIiBmaWxsPSIjMWExMTA5Ii8+PHJlY3QgeD0iLTgiIHk9Ii0xOS40IiB3aWR0aD0iMTYiIGhlaWdodD0iMjMuNCIgcng9IjEiIGZpbGw9InVybCgjZG9vckdsb3cpIiBvcGFjaXR5PSIwLjY4Ii8+PHBhdGggZD0iTS0zMCAxLjYgTDMwIDEuNiBMNzQgOC42IEwtNzQgOC42IFoiIGZpbGw9IiNmZmJiNmQiIG9wYWNpdHk9IjAuMTIiIGZpbHRlcj0idXJsKCNkb2YxMCkiLz48L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTg5MCA3MjgpIj48ZWxsaXBzZSBjeD0iMCIgY3k9Ii1oICogMC4yIiByeD0iMTI2IiByeT0iNTkuNCIgZmlsbD0idXJsKCN3YXJtR2xvdykiIG9wYWNpdHk9IjAuNTUiLz48cmVjdCB4PSItNDIiIHk9Ii02NiIgd2lkdGg9Ijg0IiBoZWlnaHQ9Ijc2IiBmaWxsPSIjMGQxNjI2Ii8+PHJlY3QgeD0iLTQyIiB5PSItNjYiIHdpZHRoPSI4NCIgaGVpZ2h0PSI3NiIgZmlsbD0idXJsKCN3YWxsU2hhZGUpIi8+PHBhdGggZD0iTS01MS4yIC02NiBMMCAtMTA1LjYgTDUxLjIgLTY2IFoiIGZpbGw9IiMwODBmMWEiLz48cGF0aCBkPSJNLTUyLjkgLTYyIEwwIC0xMDUuNiBMNTIuOSAtNjIgTDQ3LjkgLTU0IEwwIC04NS42IEwtNDcuOSAtNTQgWiIgZmlsbD0iI2U5ZjJmZCIgb3BhY2l0eT0iMC44OCIvPjxwYXRoIGQ9Ik0tNTYuMyAtNjMgUSAtNDYuMiAtNDQgLTMxLjEgLTU5IFEgLTEyLjYgLTQxIDIuNSAtNTggUSAxOS4zIC00MSAzNC40IC02MCBRIDQ3IC00NiA1Ni4zIC02MyBMIDUwLjQgLTQ5IFEgNDIgLTMzIDI4LjYgLTQ4IFEgMTMuNCAtMzEgMCAtNDcgUSAtMTMuNCAtMzEgLTI4LjYgLTQ4IFEgLTQyIC0zMyAtNTAuNCAtNDkgWiIgZmlsbD0iI2YzZjlmZiIgb3BhY2l0eT0iMC42MiIvPjxyZWN0IHg9IjE3LjIiIHk9Ii0xMDMuNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjIzLjgiIGZpbGw9IiMwNzBkMTYiLz48cmVjdCB4PSIxNS4yIiB5PSItMTA1LjYiIHdpZHRoPSIyMCIgaGVpZ2h0PSI2IiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjciLz48ZyBmaWx0ZXI9InVybCgjZG9mMTgpIiBvcGFjaXR5PSIwLjE4IiBmaWxsPSIjZDNkZmVlIj4KICAgICAgPGVsbGlwc2UgY3g9IjMxLjIiIGN5PSItMTM5LjYiIHJ4PSIxNCIgcnk9IjEwIi8+CiAgICAgIDxlbGxpcHNlIGN4PSI0NS4yIiBjeT0iLTE2OS42IiByeD0iMjAiIHJ5PSIxMyIvPgogICAgICA8ZWxsaXBzZSBjeD0iMzcuMiIgY3k9Ii0yMDUuNiIgcng9IjI3IiByeT0iMTciLz48L2c+PHJlY3QgeD0iLTM4LjEiIHk9Ii02MS44IiB3aWR0aD0iMzQuMiIgaGVpZ2h0PSI0MC40IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iLTI5LjEiIHk9Ii01Mi44IiB3aWR0aD0iMTYuMiIgaGVpZ2h0PSIyMi40IiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTS0yOS4xIC00MS42SC0xMi45TS0yMSAtNTIuOFYtMzAuNCIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iMy45IiB5PSItNjEuOCIgd2lkdGg9IjM0LjIiIGhlaWdodD0iNDAuNCIgZmlsbD0idXJsKCN3aW5HbG93KSIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHg9IjEyLjkiIHk9Ii01Mi44IiB3aWR0aD0iMTYuMiIgaGVpZ2h0PSIyMi40IiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTTEyLjkgLTQxLjZIMjkuMU0yMSAtNTIuOFYtMzAuNCIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iLTgiIHk9Ii0yMy44IiB3aWR0aD0iMTYiIGhlaWdodD0iMjcuOCIgcng9IjEiIGZpbGw9IiMxYTExMDkiLz48cmVjdCB4PSItOCIgeT0iLTIzLjgiIHdpZHRoPSIxNiIgaGVpZ2h0PSIyNy44IiByeD0iMSIgZmlsbD0idXJsKCNkb29yR2xvdykiIG9wYWNpdHk9IjAuNjgiLz48cGF0aCBkPSJNLTMwIDIgTDMwIDIgTDc0IDEwLjYgTC03NCAxMC42IFoiIGZpbGw9IiNmZmJiNmQiIG9wYWNpdHk9IjAuMTIiIGZpbHRlcj0idXJsKCNkb2YxMCkiLz48L2c+CjwvZz48ZyBmaWx0ZXI9InVybCgjZG9mMjQpIj4KICA8ZWxsaXBzZSBjeD0iMTIwIiBjeT0iNzYwIiByeD0iMjEwIiByeT0iMzQiIGZpbGw9IiNmZmJmNzIiIG9wYWNpdHk9IjAuMTIiLz4KICA8ZWxsaXBzZSBjeD0iMTc4MiIgY3k9Ijc1NiIgcng9IjIzMCIgcnk9IjM2IiBmaWxsPSIjZmZiZjcyIiBvcGFjaXR5PSIwLjEyIi8+CjwvZz48ZyBmaWx0ZXI9InVybCgjZG9mNCkiPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ0MCA3NzYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xNS44IEw1IC0xNS44IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xNy4yIEMgLTExLjkgLTguNCAtMjMuOSAtMS42IC0yNi41IDIuMyBMIC0xMy44IDcgTCAwIDcuOSBMIDEzLjggNyBMIDI2LjUgMi4zIEMgMjMuOSAtMS42IDExLjkgLTguNCAwIC0xNy4yIFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtMTUuMiBDIC0xMC42IC05IC0yMC43IC0zLjEgLTIzLjkgMC40IEwgLTE0LjYgMS45IEwgMCAxLjQgTCAxNC42IDEuOSBMIDIzLjkgMC40IEMgMjAuNyAtMy4xIDEwLjYgLTkgMCAtMTUuMiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMCAtMzIuOCBDIC0xMC45IC0yNi4zIC0yMS44IC0yMS4yIC0yNC4zIC0xOC4zIEwgLTEyLjYgLTE0LjggTCAwIC05IEwgMTIuNiAtMTQuOCBMIDI0LjMgLTE4LjMgQyAyMS44IC0yMS4yIDEwLjkgLTI2LjMgMCAtMzIuOCBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTMwLjkgQyAtOS43IC0yNi43IC0xOC45IC0yMi4zIC0yMS44IC0xOS43IEwgLTEzLjMgLTE4LjYgTCAwIC0xNS4yIEwgMTMuMyAtMTguNiBMIDIxLjggLTE5LjcgQyAxOC45IC0yMi4zIDkuNyAtMjYuNyAwIC0zMC45IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC00OC41IEMgLTEwLjMgLTM5LjkgLTIwLjcgLTMzLjIgLTIzIC0yOS40IEwgLTExLjkgLTI0LjggTCAwIC0yNS44IEwgMTEuOSAtMjQuOCBMIDIzIC0yOS40IEMgMjAuNyAtMzMuMiAxMC4zIC0zOS45IDAgLTQ4LjUgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC00Ni43IEMgLTkuMiAtNDAuNCAtMTcuOSAtMzQuNyAtMjAuNyAtMzEuMyBMIC0xMi42IC0yOS44IEwgMCAtMzEuNyBMIDEyLjYgLTI5LjggTCAyMC43IC0zMS4zIEMgMTcuOSAtMzQuNyA5LjIgLTQwLjQgMCAtNDYuNyBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNjQuMSBDIC03LjkgLTU3LjkgLTE1LjcgLTUzLjEgLTE3LjUgLTUwLjMgTCAtOS4xIC00NyBMIDAgLTQyLjcgTCA5LjEgLTQ3IEwgMTcuNSAtNTAuMyBDIDE1LjcgLTUzLjEgNy45IC01Ny45IDAgLTY0LjEgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC02Mi40IEMgLTcgLTU4LjMgLTEzLjYgLTU0LjIgLTE1LjcgLTUxLjcgTCAtOS42IC01MC42IEwgMCAtNDguMyBMIDkuNiAtNTAuNiBMIDE1LjcgLTUxLjcgQyAxMy42IC01NC4yIDcgLTU4LjMgMCAtNjIuNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNzkuOCBDIC02LjYgLTc0IC0xMy4yIC02OS41IC0xNC42IC02NyBMIC03LjYgLTYzLjkgTCAwIC01OS42IEwgNy42IC02My45IEwgMTQuNiAtNjcgQyAxMy4yIC02OS41IDYuNiAtNzQgMCAtNzkuOCBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTc4LjIgQyAtNS45IC03NC40IC0xMS40IC03MC41IC0xMy4yIC02OC4yIEwgLTguMSAtNjcuMiBMIDAgLTY0LjggTCA4LjEgLTY3LjIgTCAxMy4yIC02OC4yIEMgMTEuNCAtNzAuNSA1LjkgLTc0LjQgMCAtNzguMiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtOTUuNCBDIC01IC04OC41IC0xMCAtODMgLTExLjEgLTc5LjkgTCAtNS44IC03Ni4yIEwgMCAtNzYuNSBMIDUuOCAtNzYuMiBMIDExLjEgLTc5LjkgQyAxMCAtODMgNSAtODguNSAwIC05NS40IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtOTMuOSBDIC00LjQgLTg4LjkgLTguNiAtODQuMyAtMTAgLTgxLjUgTCAtNi4xIC04MC4zIEwgMCAtODEuNCBMIDYuMSAtODAuMyBMIDEwIC04MS41IEMgOC42IC04NC4zIDQuNCAtODguOSAwIC05My45IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0xMTEuMSBDIC0yLjggLTEwNS4zIC01LjYgLTEwMC44IC02LjIgLTk4LjMgTCAtMy4yIC05NS4yIEwgMCAtOTMuMyBMIDMuMiAtOTUuMiBMIDYuMiAtOTguMyBDIDUuNiAtMTAwLjggMi44IC0xMDUuMyAwIC0xMTEuMSBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTEwOS43IEMgLTIuNSAtMTA1LjcgLTQuOSAtMTAxLjkgLTUuNiAtOTkuNiBMIC0zLjQgLTk4LjUgTCAwIC05OCBMIDMuNCAtOTguNSBMIDUuNiAtOTkuNiBDIDQuOSAtMTAxLjkgMi41IC0xMDUuNyAwIC0xMDkuNyBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMTI2LjcgQyAtMS4zIC0xMjIuMyAtMi43IC0xMTguOCAtMyAtMTE2LjggTCAtMS41IC0xMTQuNCBMIDAgLTExMC4yIEwgMS41IC0xMTQuNCBMIDMgLTExNi44IEMgMi43IC0xMTguOCAxLjMgLTEyMi4zIDAgLTEyNi43IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtMTI1LjQgQyAtMS4yIC0xMjIuNiAtMi4zIC0xMTkuNiAtMi43IC0xMTcuOCBMIC0xLjYgLTExNyBMIDAgLTExNC41IEwgMS42IC0xMTcgTCAyLjcgLTExNy44IEMgMi4zIC0xMTkuNiAxLjIgLTEyMi42IDAgLTEyNS40IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0xMzIgTC0xLjYgLTEyNC4xIEwxLjYgLTEyNC4xIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuNSIvPjwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0ODIgNzk0KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtMTEuMyBMNSAtMTEuMyBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTIuMiBDIC05LjggLTYuNiAtMTkuNSAtMi4zIC0yMS43IDAuMiBMIC0xMS4zIDMuMSBMIDAgNS42IEwgMTEuMyAzLjEgTCAyMS43IDAuMiBDIDE5LjUgLTIuMyA5LjggLTYuNiAwIC0xMi4yIFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtMTAuOCBDIC04LjcgLTcgLTE2LjkgLTMuMyAtMTkuNSAtMS4xIEwgLTExLjkgLTAuMSBMIDAgMSBMIDExLjkgLTAuMSBMIDE5LjUgLTEuMSBDIDE2LjkgLTMuMyA4LjcgLTcgMCAtMTAuOCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMjMuNCBDIC02LjYgLTE4LjggLTEzLjIgLTE1LjIgLTE0LjcgLTEzLjEgTCAtNy43IC0xMC43IEwgMCAtNi40IEwgNy43IC0xMC43IEwgMTQuNyAtMTMuMSBDIDEzLjIgLTE1LjIgNi42IC0xOC44IDAgLTIzLjQgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC0yMiBDIC01LjkgLTE5LjEgLTExLjUgLTE2IC0xMy4yIC0xNC4xIEwgLTguMSAtMTMuMyBMIDAgLTEwLjggTCA4LjEgLTEzLjMgTCAxMy4yIC0xNC4xIEMgMTEuNSAtMTYgNS45IC0xOS4xIDAgLTIyIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0zNC41IEMgLTYuOCAtMjkuMSAtMTMuNSAtMjQuOCAtMTUgLTIyLjQgTCAtNy44IC0xOS41IEwgMCAtMTguNCBMIDcuOCAtMTkuNSBMIDE1IC0yMi40IEMgMTMuNSAtMjQuOCA2LjggLTI5LjEgMCAtMzQuNSBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTMzLjIgQyAtNiAtMjkuNCAtMTEuNyAtMjUuOCAtMTMuNSAtMjMuNiBMIC04LjMgLTIyLjcgTCAwIC0yMi42IEwgOC4zIC0yMi43IEwgMTMuNSAtMjMuNiBDIDExLjcgLTI1LjggNiAtMjkuNCAwIC0zMy4yIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC00NS43IEMgLTUuNCAtNDEuMiAtMTAuOCAtMzcuNyAtMTIgLTM1LjcgTCAtNi4yIC0zMy40IEwgMCAtMzAuNCBMIDYuMiAtMzMuNCBMIDEyIC0zNS43IEMgMTAuOCAtMzcuNyA1LjQgLTQxLjIgMCAtNDUuNyBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTQ0LjQgQyAtNC44IC00MS41IC05LjMgLTM4LjUgLTEwLjggLTM2LjcgTCAtNi42IC0zNS45IEwgMCAtMzQuNCBMIDYuNiAtMzUuOSBMIDEwLjggLTM2LjcgQyA5LjMgLTM4LjUgNC44IC00MS41IDAgLTQ0LjQgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTU2LjggQyAtNC4zIC01MS41IC04LjUgLTQ3LjMgLTkuNSAtNDQuOSBMIC00LjkgLTQyLjEgTCAwIC00Mi40IEwgNC45IC00Mi4xIEwgOS41IC00NC45IEMgOC41IC00Ny4zIDQuMyAtNTEuNSAwIC01Ni44IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtNTUuNyBDIC0zLjggLTUxLjggLTcuNCAtNDguMiAtOC41IC00Ni4xIEwgLTUuMiAtNDUuMiBMIDAgLTQ2LjIgTCA1LjIgLTQ1LjIgTCA4LjUgLTQ2LjEgQyA3LjQgLTQ4LjIgMy44IC01MS44IDAgLTU1LjcgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTY3LjkgQyAtMi43IC02NC4xIC01LjQgLTYxLjEgLTYgLTU5LjQgTCAtMy4xIC01Ny4zIEwgMCAtNTQuNSBMIDMuMSAtNTcuMyBMIDYgLTU5LjQgQyA1LjQgLTYxLjEgMi43IC02NC4xIDAgLTY3LjkgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC02Ni45IEMgLTIuNCAtNjQuNCAtNC43IC02MS44IC01LjQgLTYwLjMgTCAtMy4zIC01OS42IEwgMCAtNTggTCAzLjMgLTU5LjYgTCA1LjQgLTYwLjMgQyA0LjcgLTYxLjggMi40IC02NC40IDAgLTY2LjkgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTc5LjEgQyAtMS44IC03NS41IC0zLjYgLTcyLjcgLTQgLTcxLjEgTCAtMi4xIC02OS4yIEwgMCAtNjYuNSBMIDIuMSAtNjkuMiBMIDQgLTcxLjEgQyAzLjYgLTcyLjcgMS44IC03NS41IDAgLTc5LjEgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC03OC4xIEMgLTEuNiAtNzUuNyAtMy4xIC03My4zIC0zLjYgLTcxLjkgTCAtMi4yIC03MS4zIEwgMCAtNjkuOCBMIDIuMiAtNzEuMyBMIDMuNiAtNzEuOSBDIDMuMSAtNzMuMyAxLjYgLTc1LjcgMCAtNzguMSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtOTAuMiBDIC0xIC04Ni40IC0yIC04My40IC0yLjIgLTgxLjcgTCAtMS4yIC03OS42IEwgMCAtNzguNSBMIDEuMiAtNzkuNiBMIDIuMiAtODEuNyBDIDIgLTgzLjQgMSAtODYuNCAwIC05MC4yIFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtODkuMyBDIC0wLjkgLTg2LjcgLTEuNyAtODQuMSAtMiAtODIuNSBMIC0xLjIgLTgxLjkgTCAwIC04MS41IEwgMS4yIC04MS45IEwgMiAtODIuNSBDIDEuNyAtODQuMSAwLjkgLTg2LjcgMCAtODkuMyBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtOTQgTC0xLjEgLTg4LjQgTDEuMSAtODguNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjQiLz48L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTU0NiA3ODApIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xNi4zIEw1IC0xNi4zIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xNy43IEMgLTEyLjYgLTguNSAtMjUuMiAtMS40IC0yOCAyLjYgTCAtMTQuNSA3LjUgTCAwIDguMiBMIDE0LjUgNy41IEwgMjggMi42IEMgMjUuMiAtMS40IDEyLjYgLTguNSAwIC0xNy43IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtMTUuNiBDIC0xMS4yIC05LjIgLTIxLjggLTMuMSAtMjUuMiAwLjYgTCAtMTUuNCAyLjIgTCAwIDEuNCBMIDE1LjQgMi4yIEwgMjUuMiAwLjYgQyAyMS44IC0zLjEgMTEuMiAtOS4yIDAgLTE1LjYgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTAgLTMzLjggQyAtMTIuNyAtMjQuNyAtMjUuNCAtMTcuNyAtMjguMyAtMTMuNiBMIC0xNC43IC04LjggTCAwIC05LjIgTCAxNC43IC04LjggTCAyOC4zIC0xMy42IEMgMjUuNCAtMTcuNyAxMi43IC0yNC43IDAgLTMzLjggWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC0zMS44IEMgLTExLjMgLTI1LjMgLTIyIC0xOS4zIC0yNS40IC0xNS43IEwgLTE1LjUgLTE0IEwgMCAtMTUuNiBMIDE1LjUgLTE0IEwgMjUuNCAtMTUuNyBDIDIyIC0xOS4zIDExLjMgLTI1LjMgMCAtMzEuOCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNDkuOSBDIC05LjkgLTQxIC0xOS44IC0zNC4xIC0yMS45IC0zMC4yIEwgLTExLjQgLTI1LjQgTCAwIC0yNi42IEwgMTEuNCAtMjUuNCBMIDIxLjkgLTMwLjIgQyAxOS44IC0zNC4xIDkuOSAtNDEgMCAtNDkuOSBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTQ4LjEgQyAtOC44IC00MS42IC0xNy4xIC0zNS43IC0xOS44IC0zMi4xIEwgLTEyLjEgLTMwLjUgTCAwIC0zMi43IEwgMTIuMSAtMzAuNSBMIDE5LjggLTMyLjEgQyAxNy4xIC0zNS43IDguOCAtNDEuNiAwIC00OC4xIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC02Ni4xIEMgLTcuNSAtNTkuMSAtMTUuMSAtNTMuNiAtMTYuNyAtNTAuNSBMIC04LjcgLTQ2LjggTCAwIC00NCBMIDguNyAtNDYuOCBMIDE2LjcgLTUwLjUgQyAxNS4xIC01My42IDcuNSAtNTkuMSAwIC02Ni4xIFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtNjQuMyBDIC02LjcgLTU5LjUgLTEzLjEgLTU0LjkgLTE1LjEgLTUyLjEgTCAtOS4yIC01MC45IEwgMCAtNDkuNyBMIDkuMiAtNTAuOSBMIDE1LjEgLTUyLjEgQyAxMy4xIC01NC45IDYuNyAtNTkuNSAwIC02NC4zIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC04Mi4yIEMgLTcgLTc1LjYgLTEzLjkgLTcwLjUgLTE1LjUgLTY3LjUgTCAtOCAtNjQgTCAwIC02MS40IEwgOCAtNjQgTCAxNS41IC02Ny41IEMgMTMuOSAtNzAuNSA3IC03NS42IDAgLTgyLjIgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC04MC41IEMgLTYuMiAtNzYgLTEyLjEgLTcxLjYgLTEzLjkgLTY5IEwgLTguNSAtNjcuOCBMIDAgLTY2LjggTCA4LjUgLTY3LjggTCAxMy45IC02OSBDIDEyLjEgLTcxLjYgNi4yIC03NiAwIC04MC41IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC05OC4zIEMgLTQgLTkxLjEgLTcuOSAtODUuNCAtOC44IC04Mi4yIEwgLTQuNiAtNzguMyBMIDAgLTc4LjggTCA0LjYgLTc4LjMgTCA4LjggLTgyLjIgQyA3LjkgLTg1LjQgNCAtOTEuMSAwIC05OC4zIFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtOTYuNyBDIC0zLjUgLTkxLjUgLTYuOSAtODYuNyAtNy45IC04My44IEwgLTQuOSAtODIuNSBMIDAgLTgzLjkgTCA0LjkgLTgyLjUgTCA3LjkgLTgzLjggQyA2LjkgLTg2LjcgMy41IC05MS41IDAgLTk2LjcgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTExNC40IEMgLTMgLTEwNy40IC01LjkgLTEwMS45IC02LjYgLTk4LjggTCAtMy40IC05NSBMIDAgLTk2LjIgTCAzLjQgLTk1IEwgNi42IC05OC44IEMgNS45IC0xMDEuOSAzIC0xMDcuNCAwIC0xMTQuNCBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTExMyBDIC0yLjYgLTEwNy45IC01LjEgLTEwMy4yIC01LjkgLTEwMC4zIEwgLTMuNiAtOTkuMSBMIDAgLTEwMC45IEwgMy42IC05OS4xIEwgNS45IC0xMDAuMyBDIDUuMSAtMTAzLjIgMi42IC0xMDcuOSAwIC0xMTMgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTEzMC42IEMgLTEuNCAtMTI0LjEgLTIuNyAtMTE5IC0zIC0xMTYuMiBMIC0xLjYgLTExMi43IEwgMCAtMTEzLjYgTCAxLjYgLTExMi43IEwgMyAtMTE2LjIgQyAyLjcgLTExOSAxLjQgLTEyNC4xIDAgLTEzMC42IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtMTI5LjIgQyAtMS4yIC0xMjQuNSAtMi40IC0xMjAuMiAtMi43IC0xMTcuNiBMIC0xLjcgLTExNi40IEwgMCAtMTE4IEwgMS43IC0xMTYuNCBMIDIuNyAtMTE3LjYgQyAyLjQgLTEyMC4yIDEuMiAtMTI0LjUgMCAtMTI5LjIgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTEzNiBMLTEuNiAtMTI3LjggTDEuNiAtMTI3LjggWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC41Ii8+PC9nPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE1MTAgODAwKSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtMTAuOCBMNSAtMTAuOCBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTEuNyBDIC05LjYgLTUuOCAtMTkuMyAtMS4yIC0yMS40IDEuNCBMIC0xMS4xIDQuNiBMIDAgNS40IEwgMTEuMSA0LjYgTCAyMS40IDEuNCBDIDE5LjMgLTEuMiA5LjYgLTUuOCAwIC0xMS43IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtMTAuMyBDIC04LjYgLTYuMiAtMTYuNyAtMi4zIC0xOS4zIDAuMSBMIC0xMS44IDEuMiBMIDAgMSBMIDExLjggMS4yIEwgMTkuMyAwLjEgQyAxNi43IC0yLjMgOC42IC02LjIgMCAtMTAuMyBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMjIuNCBDIC03LjUgLTE2LjkgLTE1LjEgLTEyLjcgLTE2LjcgLTEwLjMgTCAtOC43IC03LjQgTCAwIC02LjEgTCA4LjcgLTcuNCBMIDE2LjcgLTEwLjMgQyAxNS4xIC0xMi43IDcuNSAtMTYuOSAwIC0yMi40IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtMjEuMSBDIC02LjcgLTE3LjMgLTEzIC0xMy43IC0xNS4xIC0xMS41IEwgLTkuMiAtMTAuNSBMIDAgLTEwLjMgTCA5LjIgLTEwLjUgTCAxNS4xIC0xMS41IEMgMTMgLTEzLjcgNi43IC0xNy4zIDAgLTIxLjEgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTMzIEMgLTYuNiAtMjcuNSAtMTMuMSAtMjMuMyAtMTQuNiAtMjAuOCBMIC03LjYgLTE3LjkgTCAwIC0xNy42IEwgNy42IC0xNy45IEwgMTQuNiAtMjAuOCBDIDEzLjEgLTIzLjMgNi42IC0yNy41IDAgLTMzIFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtMzEuOCBDIC01LjggLTI3LjkgLTExLjQgLTI0LjIgLTEzLjEgLTIyIEwgLTggLTIxLjEgTCAwIC0yMS42IEwgOCAtMjEuMSBMIDEzLjEgLTIyIEMgMTEuNCAtMjQuMiA1LjggLTI3LjkgMCAtMzEuOCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNDMuNyBDIC01LjcgLTM5LjEgLTExLjUgLTM1LjYgLTEyLjggLTMzLjYgTCAtNi42IC0zMS4xIEwgMCAtMjkuMSBMIDYuNiAtMzEuMSBMIDEyLjggLTMzLjYgQyAxMS41IC0zNS42IDUuNyAtMzkuMSAwIC00My43IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtNDIuNSBDIC01LjEgLTM5LjQgLTkuOSAtMzYuNCAtMTEuNSAtMzQuNiBMIC03IC0zMy44IEwgMCAtMzIuOSBMIDcgLTMzLjggTCAxMS41IC0zNC42IEMgOS45IC0zNi40IDUuMSAtMzkuNCAwIC00Mi41IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC01NC40IEMgLTQuMyAtNTAuNSAtOC42IC00Ny40IC05LjYgLTQ1LjcgTCAtNSAtNDMuNiBMIDAgLTQwLjYgTCA1IC00My42IEwgOS42IC00NS43IEMgOC42IC00Ny40IDQuMyAtNTAuNSAwIC01NC40IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtNTMuMyBDIC0zLjggLTUwLjcgLTcuNSAtNDguMSAtOC42IC00Ni41IEwgLTUuMyAtNDUuOCBMIDAgLTQ0LjIgTCA1LjMgLTQ1LjggTCA4LjYgLTQ2LjUgQyA3LjUgLTQ4LjEgMy44IC01MC43IDAgLTUzLjMgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTY1LjEgQyAtMi44IC02MS4xIC01LjUgLTU4LjEgLTYuMSAtNTYuNCBMIC0zLjIgLTU0LjMgTCAwIC01Mi4xIEwgMy4yIC01NC4zIEwgNi4xIC01Ni40IEMgNS41IC01OC4xIDIuOCAtNjEuMSAwIC02NS4xIFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtNjQgQyAtMi40IC02MS40IC00LjggLTU4LjggLTUuNSAtNTcuMiBMIC0zLjQgLTU2LjUgTCAwIC01NS41IEwgMy40IC01Ni41IEwgNS41IC01Ny4yIEMgNC44IC01OC44IDIuNCAtNjEuNCAwIC02NCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNzUuNyBDIC0yLjIgLTcxLjIgLTQuNCAtNjcuNyAtNC45IC02NS43IEwgLTIuNiAtNjMuNCBMIDAgLTYzLjYgTCAyLjYgLTYzLjQgTCA0LjkgLTY1LjcgQyA0LjQgLTY3LjcgMi4yIC03MS4yIDAgLTc1LjcgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC03NC44IEMgLTIgLTcxLjUgLTMuOCAtNjguNSAtNC40IC02Ni43IEwgLTIuNyAtNjUuOSBMIDAgLTY2LjggTCAyLjcgLTY1LjkgTCA0LjQgLTY2LjcgQyAzLjggLTY4LjUgMiAtNzEuNSAwIC03NC44IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC04Ni40IEMgLTAuOSAtODIuMSAtMS45IC03OC44IC0yLjEgLTc2LjkgTCAtMS4xIC03NC42IEwgMCAtNzUuMSBMIDEuMSAtNzQuNiBMIDIuMSAtNzYuOSBDIDEuOSAtNzguOCAwLjkgLTgyLjEgMCAtODYuNCBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTg1LjUgQyAtMC44IC04Mi40IC0xLjYgLTc5LjUgLTEuOSAtNzcuOCBMIC0xLjEgLTc3LjEgTCAwIC03OC4xIEwgMS4xIC03Ny4xIEwgMS45IC03Ny44IEMgMS42IC03OS41IDAuOCAtODIuNCAwIC04NS41IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC05MCBMLTEuMSAtODQuNiBMMS4xIC04NC42IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuNCIvPjwvZz4KPC9nPjxnIGZpbHRlcj0idXJsKCNkb2YyNCkiPgogIDxlbGxpcHNlIGN4PSIzMzAiIGN5PSI5MDAiIHJ4PSI1NjAiIHJ5PSIxMjAiIGZpbGw9IiM4ZmIwZDQiIG9wYWNpdHk9IjAuMTMiLz4KICA8ZWxsaXBzZSBjeD0iMTU2MCIgY3k9IjkyMCIgcng9IjYwMCIgcnk9IjEzMCIgZmlsbD0iIzhmYjBkNCIgb3BhY2l0eT0iMC4xMSIvPgogIDxlbGxpcHNlIGN4PSI5NjAiIGN5PSI4ODAiIHJ4PSI3NjAiIHJ5PSIxNTAiIGZpbGw9IiMwYTE2MjYiIG9wYWNpdHk9IjAuMzQiLz4KICA8ZWxsaXBzZSBjeD0iOTYwIiBjeT0iMTAxMCIgcng9IjkwMCIgcnk9IjE1MCIgZmlsbD0iIzBhMTQyNCIgb3BhY2l0eT0iMC40Ii8+CiAgPGVsbGlwc2UgY3g9IjMwMCIgY3k9IjEwNDAiIHJ4PSI2MjAiIHJ5PSIxNTAiIGZpbGw9IiNlOWYzZmYiIG9wYWNpdHk9IjAuMTYiLz4KICA8ZWxsaXBzZSBjeD0iMTY2MCIgY3k9IjEwNTQiIHJ4PSI2NDAiIHJ5PSIxNTAiIGZpbGw9IiNlOWYzZmYiIG9wYWNpdHk9IjAuMTMiLz4KPC9nPjxwYXRoIGQ9Ik0tNDAgOTAwIEMgMjIwIDg1NiwgNDcwIDkxOCwgNzYwIDkwMCBDIDEwNDAgODgyLCAxMzAwIDkyMiwgMTYwMCA5MDAgQyAxNzQwIDg5MCwgMTg2MCA5MDQsIDE5NjAgODk4IiBzdHJva2U9IiNlNmYxZmYiIHN0cm9rZS13aWR0aD0iMyIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC4xMyIgZmlsdGVyPSJ1cmwoI2RvZjEwKSIvPjxnIGZpbHRlcj0idXJsKCNkb2Y0KSIgb3BhY2l0eT0iMC45NyI+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjYgMTEwNCkgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTYwIEw1IC02MCBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtNjUgQyAtNDMuNyAtMzIuNyAtODcuMyAtNy41IC05NyA2LjggTCAtNTAuNSAyNC4xIEwgMCAzMCBMIDUwLjUgMjQuMSBMIDk3IDYuOCBDIDg3LjMgLTcuNSA0My43IC0zMi43IDAgLTY1IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtNTcuNCBDIC0zOC44IC0zNC44IC03NS43IC0xMy4zIC04Ny4zIC0wLjQgTCAtNTMuNCA1LjQgTCAwIDUuMyBMIDUzLjQgNS40IEwgODcuMyAtMC40IEMgNzUuNyAtMTMuMyAzOC44IC0zNC44IDAgLTU3LjQgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTAgLTExNi45IEMgLTQ2LjMgLTkwIC05Mi41IC02OSAtMTAyLjggLTU3IEwgLTUzLjUgLTQyLjcgTCAwIC0yNS45IEwgNTMuNSAtNDIuNyBMIDEwMi44IC01NyBDIDkyLjUgLTY5IDQ2LjMgLTkwIDAgLTExNi45IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMTA5LjYgQyAtNDEuMSAtOTEuNyAtODAuMiAtNzMuOCAtOTIuNSAtNjMgTCAtNTYuNSAtNTguMiBMIDAgLTQ5LjYgTCA1Ni41IC01OC4yIEwgOTIuNSAtNjMgQyA4MC4yIC03My44IDQxLjEgLTkxLjcgMCAtMTA5LjYgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTAgLTE2OC43IEMgLTM1LjQgLTEzNS45IC03MC45IC0xMTAuNCAtNzguOCAtOTUuOSBMIC00MSAtNzguNCBMIDAgLTgxLjkgTCA0MSAtNzguNCBMIDc4LjggLTk1LjkgQyA3MC45IC0xMTAuNCAzNS40IC0xMzUuOSAwIC0xNjguNyBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTE2MS44IEMgLTMxLjUgLTEzOC4xIC02MS40IC0xMTYuMyAtNzAuOSAtMTAzLjEgTCAtNDMuMyAtOTcuMyBMIDAgLTEwNC41IEwgNDMuMyAtOTcuMyBMIDcwLjkgLTEwMy4xIEMgNjEuNCAtMTE2LjMgMzEuNSAtMTM4LjEgMCAtMTYxLjggWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTAgLTIyMC42IEMgLTMyLjIgLTE5My4zIC02NC41IC0xNzIuMSAtNzEuNyAtMTU5LjkgTCAtMzcuMyAtMTQ1LjQgTCAwIC0xMzcuOCBMIDM3LjMgLTE0NS40IEwgNzEuNyAtMTU5LjkgQyA2NC41IC0xNzIuMSAzMi4yIC0xOTMuMyAwIC0yMjAuNiBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTIxNCBDIC0yOC43IC0xOTUuMSAtNTUuOSAtMTc2LjkgLTY0LjUgLTE2NiBMIC0zOS40IC0xNjEuMiBMIDAgLTE1OS4zIEwgMzkuNCAtMTYxLjIgTCA2NC41IC0xNjYgQyA1NS45IC0xNzYuOSAyOC43IC0xOTUuMSAwIC0yMTQgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTAgLTI3Mi41IEMgLTI4LjcgLTI0OC41IC01Ny40IC0yMjkuOCAtNjMuOCAtMjE5LjEgTCAtMzMuMiAtMjA2LjMgTCAwIC0xOTMuNyBMIDMzLjIgLTIwNi4zIEwgNjMuOCAtMjE5LjEgQyA1Ny40IC0yMjkuOCAyOC43IC0yNDguNSAwIC0yNzIuNSBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTI2Ni4yIEMgLTI1LjUgLTI1MC4xIC00OS44IC0yMzQuMSAtNTcuNCAtMjI0LjQgTCAtMzUuMSAtMjIwLjIgTCAwIC0yMTQuMiBMIDM1LjEgLTIyMC4yIEwgNTcuNCAtMjI0LjQgQyA0OS44IC0yMzQuMSAyNS41IC0yNTAuMSAwIC0yNjYuMiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMCAtMzI0LjQgQyAtMjMuNiAtMzAzIC00Ny4yIC0yODYuNCAtNTIuNSAtMjc2LjkgTCAtMjcuMyAtMjY1LjUgTCAwIC0yNDkuNyBMIDI3LjMgLTI2NS41IEwgNTIuNSAtMjc2LjkgQyA0Ny4yIC0yODYuNCAyMy42IC0zMDMgMCAtMzI0LjQgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0zMTguNCBDIC0yMSAtMzA0LjQgLTQwLjkgLTI5MC4yIC00Ny4yIC0yODEuNiBMIC0yOC45IC0yNzcuOCBMIDAgLTI2OS4xIEwgMjguOSAtMjc3LjggTCA0Ny4yIC0yODEuNiBDIDQwLjkgLTI5MC4yIDIxIC0zMDQuNCAwIC0zMTguNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMzc2LjIgQyAtMTQgLTM1NS44IC0yOCAtMzM5LjkgLTMxLjEgLTMzMC44IEwgLTE2LjIgLTMxOS45IEwgMCAtMzA1LjYgTCAxNi4yIC0zMTkuOSBMIDMxLjEgLTMzMC44IEMgMjggLTMzOS45IDE0IC0zNTUuOCAwIC0zNzYuMiBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTM3MC42IEMgLTEyLjQgLTM1Ny4yIC0yNC4yIC0zNDMuNSAtMjggLTMzNS40IEwgLTE3LjEgLTMzMS43IEwgMCAtMzI0IEwgMTcuMSAtMzMxLjcgTCAyOCAtMzM1LjQgQyAyNC4yIC0zNDMuNSAxMi40IC0zNTcuMiAwIC0zNzAuNiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNDI4LjEgQyAtMTEuMSAtNDA3LjEgLTIyLjMgLTM5MC44IC0yNC44IC0zODEuNCBMIC0xMi45IC0zNzAuMiBMIDAgLTM2MS42IEwgMTIuOSAtMzcwLjIgTCAyNC44IC0zODEuNCBDIDIyLjMgLTM5MC44IDExLjEgLTQwNy4xIDAgLTQyOC4xIFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtNDIyLjggQyAtOS45IC00MDguNSAtMTkuMyAtMzk0LjUgLTIyLjMgLTM4Ni4xIEwgLTEzLjYgLTM4Mi4zIEwgMCAtMzc4LjkgTCAxMy42IC0zODIuMyBMIDIyLjMgLTM4Ni4xIEMgMTkuMyAtMzk0LjUgOS45IC00MDguNSAwIC00MjIuOCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNDgwIEMgLTUgLTQ2MC41IC05LjkgLTQ0NS40IC0xMSAtNDM2LjcgTCAtNS43IC00MjYuMyBMIDAgLTQxNy41IEwgNS43IC00MjYuMyBMIDExIC00MzYuNyBDIDkuOSAtNDQ1LjQgNSAtNDYwLjUgMCAtNDgwIFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtNDc1IEMgLTQuNCAtNDYxLjggLTguNiAtNDQ4LjggLTkuOSAtNDQxIEwgLTYuMSAtNDM3LjYgTCAwIC00MzMuNyBMIDYuMSAtNDM3LjYgTCA5LjkgLTQ0MSBDIDguNiAtNDQ4LjggNC40IC00NjEuOCAwIC00NzUgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTUwMCBMLTUuOSAtNDcwIEw1LjkgLTQ3MCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjUiLz48L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTUyIDExMjIpIHJvdGF0ZSgtMikiPjxwYXRoIGQ9Ik0tNSAtNDQuNiBMNSAtNDQuNiBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtNDguNCBDIC0zNS40IC0yMy41IC03MC44IC00LjIgLTc4LjcgNi45IEwgLTQwLjkgMjAuMSBMIDAgMjIuMyBMIDQwLjkgMjAuMSBMIDc4LjcgNi45IEMgNzAuOCAtNC4yIDM1LjQgLTIzLjUgMCAtNDguNCBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTQyLjcgQyAtMzEuNSAtMjUuMiAtNjEuNCAtOC42IC03MC44IDEuMyBMIC00My4zIDUuOCBMIDAgMy45IEwgNDMuMyA1LjggTCA3MC44IDEuMyBDIDYxLjQgLTguNiAzMS41IC0yNS4yIDAgLTQyLjcgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTAgLTkyLjUgQyAtMjguMSAtNzMuMiAtNTYuMiAtNTguMiAtNjIuNSAtNDkuNiBMIC0zMi41IC0zOS40IEwgMCAtMjUuMiBMIDMyLjUgLTM5LjQgTCA2Mi41IC00OS42IEMgNTYuMiAtNTguMiAyOC4xIC03My4yIDAgLTkyLjUgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC04Ny4xIEMgLTI1IC03NC41IC00OC43IC02MS42IC01Ni4yIC01My45IEwgLTM0LjQgLTUwLjUgTCAwIC00Mi43IEwgMzQuNCAtNTAuNSBMIDU2LjIgLTUzLjkgQyA0OC43IC02MS42IDI1IC03NC41IDAgLTg3LjEgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTEzNi42IEMgLTI4LjggLTExOC4zIC01Ny42IC0xMDQuMSAtNjQgLTk1LjkgTCAtMzMuMyAtODYuMiBMIDAgLTcyLjggTCAzMy4zIC04Ni4yIEwgNjQgLTk1LjkgQyA1Ny42IC0xMDQuMSAyOC44IC0xMTguMyAwIC0xMzYuNiBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTEzMS41IEMgLTI1LjYgLTExOS41IC00OS45IC0xMDcuMyAtNTcuNiAtMTAwIEwgLTM1LjIgLTk2LjcgTCAwIC04OS40IEwgMzUuMiAtOTYuNyBMIDU3LjYgLTEwMCBDIDQ5LjkgLTEwNy4zIDI1LjYgLTExOS41IDAgLTEzMS41IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0xODAuNyBDIC0yMC4zIC0xNjAuOCAtNDAuNyAtMTQ1LjMgLTQ1LjIgLTEzNi41IEwgLTIzLjUgLTEyNS44IEwgMCAtMTIwLjQgTCAyMy41IC0xMjUuOCBMIDQ1LjIgLTEzNi41IEMgNDAuNyAtMTQ1LjMgMjAuMyAtMTYwLjggMCAtMTgwLjcgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0xNzUuOSBDIC0xOC4xIC0xNjIuMSAtMzUuMyAtMTQ4LjggLTQwLjcgLTE0MC45IEwgLTI0LjkgLTEzNy4zIEwgMCAtMTM2LjEgTCAyNC45IC0xMzcuMyBMIDQwLjcgLTE0MC45IEMgMzUuMyAtMTQ4LjggMTguMSAtMTYyLjEgMCAtMTc1LjkgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTIyNC44IEMgLTE5LjUgLTIwNy44IC0zOS4xIC0xOTQuNSAtNDMuNCAtMTg2LjkgTCAtMjIuNiAtMTc3LjkgTCAwIC0xNjcuOSBMIDIyLjYgLTE3Ny45IEwgNDMuNCAtMTg2LjkgQyAzOS4xIC0xOTQuNSAxOS41IC0yMDcuOCAwIC0yMjQuOCBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTIyMC4yIEMgLTE3LjQgLTIwOC45IC0zMy45IC0xOTcuNSAtMzkuMSAtMTkwLjcgTCAtMjMuOSAtMTg3LjcgTCAwIC0xODIuNyBMIDIzLjkgLTE4Ny43IEwgMzkuMSAtMTkwLjcgQyAzMy45IC0xOTcuNSAxNy40IC0yMDguOSAwIC0yMjAuMiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMjY4LjkgQyAtMTIuMiAtMjUxLjEgLTI0LjQgLTIzNy4yIC0yNy4xIC0yMjkuMiBMIC0xNC4xIC0yMTkuNyBMIDAgLTIxNS41IEwgMTQuMSAtMjE5LjcgTCAyNy4xIC0yMjkuMiBDIDI0LjQgLTIzNy4yIDEyLjIgLTI1MS4xIDAgLTI2OC45IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMjY0LjYgQyAtMTAuOCAtMjUyLjIgLTIxLjEgLTI0MC4zIC0yNC40IC0yMzMuMiBMIC0xNC45IC0yMzAgTCAwIC0yMjkuNCBMIDE0LjkgLTIzMCBMIDI0LjQgLTIzMy4yIEMgMjEuMSAtMjQwLjMgMTAuOCAtMjUyLjIgMCAtMjY0LjYgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTMxMyBDIC03LjMgLTI5OC40IC0xNC41IC0yODcuMSAtMTYuMiAtMjgwLjYgTCAtOC40IC0yNzIuOCBMIDAgLTI2My4xIEwgOC40IC0yNzIuOCBMIDE2LjIgLTI4MC42IEMgMTQuNSAtMjg3LjEgNy4zIC0yOTguNCAwIC0zMTMgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0zMDkgQyAtNi41IC0yOTkuNCAtMTIuNiAtMjg5LjcgLTE0LjUgLTI4My44IEwgLTguOSAtMjgxLjIgTCAwIC0yNzYgTCA4LjkgLTI4MS4yIEwgMTQuNSAtMjgzLjggQyAxMi42IC0yODkuNyA2LjUgLTI5OS40IDAgLTMwOSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMzU3LjEgQyAtMy4zIC0zNDAuNSAtNi42IC0zMjcuNiAtNy4zIC0zMjAuMiBMIC0zLjggLTMxMS4zIEwgMCAtMzEwLjYgTCAzLjggLTMxMS4zIEwgNy4zIC0zMjAuMiBDIDYuNiAtMzI3LjYgMy4zIC0zNDAuNSAwIC0zNTcuMSBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTM1My40IEMgLTIuOSAtMzQxLjYgLTUuNyAtMzMwLjUgLTYuNiAtMzIzLjkgTCAtNCAtMzIwLjkgTCAwIC0zMjIuNyBMIDQgLTMyMC45IEwgNi42IC0zMjMuOSBDIDUuNyAtMzMwLjUgMi45IC0zNDEuNiAwIC0zNTMuNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMzcyIEwtNC40IC0zNDkuNyBMNC40IC0zNDkuNyBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjUiLz48L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjUyIDExNDApIHJvdGF0ZSgyKSI+PHBhdGggZD0iTS01IC0yNi45IEw1IC0yNi45IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0yOS4xIEMgLTE4LjMgLTEzLjggLTM2LjYgLTEuOSAtNDAuNyA1IEwgLTIxLjIgMTMuMSBMIDAgMTMuNCBMIDIxLjIgMTMuMSBMIDQwLjcgNSBDIDM2LjYgLTEuOSAxOC4zIC0xMy44IDAgLTI5LjEgWiIgZmlsbD0iIzA1MGMxNyIvPjxwYXRoIGQ9Ik0wIC0yNS43IEMgLTE2LjMgLTE0LjggLTMxLjcgLTQuNiAtMzYuNiAxLjYgTCAtMjIuNCA0LjMgTCAwIDIuNCBMIDIyLjQgNC4zIEwgMzYuNiAxLjYgQyAzMS43IC00LjYgMTYuMyAtMTQuOCAwIC0yNS43IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC02MC4xIEMgLTE2LjcgLTQ3LjQgLTMzLjQgLTM3LjUgLTM3LjEgLTMxLjggTCAtMTkuMyAtMjUuMSBMIDAgLTIwIEwgMTkuMyAtMjUuMSBMIDM3LjEgLTMxLjggQyAzMy40IC0zNy41IDE2LjcgLTQ3LjQgMCAtNjAuMSBaIiBmaWxsPSIjMDUwYzE3Ii8+PHBhdGggZD0iTTAgLTU2LjkgQyAtMTQuOCAtNDguMiAtMjguOSAtMzkuOCAtMzMuNCAtMzQuNyBMIC0yMC40IC0zMi40IEwgMCAtMzAuNCBMIDIwLjQgLTMyLjQgTCAzMy40IC0zNC43IEMgMjguOSAtMzkuOCAxNC44IC00OC4yIDAgLTU2LjkgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTkxLjEgQyAtMTMuNiAtNzYuNCAtMjcuMyAtNjUgLTMwLjMgLTU4LjUgTCAtMTUuOCAtNTAuNyBMIDAgLTUzLjQgTCAxNS44IC01MC43IEwgMzAuMyAtNTguNSBDIDI3LjMgLTY1IDEzLjYgLTc2LjQgMCAtOTEuMSBaIiBmaWxsPSIjMDUwYzE3Ii8+PHBhdGggZD0iTTAgLTg4LjEgQyAtMTIuMSAtNzcuNCAtMjMuNyAtNjcuNyAtMjcuMyAtNjEuOCBMIC0xNi43IC01OS4yIEwgMCAtNjMuMiBMIDE2LjcgLTU5LjIgTCAyNy4zIC02MS44IEMgMjMuNyAtNjcuNyAxMi4xIC03Ny40IDAgLTg4LjEgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTEyMi4xIEMgLTEyLjIgLTEwOC43IC0yNC41IC05OC4zIC0yNy4yIC05Mi40IEwgLTE0LjEgLTg1LjMgTCAwIC04Ni44IEwgMTQuMSAtODUuMyBMIDI3LjIgLTkyLjQgQyAyNC41IC05OC4zIDEyLjIgLTEwOC43IDAgLTEyMi4xIFoiIGZpbGw9IiMwNTBjMTciLz48cGF0aCBkPSJNMCAtMTE5LjMgQyAtMTAuOSAtMTA5LjYgLTIxLjIgLTEwMC43IC0yNC41IC05NS40IEwgLTE1IC05MyBMIDAgLTk2IEwgMTUgLTkzIEwgMjQuNSAtOTUuNCBDIDIxLjIgLTEwMC43IDEwLjkgLTEwOS42IDAgLTExOS4zIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0xNTMuMSBDIC04IC0xNDIuMyAtMTYgLTEzMy45IC0xNy44IC0xMjkuMSBMIC05LjIgLTEyMy4zIEwgMCAtMTIwLjIgTCA5LjIgLTEyMy4zIEwgMTcuOCAtMTI5LjEgQyAxNiAtMTMzLjkgOCAtMTQyLjMgMCAtMTUzLjEgWiIgZmlsbD0iIzA1MGMxNyIvPjxwYXRoIGQ9Ik0wIC0xNTAuNCBDIC03LjEgLTE0MyAtMTMuOSAtMTM1LjggLTE2IC0xMzEuNSBMIC05LjggLTEyOS41IEwgMCAtMTI4LjggTCA5LjggLTEyOS41IEwgMTYgLTEzMS41IEMgMTMuOSAtMTM1LjggNy4xIC0xNDMgMCAtMTUwLjQgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTE4NC4xIEMgLTUuNCAtMTc0LjQgLTEwLjggLTE2Ni45IC0xMiAtMTYyLjYgTCAtNi4yIC0xNTcuNCBMIDAgLTE1My42IEwgNi4yIC0xNTcuNCBMIDEyIC0xNjIuNiBDIDEwLjggLTE2Ni45IDUuNCAtMTc0LjQgMCAtMTg0LjEgWiIgZmlsbD0iIzA1MGMxNyIvPjxwYXRoIGQ9Ik0wIC0xODEuNiBDIC00LjggLTE3NSAtOS4zIC0xNjguNiAtMTAuOCAtMTY0LjcgTCAtNi42IC0xNjMgTCAwIC0xNjEuNSBMIDYuNiAtMTYzIEwgMTAuOCAtMTY0LjcgQyA5LjMgLTE2OC42IDQuOCAtMTc1IDAgLTE4MS42IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0yMTUgQyAtMiAtMjA0LjYgLTQgLTE5Ni41IC00LjUgLTE5MS45IEwgLTIuMyAtMTg2LjMgTCAwIC0xODcgTCAyLjMgLTE4Ni4zIEwgNC41IC0xOTEuOSBDIDQgLTE5Ni41IDIgLTIwNC42IDAgLTIxNSBaIiBmaWxsPSIjMDUwYzE3Ii8+PHBhdGggZD0iTTAgLTIxMi44IEMgLTEuOCAtMjA1LjMgLTMuNSAtMTk4LjQgLTQgLTE5NC4yIEwgLTIuNSAtMTkyLjQgTCAwIC0xOTQuMyBMIDIuNSAtMTkyLjQgTCA0IC0xOTQuMiBDIDMuNSAtMTk4LjQgMS44IC0yMDUuMyAwIC0yMTIuOCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMjI0IEwtMi42IC0yMTAuNiBMMi42IC0yMTAuNiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjQiLz48L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTgwMiAxMTAwKSByb3RhdGUoMSkiPjxwYXRoIGQ9Ik0tNSAtNTguMSBMNSAtNTguMSBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtNjIuOSBDIC00Ny41IC0zNyAtOTUuMSAtMTYuOCAtMTA1LjcgLTUuMiBMIC01NC45IDguNiBMIDAgMjkgTCA1NC45IDguNiBMIDEwNS43IC01LjIgQyA5NS4xIC0xNi44IDQ3LjUgLTM3IDAgLTYyLjkgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC01NS42IEMgLTQyLjMgLTM4LjcgLTgyLjQgLTIxLjQgLTk1LjEgLTExIEwgLTU4LjEgLTYuNCBMIDAgNS4xIEwgNTguMSAtNi40IEwgOTUuMSAtMTEgQyA4Mi40IC0yMS40IDQyLjMgLTM4LjcgMCAtNTUuNiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMCAtMTEzLjEgQyAtNDAuOCAtODQuMSAtODEuNSAtNjEuNSAtOTAuNiAtNDguNiBMIC00Ny4xIC0zMy4xIEwgMCAtMjUuMSBMIDQ3LjEgLTMzLjEgTCA5MC42IC00OC42IEMgODEuNSAtNjEuNSA0MC44IC04NC4xIDAgLTExMy4xIFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMTA2LjEgQyAtMzYuMiAtODYgLTcwLjcgLTY2LjcgLTgxLjUgLTU1IEwgLTQ5LjggLTQ5LjkgTCAwIC00OCBMIDQ5LjggLTQ5LjkgTCA4MS41IC01NSBDIDcwLjcgLTY2LjcgMzYuMiAtODYgMCAtMTA2LjEgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTAgLTE2My4zIEMgLTM1LjIgLTEzNS4zIC03MC40IC0xMTMuNCAtNzguMiAtMTAwLjkgTCAtNDAuNyAtODUuOSBMIDAgLTc5LjMgTCA0MC43IC04NS45IEwgNzguMiAtMTAwLjkgQyA3MC40IC0xMTMuNCAzNS4yIC0xMzUuMyAwIC0xNjMuMyBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTE1Ni42IEMgLTMxLjMgLTEzNy4xIC02MSAtMTE4LjQgLTcwLjQgLTEwNy4yIEwgLTQzIC0xMDIuMiBMIDAgLTEwMS4xIEwgNDMgLTEwMi4yIEwgNzAuNCAtMTA3LjIgQyA2MSAtMTE4LjQgMzEuMyAtMTM3LjEgMCAtMTU2LjYgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTAgLTIxMy42IEMgLTMxLjMgLTE4Mi4yIC02Mi42IC0xNTcuOSAtNjkuNSAtMTQ0IEwgLTM2LjIgLTEyNy4zIEwgMCAtMTMzLjQgTCAzNi4yIC0xMjcuMyBMIDY5LjUgLTE0NCBDIDYyLjYgLTE1Ny45IDMxLjMgLTE4Mi4yIDAgLTIxMy42IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMjA3LjIgQyAtMjcuOCAtMTg0LjMgLTU0LjIgLTE2My40IC02Mi42IC0xNTAuOSBMIC0zOC4yIC0xNDUuNCBMIDAgLTE1NC4yIEwgMzguMiAtMTQ1LjQgTCA2Mi42IC0xNTAuOSBDIDU0LjIgLTE2My40IDI3LjggLTE4NC4zIDAgLTIwNy4yIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMyIvPjxwYXRoIGQ9Ik0wIC0yNjMuOCBDIC0yMS45IC0yMzguNiAtNDMuOCAtMjE5LjEgLTQ4LjcgLTIwNy45IEwgLTI1LjMgLTE5NC41IEwgMCAtMTg3LjUgTCAyNS4zIC0xOTQuNSBMIDQ4LjcgLTIwNy45IEMgNDMuOCAtMjE5LjEgMjEuOSAtMjM4LjYgMCAtMjYzLjggWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0yNTcuNyBDIC0xOS41IC0yNDAuMyAtMzggLTIyMy42IC00My44IC0yMTMuNSBMIC0yNi44IC0yMDkgTCAwIC0yMDcuNCBMIDI2LjggLTIwOSBMIDQzLjggLTIxMy41IEMgMzggLTIyMy42IDE5LjUgLTI0MC4zIDAgLTI1Ny43IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMyIvPjxwYXRoIGQ9Ik0wIC0zMTQgQyAtMTguNyAtMjg3LjkgLTM3LjUgLTI2Ny41IC00MS42IC0yNTUuOSBMIC0yMS42IC0yNDIgTCAwIC0yNDEuNyBMIDIxLjYgLTI0MiBMIDQxLjYgLTI1NS45IEMgMzcuNSAtMjY3LjUgMTguNyAtMjg3LjkgMCAtMzE0IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMzA4LjIgQyAtMTYuNyAtMjg5LjYgLTMyLjUgLTI3Mi4yIC0zNy41IC0yNjEuNyBMIC0yMi45IC0yNTcuMSBMIDAgLTI2MC41IEwgMjIuOSAtMjU3LjEgTCAzNy41IC0yNjEuNyBDIDMyLjUgLTI3Mi4yIDE2LjcgLTI4OS42IDAgLTMwOC4yIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0zNjQuMiBDIC0xNS43IC0zMzcuNyAtMzEuNCAtMzE3LjEgLTM0LjkgLTMwNS40IEwgLTE4LjIgLTI5MS4zIEwgMCAtMjk1LjggTCAxOC4yIC0yOTEuMyBMIDM0LjkgLTMwNS40IEMgMzEuNCAtMzE3LjEgMTUuNyAtMzM3LjcgMCAtMzY0LjIgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0zNTguNyBDIC0xNCAtMzM5LjUgLTI3LjIgLTMyMS45IC0zMS40IC0zMTEuMyBMIC0xOS4yIC0zMDYuNiBMIDAgLTMxMy42IEwgMTkuMiAtMzA2LjYgTCAzMS40IC0zMTEuMyBDIDI3LjIgLTMyMS45IDE0IC0zMzkuNSAwIC0zNTguNyBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNDE0LjQgQyAtMTAuNSAtMzk1LjggLTIxIC0zODEuMyAtMjMuNCAtMzczIEwgLTEyLjIgLTM2My4xIEwgMCAtMzUwIEwgMTIuMiAtMzYzLjEgTCAyMy40IC0zNzMgQyAyMSAtMzgxLjMgMTAuNSAtMzk1LjggMCAtNDE0LjQgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC00MDkuMyBDIC05LjQgLTM5NyAtMTguMiAtMzg0LjYgLTIxIC0zNzcuMiBMIC0xMi45IC0zNzMuOSBMIDAgLTM2Ni43IEwgMTIuOSAtMzczLjkgTCAyMSAtMzc3LjIgQyAxOC4yIC0zODQuNiA5LjQgLTM5NyAwIC00MDkuMyBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNDY0LjYgQyAtNC45IC00NDIuMSAtOS45IC00MjQuNiAtMTEgLTQxNC42IEwgLTUuNyAtNDAyLjUgTCAwIC00MDQuMSBMIDUuNyAtNDAyLjUgTCAxMSAtNDE0LjYgQyA5LjkgLTQyNC42IDQuOSAtNDQyLjEgMCAtNDY0LjYgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC00NTkuOCBDIC00LjQgLTQ0My42IC04LjUgLTQyOC42IC05LjkgLTQxOS42IEwgLTYgLTQxNS42IEwgMCAtNDE5LjkgTCA2IC00MTUuNiBMIDkuOSAtNDE5LjYgQyA4LjUgLTQyOC42IDQuNCAtNDQzLjYgMCAtNDU5LjggWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTQ4NCBMLTUuNyAtNDU1IEw1LjcgLTQ1NSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjUiLz48L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTg3OCAxMTI0KSByb3RhdGUoLTIpIj48cGF0aCBkPSJNLTUgLTQyLjIgTDUgLTQyLjIgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTQ1LjggQyAtMzYuNCAtMjIuNCAtNzIuNyAtNC4yIC04MC44IDYuMiBMIC00MiAxOC43IEwgMCAyMS4xIEwgNDIgMTguNyBMIDgwLjggNi4yIEMgNzIuNyAtNC4yIDM2LjQgLTIyLjQgMCAtNDUuOCBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTQwLjQgQyAtMzIuMyAtMjMuOSAtNjMgLTguNCAtNzIuNyAxIEwgLTQ0LjQgNS4yIEwgMCAzLjcgTCA0NC40IDUuMiBMIDcyLjcgMSBDIDYzIC04LjQgMzIuMyAtMjMuOSAwIC00MC40IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMyIvPjxwYXRoIGQ9Ik0wIC04Ny41IEMgLTMwLjEgLTY0LjkgLTYwLjMgLTQ3LjQgLTY3IC0zNy40IEwgLTM0LjggLTI1LjMgTCAwIC0yMy45IEwgMzQuOCAtMjUuMyBMIDY3IC0zNy40IEMgNjAuMyAtNDcuNCAzMC4xIC02NC45IDAgLTg3LjUgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC04Mi40IEMgLTI2LjggLTY2LjQgLTUyLjIgLTUxLjQgLTYwLjMgLTQyLjQgTCAtMzYuOCAtMzguNCBMIDAgLTQwLjQgTCAzNi44IC0zOC40IEwgNjAuMyAtNDIuNCBDIDUyLjIgLTUxLjQgMjYuOCAtNjYuNCAwIC04Mi40IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0xMjkuMiBDIC0yNyAtMTA2LjIgLTUzLjkgLTg4LjMgLTU5LjkgLTc4IEwgLTMxLjIgLTY1LjcgTCAwIC02OC45IEwgMzEuMiAtNjUuNyBMIDU5LjkgLTc4IEMgNTMuOSAtODguMyAyNyAtMTA2LjIgMCAtMTI5LjIgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0xMjQuNCBDIC0yNCAtMTA3LjcgLTQ2LjggLTkyLjQgLTUzLjkgLTgzLjEgTCAtMzMgLTc5LjEgTCAwIC04NC42IEwgMzMgLTc5LjEgTCA1My45IC04My4xIEMgNDYuOCAtOTIuNCAyNCAtMTA3LjcgMCAtMTI0LjQgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTE3MSBDIC0yMCAtMTUxLjkgLTQwIC0xMzcuMSAtNDQuNCAtMTI4LjYgTCAtMjMuMSAtMTE4LjUgTCAwIC0xMTMuOSBMIDIzLjEgLTExOC41IEwgNDQuNCAtMTI4LjYgQyA0MCAtMTM3LjEgMjAgLTE1MS45IDAgLTE3MSBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTE2Ni40IEMgLTE3LjggLTE1My4yIC0zNC43IC0xNDAuNSAtNDAgLTEzMi45IEwgLTI0LjQgLTEyOS41IEwgMCAtMTI4LjcgTCAyNC40IC0xMjkuNSBMIDQwIC0xMzIuOSBDIDM0LjcgLTE0MC41IDE3LjggLTE1My4yIDAgLTE2Ni40IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0yMTIuNyBDIC0xNy4zIC0xOTYuMSAtMzQuNSAtMTgzLjEgLTM4LjQgLTE3NS44IEwgLTIwIC0xNjYuOSBMIDAgLTE1OC45IEwgMjAgLTE2Ni45IEwgMzguNCAtMTc1LjggQyAzNC41IC0xODMuMSAxNy4zIC0xOTYuMSAwIC0yMTIuNyBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTIwOC40IEMgLTE1LjMgLTE5Ny4yIC0yOS45IC0xODYuMSAtMzQuNSAtMTc5LjUgTCAtMjEuMSAtMTc2LjUgTCAwIC0xNzIuOSBMIDIxLjEgLTE3Ni41IEwgMzQuNSAtMTc5LjUgQyAyOS45IC0xODYuMSAxNS4zIC0xOTcuMiAwIC0yMDguNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMjU0LjQgQyAtMTMuNiAtMjQwLjEgLTI3LjIgLTIyOSAtMzAuMyAtMjIyLjYgTCAtMTUuNyAtMjE1IEwgMCAtMjAzLjkgTCAxNS43IC0yMTUgTCAzMC4zIC0yMjIuNiBDIDI3LjIgLTIyOSAxMy42IC0yNDAuMSAwIC0yNTQuNCBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTI1MC40IEMgLTEyLjEgLTI0MS4xIC0yMy42IC0yMzEuNSAtMjcuMiAtMjI1LjggTCAtMTYuNiAtMjIzLjIgTCAwIC0yMTcgTCAxNi42IC0yMjMuMiBMIDI3LjIgLTIyNS44IEMgMjMuNiAtMjMxLjUgMTIuMSAtMjQxLjEgMCAtMjUwLjQgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTI5Ni4yIEMgLTguMSAtMjc4LjUgLTE2LjIgLTI2NC43IC0xOC4xIC0yNTYuOSBMIC05LjQgLTI0Ny40IEwgMCAtMjQ4LjkgTCA5LjQgLTI0Ny40IEwgMTguMSAtMjU2LjkgQyAxNi4yIC0yNjQuNyA4LjEgLTI3OC41IDAgLTI5Ni4yIFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMjkyLjQgQyAtNy4yIC0yNzkuNyAtMTQuMSAtMjY3LjkgLTE2LjIgLTI2MC44IEwgLTkuOSAtMjU3LjcgTCAwIC0yNjEuMiBMIDkuOSAtMjU3LjcgTCAxNi4yIC0yNjAuOCBDIDE0LjEgLTI2Ny45IDcuMiAtMjc5LjcgMCAtMjkyLjQgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTMzNy45IEMgLTMuMyAtMzI1IC02LjUgLTMxNSAtNy4yIC0zMDkuMyBMIC0zLjggLTMwMi40IEwgMCAtMjkzLjkgTCAzLjggLTMwMi40IEwgNy4yIC0zMDkuMyBDIDYuNSAtMzE1IDMuMyAtMzI1IDAgLTMzNy45IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMzM0LjQgQyAtMi45IC0zMjUuOSAtNS42IC0zMTcuMyAtNi41IC0zMTIuMiBMIC00IC0zMDkuOSBMIDAgLTMwNS40IEwgNCAtMzA5LjkgTCA2LjUgLTMxMi4yIEMgNS42IC0zMTcuMyAyLjkgLTMyNS45IDAgLTMzNC40IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0zNTIgTC00LjEgLTMzMC45IEw0LjEgLTMzMC45IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuNSIvPjwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNzEyIDExNDIpIHJvdGF0ZSgtMykiPjxwYXRoIGQ9Ik0tNSAtMjMuNSBMNSAtMjMuNSBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMjUuNSBDIC0xOCAtMTMuNSAtMzYgLTQuMiAtNDAgMS4xIEwgLTIwLjggNy41IEwgMCAxMS44IEwgMjAuOCA3LjUgTCA0MCAxLjEgQyAzNiAtNC4yIDE4IC0xMy41IDAgLTI1LjUgWiIgZmlsbD0iIzA1MGMxNyIvPjxwYXRoIGQ9Ik0wIC0yMi41IEMgLTE2IC0xNC4zIC0zMS4yIC02LjMgLTM2IC0xLjUgTCAtMjIgMC42IEwgMCAyLjEgTCAyMiAwLjYgTCAzNiAtMS41IEMgMzEuMiAtNi4zIDE2IC0xNC4zIDAgLTIyLjUgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTUyLjYgQyAtMTUuOCAtMzkuNiAtMzEuNSAtMjkuNCAtMzUgLTIzLjYgTCAtMTguMiAtMTYuNyBMIDAgLTE3LjUgTCAxOC4yIC0xNi43IEwgMzUgLTIzLjYgQyAzMS41IC0yOS40IDE1LjggLTM5LjYgMCAtNTIuNiBaIiBmaWxsPSIjMDUwYzE3Ii8+PHBhdGggZD0iTTAgLTQ5LjggQyAtMTQgLTQwLjQgLTI3LjMgLTMxLjggLTMxLjUgLTI2LjUgTCAtMTkuMyAtMjQuMiBMIDAgLTI2LjYgTCAxOS4zIC0yNC4yIEwgMzEuNSAtMjYuNSBDIDI3LjMgLTMxLjggMTQgLTQwLjQgMCAtNDkuOCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNzkuNyBDIC0xMi45IC02Ny42IC0yNS45IC01OC4zIC0yOC43IC01Mi45IEwgLTE0LjkgLTQ2LjUgTCAwIC00Ni43IEwgMTQuOSAtNDYuNSBMIDI4LjcgLTUyLjkgQyAyNS45IC01OC4zIDEyLjkgLTY3LjYgMCAtNzkuNyBaIiBmaWxsPSIjMDUwYzE3Ii8+PHBhdGggZD0iTTAgLTc3LjEgQyAtMTEuNSAtNjguNSAtMjIuNCAtNjAuNCAtMjUuOSAtNTUuNiBMIC0xNS44IC01My40IEwgMCAtNTUuMyBMIDE1LjggLTUzLjQgTCAyNS45IC01NS42IEMgMjIuNCAtNjAuNCAxMS41IC02OC41IDAgLTc3LjEgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTEwNi44IEMgLTExLjYgLTk3LjQgLTIzLjIgLTkwLjEgLTI1LjggLTg1LjkgTCAtMTMuNCAtODAuOSBMIDAgLTc1LjkgTCAxMy40IC04MC45IEwgMjUuOCAtODUuOSBDIDIzLjIgLTkwLjEgMTEuNiAtOTcuNCAwIC0xMDYuOCBaIiBmaWxsPSIjMDUwYzE3Ii8+PHBhdGggZD0iTTAgLTEwNC40IEMgLTEwLjMgLTk4LjEgLTIwLjEgLTkxLjggLTIzLjIgLTg4IEwgLTE0LjIgLTg2LjQgTCAwIC04NCBMIDE0LjIgLTg2LjQgTCAyMy4yIC04OCBDIDIwLjEgLTkxLjggMTAuMyAtOTguMSAwIC0xMDQuNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMTMzLjkgQyAtNi43IC0xMjUuMSAtMTMuNCAtMTE4LjMgLTE0LjkgLTExNC40IEwgLTcuNyAtMTA5LjcgTCAwIC0xMDUuMiBMIDcuNyAtMTA5LjcgTCAxNC45IC0xMTQuNCBDIDEzLjQgLTExOC4zIDYuNyAtMTI1LjEgMCAtMTMzLjkgWiIgZmlsbD0iIzA1MGMxNyIvPjxwYXRoIGQ9Ik0wIC0xMzEuNiBDIC02IC0xMjUuNyAtMTEuNiAtMTE5LjkgLTEzLjQgLTExNi40IEwgLTguMiAtMTE0LjggTCAwIC0xMTIuNyBMIDguMiAtMTE0LjggTCAxMy40IC0xMTYuNCBDIDExLjYgLTExOS45IDYgLTEyNS43IDAgLTEzMS42IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0xNjEgQyAtNC4zIC0xNTIuMyAtOC42IC0xNDUuNCAtOS42IC0xNDEuNSBMIC01IC0xMzYuOSBMIDAgLTEzNC40IEwgNSAtMTM2LjkgTCA5LjYgLTE0MS41IEMgOC42IC0xNDUuNCA0LjMgLTE1Mi4zIDAgLTE2MSBaIiBmaWxsPSIjMDUwYzE3Ii8+PHBhdGggZD0iTTAgLTE1OC45IEMgLTMuOCAtMTUyLjkgLTcuNSAtMTQ3IC04LjYgLTE0My41IEwgLTUuMyAtMTQxLjkgTCAwIC0xNDEuMyBMIDUuMyAtMTQxLjkgTCA4LjYgLTE0My41IEMgNy41IC0xNDcgMy44IC0xNTIuOSAwIC0xNTguOSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMTg4LjIgQyAtMS43IC0xNzguMyAtMy40IC0xNzAuNiAtMy44IC0xNjYuMiBMIC0yIC0xNjAuOSBMIDAgLTE2My43IEwgMiAtMTYwLjkgTCAzLjggLTE2Ni4yIEMgMy40IC0xNzAuNiAxLjcgLTE3OC4zIDAgLTE4OC4yIFoiIGZpbGw9IiMwNTBjMTciLz48cGF0aCBkPSJNMCAtMTg2LjIgQyAtMS41IC0xNzguOSAtMyAtMTcyLjMgLTMuNCAtMTY4LjQgTCAtMi4xIC0xNjYuNiBMIDAgLTE3MCBMIDIuMSAtMTY2LjYgTCAzLjQgLTE2OC40IEMgMyAtMTcyLjMgMS41IC0xNzguOSAwIC0xODYuMiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMTk2IEwtMi4zIC0xODQuMiBMMi4zIC0xODQuMiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjQiLz48L2c+CjwvZz48ZyBmaWx0ZXI9InVybCgjZG9mNCkiPjxwYXRoIGQ9Ik0zMCA2NjggUSAxNDEgNzA3IDI1MiA2MzgiIHN0cm9rZT0iIzA2MGMxNiIgc3Ryb2tlLXdpZHRoPSIxLjYiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSIzMCIgY3k9IjY2OCIgcj0iMjMuNCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iNjY4IiByPSIxMC43IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMzAiIGN5PSI2NjgiIHI9IjUiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIzMCIgY3k9IjY2OCIgcj0iMy4zIiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iNDQuOCIgY3k9IjY3Mi43IiByPSIyNC40IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iNDQuOCIgY3k9IjY3Mi43IiByPSIxMS4xIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iNDQuOCIgY3k9IjY3Mi43IiByPSI1LjIiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSI0NC44IiBjeT0iNjcyLjciIHI9IjMuNSIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjU5LjYiIGN5PSI2NzYuNSIgcj0iMjQuMSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjU5LjYiIGN5PSI2NzYuNSIgcj0iMTEiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSI1OS42IiBjeT0iNjc2LjUiIHI9IjUuMiIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjU5LjYiIGN5PSI2NzYuNSIgcj0iMy40IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iNzQuNCIgY3k9IjY3OS4zIiByPSIyMy43IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iNzQuNCIgY3k9IjY3OS4zIiByPSIxMC44IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iNzQuNCIgY3k9IjY3OS4zIiByPSI1LjEiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSI3NC40IiBjeT0iNjc5LjMiIHI9IjMuNCIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9Ijg5LjIiIGN5PSI2ODEuMSIgcj0iMjQuMiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9Ijg5LjIiIGN5PSI2ODEuMSIgcj0iMTEuMSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9Ijg5LjIiIGN5PSI2ODEuMSIgcj0iNS4yIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iODkuMiIgY3k9IjY4MS4xIiByPSIzLjUiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxMDQiIGN5PSI2ODIiIHI9IjE4LjkiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxMDQiIGN5PSI2ODIiIHI9IjguNyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjEwNCIgY3k9IjY4MiIgcj0iNC4xIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTA0IiBjeT0iNjgyIiByPSIyLjciIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxMTguOCIgY3k9IjY4MS45IiByPSIyMy4zIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTE4LjgiIGN5PSI2ODEuOSIgcj0iMTAuNyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjExOC44IiBjeT0iNjgxLjkiIHI9IjUiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxMTguOCIgY3k9IjY4MS45IiByPSIzLjMiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxMzMuNiIgY3k9IjY4MC45IiByPSIyMS44IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTMzLjYiIGN5PSI2ODAuOSIgcj0iMTAiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxMzMuNiIgY3k9IjY4MC45IiByPSI0LjciIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxMzMuNiIgY3k9IjY4MC45IiByPSIzLjEiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNDguNCIgY3k9IjY3OC45IiByPSIyMC45IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTQ4LjQiIGN5PSI2NzguOSIgcj0iOS42IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTQ4LjQiIGN5PSI2NzguOSIgcj0iNC41IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTQ4LjQiIGN5PSI2NzguOSIgcj0iMyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE2My4yIiBjeT0iNjc1LjkiIHI9IjIzLjkiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNjMuMiIgY3k9IjY3NS45IiByPSIxMC45IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTYzLjIiIGN5PSI2NzUuOSIgcj0iNS4xIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTYzLjIiIGN5PSI2NzUuOSIgcj0iMy40IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTc4IiBjeT0iNjcyIiByPSIyMy40IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTc4IiBjeT0iNjcyIiByPSIxMC43IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTc4IiBjeT0iNjcyIiByPSI1IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTc4IiBjeT0iNjcyIiByPSIzLjMiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxOTIuOCIgY3k9IjY2Ny4xIiByPSIyMC40IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTkyLjgiIGN5PSI2NjcuMSIgcj0iOS4zIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTkyLjgiIGN5PSI2NjcuMSIgcj0iNC40IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTkyLjgiIGN5PSI2NjcuMSIgcj0iMi45IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMjA3LjYiIGN5PSI2NjEuMyIgcj0iMjEuNiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjIwNy42IiBjeT0iNjYxLjMiIHI9IjkuOSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjIwNy42IiBjeT0iNjYxLjMiIHI9IjQuNiIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjIwNy42IiBjeT0iNjYxLjMiIHI9IjMuMSIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjIyMi40IiBjeT0iNjU0LjUiIHI9IjIwLjEiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIyMjIuNCIgY3k9IjY1NC41IiByPSI5LjIiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIyMjIuNCIgY3k9IjY1NC41IiByPSI0LjMiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIyMjIuNCIgY3k9IjY1NC41IiByPSIyLjkiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIyMzcuMiIgY3k9IjY0Ni43IiByPSIyMS40IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMjM3LjIiIGN5PSI2NDYuNyIgcj0iOS44IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMjM3LjIiIGN5PSI2NDYuNyIgcj0iNC42IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMjM3LjIiIGN5PSI2NDYuNyIgcj0iMy4xIiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMjUyIiBjeT0iNjM4IiByPSIyMy4yIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMjUyIiBjeT0iNjM4IiByPSIxMC42IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMjUyIiBjeT0iNjM4IiByPSI1IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMjUyIiBjeT0iNjM4IiByPSIzLjMiIGZpbGw9IiNmZmY4ZTgiLz48L2c+PGcgZmlsdGVyPSJ1cmwoI2RvZjQpIj48cGF0aCBkPSJNMTY1MiA2NDQgUSAxNzcwIDcwOSAxODg4IDY3MCIgc3Ryb2tlPSIjMDYwYzE2IiBzdHJva2Utd2lkdGg9IjEuNiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjE2NTIiIGN5PSI2NDQiIHI9IjI0LjgiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNjUyIiBjeT0iNjQ0IiByPSIxMS4zIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTY1MiIgY3k9IjY0NCIgcj0iNS4zIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTY1MiIgY3k9IjY0NCIgcj0iMy41IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTY2Ny43IiBjeT0iNjUyLjIiIHI9IjI0LjMiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNjY3LjciIGN5PSI2NTIuMiIgcj0iMTEuMSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE2NjcuNyIgY3k9IjY1Mi4yIiByPSI1LjIiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNjY3LjciIGN5PSI2NTIuMiIgcj0iMy41IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTY4My41IiBjeT0iNjU5LjUiIHI9IjE5LjMiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNjgzLjUiIGN5PSI2NTkuNSIgcj0iOC44IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTY4My41IiBjeT0iNjU5LjUiIHI9IjQuMSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE2ODMuNSIgY3k9IjY1OS41IiByPSIyLjgiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNjk5LjIiIGN5PSI2NjUuOCIgcj0iMjAuMiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE2OTkuMiIgY3k9IjY2NS44IiByPSI5LjMiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNjk5LjIiIGN5PSI2NjUuOCIgcj0iNC4zIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTY5OS4yIiBjeT0iNjY1LjgiIHI9IjIuOSIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE3MTQuOSIgY3k9IjY3MS4zIiByPSIyMy40IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTcxNC45IiBjeT0iNjcxLjMiIHI9IjEwLjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNzE0LjkiIGN5PSI2NzEuMyIgcj0iNSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE3MTQuOSIgY3k9IjY3MS4zIiByPSIzLjMiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNzMwLjciIGN5PSI2NzUuOCIgcj0iMjEuMyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE3MzAuNyIgY3k9IjY3NS44IiByPSI5LjgiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNzMwLjciIGN5PSI2NzUuOCIgcj0iNC42IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTczMC43IiBjeT0iNjc1LjgiIHI9IjMiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNzQ2LjQiIGN5PSI2NzkuNCIgcj0iMjIuNiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE3NDYuNCIgY3k9IjY3OS40IiByPSIxMC4zIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTc0Ni40IiBjeT0iNjc5LjQiIHI9IjQuOSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE3NDYuNCIgY3k9IjY3OS40IiByPSIzLjIiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNzYyLjEiIGN5PSI2ODIiIHI9IjIxLjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNzYyLjEiIGN5PSI2ODIiIHI9IjkuOSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE3NjIuMSIgY3k9IjY4MiIgcj0iNC42IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTc2Mi4xIiBjeT0iNjgyIiByPSIzLjEiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNzc3LjkiIGN5PSI2ODMuOCIgcj0iMjAuOSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE3NzcuOSIgY3k9IjY4My44IiByPSI5LjYiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNzc3LjkiIGN5PSI2ODMuOCIgcj0iNC41IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTc3Ny45IiBjeT0iNjgzLjgiIHI9IjMiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNzkzLjYiIGN5PSI2ODQuNiIgcj0iMTguMiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE3OTMuNiIgY3k9IjY4NC42IiByPSI4LjMiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNzkzLjYiIGN5PSI2ODQuNiIgcj0iMy45IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTc5My42IiBjeT0iNjg0LjYiIHI9IjIuNiIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE4MDkuMyIgY3k9IjY4NC40IiByPSIxOCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE4MDkuMyIgY3k9IjY4NC40IiByPSI4LjIiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxODA5LjMiIGN5PSI2ODQuNCIgcj0iMy45IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTgwOS4zIiBjeT0iNjg0LjQiIHI9IjIuNiIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE4MjUuMSIgY3k9IjY4My40IiByPSIyMS4xIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTgyNS4xIiBjeT0iNjgzLjQiIHI9IjkuNiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE4MjUuMSIgY3k9IjY4My40IiByPSI0LjUiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxODI1LjEiIGN5PSI2ODMuNCIgcj0iMyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE4NDAuOCIgY3k9IjY4MS40IiByPSIyMy4yIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTg0MC44IiBjeT0iNjgxLjQiIHI9IjEwLjYiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxODQwLjgiIGN5PSI2ODEuNCIgcj0iNSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE4NDAuOCIgY3k9IjY4MS40IiByPSIzLjMiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxODU2LjUiIGN5PSI2NzguNiIgcj0iMTguOCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE4NTYuNSIgY3k9IjY3OC42IiByPSI4LjYiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxODU2LjUiIGN5PSI2NzguNiIgcj0iNCIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE4NTYuNSIgY3k9IjY3OC42IiByPSIyLjciIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxODcyLjMiIGN5PSI2NzQuNyIgcj0iMjAuOSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE4NzIuMyIgY3k9IjY3NC43IiByPSI5LjYiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxODcyLjMiIGN5PSI2NzQuNyIgcj0iNC41IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTg3Mi4zIiBjeT0iNjc0LjciIHI9IjMiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxODg4IiBjeT0iNjcwIiByPSIyMC43IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTg4OCIgY3k9IjY3MCIgcj0iOS41IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTg4OCIgY3k9IjY3MCIgcj0iNC40IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTg4OCIgY3k9IjY3MCIgcj0iMyIgZmlsbD0iI2ZmZjhlOCIvPjwvZz48ZyBmaWx0ZXI9InVybCgjZG9mNCkiPjxwYXRoIGQ9Ik05NiA5NTIgUSAyMDMgOTczIDMxMCA5MTgiIHN0cm9rZT0iIzA2MGMxNiIgc3Ryb2tlLXdpZHRoPSIxLjYiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSI5NiIgY3k9Ijk1MiIgcj0iMTYuNiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9Ijk2IiBjeT0iOTUyIiByPSI3LjYiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSI5NiIgY3k9Ijk1MiIgcj0iMy42IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iOTYiIGN5PSI5NTIiIHI9IjIuNCIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjExNS41IiBjeT0iOTU1LjIiIHI9IjE2LjUiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxMTUuNSIgY3k9Ijk1NS4yIiByPSI3LjUiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxMTUuNSIgY3k9Ijk1NS4yIiByPSIzLjUiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxMTUuNSIgY3k9Ijk1NS4yIiByPSIyLjQiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxMzQuOSIgY3k9Ijk1Ny4xIiByPSIxNS4zIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTM0LjkiIGN5PSI5NTcuMSIgcj0iNyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjEzNC45IiBjeT0iOTU3LjEiIHI9IjMuMyIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjEzNC45IiBjeT0iOTU3LjEiIHI9IjIuMiIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE1NC40IiBjeT0iOTU3LjgiIHI9IjE2LjgiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNTQuNCIgY3k9Ijk1Ny44IiByPSI3LjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNTQuNCIgY3k9Ijk1Ny44IiByPSIzLjYiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNTQuNCIgY3k9Ijk1Ny44IiByPSIyLjQiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNzMuOCIgY3k9Ijk1Ny4yIiByPSIxNS45IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTczLjgiIGN5PSI5NTcuMiIgcj0iNy4zIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTczLjgiIGN5PSI5NTcuMiIgcj0iMy40IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTczLjgiIGN5PSI5NTcuMiIgcj0iMi4zIiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTkzLjMiIGN5PSI5NTUuNCIgcj0iMTYuNCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE5My4zIiBjeT0iOTU1LjQiIHI9IjcuNSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE5My4zIiBjeT0iOTU1LjQiIHI9IjMuNSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE5My4zIiBjeT0iOTU1LjQiIHI9IjIuMyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjIxMi43IiBjeT0iOTUyLjMiIHI9IjE4LjMiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIyMTIuNyIgY3k9Ijk1Mi4zIiByPSI4LjQiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIyMTIuNyIgY3k9Ijk1Mi4zIiByPSIzLjkiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIyMTIuNyIgY3k9Ijk1Mi4zIiByPSIyLjYiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIyMzIuMiIgY3k9Ijk0OCIgcj0iMTkuMSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjIzMi4yIiBjeT0iOTQ4IiByPSI4LjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIyMzIuMiIgY3k9Ijk0OCIgcj0iNC4xIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMjMyLjIiIGN5PSI5NDgiIHI9IjIuNyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjI1MS42IiBjeT0iOTQyLjMiIHI9IjE4LjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIyNTEuNiIgY3k9Ijk0Mi4zIiByPSI4LjUiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIyNTEuNiIgY3k9Ijk0Mi4zIiByPSI0IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMjUxLjYiIGN5PSI5NDIuMyIgcj0iMi43IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMjcxLjEiIGN5PSI5MzUuNSIgcj0iMTQuOSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjI3MS4xIiBjeT0iOTM1LjUiIHI9IjYuOCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjI3MS4xIiBjeT0iOTM1LjUiIHI9IjMuMiIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjI3MS4xIiBjeT0iOTM1LjUiIHI9IjIuMSIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjI5MC41IiBjeT0iOTI3LjQiIHI9IjE1LjYiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIyOTAuNSIgY3k9IjkyNy40IiByPSI3LjEiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIyOTAuNSIgY3k9IjkyNy40IiByPSIzLjMiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIyOTAuNSIgY3k9IjkyNy40IiByPSIyLjIiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIzMTAiIGN5PSI5MTgiIHI9IjE3LjUiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIzMTAiIGN5PSI5MTgiIHI9IjgiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIzMTAiIGN5PSI5MTgiIHI9IjMuNyIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjMxMCIgY3k9IjkxOCIgcj0iMi41IiBmaWxsPSIjZmZmOGU4Ii8+PC9nPjxnIGZpbHRlcj0idXJsKCNkb2Y0KSI+PHBhdGggZD0iTTE2MDAgOTM2IFEgMTczOCA5ODYgMTg3NiA5NjQiIHN0cm9rZT0iIzA2MGMxNiIgc3Ryb2tlLXdpZHRoPSIxLjYiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSIxNjAwIiBjeT0iOTM2IiByPSIxOC40IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTYwMCIgY3k9IjkzNiIgcj0iOC40IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTYwMCIgY3k9IjkzNiIgcj0iMy45IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTYwMCIgY3k9IjkzNiIgcj0iMi42IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTYyMS4yIiBjeT0iOTQzLjMiIHI9IjE2LjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNjIxLjIiIGN5PSI5NDMuMyIgcj0iNy42IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTYyMS4yIiBjeT0iOTQzLjMiIHI9IjMuNiIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE2MjEuMiIgY3k9Ijk0My4zIiByPSIyLjQiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNjQyLjUiIGN5PSI5NDkuNyIgcj0iMTkuOCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE2NDIuNSIgY3k9Ijk0OS43IiByPSI5IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTY0Mi41IiBjeT0iOTQ5LjciIHI9IjQuMiIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE2NDIuNSIgY3k9Ijk0OS43IiByPSIyLjgiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNjYzLjciIGN5PSI5NTUuMiIgcj0iMTUuMyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE2NjMuNyIgY3k9Ijk1NS4yIiByPSI3IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTY2My43IiBjeT0iOTU1LjIiIHI9IjMuMyIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE2NjMuNyIgY3k9Ijk1NS4yIiByPSIyLjIiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNjg0LjkiIGN5PSI5NjAiIHI9IjE3LjEiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNjg0LjkiIGN5PSI5NjAiIHI9IjcuOCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE2ODQuOSIgY3k9Ijk2MCIgcj0iMy43IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTY4NC45IiBjeT0iOTYwIiByPSIyLjQiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNzA2LjIiIGN5PSI5NjMuOCIgcj0iMTguNSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE3MDYuMiIgY3k9Ijk2My44IiByPSI4LjUiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNzA2LjIiIGN5PSI5NjMuOCIgcj0iNCIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE3MDYuMiIgY3k9Ijk2My44IiByPSIyLjYiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNzI3LjQiIGN5PSI5NjYuOCIgcj0iMTYuNiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE3MjcuNCIgY3k9Ijk2Ni44IiByPSI3LjYiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNzI3LjQiIGN5PSI5NjYuOCIgcj0iMy42IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTcyNy40IiBjeT0iOTY2LjgiIHI9IjIuNCIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE3NDguNiIgY3k9Ijk2OSIgcj0iMTUuMSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE3NDguNiIgY3k9Ijk2OSIgcj0iNi45IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTc0OC42IiBjeT0iOTY5IiByPSIzLjIiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNzQ4LjYiIGN5PSI5NjkiIHI9IjIuMiIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE3NjkuOCIgY3k9Ijk3MC4zIiByPSIxOC42IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTc2OS44IiBjeT0iOTcwLjMiIHI9IjguNSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE3NjkuOCIgY3k9Ijk3MC4zIiByPSI0IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTc2OS44IiBjeT0iOTcwLjMiIHI9IjIuNyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE3OTEuMSIgY3k9Ijk3MC43IiByPSIxNS40IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTc5MS4xIiBjeT0iOTcwLjciIHI9IjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNzkxLjEiIGN5PSI5NzAuNyIgcj0iMy4zIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTc5MS4xIiBjeT0iOTcwLjciIHI9IjIuMiIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE4MTIuMyIgY3k9Ijk3MC4zIiByPSIxNi4zIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTgxMi4zIiBjeT0iOTcwLjMiIHI9IjcuNSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE4MTIuMyIgY3k9Ijk3MC4zIiByPSIzLjUiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxODEyLjMiIGN5PSI5NzAuMyIgcj0iMi4zIiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTgzMy41IiBjeT0iOTY5LjEiIHI9IjE5LjEiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxODMzLjUiIGN5PSI5NjkuMSIgcj0iOC43IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTgzMy41IiBjeT0iOTY5LjEiIHI9IjQuMSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE4MzMuNSIgY3k9Ijk2OS4xIiByPSIyLjciIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxODU0LjgiIGN5PSI5NjciIHI9IjE5IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTg1NC44IiBjeT0iOTY3IiByPSI4LjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxODU0LjgiIGN5PSI5NjciIHI9IjQuMSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE4NTQuOCIgY3k9Ijk2NyIgcj0iMi43IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTg3NiIgY3k9Ijk2NCIgcj0iMTYuNCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE4NzYiIGN5PSI5NjQiIHI9IjcuNSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE4NzYiIGN5PSI5NjQiIHI9IjMuNSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE4NzYiIGN5PSI5NjQiIHI9IjIuMyIgZmlsbD0iI2ZmZjhlOCIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMjYgODI0KSBzY2FsZSgxKSI+CiAgICA8ZWxsaXBzZSBjeD0iMCIgY3k9IjE1MCIgcng9IjE3MCIgcnk9IjU0IiBmaWxsPSJ1cmwoI2xhbnRlcm5HbG93KSIgb3BhY2l0eT0iMC44NSIvPgogICAgPGVsbGlwc2UgY3g9IjAiIGN5PSI1NiIgcng9IjUyIiByeT0iMjAiIGZpbGw9IiNmZmUzYjAiIG9wYWNpdHk9IjAuMTQiLz4KICAgIDxwYXRoIGQ9Ik0tNCAtNjAgQyA4IC03OCwgLTggLTg4LCAyIC0xMDYiIHN0cm9rZT0iIzIyMmM0MiIgc3Ryb2tlLXdpZHRoPSIzIiBmaWxsPSJub25lIi8+CiAgICA8cGF0aCBkPSJNLTE4IC01MiBMMTggLTUyIEwyMyAtMzggTC0yMyAtMzggWiIgZmlsbD0iIzEyMTkyNyIvPgogICAgPHJlY3QgeD0iLTIxIiB5PSItNDAiIHdpZHRoPSI0MiIgaGVpZ2h0PSI4NCIgcng9IjUiIGZpbGw9IiMwZDE0MjAiLz4KICAgIDxyZWN0IHg9Ii0xNiIgeT0iLTMzIiB3aWR0aD0iMzIiIGhlaWdodD0iNzAiIHJ4PSIzIiBmaWxsPSJ1cmwoI2xhbnRlcm5HbGFzcykiLz4KICAgIDxwYXRoIGQ9Ik0tMTYgLTMzIEwxNiAzNyBNMTYgLTMzIEwtMTYgMzciIHN0cm9rZT0iIzFiMjQzNCIgc3Ryb2tlLXdpZHRoPSIyLjQiIG9wYWNpdHk9IjAuODUiLz4KICAgIDxyZWN0IHg9Ii0yNCIgeT0iNDIiIHdpZHRoPSI0OCIgaGVpZ2h0PSI4IiByeD0iMiIgZmlsbD0iIzEyMTkyNyIvPgogICAgPGVsbGlwc2UgY3g9IjAiIGN5PSIzIiByeD0iMTEiIHJ5PSIxNyIgZmlsbD0iI2ZmZjhlNCIvPgogICAgPGVsbGlwc2UgY3g9IjAiIGN5PSIzIiByeD0iMzAiIHJ5PSI0MCIgZmlsbD0iI2ZmY2Y4NiIgb3BhY2l0eT0iMC4zNCIgZmlsdGVyPSJ1cmwoI2RvZjE4KSIvPgogICAgPGVsbGlwc2UgY3g9IjAiIGN5PSIxNTAiIHJ4PSI4OCIgcnk9IjIyIiBmaWxsPSIjZmZkNzliIiBvcGFjaXR5PSIwLjEyIi8+CiAgPC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE4MzQgODM4KSBzY2FsZSgwLjg2KSI+CiAgICA8ZWxsaXBzZSBjeD0iMCIgY3k9IjE1MCIgcng9IjE3MCIgcnk9IjU0IiBmaWxsPSJ1cmwoI2xhbnRlcm5HbG93KSIgb3BhY2l0eT0iMC44NSIvPgogICAgPGVsbGlwc2UgY3g9IjAiIGN5PSI1NiIgcng9IjUyIiByeT0iMjAiIGZpbGw9IiNmZmUzYjAiIG9wYWNpdHk9IjAuMTQiLz4KICAgIDxwYXRoIGQ9Ik0tNCAtNjAgQyA4IC03OCwgLTggLTg4LCAyIC0xMDYiIHN0cm9rZT0iIzIyMmM0MiIgc3Ryb2tlLXdpZHRoPSIzIiBmaWxsPSJub25lIi8+CiAgICA8cGF0aCBkPSJNLTE4IC01MiBMMTggLTUyIEwyMyAtMzggTC0yMyAtMzggWiIgZmlsbD0iIzEyMTkyNyIvPgogICAgPHJlY3QgeD0iLTIxIiB5PSItNDAiIHdpZHRoPSI0MiIgaGVpZ2h0PSI4NCIgcng9IjUiIGZpbGw9IiMwZDE0MjAiLz4KICAgIDxyZWN0IHg9Ii0xNiIgeT0iLTMzIiB3aWR0aD0iMzIiIGhlaWdodD0iNzAiIHJ4PSIzIiBmaWxsPSJ1cmwoI2xhbnRlcm5HbGFzcykiLz4KICAgIDxwYXRoIGQ9Ik0tMTYgLTMzIEwxNiAzNyBNMTYgLTMzIEwtMTYgMzciIHN0cm9rZT0iIzFiMjQzNCIgc3Ryb2tlLXdpZHRoPSIyLjQiIG9wYWNpdHk9IjAuODUiLz4KICAgIDxyZWN0IHg9Ii0yNCIgeT0iNDIiIHdpZHRoPSI0OCIgaGVpZ2h0PSI4IiByeD0iMiIgZmlsbD0iIzEyMTkyNyIvPgogICAgPGVsbGlwc2UgY3g9IjAiIGN5PSIzIiByeD0iMTEiIHJ5PSIxNyIgZmlsbD0iI2ZmZjhlNCIvPgogICAgPGVsbGlwc2UgY3g9IjAiIGN5PSIzIiByeD0iMzAiIHJ5PSI0MCIgZmlsbD0iI2ZmY2Y4NiIgb3BhY2l0eT0iMC4zNCIgZmlsdGVyPSJ1cmwoI2RvZjE4KSIvPgogICAgPGVsbGlwc2UgY3g9IjAiIGN5PSIxNTAiIHJ4PSI4OCIgcnk9IjIyIiBmaWxsPSIjZmZkNzliIiBvcGFjaXR5PSIwLjEyIi8+CiAgPC9nPjxjaXJjbGUgY3g9IjEwMi45IiBjeT0iOTQ3LjYiIHI9IjEuMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMjk4LjgiIGN5PSI5NDIuMSIgcj0iMC41IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSI1MTYuMyIgY3k9IjEwMjQuNSIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTQxOC4zIiBjeT0iNzYxIiByPSIwLjkiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE3MTUuOCIgY3k9IjEwNDMuOCIgcj0iMC45IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIyOTMuOSIgY3k9IjEwMzkuNyIgcj0iMS4yIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMTcyLjUiIGN5PSI4MTYuMSIgcj0iMS4yIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxODYwLjIiIGN5PSI4MDIuOCIgcj0iMS4yIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI2NjIuNyIgY3k9IjgzNyIgcj0iMC43IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI2NjguNyIgY3k9Ijk2Ni40IiByPSIxLjQiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjI1My41IiBjeT0iOTI2LjgiIHI9IjEuMiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTE0OS43IiBjeT0iOTI1LjciIHI9IjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjQyLjMiIGN5PSI4MDUuNSIgcj0iMC43IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNzA3LjMiIGN5PSI4ODcuNCIgcj0iMC45IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMzU4IiBjeT0iOTk1LjMiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTMzNy4xIiBjeT0iODMxLjIiIHI9IjAuNyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTg1Ny41IiBjeT0iODYwLjEiIHI9IjAuNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMzMzLjUiIGN5PSI4MTAiIHI9IjEuMiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTM5NC42IiBjeT0iOTk0LjUiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iNzkuOCIgY3k9Ijc3NC42IiByPSIwLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE3NDQuMiIgY3k9Ijg2My40IiByPSIxLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjgyNi40IiBjeT0iMTAwNi44IiByPSIwLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE3MzMuOSIgY3k9IjgzOS45IiByPSIxLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9Ijk1OS4yIiBjeT0iOTA1LjEiIHI9IjAuNyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTgyMy41IiBjeT0iMTAwMC4xIiByPSIwLjciIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9Ijg2NS4zIiBjeT0iODk5LjkiIHI9IjEuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTQ0NCIgY3k9Ijg1NC4xIiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjExOC45IiBjeT0iOTUwIiByPSIwLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE0OS43IiBjeT0iMTA0MS45IiByPSIxLjQiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjgzNi4yIiBjeT0iODQwLjUiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iODAwLjIiIGN5PSI5NDMuNCIgcj0iMC42IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI1OTIuNiIgY3k9IjEwMDcuNCIgcj0iMS4zIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxMjM4LjgiIGN5PSIxMDE3LjIiIHI9IjAuNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iODg1IiBjeT0iODAwLjMiIHI9IjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE2ODAuNiIgY3k9IjgxMS43IiByPSIxLjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjQwMC44IiBjeT0iOTA4LjkiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iNTk0LjQiIGN5PSI5NTYuNCIgcj0iMS4yIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNTI2IiBjeT0iOTU5LjciIHI9IjEuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTA4My43IiBjeT0iNzY3LjUiIHI9IjAuOSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTc5MCIgY3k9Ijg1My4xIiByPSIwLjciIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjU2MC40IiBjeT0iOTA3IiByPSIwLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjEyMzIuNCIgY3k9IjEwMzcuNSIgcj0iMS4yIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxNDIyLjciIGN5PSI4NzMuNCIgcj0iMC42IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI5ODEuMSIgY3k9IjkwMi4xIiByPSIwLjgiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjQ1OC40IiBjeT0iODg2LjYiIHI9IjEuMiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTA3MS4zIiBjeT0iOTk5LjUiIHI9IjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9Ijc5Mi44IiBjeT0iNzk5LjQiIHI9IjEuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iOTUzLjQiIGN5PSIxMDQ3LjQiIHI9IjAuNyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNjIuNiIgY3k9Ijg5My4yIiByPSIxLjUiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE4NjEuMiIgY3k9Ijg0MC4xIiByPSIxLjUiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjYyMS43IiBjeT0iOTQxLjEiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTc0OS4xIiBjeT0iNzk0LjUiIHI9IjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjExNzEuMiIgY3k9IjgwMi4zIiByPSIwLjgiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjEyMTQuMiIgY3k9Ijk1OC41IiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE0NzUuNiIgY3k9Ijk4Ni44IiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEzNjMuOCIgY3k9Ijc3NS44IiByPSIxLjMiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjEzMzcuNiIgY3k9Ijk4NC4yIiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjcxNC4zIiBjeT0iODY0LjYiIHI9IjEuMyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTQ4NS45IiBjeT0iMTAxMy4yIiByPSIxLjMiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjQ0My44IiBjeT0iMTAxNC45IiByPSIxIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMDcyLjQiIGN5PSI5MTIuMyIgcj0iMS4zIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMjAxLjEiIGN5PSI3NzIiIHI9IjEuMyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTAzMiIgY3k9Ijk2Ni45IiByPSIwLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjExOTAuMSIgY3k9Ijk1Ny4xIiByPSIxLjQiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE1MTMiIGN5PSIxMDMwIiByPSIwLjkiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9Ijc4MC4xIiBjeT0iMTAyOC44IiByPSIwLjkiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjExNzEuOCIgY3k9IjgwMy43IiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjY2Mi41IiBjeT0iMTAwNC4yIiByPSIxLjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE2MTYuOCIgY3k9IjkyNSIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMjczLjciIGN5PSIxMDM4LjkiIHI9IjEuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTE1OS42IiBjeT0iMTAwNC41IiByPSIxLjQiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEwNTkuNyIgY3k9Ijk5My44IiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjU4MS4yIiBjeT0iMTAxNi4zIiByPSIxLjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjYzMi45IiBjeT0iOTE2IiByPSIxLjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE1NzEuMyIgY3k9Ijk1My41IiByPSIwLjUiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjEzMTEuNSIgY3k9IjgwMS4yIiByPSIxLjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjE1MjcuNCIgY3k9IjgwMiIgcj0iMC44IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxODg1LjciIGN5PSI4MjAuMyIgcj0iMC42IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxMzE5LjIiIGN5PSIxMDI2LjciIHI9IjEuMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTIxNCIgY3k9IjkzNyIgcj0iMS40IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSI0NjguMyIgY3k9Ijg5MS42IiByPSIxLjMiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjIzNC4zIiBjeT0iMTAzNi45IiByPSIxLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE2MTEiIGN5PSI4NDMuNiIgcj0iMS4yIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNzguMiIgY3k9IjkzNC45IiByPSIwLjciIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjI1Ni42IiBjeT0iNzgyLjYiIHI9IjEuMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTY2MS42IiBjeT0iMTAwNy41IiByPSIxIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNjQwLjciIGN5PSI5NTQuMyIgcj0iMS4xIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSI1OC44IiBjeT0iOTg4LjEiIHI9IjAuOCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTg0MC43IiBjeT0iODU3LjMiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMjY2LjciIGN5PSIxMDE3LjciIHI9IjEuMyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTQ5Ni44IiBjeT0iODgyLjUiIHI9IjEuMiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTQ3MC43IiBjeT0iOTExLjciIHI9IjAuOSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMjQyLjMiIGN5PSI5ODYuMiIgcj0iMC41IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI3MzQuMiIgY3k9Ijk2NC45IiByPSIxLjUiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE4NTAuMiIgY3k9Ijc4OS4yIiByPSIwLjUiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjU5Ni42IiBjeT0iMTAyNC41IiByPSIxLjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjQxMi40IiBjeT0iODE2LjYiIHI9IjAuNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTc1OS4xIiBjeT0iMTA0NC40IiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjEzMjguOCIgY3k9IjEwMzguNCIgcj0iMS41IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSI0NzkuNiIgY3k9IjEwMjQuOSIgcj0iMS40IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxODI5LjUiIGN5PSI3ODUuMiIgcj0iMC42IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSI4NTcuOSIgY3k9IjgzNi4zIiByPSIxLjUiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjExNjAuOSIgY3k9IjgwMi41IiByPSIxLjQiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE4ODAuNiIgY3k9Ijk4OS4yIiByPSIwLjkiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE2MzcuNCIgY3k9Ijc2Ny42IiByPSIxIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI5NTAiIGN5PSI5OTAuMSIgcj0iMC44IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMjIxLjQiIGN5PSI5NDIuNCIgcj0iMC45IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxODAxLjciIGN5PSI4ODMuOCIgcj0iMS4zIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxNDk2LjciIGN5PSI3OTUuNCIgcj0iMS4zIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMDM0LjkiIGN5PSI5MDcuMiIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTY5NS40IiBjeT0iOTkxLjciIHI9IjAuOCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMzE2LjQiIGN5PSIxMDE3LjgiIHI9IjEuMyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iNzIuOSIgY3k9Ijg5NC4yIiByPSIxLjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjEzMjQuOSIgY3k9IjgxOS41IiByPSIxLjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjExNDUuNiIgY3k9IjEwNTUuNiIgcj0iMC44IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMDE1LjEiIGN5PSI4OTYuNCIgcj0iMC43IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMDM3LjMiIGN5PSIxMDE1IiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjE0NjcuNSIgY3k9IjEwNTEuOSIgcj0iMS4zIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMTg2LjEiIGN5PSI5OTYuMiIgcj0iMS4xIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSI1NjcuNyIgY3k9Ijg0NS44IiByPSIxLjUiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjQyNy44IiBjeT0iOTYwIiByPSIxLjQiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE0MjciIGN5PSI5MTUuNSIgcj0iMS4yIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxODA0LjgiIGN5PSI4MDMuMSIgcj0iMS4yIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNjYuNCIgY3k9Ijc3MC41IiByPSIxLjMiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE1NTQuOSIgY3k9IjEwMDIuMiIgcj0iMS42IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIzODciIGN5PSI4NTMuNCIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNzY1LjIiIGN5PSI5NTIuNiIgcj0iMS4xIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNTIwIiBjeT0iODAyLjIiIHI9IjEuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMzY3LjkiIGN5PSI4NjAiIHI9IjEuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTcwNi41IiBjeT0iOTU0LjkiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGcgZmlsdGVyPSJ1cmwoI2RvZjQwKSI+CiAgPGVsbGlwc2UgY3g9Ijk2MCIgY3k9IjYyMCIgcng9IjcyMCIgcnk9IjM2MCIgZmlsbD0iIzAyMDYwZiIgb3BhY2l0eT0iMC40Ii8+CiAgPGVsbGlwc2UgY3g9Ijk2MCIgY3k9IjU0MCIgcng9Ijk4MCIgcnk9IjMwMCIgZmlsbD0iIzAzMDgxMiIgb3BhY2l0eT0iMC4xOCIvPgo8L2c+PHJlY3Qgd2lkdGg9IjE5MjAiIGhlaWdodD0iMTA4MCIgZmlsbD0idXJsKCN2aWduZXR0ZSkiLz48L3N2Zz4=';


/* ======================= 70-ui.js ======================= */
﻿/*******************************************************************************
 * Part 7/9: screen shell — scene layers, header, sidebar, 31 gifts, detail
 * panel, bottom progress bar and the Favourites / Settings / About views.
 *
 * The screen never rebuilds itself: views are pre-built once and toggled, gifts
 * are built once and only get state classes, texts are written only on change.
 ******************************************************************************/

function Screen(ctx) {
  this.ctx = ctx;
  this.root = null;
  this.refs = {};
  this.view = 'calendar';
  this.selected = 1;
  this.runtime = {};
  this.filmOpen = false;
  this._lastClock = '';
  this._lastDate = '';
  this._lastProgress = -1;
  this._imgNodes = [];
  this._unbind = [];
  this._confirmReset = 0;
  this._destroyed = false;
  this._toastTimers = [];
}

/* ------------------------------------------------------------- building -- */

Screen.prototype.build = function () {
  if (this.root) return this.root;
  var self = this;
  var root = el('div', 'ac-root');
  root.setAttribute('data-ac', 'root');
  this.root = root;
  this.refs.root = root;

  /* ---- background layers (viewport sized, not scaled with the stage) ---- */
  var scene = el('div', 'ac-scene');
  if (window.__AC_SCENE_DATA_URI) {
    scene.style.backgroundImage = 'url("' + window.__AC_SCENE_DATA_URI + '")';
  }
  root.appendChild(scene);

  var tint = el('div', 'ac-scene-tint');
  root.appendChild(tint);

  var aurora = el('div', 'ac-aurora');
  root.appendChild(aurora);

  var bokeh = el('div', 'ac-bokeh');
  for (var b = 0; b < 8; b++) bokeh.appendChild(el('i'));
  root.appendChild(bokeh);

  var canvas = el('canvas', 'ac-snow');
  root.appendChild(canvas);
  this.refs.snowCanvas = canvas;

  root.appendChild(el('div', 'ac-vignette'));

  /* ------------------------------- stage -------------------------------- */
  var stage = el('div', 'ac-stage');
  root.appendChild(stage);
  this.refs.stage = stage;

  /* ------------------------------- header ------------------------------- */
  var top = el('header', 'ac-top');
  stage.appendChild(top);

  var brand = el('div', 'ac-brand');
  var brandIco = el('span', 'ac-brand__ico');
  brandIco.innerHTML = icon('snowflake', 40);
  brand.appendChild(brandIco);
  var brandTxt = el('span', 'ac-brand__txt');
  brandTxt.innerHTML = '<b>ADVENT</b><b>CINEMA</b>';
  brand.appendChild(brandTxt);
  brand.appendChild(el('span', 'ac-brand__sub', '2026 · 31 ДЕНЬ'));
  top.appendChild(brand);

  var titles = el('div', 'ac-titles');
  var h1 = el('h1', 'ac-title', 'ADVENT CINEMA');
  h1.setAttribute('data-text', 'ADVENT CINEMA');
  titles.appendChild(h1);
  titles.appendChild(el('div', 'ac-subtitle', 'Рождественский календарь · 31 фильм'));
  top.appendChild(titles);

  var clocks = el('div', 'ac-clocks');
  var clockA = el('div', 'ac-clock');
  var cIcoA = el('div', 'ac-clock__ico');
  cIcoA.innerHTML = icon('calendar', 22);
  clockA.appendChild(cIcoA);
  var cBodyA = el('div', 'ac-clock__body');
  var clockLabelNode = el('div', 'ac-clock__label', 'До следующего подарка');
  cBodyA.appendChild(clockLabelNode);
  var clockVal = el('div', 'ac-clock__value', '--:--:--');
  cBodyA.appendChild(clockVal);
  clockA.appendChild(cBodyA);
  clocks.appendChild(clockA);

  var clockB = el('div', 'ac-clock ac-clock--date');
  var cIcoB = el('div', 'ac-clock__ico');
  cIcoB.innerHTML = icon('calendar', 22);
  clockB.appendChild(cIcoB);
  var cBodyB = el('div', 'ac-clock__body');
  var dateLabelNode = el('div', 'ac-clock__label', 'Сегодня');
  cBodyB.appendChild(dateLabelNode);
  var dateVal = el('div', 'ac-clock__value', '—');
  cBodyB.appendChild(dateVal);
  clockB.appendChild(cBodyB);
  clocks.appendChild(clockB);
  top.appendChild(clocks);
  this.refs.clockValue = clockVal;
  this.refs.clockLabel = clockLabelNode;
  this.refs.dateValue = dateVal;

  /* ------------------------------- content ------------------------------ */
  var content = el('div', 'ac-content');
  stage.appendChild(content);

  /* sidebar */
  var side = el('aside', 'ac-side');
  var nav = el('nav', 'ac-nav');
  var navItems = [
    { view: 'calendar', label: 'Календарь', ico: 'home' },
    { view: 'favourites', label: 'Избранное', ico: 'heart', badge: true },
    { view: 'settings', label: 'Настройки', ico: 'gear' },
    { view: 'about', label: 'О проекте', ico: 'info' },
  ];
  this.refs.navItems = {};
  for (var n = 0; n < navItems.length; n++) {
    (function (item, index) {
      var btn = el('button', 'ac-nav__item' + (index === 0 ? ' is-active' : ''));
      btn.setAttribute('data-view', item.view);
      btn.setAttribute('data-focus', '1');
      var ico = el('span', 'ac-nav__ico');
      ico.innerHTML = icon(item.ico, 24);
      btn.appendChild(ico);
      btn.appendChild(el('span', 'ac-nav__label', item.label));
      if (item.badge) {
        var badge = el('em', 'ac-nav__badge', '0');
        btn.appendChild(badge);
        self.refs.favBadge = badge;
      }
      btn.addEventListener('click', function () {
        self.setView(item.view);
        if (self.ctx.onView) self.ctx.onView(item.view);
      });
      nav.appendChild(btn);
      self.refs.navItems[item.view] = btn;
    })(navItems[n], n);
  }
  side.appendChild(nav);
  var sideNote = el('div', 'ac-side__note');
  sideNote.innerHTML = '31 декабря · 31 фильм<br>Подарок открывается раз в день';
  side.appendChild(sideNote);
  content.appendChild(side);
  this.refs.side = side;

  /* main */
  var main = el('main', 'ac-main');
  content.appendChild(main);
  this.refs.main = main;

  /* calendar view */
  var calView = el('section', 'ac-view ac-view--calendar is-on');
  calView.setAttribute('data-pane', 'calendar');
  var grid = el('div', 'ac-grid');
  calView.appendChild(grid);
  main.appendChild(calView);
  this.refs.calView = calView;
  this.refs.grid = grid;

  for (var day = 1; day <= DAYS; day++) {
    grid.appendChild(this.buildGift(day));
  }

  /* favourites view */
  var favView = el('section', 'ac-view ac-view--favs');
  favView.setAttribute('data-pane', 'favourites');
  var favHead = el('div', 'ac-view-head');
  favHead.appendChild(el('h2', 'ac-view-title', 'Избранное'));
  favHead.appendChild(el('span', 'ac-view-sub', 'сохранённые фильмы'));
  favView.appendChild(favHead);
  var favs = el('div', 'ac-favs');
  favView.appendChild(favs);
  var favEmpty = el('div', 'ac-empty');
  var favEmptyIco = el('div', 'ac-empty__ico');
  favEmptyIco.innerHTML = icon('heart', 44);
  favEmpty.appendChild(favEmptyIco);
  favEmpty.appendChild(el('div', 'ac-empty__title', 'Пока пусто'));
  favEmpty.appendChild(el('div', 'ac-empty__text', 'Откройте подарок дня и нажмите «В избранное» — фильм появится здесь.'));
  favView.appendChild(favEmpty);
  main.appendChild(favView);
  this.refs.favView = favView;
  this.refs.favs = favs;
  this.refs.favEmpty = favEmpty;

  /* settings view */
  var setView = el('section', 'ac-view ac-view--settings');
  setView.setAttribute('data-pane', 'settings');
  var setHead = el('div', 'ac-view-head');
  setHead.appendChild(el('h2', 'ac-view-title', 'Настройки'));
  setHead.appendChild(el('span', 'ac-view-sub', 'звук · снег · режим'));
  setView.appendChild(setHead);
  var settings = el('div', 'ac-settings');
  setView.appendChild(settings);
  main.appendChild(setView);
  this.refs.setView = setView;
  this.refs.settings = settings;
  this.buildSettings();

  /* about view */
  var aboutView = el('section', 'ac-view ac-view--about');
  aboutView.setAttribute('data-pane', 'about');
  var aboutHead = el('div', 'ac-view-head');
  aboutHead.appendChild(el('h2', 'ac-view-title', 'О проекте'));
  aboutHead.appendChild(el('span', 'ac-view-sub', 'ADVENT CINEMA 2026'));
  aboutView.appendChild(aboutHead);
  var about = el('div', 'ac-about');
  aboutView.appendChild(about);
  main.appendChild(aboutView);
  this.refs.aboutView = aboutView;
  this.refs.about = about;
  this.buildAbout();

  /* detail panel */
  content.appendChild(this.buildDetail());

  /* bottom bar */
  stage.appendChild(this.buildBottom());

  /* opening / film overlay */
  stage.appendChild(this.buildOverlay());

  var toast = el('div', 'ac-toast');
  stage.appendChild(toast);
  this.refs.toast = toast;

  return root;
};

Screen.prototype.buildGift = function (day) {
  var self = this;
  var movie = movieByDay(day);
  var cell = el('button', 'ac-cell');
  cell.setAttribute('data-day', String(day));
  cell.setAttribute('data-focus', '1');
  cell.setAttribute('data-pal', String(((day - 1) % 3) + 1));
  cell.setAttribute('aria-label', 'День ' + day);

  var gift = el('div', 'ac-gift');
  gift.appendChild(el('div', 'ac-gift__halo'));
  gift.appendChild(el('div', 'ac-gift__shadow'));
  gift.appendChild(el('div', 'ac-gift__body'));
  var lid = el('div', 'ac-gift__lid');
  gift.appendChild(lid);
  var bow = el('div', 'ac-gift__bow');
  bow.innerHTML = BOW_SVG;
  gift.appendChild(bow);
  gift.appendChild(el('div', 'ac-gift__num', String(day)));
  var state = el('div', 'ac-gift__state');
  state.innerHTML = icon('lock', 15);
  gift.appendChild(state);
  cell.appendChild(gift);

  cell.addEventListener('click', function () {
    self.selectDay(day, true);
    if (self.ctx.onGiftClick) self.ctx.onGiftClick(day);
  });
  cell.addEventListener('mouseenter', function () {
    if (self.ctx.onHover) self.ctx.onHover(day);
  });

  this.refs['cell' + day] = cell;
  this.refs['state' + day] = state;
  this.refs['gift' + day] = gift;
  this.refs['movie' + day] = movie;
  return cell;
};

Screen.prototype.buildDetail = function () {
  var self = this;
  var detail = el('aside', 'ac-detail');
  this.refs.detail = detail;

  var sign = el('div', 'ac-detail__sign', 'День 1');
  detail.appendChild(sign);
  this.refs.detailSign = sign;

  var body = el('div', 'ac-detail__body');
  detail.appendChild(body);

  var wrap = el('div', 'ac-detail__poster-wrap');
  var ph = el('div', 'ac-poster-ph');
  ph.innerHTML = icon('film', 46) + '<span>TMDB</span>';
  wrap.appendChild(ph);
  var img = el('img');
  img.setAttribute('alt', '');
  img.setAttribute('decoding', 'async');
  var loaded = false;
  img.addEventListener('load', function () {
    loaded = true;
    addCls(img, 'is-loaded');
  });
  img.addEventListener('error', function () {
    if (!loaded) {
      img.style.display = 'none';
      addCls(wrap, 'is-noposter');
    }
  });
  wrap.appendChild(img);
  wrap.appendChild(el('div', 'ac-detail__poster-shade'));
  var label = el('div', 'ac-detail__poster-label', '');
  wrap.appendChild(label);
  var hidden = el('div', 'ac-detail__hidden');
  var lockBig = el('div', 'ac-lock-big');
  lockBig.innerHTML = icon('lock', 36);
  hidden.appendChild(lockBig);
  hidden.appendChild(el('span', 'Сюрприз дня'));
  wrap.appendChild(hidden);
  body.appendChild(wrap);

  var genre = el('div', 'ac-detail__genre', '');
  body.appendChild(genre);
  var title = el('h2', 'ac-detail__title', '—');
  body.appendChild(title);
  var meta = el('div', 'ac-detail__meta');
  body.appendChild(meta);
  var tag = el('div', 'ac-detail__tag', '');
  body.appendChild(tag);
  var desc = el('div', 'ac-detail__desc', '');
  body.appendChild(desc);

  var actions = el('div', 'ac-detail__actions');
  var primary = el('button', 'ac-btn ac-btn--gold');
  primary.setAttribute('data-act', 'primary');
  primary.setAttribute('data-focus', '1');
  primary.addEventListener('click', function () {
    self.detailPrimary();
  });
  actions.appendChild(primary);
  var favBtn = el('button', 'ac-btn ac-btn--glass');
  favBtn.setAttribute('data-act', 'fav');
  favBtn.setAttribute('data-focus', '1');
  favBtn.addEventListener('click', function () {
    self.detailFav();
  });
  actions.appendChild(favBtn);
  detail.appendChild(actions);

  var note = el('div', 'ac-detail__note', '');
  detail.appendChild(note);

  this.refs.detailPoster = img;
  this.refs.detailPosterWrap = wrap;
  this.refs.detailLabel = label;
  this.refs.detailTitle = title;
  this.refs.detailGenre = genre;
  this.refs.detailMeta = meta;
  this.refs.detailTag = tag;
  this.refs.detailDesc = desc;
  this.refs.detailActions = actions;
  this.refs.detailPrimary = primary;
  this.refs.detailFav = favBtn;
  this.refs.detailNote = note;
  return detail;
};

Screen.prototype.buildBottom = function () {
  var self = this;
  var bottom = el('footer', 'ac-bottom');

  var progress = el('div', 'ac-progress');
  var pIco = el('div', 'ac-progress__ico');
  pIco.innerHTML = icon('gift', 26);
  progress.appendChild(pIco);
  var pLabel = el('div', 'ac-progress__label');
  pLabel.innerHTML = 'Открыто: <b data-opened>0</b> из 31';
  progress.appendChild(pLabel);
  var track = el('div', 'ac-progress__track');
  var fill = el('div', 'ac-progress__fill');
  track.appendChild(fill);
  progress.appendChild(track);
  bottom.appendChild(progress);
  this.refs.progressLabel = pLabel;
  this.refs.progressFill = fill;

  var modes = el('div', 'ac-modes');
  var testBtn = el('button', 'ac-mode');
  testBtn.setAttribute('data-mode', 'test');
  testBtn.setAttribute('data-focus', '1');
  testBtn.innerHTML = icon('beaker', 17) + '<span>Тестовый режим</span>';
  testBtn.addEventListener('click', function () {
    self.setMode('test');
    if (self.ctx.onMode) self.ctx.onMode('test');
  });
  modes.appendChild(testBtn);

  var festiveBtn = el('button', 'ac-mode is-on');
  festiveBtn.setAttribute('data-mode', 'festive');
  festiveBtn.setAttribute('data-focus', '1');
  festiveBtn.innerHTML = icon('check', 17) + '<span>Праздничный режим</span>';
  festiveBtn.addEventListener('click', function () {
    self.setMode('festive');
    if (self.ctx.onMode) self.ctx.onMode('festive');
  });
  modes.appendChild(festiveBtn);
  bottom.appendChild(modes);
  this.refs.testBtn = testBtn;
  this.refs.festiveBtn = festiveBtn;
  return bottom;
};

Screen.prototype.buildSettings = function () {
  var self = this;
  var box = this.refs.settings;
  box.innerHTML = '';
  this.refs.settingRows = [];

  function row(label, sub) {
    var r = el('div', 'ac-set-row');
    r.setAttribute('data-focus', '1');
    var l = el('div', 'ac-set-label');
    l.appendChild(el('b', '', label));
    if (sub) l.appendChild(el('span', '', sub));
    r.appendChild(l);
    return r;
  }

  /* snow intensity */
  var snowRow = row('Снегопад', 'Интенсивность снега на экране');
  var seg = el('div', 'ac-seg');
  var snowNames = ['Выкл', 'Тихо', 'Обычно', 'Густо'];
  var snowOpts = [];
  for (var i = 0; i < snowNames.length; i++) {
    (function (idx) {
      var opt = el('div', 'ac-seg__opt', snowNames[idx]);
      opt.setAttribute('data-val', String(idx));
      seg.appendChild(opt);
      snowOpts.push(opt);
      opt.addEventListener('click', function () {
        self.ctx.setSetting('snow', idx);
      });
    })(i);
  }
  snowRow.appendChild(seg);
  snowRow.setAttribute('data-set', 'snow');
  box.appendChild(snowRow);
  this.refs.settingRows.push({ key: 'snow', node: snowRow, type: 'seg', opts: snowOpts, min: 0, max: 3 });

  /* music toggle */
  var musicRow = row('Музыка', 'Тихая фоновая мелодия после первого нажатия');
  var musicToggle = el('div', 'ac-toggle');
  musicRow.appendChild(musicToggle);
  musicRow.setAttribute('data-set', 'musicOn');
  box.appendChild(musicRow);
  this.refs.settingRows.push({ key: 'musicOn', node: musicRow, type: 'toggle', toggle: musicToggle });

  /* music volume */
  var musicVol = row('Громкость музыки', 'По умолчанию 12%');
  var sliderA = this.buildSlider('music', musicVol);
  box.appendChild(musicVol);
  this.refs.settingRows.push({ key: 'music', node: musicVol, type: 'slider', slider: sliderA, min: 0, max: 100, step: 5 });

  /* sfx volume */
  var sfxVol = row('Громкость эффектов', 'Колокольчики, распаковка, магия');
  var sliderB = this.buildSlider('sfx', sfxVol);
  box.appendChild(sfxVol);
  this.refs.settingRows.push({ key: 'sfx', node: sfxVol, type: 'slider', slider: sliderB, min: 0, max: 100, step: 5 });

  /* animations */
  var animRow = row('Анимации', 'Отключите на слабых ТВ-приставках');
  var animToggle = el('div', 'ac-toggle');
  animRow.appendChild(animToggle);
  animRow.setAttribute('data-set', 'animations');
  box.appendChild(animRow);
  this.refs.settingRows.push({ key: 'animations', node: animRow, type: 'toggle', toggle: animToggle });

  /* auto open */
  var autoRow = row('Открывать при запуске', 'Показывать календарь сразу после старта Lampa');
  var autoToggle = el('div', 'ac-toggle');
  autoRow.appendChild(autoToggle);
  autoRow.setAttribute('data-set', 'autoOpen');
  box.appendChild(autoRow);
  this.refs.settingRows.push({ key: 'autoOpen', node: autoRow, type: 'toggle', toggle: autoToggle });

  /* reset progress */
  var resetRow = el('div', 'ac-set-row ac-set-row--action');
  resetRow.setAttribute('data-focus', '1');
  var rl = el('div', 'ac-set-label');
  var rb = el('b', '', 'Сбросить прогресс');
  var rs = el('span', '', 'Снять отметки со всех открытых подарков');
  rl.appendChild(rb);
  rl.appendChild(rs);
  resetRow.appendChild(rl);
  resetRow.setAttribute('data-set', 'reset');
  resetRow.addEventListener('click', function () {
    self.triggerReset();
  });
  box.appendChild(resetRow);
  this.refs.settingRows.push({ key: 'reset', node: resetRow, type: 'action', title: rb, sub: rs });
  this.refs.resetRow = resetRow;
  this.refs.resetTitle = rb;
};

Screen.prototype.buildSlider = function (key, parent) {
  var self = this;
  var wrap = el('div', 'ac-slider');
  var minus = el('button', 'ac-slider__btn', '−');
  var track = el('div', 'ac-slider__track');
  var fill = el('div', 'ac-slider__fill');
  track.appendChild(fill);
  var val = el('div', 'ac-slider__val', '0%');
  wrap.appendChild(minus);
  wrap.appendChild(track);
  wrap.appendChild(val);
  var plus = el('button', 'ac-slider__btn', '+');
  wrap.appendChild(plus);
  parent.appendChild(wrap);
  minus.addEventListener('click', function (e) {
    stopEvent(e);
    self.nudgeSlider(key, -5);
  });
  plus.addEventListener('click', function (e) {
    stopEvent(e);
    self.nudgeSlider(key, 5);
  });
  return { wrap: wrap, fill: fill, val: val, minus: minus, plus: plus };
};

Screen.prototype.nudgeSlider = function (key, delta) {
  var s = Store.settings();
  var v = clamp(toInt(s[key], 0) + delta, 0, 100);
  this.ctx.setSetting(key, v);
};

Screen.prototype.buildAbout = function () {
  var box = this.refs.about;
  box.innerHTML = '';
  var hero = el('div', 'ac-about__hero');
  var mark = el('div', 'ac-about__mark');
  mark.innerHTML = icon('snowflake', 48);
  hero.appendChild(mark);
  var htxt = el('div');
  htxt.appendChild(el('div', 'ac-about__name', 'ADVENT CINEMA 2026'));
  htxt.appendChild(el('div', 'ac-about__ver', 'версия ' + VERSION + ' · 31 день'));
  hero.appendChild(htxt);
  box.appendChild(hero);

  var text = el('div', 'ac-about__text');
  text.innerHTML =
    'Рождественский адвент-календарь для Lampa: 31 объёмный подарок, за каждым — один настоящий фильм, ' +
    'мультфильм или праздничный специальный выпуск. Открывайте по одному дню, собирайте избранное и смотрите ' +
    'кино через штатный плеер Lampa.';
  box.appendChild(text);

  var chips = el('div', 'ac-chips');
  var chipData = [
    ['calendar', '31 день — 31 фильм'],
    ['film', 'Данные и постеры TMDB'],
    ['snow', 'Живой снегопад'],
    ['volume', 'Звук без внешних файлов'],
    ['tv', 'Пульт и ТВ-разрешения'],
  ];
  for (var i = 0; i < chipData.length; i++) {
    var chip = el('div', 'ac-chip');
    chip.innerHTML = icon(chipData[i][0], 16) + '<span>' + chipData[i][1] + '</span>';
    chips.appendChild(chip);
  }
  box.appendChild(chips);

  var grid = el('div', 'ac-about__grid');
  var items = [
    ['Управление', 'Стрелки — навигация, Enter — открыть, Back — назад. Работает с пульта ТВ.'],
    ['Прогресс', 'Открытые дни сохраняются в памяти Lampa и не сбрасываются при перезапуске.'],
    ['Режимы', 'Праздничный открывает дни по календарю, тестовый — все 31 сразу.'],
    ['Звук', 'Музыка и эффекты синтезируются на месте, громкость настраивается отдельно.'],
    ['Производительность', 'Снег на canvas с адаптивным качеством, интерфейс не перерисовывается целиком.'],
    ['Данные', 'Идентификаторы, названия, рейтинги и постеры проверены через TMDB.'],
  ];
  for (var j = 0; j < items.length; j++) {
    var it = el('div', 'ac-about__item');
    it.appendChild(el('b', '', items[j][0]));
    it.appendChild(el('span', '', items[j][1]));
    grid.appendChild(it);
  }
  box.appendChild(grid);
  box.appendChild(el('div', 'ac-about__foot', 'Сделано для Lampa · ADVENT CINEMA 2026 · v' + VERSION));
};

/* ----------------------------------------------------------- gift state -- */

Screen.prototype.opened = function (day) {
  return Store.isOpened(day);
};

Screen.prototype.updateGift = function (day) {
  var cell = this.refs['cell' + day];
  var state = this.refs['state' + day];
  var gift = this.refs['gift' + day];
  if (!cell) return;
  var canOpen = this.ctx.canOpen(day);
  var isOpened = Store.isOpened(day);
  var isToday = this.ctx.today() === day;
  if (canOpen || isOpened) rmCls(cell, 'is-locked');
  else addCls(cell, 'is-locked');
  if (isOpened) addCls(cell, 'is-opened');
  else rmCls(cell, 'is-opened');
  if (isToday && this.ctx.mode() === 'festive') addCls(cell, 'is-today');
  else rmCls(cell, 'is-today');
  if (canOpen || isOpened) addCls(cell, 'is-openable');
  else rmCls(cell, 'is-openable');
  if (gift) {
    if (isToday && this.ctx.mode() === 'festive') addCls(gift, 'is-today');
    else rmCls(gift, 'is-today');
  }
  if (state) {
    if (isOpened) {
      state.innerHTML = icon('check', 15);
      rmCls(state, 'ac-gift__state--open');
      addCls(state, 'ac-gift__state--open');
    } else {
      state.innerHTML = icon(canOpen ? 'gift' : 'lock', 15);
      rmCls(state, 'ac-gift__state--open');
    }
  }
};

Screen.prototype.updateAllGifts = function () {
  for (var day = 1; day <= DAYS; day++) this.updateGift(day);
};

/* ------------------------------------------------------------- detail -- */

Screen.prototype.movieView = function (movie) {
  var extra = this.runtime[movie.id];
  if (!extra) return movie;
  var merged = {};
  for (var k in movie) if (Object.prototype.hasOwnProperty.call(movie, k)) merged[k] = movie[k];
  if (extra.overview) merged.o = extra.overview;
  if (extra.vote) merged.v = extra.vote;
  if (extra.poster) merged.p = extra.poster;
  return merged;
};

Screen.prototype.selectDay = function (day, scrollIntoView, skipPersist) {
  day = clamp(toInt(day, 1), 1, DAYS);
  this.selected = day;
  if (!skipPersist) Store.setLastDay(day);
  this.updateDetail();
  if (scrollIntoView) this.scrollGiftIntoView(day);
};

Screen.prototype.scrollGiftIntoView = function (day) {
  var cell = this.refs['cell' + day];
  if (!cell || !isFn(cell.scrollIntoView)) return;
  try {
    cell.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  } catch (e) {}
};

Screen.prototype.updateDetail = function () {
  var day = this.selected;
  var movie = this.movieView(movieByDay(day));
  var isOpened = Store.isOpened(day);
  var canOpen = this.ctx.canOpen(day);
  var detail = this.refs.detail;

  setText(this.refs.detailSign, 'День ' + day);

  var showPoster = isOpened || canOpen;
  var wrap = this.refs.detailPosterWrap;
  if (showPoster) {
    rmCls(wrap, 'is-hidden');
    var src = posterUrl(movie.p, 'w500');
    if (this.refs.detailPoster.getAttribute('src') !== src) {
      rmCls(this.refs.detailPoster, 'is-loaded');
      this.refs.detailPoster.style.display = '';
      this.refs.detailPoster.setAttribute('src', src);
    }
  } else {
    addCls(wrap, 'is-hidden');
  }

  if (showPoster) {
    setText(this.refs.detailGenre, movie.g);
    setText(this.refs.detailTitle, movie.t);
    this.refs.detailMeta.innerHTML = this.metaHtml(movie, false);
    setText(this.refs.detailTag, '«' + movie.tag + '»');
    setText(this.refs.detailDesc, truncate(movie.o, 190));
    setText(this.refs.detailLabel, isOpened ? 'Уже открыт' : 'Готов к открытию');
    rmCls(detail, 'is-locked');
    this.refs.detailPrimary.innerHTML = isOpened
      ? icon('play', 20) + '<span>Смотреть</span>'
      : icon('gift', 20) + '<span>Открыть подарок</span>';
    var fav = Store.isFav(movie.id);
    this.refs.detailFav.innerHTML = icon('heart', 20) + '<span>' + (fav ? 'В избранном' : 'В избранное') + '</span>';
    if (fav) addCls(this.refs.detailFav, 'is-fav is-on');
    else rmCls(this.refs.detailFav, 'is-fav is-on');
  } else {
    setText(this.refs.detailGenre, 'Подарок дня');
    setText(this.refs.detailTitle, 'Секретный подарок');
    this.refs.detailMeta.innerHTML = '<span>' + this.openDateLabel(day) + '</span>';
    setText(this.refs.detailTag, '«Каждый день — новый фильм»');
    setText(this.refs.detailDesc, 'Загляните в календарь в этот день, чтобы узнать, какой фильм спрятан в подарке.');
    setText(this.refs.detailLabel, '');
    addCls(detail, 'is-locked');
    setText(this.refs.detailNote, 'Подарок откроется ' + this.openDateLabel(day).toLowerCase());
  }
};

Screen.prototype.openDateLabel = function (day) {
  var d = new Date();
  var year = d.getMonth() === 11 ? d.getFullYear() : d.getFullYear();
  return day + ' декабря ' + year;
};

Screen.prototype.metaHtml = function (movie, withGenre) {
  var html = '';
  html += '<span>' + movie.y + '</span>';
  if (withGenre) html += '<i></i><span>' + escapeHtml(movie.g) + '</span>';
  html += '<i></i><span class="ac-star">' + icon('star', 15) + escapeHtml(String(movie.v)) + '</span>';
  if (movie.r) html += '<i></i><span>' + movie.r + ' мин</span>';
  return html;
};

Screen.prototype.detailPrimary = function () {
  var day = this.selected;
  var movie = this.movieView(movieByDay(day));
  if (Store.isOpened(day)) {
    this.ctx.watch(movie);
    return;
  }
  if (this.ctx.canOpen(day)) {
    this.ctx.openDay(day);
  } else {
    this.ctx.notify('Подарок откроется ' + this.openDateLabel(day).toLowerCase());
    this.ctx.sound('error');
  }
};

Screen.prototype.detailFav = function () {
  var movie = this.movieView(movieByDay(this.selected));
  if (!Store.isOpened(this.selected) && !this.ctx.canOpen(this.selected)) return;
  this.ctx.toggleFav(movie);
  this.updateDetail();
};

/* --------------------------------------------------------------- views -- */

Screen.prototype.setView = function (view) {
  if (['calendar', 'favourites', 'settings', 'about'].indexOf(view) < 0) view = 'calendar';
  this.view = view;
  var panes = {
    calendar: this.refs.calView,
    favourites: this.refs.favView,
    settings: this.refs.setView,
    about: this.refs.aboutView,
  };
  for (var k in panes) {
    if (!Object.prototype.hasOwnProperty.call(panes, k)) continue;
    if (k === view) addCls(panes[k], 'is-on');
    else rmCls(panes[k], 'is-on');
  }
  for (var v in this.refs.navItems) {
    if (!Object.prototype.hasOwnProperty.call(this.refs.navItems, v)) continue;
    if (v === view) addCls(this.refs.navItems[v], 'is-active');
    else rmCls(this.refs.navItems[v], 'is-active');
  }
  if (view === 'calendar') {
    rmCls(this.root, 'is-compact');
    this.refs.detail.style.display = '';
  } else {
    addCls(this.root, 'is-compact');
    this.refs.detail.style.display = 'none';
  }
  if (view === 'favourites') this.renderFavourites();
  if (view === 'settings') this.syncSettings();
  if (view === 'about') this.renderAboutStats();
};

Screen.prototype.renderAboutStats = function () {};

Screen.prototype.renderFavourites = function () {
  var list = Store.favMovies();
  var box = this.refs.favs;
  box.innerHTML = '';
  this.refs.favCards = [];
  if (this.refs.favBadge) {
    setText(this.refs.favBadge, String(list.length));
    if (list.length) addCls(this.refs.favBadge, 'is-on');
    else rmCls(this.refs.favBadge, 'is-on');
  }
  if (!list.length) {
    addCls(this.refs.favEmpty, 'is-on');
    this.refs.favEmpty.style.display = 'flex';
    return;
  }
  this.refs.favEmpty.style.display = 'none';
  var self = this;
  for (var i = 0; i < list.length; i++) {
    (function (movie) {
      var card = el('button', 'ac-fav-card');
      card.setAttribute('data-focus', '1');
      card.setAttribute('data-id', String(movie.id));
      var ph = el('div', 'ac-poster-ph');
      ph.innerHTML = icon('film', 34);
      card.appendChild(ph);
      var img = el('img');
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');
      img.setAttribute('alt', movie.t);
      img.setAttribute('src', thumbUrl(movie.p));
      card.appendChild(img);
      card.appendChild(el('span', 'ac-fav-card__t', movie.t));
      card.appendChild(el('span', 'ac-fav-card__m', movie.y + ' · ' + movie.g));
      card.addEventListener('click', function () {
        self.ctx.openFilm(movie);
      });
      box.appendChild(card);
      self.refs.favCards.push(card);
    })(list[i]);
  }
};

Screen.prototype.syncSettings = function () {
  var s = Store.settings();
  var rows = this.refs.settingRows || [];
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    if (row.type === 'seg') {
      for (var j = 0; j < row.opts.length; j++) {
        if (j === s[row.key]) addCls(row.opts[j], 'is-on');
        else rmCls(row.opts[j], 'is-on');
      }
    } else if (row.type === 'toggle') {
      if (s[row.key]) addCls(row.toggle, 'is-on');
      else rmCls(row.toggle, 'is-on');
    } else if (row.type === 'slider') {
      var v = clamp(toInt(s[row.key], 0), 0, 100);
      row.slider.fill.style.width = v + '%';
      setText(row.slider.val, v + '%');
    }
  }
  var badge = this.refs.favBadge;
  if (badge) {
    var count = Store.favs().length;
    setText(badge, String(count));
    if (count) addCls(badge, 'is-on');
    else rmCls(badge, 'is-on');
  }
};

Screen.prototype.triggerReset = function () {
  var title = this.refs.resetTitle;
  if (now() - this._confirmReset > 4000) {
    this._confirmReset = now();
    setText(title, 'Нажмите ещё раз для сброса');
    this.ctx.sound('nav');
    return;
  }
  this._confirmReset = 0;
  setText(title, 'Сбросить прогресс');
  this.ctx.resetProgress();
  this.ctx.notify('Прогресс сброшен');
  this.ctx.sound('back');
};

/* ----------------------------------------------------------- settings -- */

Screen.prototype.sliderByKey = function (key) {
  var rows = this.refs.settingRows || [];
  for (var i = 0; i < rows.length; i++) {
    if (rows[i].key === key && rows[i].type === 'slider') return rows[i];
  }
  return null;
};

Screen.prototype.applySettingRow = function (row, dir) {
  var s = Store.settings();
  if (row.type === 'seg') {
    var next = clamp(toInt(s[row.key], 0) + dir, row.min, row.max);
    this.ctx.setSetting(row.key, next);
  } else if (row.type === 'slider') {
    var v = clamp(toInt(s[row.key], 0) + dir * (row.step || 5), row.min, row.max);
    this.ctx.setSetting(row.key, v);
  } else if (row.type === 'toggle' && dir !== 0) {
    this.ctx.setSetting(row.key, !s[row.key]);
  } else if (row.type === 'action' && dir === 0) {
    this.triggerReset();
  }
};

Screen.prototype.setMode = function (mode) {
  if (mode === 'test') {
    addCls(this.refs.testBtn, 'is-on');
    rmCls(this.refs.festiveBtn, 'is-on');
  } else {
    addCls(this.refs.festiveBtn, 'is-on');
    rmCls(this.refs.testBtn, 'is-on');
  }
};

/* --------------------------------------------------------- clock/progress -- */

Screen.prototype.toast = function (text) {
  if (this._destroyed || !this.refs.toast || !text) return;
  var self = this;
  var item = el('div', 'ac-toast__item', text);
  this.refs.toast.appendChild(item);
  addCls(this.refs.toast, 'is-on');
  var id = setTimeout(function () {
    if (item.parentNode) item.parentNode.removeChild(item);
    if (!self.refs.toast || !self.refs.toast.childNodes.length) rmCls(self.refs.toast, 'is-on');
  }, 2600);
  this._toastTimers.push(id);
  if (this._toastTimers.length > 6) {
    var old = this._toastTimers.shift();
    clearTimeout(old);
  }
};

Screen.prototype.updateClock = function () {
  var d = new Date();
  var dateTxt = dateLabel(d);
  if (dateTxt !== this._lastDate) {
    this._lastDate = dateTxt;
    setText(this.refs.dateValue, dateTxt);
  }
  if (d.getMonth() !== 11) {
    // Not December yet: count down to 1 December of the current year.
    var target = new Date(d.getFullYear(), 11, 1, 0, 0, 0, 0);
    var ms = Math.max(0, target.getTime() - d.getTime());
    var days = Math.floor(ms / 86400000);
    var txt = days > 0 ? days + ' ' + declOfNum(days, ['день', 'дня', 'дней']) : countdownText(ms);
    setText(this.refs.clockLabel, 'До открытия календаря');
    if (txt !== this._lastClock) {
      this._lastClock = txt;
      setText(this.refs.clockValue, txt);
    }
    return;
  }
  var isLast = d.getDate() >= DAYS;
  var msLeft = msToMidnight(d);
  if (isLast) {
    setText(this.refs.clockLabel, 'До Нового года');
  } else {
    setText(this.refs.clockLabel, 'До следующего подарка');
  }
  var text = countdownText(msLeft);
  if (text !== this._lastClock) {
    this._lastClock = text;
    setText(this.refs.clockValue, text);
  }
};

Screen.prototype.updateProgress = function () {
  var count = Store.openedCount();
  if (count === this._lastProgress) return;
  this._lastProgress = count;
  this.refs.progressLabel.innerHTML = 'Открыто: <b data-opened>' + count + '</b> из ' + DAYS;
  this.refs.progressFill.style.width = Math.round((count / DAYS) * 100) + '%';
};

Screen.prototype.refresh = function () {
  this.updateAllGifts();
  this.updateDetail();
  this.updateProgress();
  this.syncSettings();
  if (this.view === 'favourites') this.renderFavourites();
  var count = Store.favs().length;
  if (this.refs.favBadge) {
    setText(this.refs.favBadge, String(count));
    if (count) addCls(this.refs.favBadge, 'is-on');
    else rmCls(this.refs.favBadge, 'is-on');
  }
};

/* --------------------------------------------------------------- layout -- */

Screen.prototype.layout = function () {
  var w = window.innerWidth || 1920;
  var h = window.innerHeight || 1080;
  var scale = Math.min(w / 1920, h / 1080);
  var left = Math.round((w - 1920 * scale) / 2);
  var top = Math.round((h - 1080 * scale) / 2);
  this.refs.stage.style.transform = 'translate3d(' + left + 'px,' + top + 'px,0) scale(' + scale + ')';
  if (this.refs.snowCanvas) {
    this.refs.snowCanvas.style.width = w + 'px';
    this.refs.snowCanvas.style.height = h + 'px';
  }
};

Screen.prototype.setAnimations = function (on) {
  if (on) rmCls(this.root, 'no-anim');
  else addCls(this.root, 'no-anim');
};

Screen.prototype.destroy = function () {
  this._destroyed = true;
  if (isFn(this.clearSequence)) this.clearSequence();
  for (var i = 0; i < this._unbind.length; i++) {
    try {
      this._unbind[i]();
    } catch (e) {}
  }
  this._unbind = [];
  if (this.root && this.root.parentNode) this.root.parentNode.removeChild(this.root);
  this.root = null;
  this.refs = {};
  this.runtime = {};
};


/* ======================= 75-overlay.js ======================= */
﻿/*******************************************************************************
 * Part 8/9: the gift-opening sequence and the film page.
 *
 * The sequence is a timed class cascade on one overlay: zoom -> shake -> lid ->
 * burst of light/particles -> poster card. Every step is skippable (Enter), the
 * timers are tracked and cleared on close, and the same overlay doubles as the
 * film page so no second screen has to be built.
 ******************************************************************************/

Screen.prototype.buildOverlay = function () {
  var self = this;
  var overlay = el('div', 'ac-open');
  overlay.setAttribute('aria-hidden', 'true');

  overlay.appendChild(el('div', 'ac-open__veil'));

  var scene = el('div', 'ac-open__scene');
  overlay.appendChild(scene);

  var beam = el('div', 'ac-open__beam');
  scene.appendChild(beam);
  var rays = el('div', 'ac-open__rays');
  scene.appendChild(rays);

  var gift = el('div', 'ac-open__gift');
  scene.appendChild(gift);
  var sparks = el('div', 'ac-open__sparks');
  scene.appendChild(sparks);

  var card = el('div', 'ac-open__card');
  scene.appendChild(card);

  var poster = el('div', 'ac-open__poster');
  var posterPh = el('div', 'ac-poster-ph');
  posterPh.innerHTML = icon('film', 56) + '<span>TMDB</span>';
  poster.appendChild(posterPh);
  var posterImg = el('img');
  posterImg.setAttribute('alt', '');
  posterImg.setAttribute('decoding', 'async');
  poster.appendChild(posterImg);
  card.appendChild(poster);

  var info = el('div', 'ac-open__info');
  var chip = el('div', 'ac-open__day', '');
  info.appendChild(chip);
  var title = el('h2', 'ac-open__title', '');
  info.appendChild(title);
  var meta = el('div', 'ac-open__meta');
  info.appendChild(meta);
  var tag = el('div', 'ac-open__tag', '');
  info.appendChild(tag);
  var desc = el('div', 'ac-open__desc', '');
  info.appendChild(desc);

  var actions = el('div', 'ac-open__actions');
  var watch = el('button', 'ac-btn ac-btn--gold');
  watch.setAttribute('data-focus', '1');
  watch.setAttribute('data-open-act', 'watch');
  watch.innerHTML = icon('play', 22) + '<span>Смотреть</span>';
  watch.addEventListener('click', function () {
    self.filmWatch();
  });
  actions.appendChild(watch);

  var fav = el('button', 'ac-btn ac-btn--glass');
  fav.setAttribute('data-focus', '1');
  fav.setAttribute('data-open-act', 'fav');
  fav.innerHTML = icon('heart', 22) + '<span>В избранное</span>';
  fav.addEventListener('click', function () {
    self.filmFav();
  });
  actions.appendChild(fav);

  var close = el('button', 'ac-btn ac-btn--ghost');
  close.setAttribute('data-focus', '1');
  close.setAttribute('data-open-act', 'close');
  close.innerHTML = icon('arrowLeft', 20) + '<span>Назад</span>';
  close.addEventListener('click', function () {
    self.closeOverlay();
  });
  actions.appendChild(close);

  info.appendChild(actions);
  var hint = el('div', 'ac-open__hint', 'Enter — пропустить · Back — закрыть');
  info.appendChild(hint);
  card.appendChild(info);

  this.refs.open = overlay;
  this.refs.openGift = gift;
  this.refs.openSparks = sparks;
  this.refs.openCard = card;
  this.refs.openPoster = posterImg;
  this.refs.openChip = chip;
  this.refs.openTitle = title;
  this.refs.openMeta = meta;
  this.refs.openTag = tag;
  this.refs.openDesc = desc;
  this.refs.openWatch = watch;
  this.refs.openFav = fav;
  this.refs.openClose = close;
  this.refs.openHint = hint;
  this._seqTimers = [];
  this._seqPlaying = false;
  this._film = null;
  return overlay;
};

Screen.prototype.makeGiftNode = function (day) {
  var gift = el('div', 'ac-gift');
  gift.appendChild(el('div', 'ac-gift__halo'));
  gift.appendChild(el('div', 'ac-gift__shadow'));
  gift.appendChild(el('div', 'ac-gift__body'));
  gift.appendChild(el('div', 'ac-gift__lid'));
  var bow = el('div', 'ac-gift__bow');
  bow.innerHTML = BOW_SVG;
  gift.appendChild(bow);
  gift.appendChild(el('div', 'ac-gift__num', String(day)));
  var state = el('div', 'ac-gift__state');
  state.innerHTML = icon('check', 15);
  addCls(state, 'ac-gift__state--open');
  gift.appendChild(state);
  return gift;
};

Screen.prototype.spawnSparks = function () {
  var box = this.refs.openSparks;
  if (!box) return;
  box.innerHTML = '';
  var count = 30;
  for (var i = 0; i < count; i++) {
    var p = el('i');
    var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    var dist = 180 + Math.random() * 420;
    var size = 5 + Math.random() * 12;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
    p.style.setProperty('--dy', Math.round(Math.sin(angle) * dist * 0.8) + 'px');
    p.style.setProperty('--sc', (0.4 + Math.random() * 1.1).toFixed(2));
    p.style.animationDelay = Math.round(Math.random() * 260) + 'ms';
    box.appendChild(p);
  }
};

Screen.prototype.clearSequence = function () {
  for (var i = 0; i < this._seqTimers.length; i++) clearTimeout(this._seqTimers[i]);
  this._seqTimers = [];
  this._seqPlaying = false;
};

Screen.prototype.seq = function (fn, ms) {
  var self = this;
  var id = setTimeout(function () {
    var idx = self._seqTimers.indexOf(id);
    if (idx >= 0) self._seqTimers.splice(idx, 1);
    if (self._destroyed) return;
    fn();
  }, ms);
  this._seqTimers.push(id);
  this._seqPlaying = true;
};

Screen.prototype.openGift = function (day, options) {
  if (this._destroyed) return;
  options = options || {};
  var self = this;
  var movie = this.movieView(movieByDay(day));
  var overlay = this.refs.open;
  if (!overlay) return;

  this.filmOpen = true;
  this._film = movie;
  this._filmDay = day;

  /* fill the card */
  setText(this.refs.openChip, 'День ' + day + ' · ' + movie.g);
  setText(this.refs.openTitle, movie.t);
  this.refs.openMeta.innerHTML = this.metaHtml(movie, false);
  setText(this.refs.openTag, '«' + movie.tag + '»');
  setText(this.refs.openDesc, truncate(movie.o, 320));
  this.refs.openPoster.setAttribute('src', posterUrl(movie.p, 'w780'));
  this.updateFavButton();
  this.refs.openHint.innerHTML = 'Enter — пропустить &nbsp;·&nbsp; Back — закрыть';

  /* reset classes */
  rmCls(overlay, 'is-zoom is-shake is-lid is-burst is-card is-fast');
  var fast = options.instant || !Store.settings().animations;
  if (fast) addCls(overlay, 'is-fast');
  addCls(overlay, 'is-on');
  overlay.setAttribute('aria-hidden', 'false');
  this.refs.openGift.innerHTML = '';
  this.refs.openGift.appendChild(this.makeGiftNode(day));
  this.spawnSparks();

  // Force a style recalculation so CSS transitions start from their initial
  // state even when the overlay was just re-opened.
  try {
    if (overlay.offsetWidth) void overlay.offsetWidth;
  } catch (e) {}

  if (options.instant) {
    addCls(overlay, 'is-burst is-lid is-card');
    this._seqPlaying = false;
    if (this.ctx.sound) this.ctx.sound('bell');
    return;
  }

  var k = fast ? 0.12 : 1;
  this.clearSequence();

  this.seq(function () {
    addCls(overlay, 'is-zoom');
    if (self.ctx.sound) self.ctx.sound('open');
  }, 60 * k);

  this.seq(function () {
    addCls(overlay, 'is-shake');
  }, 620 * k);

  this.seq(function () {
    addCls(overlay, 'is-lid');
    if (self.ctx.sound) self.ctx.sound('unwrap');
  }, 1240 * k);

  this.seq(function () {
    addCls(overlay, 'is-burst');
    if (self.ctx.sound) self.ctx.sound('magic');
  }, 1580 * k);

  this.seq(function () {
    addCls(overlay, 'is-card');
    if (self.ctx.sound) self.ctx.sound('bell');
    self._seqPlaying = false;
    self.refs.openHint.innerHTML = 'Enter — «Смотреть» &nbsp;·&nbsp; Back — закрыть';
  }, 1960 * k);

  // safety net: never leave the overlay without a usable card
  this.seq(function () {
    if (!hasCls(overlay, 'is-card')) {
      addCls(overlay, 'is-card');
      self._seqPlaying = false;
    }
  }, 4200 * k);
};

Screen.prototype.skipSequence = function () {
  if (!this.filmOpen) return false;
  if (!this._seqPlaying) return false;
  this.clearSequence();
  var overlay = this.refs.open;
  addCls(overlay, 'is-fast is-zoom is-shake is-lid is-burst is-card');
  this.refs.openHint.innerHTML = 'Enter — «Смотреть» &nbsp;·&nbsp; Back — закрыть';
  if (this.ctx.sound) this.ctx.sound('bell');
  return true;
};

Screen.prototype.openFilm = function (movie, options) {
  var day = movie.d || 0;
  if (day) {
    this.openGift(day, { instant: true });
    return;
  }
  // favourite that is not part of the 31-day list (defensive)
  this.filmOpen = true;
  this._film = movie;
  this._filmDay = 0;
  var overlay = this.refs.open;
  setText(this.refs.openChip, 'Фильм · ' + movie.g);
  setText(this.refs.openTitle, movie.t);
  this.refs.openMeta.innerHTML = this.metaHtml(movie, false);
  setText(this.refs.openTag, '«' + movie.tag + '»');
  setText(this.refs.openDesc, truncate(movie.o, 320));
  this.refs.openPoster.setAttribute('src', posterUrl(movie.p, 'w780'));
  this.updateFavButton();
  rmCls(overlay, 'is-fast');
  addCls(overlay, 'is-on is-burst is-lid is-card');
  overlay.setAttribute('aria-hidden', 'false');
};

Screen.prototype.updateFavButton = function () {
  var movie = this._film;
  if (!movie || !this.refs.openFav) return;
  var fav = Store.isFav(movie.id);
  this.refs.openFav.innerHTML = icon('heart', 22) + '<span>' + (fav ? 'В избранном' : 'В избранное') + '</span>';
  if (fav) addCls(this.refs.openFav, 'is-fav is-on');
  else rmCls(this.refs.openFav, 'is-fav is-on');
};

Screen.prototype.filmFav = function () {
  var movie = this._film;
  if (!movie) return;
  var added = this.ctx.toggleFav(movie);
  this.updateFavButton();
  if (this.refs.detailFav) this.updateDetail();
  this.ctx.notify(added ? 'Добавлено в избранное' : 'Удалено из избранного');
};

Screen.prototype.filmWatch = function () {
  var movie = this._film;
  if (!movie) return;
  this.ctx.watch(movie);
};

Screen.prototype.closeOverlay = function () {
  var overlay = this.refs.open;
  if (!overlay) return;
  this.clearSequence();
  rmCls(overlay, 'is-on is-zoom is-shake is-lid is-burst is-card is-fast');
  overlay.setAttribute('aria-hidden', 'true');
  this.filmOpen = false;
  this._film = null;
  this._filmDay = 0;
  this.refs.openSparks.innerHTML = '';
  this.refs.openGift.innerHTML = '';
  if (this.ctx.onOverlayClosed) this.ctx.onOverlayClosed();
};

Screen.prototype.overlayButtons = function () {
  if (!this.filmOpen) return [];
  var out = [];
  if (this.refs.openWatch) out.push(this.refs.openWatch);
  if (this.refs.openFav) out.push(this.refs.openFav);
  if (this.refs.openClose) out.push(this.refs.openClose);
  return out;
};


/* ======================= 80-nav.js ======================= */
﻿/*******************************************************************************
 * Part 9/10: navigation.
 *
 * One focus engine for the whole screen: sidebar, 7x5 gift grid, day panel,
 * bottom mode switch, settings list, favourites grid and the film overlay.
 * It listens to DOM keydown (capture phase) and also exposes Lampa controller
 * methods for devices that deliver remote events without key codes. A 110 ms
 * identical-action guard kills double triggers from those two sources — the
 * classic "gift opens twice" bug of TV plugins.
 ******************************************************************************/

var Nav = {
  screen: null,
  active: false,
  region: 'grid',
  idx: 0,
  focusedEl: null,
  _lastAction: '',
  _lastAt: 0,
  guardMs: 110,
  _bound: false,
  _unbind: [],
  _keyHandler: null,
  _controller: null,

  init: function (screen) {
    this.screen = screen;
    this.region = 'grid';
    this.idx = clamp(screen.selected - 1, 0, DAYS - 1);
    this.focusedEl = null;
    this.bindKeys();
    this.applyFocus(true);
  },

  /* -------------------------------------------------------------- keys -- */

  keyToAction: function (e) {
    var k = e.keyCode || e.which;
    switch (k) {
      case 37: return 'left';
      case 38: return 'up';
      case 39: return 'right';
      case 40: return 'down';
      case 13:
      case 32: return 'enter';
      case 8:
      case 27:
      case 461:
      case 10009: return 'back';
      default: break;
    }
    var key = e.key ? String(e.key) : '';
    if (key === 'ArrowLeft') return 'left';
    if (key === 'ArrowRight') return 'right';
    if (key === 'ArrowUp') return 'up';
    if (key === 'ArrowDown') return 'down';
    if (key === 'Enter' || key === ' ' || key === 'OK' || key === 'Select') return 'enter';
    if (key === 'Escape' || key === 'Backspace' || key === 'GoBack' || key === 'BrowserBack') return 'back';
    return '';
  },

  bindKeys: function () {
    if (this._bound) return;
    this._bound = true;
    var self = this;
    this._keyHandler = function (e) {
      if (!self.active || !self.screen || !self.screen.root) return;
      var action = self.keyToAction(e);
      if (!action) return;
      var target = e.target;
      // Let text inputs (none today, kept for safety) handle their own keys.
      if (target && target.tagName && /INPUT|TEXTAREA|SELECT/.test(target.tagName)) return;
      stopEvent(e);
      self.handle(action);
    };
    if (window.addEventListener) {
      window.addEventListener('keydown', this._keyHandler, true);
      this._unbind.push(function () {
        window.removeEventListener('keydown', self._keyHandler, true);
      });
    }
  },

  unbind: function () {
    for (var i = 0; i < this._unbind.length; i++) {
      try {
        this._unbind[i]();
      } catch (e) {}
    }
    this._unbind = [];
    this._bound = false;
    this._keyHandler = null;
  },

  /* --------------------------------------------------------- controller -- */

  controller: function () {
    if (this._controller) return this._controller;
    var self = this;
    this._controller = {
      toggle: function () {
        self.applyFocus(true);
      },
      update: function () {
        self.applyFocus(true);
      },
      start: function () {
        self.applyFocus(true);
      },
      up: function () {
        self.handle('up');
      },
      down: function () {
        self.handle('down');
      },
      left: function () {
        self.handle('left');
      },
      right: function () {
        self.handle('right');
      },
      enter: function () {
        self.handle('enter');
      },
      back: function () {
        self.handle('back');
        return true;
      },
      gone: function () {},
      stop: function () {},
    };
    return this._controller;
  },

  /* ---------------------------------------------------------- elements -- */

  sideEls: function () {
    var s = this.screen;
    return [
      s.refs.navItems.calendar,
      s.refs.navItems.favourites,
      s.refs.navItems.settings,
      s.refs.navItems.about,
    ];
  },

  gridEls: function () {
    var out = [];
    for (var d = 1; d <= DAYS; d++) out.push(this.screen.refs['cell' + d]);
    return out;
  },

  detailEls: function () {
    var s = this.screen;
    if (!s.refs.detailActions) return [];
    if (hasCls(s.refs.detail, 'is-locked')) return [];
    return [s.refs.detailPrimary, s.refs.detailFav];
  },

  bottomEls: function () {
    return [this.screen.refs.testBtn, this.screen.refs.festiveBtn];
  },

  viewEls: function () {
    var s = this.screen;
    if (s.view === 'settings') {
      var rows = [];
      for (var i = 0; i < s.refs.settingRows.length; i++) rows.push(s.refs.settingRows[i].node);
      return rows;
    }
    if (s.view === 'favourites') return s.refs.favCards || [];
    return [];
  },

  elsFor: function (region) {
    if (region === 'side') return this.sideEls();
    if (region === 'grid') return this.gridEls();
    if (region === 'detail') return this.detailEls();
    if (region === 'bottom') return this.bottomEls();
    if (region === 'view') return this.viewEls();
    if (region === 'overlay') return this.screen.overlayButtons();
    return [];
  },

  currentEl: function () {
    var els = this.elsFor(this.region);
    return els[clamp(this.idx, 0, Math.max(0, els.length - 1))] || null;
  },

  /* ------------------------------------------------------------ focus -- */

  setRegion: function (region, idx, silent) {
    var els = this.elsFor(region);
    if (!els.length && region !== 'grid') return false;
    this.region = region;
    this.idx = clamp(idx || 0, 0, Math.max(0, els.length - 1));
    this.applyFocus(false, silent);
    return true;
  },

  focusRegion: function (region, idx) {
    this.setRegion(region, idx, false);
  },

  applyFocus: function (force, silent) {
    var node = this.currentEl();
    if (!node) return;
    if (!force && this.focusedEl === node) {
      this.syncSelection();
      return;
    }
    if (this.focusedEl && this.focusedEl !== node) rmCls(this.focusedEl, 'is-focus');
    this.focusedEl = node;
    addCls(node, 'is-focus');
    this.syncSelection();
    if (!silent && this.screen.ctx && this.screen.ctx.sound) this.screen.ctx.sound('nav');
    try {
      if (isFn(node.scrollIntoView)) node.scrollIntoView({ block: 'nearest' });
    } catch (e) {}
  },

  syncSelection: function () {
    if (this.region === 'grid') this.screen.selectDay(this.idx + 1, false, true);
  },

  focusGridDay: function (day, silent) {
    if (this.region !== 'grid') this.region = 'grid';
    this.idx = clamp(day - 1, 0, DAYS - 1);
    this.applyFocus(false, silent);
  },

  /* ------------------------------------------------------------ handle -- */

  handle: function (action) {
    var t = now();
    if (action === this._lastAction && t - this._lastAt < this.guardMs) return;
    this._lastAction = action;
    this._lastAt = t;
    if (!this.active) return;

    var s = this.screen;
    if (s.filmOpen) {
      this.handleOverlay(action);
      return;
    }

    if (action === 'back') {
      this.back();
      return;
    }

    if (action === 'enter') {
      this.activateFocused();
      return;
    }

    var handled = false;
    if (this.region === 'grid') handled = this.moveGrid(action);
    else if (this.region === 'side') handled = this.moveSide(action);
    else if (this.region === 'detail') handled = this.moveDetail(action);
    else if (this.region === 'bottom') handled = this.moveBottom(action);
    else if (this.region === 'view') handled = this.moveView(action);
    if (handled) this.applyFocus(false);
  },

  moveGrid: function (action) {
    var day = this.idx + 1;
    var col = (day - 1) % 7;
    if (action === 'left') {
      if (col > 0) {
        this.idx = day - 2;
        return true;
      }
      this.setRegion('side', 0, true);
      return false;
    }
    if (action === 'right') {
      if (col < 6 && day < DAYS) {
        this.idx = day;
        return true;
      }
      var detail = this.detailEls();
      if (detail.length) {
        this.region = 'detail';
        this.idx = 0;
        return true;
      }
      return false;
    }
    if (action === 'up') {
      if (day > 7) {
        this.idx = day - 8;
        return true;
      }
      this.setRegion('side', clamp(this.idx % 4, 0, 3), true);
      return false;
    }
    if (action === 'down') {
      if (day + 7 <= DAYS) {
        this.idx = day + 6;
        return true;
      }
      this.region = 'bottom';
      this.idx = 0;
      return true;
    }
    return false;
  },

  moveSide: function (action) {
    var items = this.sideEls();
    if (action === 'up') {
      if (this.idx > 0) {
        this.idx--;
        return true;
      }
      return false;
    }
    if (action === 'down') {
      if (this.idx < items.length - 1) {
        this.idx++;
        return true;
      }
      return false;
    }
    if (action === 'right') {
      if (this.screen.view === 'calendar') {
        this.region = 'grid';
        this.idx = this.screen.selected - 1;
        return true;
      }
      var els = this.viewEls();
      if (els.length) {
        this.region = 'view';
        this.idx = 0;
        return true;
      }
      return false;
    }
    if (action === 'left') {
      return false;
    }
    return false;
  },

  moveDetail: function (action) {
    var els = this.detailEls();
    if (!els.length) {
      this.region = 'grid';
      this.idx = this.screen.selected - 1;
      return true;
    }
    if (action === 'up' || action === 'left') {
      if (action === 'left') {
        this.region = 'grid';
        this.idx = this.screen.selected - 1;
        return true;
      }
      if (this.idx > 0) {
        this.idx--;
        return true;
      }
      this.region = 'grid';
      this.idx = this.screen.selected - 1;
      return true;
    }
    if (action === 'down') {
      if (this.idx < els.length - 1) {
        this.idx++;
        return true;
      }
      this.region = 'bottom';
      this.idx = 0;
      return true;
    }
    if (action === 'right') return false;
    return false;
  },

  moveBottom: function (action) {
    if (action === 'left') {
      if (this.idx > 0) {
        this.idx--;
        return true;
      }
      return false;
    }
    if (action === 'right') {
      if (this.idx < 1) {
        this.idx++;
        return true;
      }
      return false;
    }
    if (action === 'up') {
      this.region = 'grid';
      this.idx = this.screen.selected - 1;
      return true;
    }
    return false;
  },

  moveView: function (action) {
    var s = this.screen;
    var els = this.viewEls();
    if (!els.length) return false;

    if (s.view === 'settings') {
      var row = s.refs.settingRows[this.idx];
      if (action === 'left' || action === 'right') {
        if (row) {
          s.applySettingRow(row, action === 'right' ? 1 : -1);
          return true;
        }
        return false;
      }
      if (action === 'up') {
        if (this.idx > 0) {
          this.idx--;
          return true;
        }
        this.region = 'side';
        this.idx = 2;
        return true;
      }
      if (action === 'down') {
        if (this.idx < els.length - 1) {
          this.idx++;
          return true;
        }
        return false;
      }
      return false;
    }

    if (s.view === 'favourites') {
      var cols = 6;
      if (action === 'left') {
        if (this.idx % cols > 0) {
          this.idx--;
          return true;
        }
        this.region = 'side';
        this.idx = 1;
        return true;
      }
      if (action === 'right') {
        if (this.idx % cols < cols - 1 && this.idx + 1 < els.length) {
          this.idx++;
          return true;
        }
        return false;
      }
      if (action === 'up') {
        if (this.idx - cols >= 0) {
          this.idx -= cols;
          return true;
        }
        this.region = 'side';
        this.idx = 1;
        return true;
      }
      if (action === 'down') {
        if (this.idx + cols < els.length) {
          this.idx += cols;
          return true;
        }
        return false;
      }
      return false;
    }
    return false;
  },

  activateFocused: function () {
    var s = this.screen;
    var node = this.currentEl();
    if (!node) return;
    if (this.region === 'grid') {
      var day = this.idx + 1;
      s.selectDay(day, true);
      Store.setLastDay(day);
      if (s.ctx.sound) s.ctx.sound('select');
      s.ctx.onGiftActivate(day);
      return;
    }
    if (this.region === 'side') {
      var view = node.getAttribute('data-view');
      if (s.ctx.sound) s.ctx.sound('select');
      s.setView(view);
      if (s.ctx.onView) s.ctx.onView(view);
      if (view === 'calendar') this.focusGridDay(s.selected, true);
      else if (this.viewEls().length) this.setRegion('view', 0, true);
      else this.setRegion('side', this.idx, true);
      return;
    }
    if (this.region === 'detail') {
      if (s.ctx.sound) s.ctx.sound('select');
      if (node === s.refs.detailPrimary) s.detailPrimary();
      else s.detailFav();
      return;
    }
    if (this.region === 'bottom') {
      if (s.ctx.sound) s.ctx.sound('select');
      var mode = node.getAttribute('data-mode');
      s.setMode(mode);
      if (s.ctx.onMode) s.ctx.onMode(mode);
      return;
    }
    if (this.region === 'view') {
      if (s.view === 'settings') {
        var row = s.refs.settingRows[this.idx];
        if (!row) return;
        if (s.ctx.sound) s.ctx.sound('select');
        if (row.type === 'action') s.triggerReset();
        else if (row.type === 'toggle') s.applySettingRow(row, 1);
        else if (row.type === 'seg') {
          var st = Store.settings();
          var next = toInt(st[row.key], 0) + 1;
          if (next > row.max) next = row.min;
          s.ctx.setSetting(row.key, next);
        }
        return;
      }
      if (s.view === 'favourites') {
        if (s.ctx.sound) s.ctx.sound('select');
        var id = toInt(node.getAttribute('data-id'), 0);
        var movie = movieById(id);
        if (movie) s.ctx.openFilm(movie);
        return;
      }
    }
  },

  handleOverlay: function (action) {
    var s = this.screen;
    if (action === 'back') {
      if (s.ctx.sound) s.ctx.sound('back');
      s.closeOverlay();
      return;
    }
    if (!hasCls(s.refs.open, 'is-card')) {
      if (action === 'enter') {
        s.skipSequence();
        if (s.ctx.sound) s.ctx.sound('select');
      }
      return;
    }
    if (action === 'up' || action === 'left') {
      var els = s.overlayButtons();
      this.region = 'overlay';
      this.idx = (this.idx - 1 + els.length) % els.length;
      this.applyFocus(false);
      return;
    }
    if (action === 'down' || action === 'right') {
      var els2 = s.overlayButtons();
      this.region = 'overlay';
      this.idx = (this.idx + 1) % els2.length;
      this.applyFocus(false);
      return;
    }
    if (action === 'enter') {
      this.activateFocused();
    }
  },

  back: function () {
    var s = this.screen;
    if (s.filmOpen) {
      if (s.ctx.sound) s.ctx.sound('back');
      s.closeOverlay();
      return;
    }
    if (this.region === 'overlay') {
      s.closeOverlay();
      return;
    }
    if (s.view !== 'calendar') {
      var prev = s.view;
      s.setView('calendar');
      if (s.ctx.onView) s.ctx.onView('calendar');
      this.setRegion('side', prev === 'favourites' ? 1 : prev === 'settings' ? 2 : 3, true);
      if (s.ctx.sound) s.ctx.sound('back');
      return;
    }
    if (this.region === 'bottom' || this.region === 'detail') {
      this.focusGridDay(s.selected, true);
      return;
    }
    if (this.region === 'side') {
      if (s.ctx.sound) s.ctx.sound('back');
      s.ctx.exit();
      return;
    }
    if (s.ctx.sound) s.ctx.sound('back');
    s.ctx.exit();
  },

  openOverlayFocus: function () {
    this.region = 'overlay';
    this.idx = 0;
    this.applyFocus(true, true);
  },

  reset: function () {
    this.region = 'grid';
    this.idx = clamp(this.screen.selected - 1, 0, DAYS - 1);
    this.focusedEl = null;
    this.applyFocus(true, true);
  },
};


/* ======================= 90-boot.js ======================= */
﻿/*******************************************************************************
 * Part 10/10: Lampa integration and lifecycle.
 *
 * Registers the activity component, the left-menu-free full screen, the Lampa
 * settings section, keyboard/remote control, the clock, resize handling and a
 * complete teardown (timers, canvas, audio, listeners, network, DOM).
 ******************************************************************************/

function AdventCinema(object) {
  var self = this;
  this.object = object || {};
  this.screen = null;
  this.snow = null;
  this.timers = new Timers();
  this.root = null;
  this._mounted = false;
  this._active = false;
  this._unsubs = [];
  this._unbind = [];
  this._clockId = 0;
  this._playerHooked = false;

  /* ------------------------------------------------------------ state -- */

  this.todayDay = function () {
    return festivalDay(new Date());
  };

  this.canOpen = function (day) {
    if (Store.settings().mode === 'test') return true;
    if (Store.isOpened(day)) return true;
    var today = this.todayDay();
    return today >= 1 && day <= today;
  };

  this.openDateLabel = function (day) {
    return day + ' декабря ' + new Date().getFullYear();
  };

  /* ------------------------------------------------------------ audio -- */

  this.applyAudioSettings = function () {
    var s = Store.settings();
    AcAudio.setMusicVolume(s.music);
    AcAudio.setSfxVolume(s.sfx);
    AcAudio.setMusicEnabled(!!s.musicOn);
  };

  this.sound = function (name) {
    if (!Store.settings().musicOn && name !== 'nav' && name !== 'select') {
      // effects are independent from music, always play them
    }
    AcAudio.play(name);
  };

  /* ------------------------------------------------------- construction -- */

  this.buildCtx = function () {
    return {
      canOpen: function (day) {
        return self.canOpen(day);
      },
      today: function () {
        return self.todayDay();
      },
      mode: function () {
        return Store.settings().mode;
      },
      sound: function (name) {
        self.sound(name);
      },
      notify: function (text) {
        self.notify(text);
      },
      openDay: function (day) {
        self.openDay(day);
      },
      openFilm: function (movie) {
        self.screen.openFilm(movie);
        Nav.openOverlayFocus();
      },
      onGiftActivate: function (day) {
        self.openDay(day);
      },
      onGiftClick: function (day) {
        self.openDay(day);
      },
      onHover: function (day) {
        if (self.screen.filmOpen) return;
        if (Nav.region === 'grid') Nav.focusGridDay(day, true);
      },
      onView: function (view) {
        self.onViewChanged(view);
      },
      onMode: function (mode) {
        Store.setSetting('mode', mode === 'test' ? 'test' : 'festive');
        self.screen.setMode(Store.settings().mode);
        self.screen.refresh();
      },
      onOverlayClosed: function () {
        Nav.focusGridDay(self.screen.selected, true);
      },
      setSetting: function (key, value) {
        self.setSetting(key, value);
      },
      resetProgress: function () {
        Store.resetProgress();
        self.screen.refresh();
      },
      watch: function (movie) {
        self.watch(movie);
      },
      toggleFav: function (movie) {
        return self.toggleFav(movie);
      },
      exit: function () {
        self.exit();
      },
    };
  };

  this.create = function () {
    if (this.root) return this.root;
    TMDB.reset();
    AcAudio.resume();
    this.screen = new Screen(this.buildCtx());
    this.screen.build();
    this.root = this.screen.root;
    this.screen.layout();
    this.selectedInit();
    Nav.init(this.screen);
    this.snow = new SnowEngine(this.screen.refs.snowCanvas);
    this.snow.setIntensity(Store.settings().snow);
    this.screen.setAnimations(Store.settings().animations);
    this.applyAudioSettings();
    this.screen.refresh();
    this.screen.updateClock();
    this.bindWindow();
    this.bindStore();
    this.bindPlayer();
    return this.root;
  };

  this.selectedInit = function () {
    var today = this.todayDay();
    var day = Store.lastDay() || 1;
    if (Store.settings().mode === 'festive' && today >= 1 && today <= DAYS) day = today;
    this.screen.selectDay(clamp(day, 1, DAYS));
    Nav.idx = this.screen.selected - 1;
    this.screen.updateAllGifts();
  };

  /* -------------------------------------------------------------- bind -- */

  this.bindWindow = function () {
    var self2 = this;
    var resizeTimer = 0;
    var onResize = function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = self2.timers.set(function () {
        if (!self2.screen) return;
        self2.screen.layout();
        if (self2.snow) self2.snow.resize();
      }, 120);
    };
    this._unbind.push(on(window, 'resize', onResize));
    this._unbind.push(on(window, 'orientationchange', onResize));

    var onVis = function () {
      if (!self2.snow) return;
      if (document.hidden) self2.snow.pause();
      else if (self2._active) self2.snow.resume();
    };
    this._unbind.push(on(document, 'visibilitychange', onVis));
  };

  this.bindStore = function () {
    var self3 = this;
    this._unsubs.push(
      Store.bus.on('progress', function () {
        if (self3.screen) {
          self3.screen.updateAllGifts();
          self3.screen.updateProgress();
        }
      })
    );
    this._unsubs.push(
      Store.bus.on('favs', function () {
        if (self3.screen) self3.screen.refresh();
      })
    );
    this._unsubs.push(
      Store.bus.on('settings', function (e) {
        if (!self3.screen) return;
        if (e.key === 'mode') {
          self3.screen.setMode(Store.settings().mode);
          self3.screen.refresh();
        }
        if (e.key === 'snow' || e.key === '*') {
          if (self3.snow) self3.snow.setIntensity(Store.settings().snow);
        }
        if (e.key === 'animations' || e.key === '*') {
          self3.screen.setAnimations(Store.settings().animations);
        }
        if (e.key === 'music' || e.key === 'sfx' || e.key === 'musicOn' || e.key === '*') {
          self3.applyAudioSettings();
        }
        self3.screen.syncSettings();
      })
    );
  };

  this.bindPlayer = function () {
    var self4 = this;
    if (this._playerHooked) return;
    try {
      if (window.Lampa && Lampa.Player && Lampa.Player.listener && isFn(Lampa.Player.listener.follow)) {
        Lampa.Player.listener.follow('start', function () {
          self4.hideForPlayback(true);
        });
        Lampa.Player.listener.follow('destroy', function () {
          self4.hideForPlayback(false);
        });
        this._playerHooked = true;
      }
    } catch (e) {
      logError('player-hook', e);
    }
  };

  this.hideForPlayback = function (hidden) {
    if (!this.root) return;
    this.root.style.visibility = hidden ? 'hidden' : '';
    if (this.snow) this.snow.setActive(!hidden);
    if (hidden) AcAudio.stopMusic();
    else if (this._active && Store.settings().musicOn) AcAudio.startMusic();
  };

  /* --------------------------------------------------------- behaviour -- */

  this.setSetting = function (key, value) {
    Store.setSetting(key, value);
    if (this.screen) this.screen.syncSettings();
  };

  this.openDay = function (day) {
    if (!this.screen || this.screen.filmOpen) return;
    var movie = movieByDay(day);
    if (!movie) return;
    if (!this.canOpen(day)) {
      this.notify('Подарок откроется ' + this.openDateLabel(day));
      this.sound('error');
      return;
    }
    var wasOpened = Store.isOpened(day);
    if (!wasOpened) Store.markOpened(day);
    this.screen.selectDay(day);
    if (wasOpened) {
      this.screen.openFilm(movie);
    } else {
      this.screen.openGift(day);
      this.loadLiveDetails(movie);
    }
    Nav.openOverlayFocus();
    if (this.screen) {
      this.screen.updateAllGifts();
      this.screen.updateProgress();
    }
  };

  this.loadLiveDetails = function (movie) {
    var self5 = this;
    TMDB.movie(movie.id, function (data) {
      if (!data || !self5.screen) return;
      var patch = {};
      if (data.overview && data.overview.length > 40 && data.overview !== movie.o) patch.overview = data.overview;
      if (data.vote_average && Math.abs(data.vote_average - movie.v) > 0.05) patch.vote = Math.round(data.vote_average * 10) / 10;
      if (data.poster_path && data.poster_path !== movie.p) patch.poster = data.poster_path;
      var key = null;
      for (var k in patch) {
        if (Object.prototype.hasOwnProperty.call(patch, k)) {
          key = k;
          break;
        }
      }
      if (!key) return;
      self5.screen.runtime[movie.id] = patch;
      if (self5.screen._film && self5.screen._film.id === movie.id) {
        self5.screen._film = self5.screen.movieView(movie);
        setText(self5.screen.refs.openDesc, truncate(self5.screen._film.o, 320));
        self5.screen.refs.openMeta.innerHTML = self5.screen.metaHtml(self5.screen._film, false);
      }
      self5.screen.updateDetail();
    });
  };

  this.toggleFav = function (movie) {
    var added = Store.toggleFav(movie.id);
    if (this.screen) {
      this.screen.syncSettings();
      this.screen.updateDetail();
    }
    try {
      if (added && window.Lampa && Lampa.Favorite && isFn(Lampa.Favorite.add)) {
        Lampa.Favorite.add('movie', this.cardOf(movie));
      }
    } catch (e) {
      logError('favorite', e);
    }
    return added;
  };

  this.cardOf = function (movie) {
    return {
      id: movie.id,
      source: 'tmdb',
      title: movie.t,
      original_title: movie.t,
      name: movie.t,
      overview: movie.o,
      poster_path: movie.p,
      backdrop_path: movie.bg,
      release_date: String(movie.y) + '-12-01',
      vote_average: movie.v,
      media_type: 'movie',
      number_of_seasons: 0,
      genres: [],
    };
  };

  this.watch = function (movie) {
    var card = this.cardOf(movie);
    try {
      if (window.Lampa && Lampa.Activity && isFn(Lampa.Activity.push)) {
        AcAudio.stopMusic();
        Lampa.Activity.push({
          url: '',
          title: movie.t,
          component: 'movie',
          movie: card,
          card: card,
          search: '',
          page: 1,
        });
        return true;
      }
    } catch (e) {
      logError('watch', e);
    }
    this.notify('Не удалось открыть карточку фильма');
    return false;
  };

  this.notify = function (text) {
    if (this.screen) {
      this.screen.toast(text);
      return;
    }
    try {
      if (window.Lampa && Lampa.Noty && isFn(Lampa.Noty.show)) {
        Lampa.Noty.show(text);
        return;
      }
    } catch (e) {}
    if (window.console && console.log) console.log('[ADVENT CINEMA 2026] ' + text);
  };

  this.exit = function () {
    try {
      if (window.Lampa && Lampa.Activity && isFn(Lampa.Activity.backward)) {
        Lampa.Activity.backward();
        return;
      }
    } catch (e) {}
    this.destroy();
  };

  this.onViewChanged = function (view) {
    if (!this.screen) return;
    if (view === 'calendar') {
      Nav.setRegion('grid', clamp(this.screen.selected - 1, 0, DAYS - 1), true);
    } else if (view === 'settings' || view === 'favourites') {
      if (Nav.viewEls().length) Nav.setRegion('view', 0, true);
      else Nav.setRegion('side', view === 'settings' ? 2 : 1, true);
    }
    this.screen.updateAllGifts();
  };

  /* --------------------------------------------------------- lifecycle -- */

  this.mount = function () {
    if (!this.root) this.create();
    if (this.root && !this.root.parentNode) {
      document.body.appendChild(this.root);
    }
    this._mounted = true;
  };

  this.start = function () {
    this.mount();
    this._active = true;
    Nav.active = true;
    try {
      if (window.Lampa && Lampa.Controller) {
        Lampa.Controller.add(CONTROLLER, Nav.controller());
        Lampa.Controller.toggle(CONTROLLER);
      }
    } catch (e) {
      logError('controller', e);
    }
    if (this.snow) this.snow.setActive(true);
    this.screen.updateClock();
    this.screen.refresh();
    Nav.applyFocus(true, true);
    if (!this._clockId) {
      var self6 = this;
      this._clockId = this.timers.every(function () {
        if (self6.screen && self6._active) self6.screen.updateClock();
      }, 1000);
    }
    if (Store.settings().musicOn) AcAudio.startMusic();
    this.applyAudioSettings();
  };

  this.pause = function () {
    this._active = false;
    if (this.snow) this.snow.pause();
    AcAudio.stopMusic();
  };

  this.resume = function () {
    this._active = true;
    Nav.active = true;
    if (this.snow) this.snow.resume();
    if (Store.settings().musicOn) AcAudio.startMusic();
  };

  this.stop = function () {
    this._active = false;
    Nav.active = false;
    if (this.snow) this.snow.pause();
    AcAudio.stopMusic();
  };

  this.back = function () {
    Nav.handle('back');
    return true;
  };

  this.render = function () {
    return this.root || this.create();
  };

  this.destroy = function () {
    this._active = false;
    this._mounted = false;
    Nav.active = false;
    Nav.unbind();
    this.timers.dispose();
    if (this.snow) {
      this.snow.destroy();
      this.snow = null;
    }
    for (var i = 0; i < this._unsubs.length; i++) {
      try {
        this._unsubs[i]();
      } catch (e) {}
    }
    this._unsubs = [];
    for (var j = 0; j < this._unbind.length; j++) {
      try {
        this._unbind[j]();
      } catch (e2) {}
    }
    this._unbind = [];
    if (this._playerHooked) {
      try {
        if (window.Lampa && Lampa.Player && Lampa.Player.listener && isFn(Lampa.Player.listener.remove)) {
          Lampa.Player.listener.remove('start');
          Lampa.Player.listener.remove('destroy');
        }
      } catch (e3) {}
      this._playerHooked = false;
    }
    AcAudio.stopMusic();
    try {
      if (window.Lampa && Lampa.Controller && isFn(Lampa.Controller.toggle)) {
        // Do not force another controller here; Lampa restores the previous one.
      }
    } catch (e4) {}
    if (this.screen) {
      this.screen.destroy();
      this.screen = null;
    }
    this.root = null;
    Nav.screen = null;
    Nav.focusedEl = null;
    TMDB.destroy();
    AcAudio.suspend();
  };
}

/* ----------------------------------------------------------- registration -- */

function registerSettings() {
  if (!window.Lampa || !Lampa.SettingsApi) return;
  if (window.__acSettingsRegistered) return;
  window.__acSettingsRegistered = true;
  try {
    Lampa.SettingsApi.addComponent({
      component: 'advent_cinema_2026_settings',
      name: 'ADVENT CINEMA 2026',
      icon:
        '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M12 2v20M3.5 6.8l17 10.4M20.5 6.8l-17 10.4"/></svg>',
    });
  } catch (e) {
    logError('settings:component', e);
  }

  var s = Store.settings();
  var snowValues = { 0: 'Выключен', 1: 'Тихий', 2: 'Обычный', 3: 'Густой' };
  var modeValues = { festive: 'Праздничный', test: 'Тестовый' };
  var pct = {};
  for (var p = 0; p <= 100; p += 5) pct[p] = p + '%';
  var onoff = { true: 'Включено', false: 'Выключено' };

  function param(name, type, def, values, onChange) {
    try {
      Lampa.SettingsApi.addParam({
        component: 'advent_cinema_2026_settings',
        param: {
          name: name,
          type: type,
          default: def,
          values: values,
          onChange: onChange,
        },
        field: {
          name: name,
          description: '',
        },
      });
    } catch (e) {
      logError('settings:param:' + name, e);
    }
  }

  param('Снегопад', 'select', s.snow, snowValues, function (v) {
    Store.setSetting('snow', toInt(v, 2));
  });
  param('Громкость музыки', 'select', s.music, pct, function (v) {
    Store.setSetting('music', toInt(v, 12));
  });
  param('Громкость эффектов', 'select', s.sfx, pct, function (v) {
    Store.setSetting('sfx', toInt(v, 45));
  });
  param('Музыка', 'select', s.musicOn, onoff, function (v) {
    Store.setSetting('musicOn', String(v) === 'true' || v === true);
  });
  param('Анимации', 'select', s.animations, onoff, function (v) {
    Store.setSetting('animations', String(v) === 'true' || v === true);
  });
  param('Открывать при запуске', 'select', s.autoOpen, onoff, function (v) {
    Store.setSetting('autoOpen', String(v) === 'true' || v === true);
  });
  param('Режим календаря', 'select', s.mode, modeValues, function (v) {
    Store.setSetting('mode', v === 'test' ? 'test' : 'festive');
  });
}

function openCalendar() {
  try {
    if (!window.Lampa) return false;
    var current = Lampa.Activity && isFn(Lampa.Activity.active) ? Lampa.Activity.active() : null;
    // A live instance already on screen wins; a destroyed leftover does not.
    if (current && current.component === COMPONENT && current.activity && current.activity.root) return true;
    if (!Lampa.Component || !isFn(Lampa.Component.add)) return false;
    Lampa.Component.add(COMPONENT, AdventCinema);
    Lampa.Activity.push({
      url: '',
      title: 'ADVENT CINEMA 2026',
      component: COMPONENT,
      movie: {},
      page: 1,
    });
    return true;
  } catch (e) {
    logError('open', e);
    return false;
  }
}

function bootAdventCinema() {
  if (window.__acBooted) {
    if (!window.__acAutoOpened && Store.settings().autoOpen) openCalendar();
    return;
  }
  window.__acBooted = true;

  // One global style element — re-used if the plugin is loaded twice.
  try {
    if (!document.getElementById('ac26-style')) {
      var style = document.createElement('style');
      style.id = 'ac26-style';
      style.type = 'text/css';
      style.appendChild(document.createTextNode(CSS_TEXT));
      (document.head || document.documentElement).appendChild(style);
    }
  } catch (e) {
    logError('style', e);
  }

  registerSettings();

  if (!window.Lampa || !Lampa.Component) return;
  Lampa.Component.add(COMPONENT, AdventCinema);

  if (Store.settings().autoOpen) {
    window.__acAutoOpened = true;
    openCalendar();
  }
}

/* Expose a tiny public API (useful for other plugins and for debugging). */
try {
  window.AdventCinema2026 = {
    version: VERSION,
    open: openCalendar,
    movies: MOVIES,
    store: Store,
    nav: Nav,
    settings: function () {
      return Store.settings();
    },
    log: function () {
      return AcLog.slice(0);
    },
  };
} catch (e) {}

/* Start: wait for Lampa readiness, then register. */
if (window.Lampa && (window.appready || (Lampa.Listener && Lampa.Listener.follow))) {
  if (window.appready) {
    bootAdventCinema();
  } else {
    try {
      Lampa.Listener.follow('app', function (e) {
        if (e && e.type === 'ready') bootAdventCinema();
      });
      // Some shells never emit 'app ready'; boot after a graceful delay.
      setTimeout(function () {
        if (!window.__acBooted) bootAdventCinema();
      }, 1500);
    } catch (e2) {
      bootAdventCinema();
    }
  }
}


})();
