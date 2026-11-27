/*!
 * ADVENT CINEMA 2026 — рождественский адвент-календарь для Lampa
 * Версия: 1.0.0
 * 31 день · 31 проверенный фильм TMDB · снегопад · звук · пульт ТВ
 * Установка: Lampa → Настройки → Плагины → Добавить плагин по ссылке
 * Исходники: см. README.md
 */
(function () {
'use strict';

var CSS_TEXT = "﻿/* =============================================================================\n   ADVENT CINEMA 2026 — оформление.\n   Макет 1920x1080 масштабируется под экран. Композиция повторяет референс:\n   ледяной заголовок по центру, меню слева, сетка подарков 6 x 6, панель дня\n   с коллажем постеров справа, нижняя строка прогресса.\n   ============================================================================= */\n\n.ac-root {\n  position: fixed;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  overflow: hidden;\n  background: #02050c;\n  color: #eef4ff;\n  font-family: 'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;\n  font-size: 16px;\n  -webkit-font-smoothing: antialiased;\n  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);\n  user-select: none;\n  -webkit-user-select: none;\n  z-index: 800;\n}\n\n.ac-root * {\n  box-sizing: border-box;\n}\n\n.ac-stage {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 1920px;\n  height: 1080px;\n  transform-origin: 0 0;\n  overflow: hidden;\n  z-index: 10;\n}\n\n/* ------------------------------------------------------------------ сцена -- */\n\n.ac-scene {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #06101f;\n  background-size: cover;\n  background-position: center center;\n  transform: translateZ(0);\n}\n\n.ac-scene-tint {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  background:\n    radial-gradient(ellipse 1200px 640px at 50% 46%, rgba(2, 7, 16, 0.34), rgba(2, 7, 16, 0) 72%),\n    linear-gradient(180deg, rgba(1, 4, 10, 0.36) 0%, rgba(1, 4, 10, 0) 24%, rgba(1, 4, 10, 0) 64%, rgba(1, 4, 10, 0.66) 100%);\n}\n\n.ac-aurora {\n  position: absolute;\n  left: -10%;\n  top: -18%;\n  width: 120%;\n  height: 64%;\n  background:\n    radial-gradient(ellipse 44% 40% at 26% 42%, rgba(61, 235, 176, 0.26), rgba(61, 235, 176, 0) 70%),\n    radial-gradient(ellipse 34% 34% at 52% 34%, rgba(139, 108, 255, 0.2), rgba(139, 108, 255, 0) 72%),\n    radial-gradient(ellipse 30% 26% at 72% 46%, rgba(94, 231, 245, 0.14), rgba(94, 231, 245, 0) 70%);\n  filter: blur(28px);\n  opacity: 0.95;\n  animation: acAurora 16s ease-in-out infinite alternate;\n  will-change: opacity, transform;\n  pointer-events: none;\n}\n\n@keyframes acAurora {\n  0% { opacity: 0.7; transform: translate3d(0, 0, 0) scale(1); }\n  100% { opacity: 1; transform: translate3d(-1.2%, 1.4%, 0) scale(1.04); }\n}\n\n.ac-bokeh {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  pointer-events: none;\n  overflow: hidden;\n}\n\n.ac-bokeh i {\n  position: absolute;\n  display: block;\n  border-radius: 50%;\n  background: radial-gradient(circle, rgba(255, 220, 160, 0.6), rgba(255, 190, 110, 0.15) 55%, rgba(255, 190, 110, 0) 72%);\n  filter: blur(2px);\n  animation: acFloat 14s ease-in-out infinite alternate;\n  opacity: 0.5;\n}\n\n.ac-bokeh i:nth-child(1) { left: 2%; top: 66%; width: 14px; height: 14px; animation-delay: -1s; }\n.ac-bokeh i:nth-child(2) { left: 7%; top: 74%; width: 9px; height: 9px; animation-delay: -4s; }\n.ac-bokeh i:nth-child(3) { left: 12%; top: 60%; width: 18px; height: 18px; animation-delay: -7s; opacity: 0.28; }\n.ac-bokeh i:nth-child(4) { right: 5%; top: 70%; width: 15px; height: 15px; animation-delay: -2s; }\n.ac-bokeh i:nth-child(5) { right: 11%; top: 78%; width: 10px; height: 10px; animation-delay: -5s; }\n.ac-bokeh i:nth-child(6) { right: 2%; top: 60%; width: 20px; height: 20px; animation-delay: -9s; opacity: 0.26; }\n.ac-bokeh i:nth-child(7) { left: 46%; top: 88%; width: 11px; height: 11px; animation-delay: -3s; opacity: 0.22; }\n.ac-bokeh i:nth-child(8) { left: 62%; top: 92%; width: 8px; height: 8px; animation-delay: -6s; opacity: 0.18; }\n\n@keyframes acFloat {\n  0% { transform: translate3d(0, 0, 0); opacity: 0.2; }\n  50% { opacity: 0.6; }\n  100% { transform: translate3d(6px, -22px, 0); opacity: 0.32; }\n}\n\n.ac-snow {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  z-index: 3;\n}\n\n.ac-vignette {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  pointer-events: none;\n  background:\n    radial-gradient(ellipse 80% 74% at 50% 46%, rgba(0, 0, 0, 0) 46%, rgba(0, 0, 0, 0.28) 80%, rgba(0, 0, 0, 0.55) 100%),\n    linear-gradient(180deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0) 16%, rgba(0, 0, 0, 0) 84%, rgba(0, 0, 0, 0.5));\n  z-index: 5;\n}\n\n/* ------------------------------------------------------------------ шапка -- */\n\n.ac-top {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 1920px;\n  height: 208px;\n  z-index: 20;\n}\n\n.ac-brand {\n  position: absolute;\n  left: 46px;\n  top: 26px;\n  width: 220px;\n  color: #fff6e2;\n  line-height: 1;\n}\n\n.ac-brand__ico {\n  position: absolute;\n  left: 0;\n  top: 2px;\n  width: 44px;\n  height: 44px;\n  color: #dcecff;\n  opacity: 0.95;\n  filter: drop-shadow(0 0 12px rgba(160, 210, 255, 0.5));\n}\n\n.ac-brand__ico svg {\n  width: 44px;\n  height: 44px;\n}\n\n.ac-brand__txt {\n  display: block;\n  margin-left: 58px;\n  font-size: 18px;\n  font-weight: 800;\n  letter-spacing: 3.4px;\n  color: #eef5ff;\n  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.75);\n}\n\n.ac-brand__txt b {\n  display: block;\n  font-weight: 800;\n  letter-spacing: 3.4px;\n}\n\n.ac-brand__sub {\n  display: block;\n  margin-left: 58px;\n  margin-top: 8px;\n  font-size: 10.5px;\n  letter-spacing: 3.6px;\n  font-weight: 600;\n  color: #a9bdd6;\n}\n\n.ac-titles {\n  position: absolute;\n  left: 50%;\n  top: 8px;\n  width: 1000px;\n  margin-left: -500px;\n  text-align: center;\n}\n\n.ac-titles::before {\n  content: '';\n  position: absolute;\n  left: 50%;\n  top: -34px;\n  width: 900px;\n  height: 250px;\n  margin-left: -450px;\n  background: radial-gradient(ellipse 50% 46% at 50% 44%, rgba(140, 200, 255, 0.2), rgba(120, 180, 255, 0.05) 50%, rgba(120, 180, 255, 0) 74%);\n  filter: blur(20px);\n  pointer-events: none;\n}\n\n.ac-title {\n  position: relative;\n  margin: 0;\n  font-size: 88px;\n  line-height: 1;\n  font-weight: 900;\n  letter-spacing: 3px;\n  white-space: nowrap;\n  font-family: 'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;\n  background: linear-gradient(180deg, #ffffff 0%, #f2fbff 20%, #d6efff 40%, #a7dcff 58%, #64b1e8 76%, #2f74b0 100%);\n  -webkit-background-clip: text;\n  background-clip: text;\n  -webkit-text-fill-color: transparent;\n  color: #d9f0ff;\n  filter:\n    drop-shadow(0 3px 0 rgba(16, 46, 78, 0.95))\n    drop-shadow(0 7px 0 rgba(9, 28, 50, 0.8))\n    drop-shadow(0 16px 26px rgba(0, 0, 0, 0.6))\n    drop-shadow(0 0 46px rgba(120, 200, 255, 0.4));\n}\n\n.ac-title::after {\n  content: attr(data-text);\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  color: #ffffff;\n  -webkit-text-fill-color: #ffffff;\n  -webkit-clip-path: inset(0 0 54% 0);\n  clip-path: inset(0 0 54% 0);\n  opacity: 0.5;\n  filter: blur(0.8px);\n  pointer-events: none;\n}\n\n.ac-year {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-top: 2px;\n  color: #f0cf8f;\n  line-height: 1;\n}\n\n.ac-year__txt {\n  margin: 0 10px;\n  font-size: 34px;\n  font-weight: 900;\n  letter-spacing: 8px;\n  color: #ffe6ae;\n  text-shadow: 0 2px 0 rgba(70, 40, 6, 0.85), 0 0 26px rgba(255, 200, 110, 0.35);\n}\n\n.ac-laurel {\n  display: block;\n  width: 74px;\n  height: 48px;\n  color: #e0b96f;\n  opacity: 0.95;\n  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.45));\n}\n\n.ac-laurel--r {\n  transform: scaleX(-1);\n}\n\n.ac-laurel-svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n\n.ac-ribbon {\n  position: relative;\n  display: inline-block;\n  margin-top: 6px;\n  padding: 7px 26px 8px;\n  background: linear-gradient(180deg, #c82430 0%, #a31622 46%, #7d0f18 100%);\n  border-top: 1px solid rgba(255, 208, 150, 0.5);\n  border-bottom: 1px solid rgba(0, 0, 0, 0.35);\n  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.12);\n}\n\n.ac-ribbon::before,\n.ac-ribbon::after {\n  content: '';\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  width: 16px;\n  background: linear-gradient(180deg, #a31822, #6b0c12);\n}\n\n.ac-ribbon::before {\n  left: -16px;\n  -webkit-clip-path: polygon(100% 0, 100% 100%, 0 50%);\n  clip-path: polygon(100% 0, 100% 100%, 0 50%);\n}\n\n.ac-ribbon::after {\n  right: -16px;\n  -webkit-clip-path: polygon(0 0, 0 100%, 100% 50%);\n  clip-path: polygon(0 0, 0 100%, 100% 50%);\n}\n\n.ac-ribbon__txt {\n  font-size: 13px;\n  font-weight: 700;\n  letter-spacing: 2.2px;\n  text-transform: uppercase;\n  color: #ffe9c4;\n  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.55);\n  white-space: nowrap;\n}\n\n/* --------------------------------------------------------------- таймеры -- */\n\n.ac-clocks {\n  position: absolute;\n  right: 40px;\n  top: 28px;\n  display: flex;\n  align-items: center;\n  height: 96px;\n  padding: 0 6px;\n  border-radius: 18px;\n  background: linear-gradient(180deg, rgba(18, 32, 54, 0.86), rgba(6, 13, 24, 0.9));\n  border: 1px solid rgba(150, 186, 235, 0.16);\n  box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);\n}\n\n.ac-clock {\n  display: flex;\n  align-items: center;\n  height: 84px;\n  padding: 0 16px;\n}\n\n.ac-clock__ico {\n  width: 44px;\n  height: 44px;\n  margin-right: 12px;\n  border-radius: 12px;\n  color: #ffe0a0;\n  background: rgba(255, 196, 96, 0.08);\n  border: 1px solid rgba(255, 205, 120, 0.2);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex: 0 0 auto;\n}\n\n.ac-clock__label {\n  font-size: 12.5px;\n  letter-spacing: 0.4px;\n  color: #aebfd6;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\n.ac-clock__value {\n  margin-top: 3px;\n  font-size: 30px;\n  font-weight: 800;\n  letter-spacing: 1px;\n  color: #ffe08a;\n  font-variant-numeric: tabular-nums;\n  text-shadow: 0 0 20px rgba(255, 190, 90, 0.4);\n  white-space: nowrap;\n}\n\n.ac-clock--date .ac-clock__value {\n  color: #f2f7ff;\n  font-size: 21px;\n  letter-spacing: 0.2px;\n  text-shadow: none;\n}\n\n.ac-clocks__divider {\n  width: 1px;\n  height: 48px;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0));\n}\n\n/* ---------------------------------------------------------------- каркас -- */\n\n.ac-content {\n  position: absolute;\n  left: 40px;\n  top: 208px;\n  width: 1840px;\n  height: 752px;\n  z-index: 20;\n  display: flex;\n  align-items: stretch;\n  justify-content: space-between;\n}\n\n.ac-side {\n  position: relative;\n  width: 272px;\n  flex: 0 0 272px;\n  padding: 10px;\n  border-radius: 22px;\n  background: linear-gradient(180deg, rgba(14, 25, 42, 0.74), rgba(6, 12, 23, 0.84));\n  border: 1px solid rgba(140, 176, 224, 0.14);\n  box-shadow: 0 28px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.06);\n  align-self: flex-start;\n}\n\n.ac-nav {\n  display: flex;\n  flex-direction: column;\n}\n\n.ac-nav__item {\n  position: relative;\n  display: flex;\n  align-items: center;\n  height: 58px;\n  margin-bottom: 6px;\n  padding: 0 14px;\n  border: 1px solid rgba(255, 255, 255, 0);\n  border-radius: 13px;\n  color: #cfdcee;\n  font-family: inherit;\n  font-size: 19px;\n  font-weight: 600;\n  letter-spacing: 0.2px;\n  background: transparent;\n  cursor: pointer;\n  outline: none;\n  text-align: left;\n  transition: background 0.22s ease, transform 0.22s ease, color 0.22s ease, box-shadow 0.22s ease;\n}\n\n.ac-nav__item:last-child {\n  margin-bottom: 0;\n}\n\n.ac-nav__ico {\n  width: 26px;\n  height: 26px;\n  margin-right: 14px;\n  color: #9fb6d6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex: 0 0 26px;\n  transition: color 0.22s ease;\n}\n\n.ac-nav__label {\n  flex: 1 1 auto;\n}\n\n.ac-nav__item.is-active {\n  color: #fff7e6;\n  background: linear-gradient(90deg, rgba(255, 196, 96, 0.18), rgba(255, 196, 96, 0.02));\n  border-color: rgba(255, 214, 140, 0.7);\n  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 236, 200, 0.16), 0 0 22px rgba(255, 190, 90, 0.12);\n}\n\n.ac-nav__item.is-active .ac-nav__ico {\n  color: #ffe0a0;\n}\n\n.ac-nav__item.is-active::before {\n  content: '';\n  position: absolute;\n  left: 0;\n  top: 12px;\n  bottom: 12px;\n  width: 3px;\n  border-radius: 3px;\n  background: linear-gradient(180deg, #ffeab4, #e2ae4d);\n  box-shadow: 0 0 14px rgba(255, 196, 96, 0.7);\n}\n\n.ac-nav__item.is-focus {\n  transform: translateX(3px);\n  background: linear-gradient(90deg, rgba(255, 214, 140, 0.26), rgba(255, 196, 96, 0.06));\n  border-color: rgba(255, 232, 180, 0.95);\n  box-shadow: 0 0 0 2px rgba(255, 214, 140, 0.5), 0 12px 30px rgba(0, 0, 0, 0.45);\n}\n\n.ac-nav__badge {\n  margin-left: auto;\n  min-width: 24px;\n  height: 24px;\n  padding: 0 7px;\n  border-radius: 12px;\n  background: linear-gradient(180deg, #f5d283, #c08a2c);\n  color: #2a1804;\n  font-size: 12px;\n  font-weight: 800;\n  font-style: normal;\n  display: none;\n  align-items: center;\n  justify-content: center;\n}\n\n.ac-nav__badge.is-on {\n  display: inline-flex;\n}\n\n.ac-main {\n  position: relative;\n  flex: 1 1 auto;\n  margin: 0 20px;\n  min-width: 0;\n}\n\n.ac-view {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n  display: none;\n}\n\n.ac-view.is-on {\n  display: block;\n}\n\n/* ----------------------------------------------------------------- сетка -- */\n\n.ac-grid {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: flex-start;\n  width: 1084px;\n}\n\n.ac-cell {\n  position: relative;\n  width: 176px;\n  height: 120px;\n  margin: 0 4px 2px 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  outline: none;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 16px;\n  overflow: visible;\n  transition: transform 0.24s cubic-bezier(0.2, 0.7, 0.3, 1);\n}\n\n.ac-cell.is-focus {\n  transform: translateY(-3px) scale(1.05);\n}\n\n.ac-cell.is-focus::after {\n  content: '';\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 4px;\n  bottom: 2px;\n  border-radius: 18px;\n  border: 2px solid rgba(255, 231, 176, 0.85);\n  box-shadow: 0 0 0 4px rgba(255, 190, 90, 0.14), 0 0 36px rgba(255, 190, 90, 0.35), inset 0 0 26px rgba(255, 190, 90, 0.12);\n  pointer-events: none;\n}\n\n/* ---------------------------------------------------------------- подарок -- */\n\n.ac-gift {\n  position: relative;\n  width: 150px;\n  height: 122px;\n  transform: perspective(900px) rotateY(-6deg) rotateX(1.5deg);\n}\n\n.ac-gift__halo {\n  position: absolute;\n  left: -24px;\n  top: -30px;\n  right: -24px;\n  bottom: -14px;\n  border-radius: 50%;\n  background: radial-gradient(closest-side, rgba(255, 205, 120, 0.55), rgba(255, 165, 60, 0.16) 58%, rgba(255, 165, 60, 0) 76%);\n  opacity: 0;\n  transition: opacity 0.3s ease;\n  pointer-events: none;\n}\n\n.ac-cell.is-focus .ac-gift__halo,\n.ac-gift.is-today .ac-gift__halo {\n  opacity: 1;\n}\n\n.ac-gift__shadow {\n  position: absolute;\n  left: 12px;\n  right: 12px;\n  bottom: -4px;\n  height: 22px;\n  background: radial-gradient(closest-side, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0) 72%);\n  filter: blur(3px);\n}\n\n.ac-gift__body {\n  position: absolute;\n  left: 7px;\n  top: 34px;\n  width: 136px;\n  height: 86px;\n  border-radius: 7px;\n  background: linear-gradient(158deg, #d92f3e 0%, #b31527 34%, #8a0e1d 68%, #560611 100%);\n  box-shadow:\n    inset 0 2px 0 rgba(255, 255, 255, 0.22),\n    inset -18px 0 26px rgba(0, 0, 0, 0.45),\n    inset 18px 0 22px rgba(255, 140, 130, 0.1),\n    0 12px 20px rgba(0, 0, 0, 0.5);\n}\n\n.ac-cell[data-pal='2'] .ac-gift__body {\n  background: linear-gradient(158deg, #c92a40 0%, #a3102a 36%, #7a0c20 70%, #4a0510 100%);\n}\n\n.ac-cell[data-pal='3'] .ac-gift__body {\n  background: linear-gradient(158deg, #e04a3d 0%, #bb1f25 34%, #8f101b 68%, #56080f 100%);\n}\n\n.ac-gift__body::before {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 55%;\n  height: 15px;\n  background: linear-gradient(180deg, #7d4f0f, #e6c179 26%, #fff3cf 50%, #d8a94e 72%, #744a0c);\n  opacity: 0.97;\n}\n\n.ac-gift__body::after {\n  content: '';\n  position: absolute;\n  left: 50%;\n  top: -1px;\n  bottom: -1px;\n  width: 22px;\n  margin-left: -11px;\n  background: linear-gradient(90deg, #7d4f0f, #e6c179 24%, #fff3cf 46%, #d8a94e 68%, #744a0c);\n  box-shadow: 0 0 16px rgba(255, 205, 110, 0.3);\n}\n\n.ac-gift__lid {\n  position: absolute;\n  left: 0;\n  top: 18px;\n  width: 150px;\n  height: 24px;\n  border-radius: 7px;\n  background: linear-gradient(180deg, #f4686f 0%, #d42a3b 44%, #9c1022 100%);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42), 0 9px 14px rgba(0, 0, 0, 0.48);\n  transform: translateZ(6px) rotateX(-6deg);\n  transform-origin: 50% 100%;\n  transition: transform 0.28s ease;\n}\n\n.ac-gift__lid::before {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: -6px;\n  height: 13px;\n  border-radius: 8px 8px 6px 6px;\n  background:\n    radial-gradient(circle 4px at 6% 96%, #ffffff 96%, rgba(255, 255, 255, 0) 100%),\n    radial-gradient(circle 5px at 94% 96%, #ffffff 96%, rgba(255, 255, 255, 0) 100%),\n    linear-gradient(180deg, #ffffff 0%, #f4f9ff 52%, #dfeaf8 100%);\n  box-shadow: 0 2px 5px rgba(10, 18, 30, 0.18);\n  opacity: 0.94;\n}\n\n.ac-gift__lid::after {\n  content: '';\n  position: absolute;\n  left: 50%;\n  top: -7px;\n  width: 16px;\n  height: 40px;\n  margin-left: -8px;\n  background: linear-gradient(90deg, #7d4f0f, #f4dc9f 42%, #c9962f);\n  transform: translateZ(2px);\n}\n\n.ac-gift__bow {\n  position: absolute;\n  left: 50%;\n  top: -14px;\n  width: 104px;\n  height: 58px;\n  margin-left: -52px;\n  transform: translateZ(10px);\n  transition: transform 0.3s ease;\n  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.45));\n}\n\n.ac-gift__bow svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n\n.ac-gift__num {\n  position: absolute;\n  left: 14px;\n  width: 66px;\n  top: 40px;\n  text-align: center;\n  font-size: 46px;\n  font-weight: 900;\n  line-height: 1;\n  letter-spacing: -2px;\n  font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;\n  color: #ffe6a8;\n  text-shadow:\n    0 2px 0 #8a1a1f,\n    0 3px 0 #5e0d12,\n    0 6px 10px rgba(0, 0, 0, 0.6),\n    0 0 18px rgba(255, 200, 110, 0.3);\n}\n\n.ac-gift__state {\n  position: absolute;\n  right: 8px;\n  bottom: 6px;\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(10, 8, 10, 0.66);\n  border: 1px solid rgba(255, 216, 150, 0.42);\n  color: #ffd98a;\n  box-shadow: 0 2px 9px rgba(0, 0, 0, 0.5);\n}\n\n.ac-gift__state svg {\n  width: 16px;\n  height: 16px;\n}\n\n.ac-gift__state--open {\n  background: linear-gradient(180deg, rgba(255, 229, 168, 0.98), rgba(214, 164, 70, 0.98));\n  color: #3a2103;\n  border-color: rgba(255, 244, 210, 0.9);\n  box-shadow: 0 0 14px rgba(255, 210, 130, 0.4);\n}\n\n.ac-cell.is-locked .ac-gift__body {\n  background: linear-gradient(158deg, #8d2b33 0%, #6d1620 36%, #4d0d16 72%, #2e060c 100%);\n  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.1), inset -18px 0 26px rgba(0, 0, 0, 0.55), 0 10px 16px rgba(0, 0, 0, 0.5);\n}\n\n.ac-cell.is-locked .ac-gift__lid {\n  background: linear-gradient(180deg, #a83943 0%, #7f1a28 52%, #5a0e18 100%);\n}\n\n.ac-cell.is-locked .ac-gift__num {\n  color: #d9c8a6;\n  opacity: 0.85;\n  text-shadow: 0 2px 0 #4a0d11, 0 3px 0 #2f070a, 0 5px 8px rgba(0, 0, 0, 0.5);\n}\n\n.ac-cell.is-opened .ac-gift__body {\n  filter: saturate(0.9) brightness(0.96);\n}\n\n.ac-cell.is-today .ac-gift__halo {\n  animation: acPulse 2.6s ease-in-out infinite;\n}\n\n@keyframes acPulse {\n  0%, 100% { opacity: 0.5; transform: scale(0.96); }\n  50% { opacity: 1; transform: scale(1.05); }\n}\n\n.ac-cell.is-focus .ac-gift__lid {\n  transform: translateZ(6px) rotateX(-14deg) translateY(-1px);\n}\n\n.ac-cell.is-focus .ac-gift__bow {\n  transform: translateZ(10px) translateY(-3px) scale(1.06);\n}\n\n/* ---------------------------------------------------------------- панель -- */\n\n.ac-detail {\n  position: relative;\n  width: 440px;\n  flex: 0 0 440px;\n  border-radius: 22px;\n  background: linear-gradient(180deg, rgba(15, 27, 45, 0.88), rgba(6, 12, 22, 0.93));\n  border: 1px solid rgba(150, 186, 235, 0.16);\n  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.06);\n  overflow: hidden;\n}\n\n.ac-sign {\n  position: relative;\n  height: 62px;\n  margin: 12px 14px 0;\n  border-radius: 10px;\n  background:\n    repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.06) 0 2px, rgba(255, 255, 255, 0.03) 2px 5px),\n    linear-gradient(180deg, #8a6631 0%, #6f4f22 40%, #563a16 76%, #3e2a0f 100%);\n  border: 1px solid rgba(255, 219, 150, 0.42);\n  box-shadow: inset 0 1px 0 rgba(255, 244, 210, 0.45), inset 0 -8px 18px rgba(0, 0, 0, 0.35), 0 10px 22px rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.ac-sign__txt {\n  font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;\n  font-size: 27px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  text-transform: uppercase;\n  color: #fff6df;\n  text-shadow: 0 2px 0 rgba(56, 34, 6, 0.8), 0 0 20px rgba(255, 210, 130, 0.3);\n}\n\n.ac-sign__snow {\n  position: absolute;\n  left: 4px;\n  right: 4px;\n  top: -7px;\n  height: 15px;\n  border-radius: 9px;\n  background:\n    radial-gradient(circle 4px at 8% 100%, #ffffff 96%, rgba(255, 255, 255, 0) 100%),\n    radial-gradient(circle 5px at 92% 100%, #ffffff 96%, rgba(255, 255, 255, 0) 100%),\n    linear-gradient(180deg, #ffffff, #eef6ff 60%, #d7e5f6);\n  opacity: 0.92;\n  filter: blur(0.3px);\n}\n\n.ac-detail__content {\n  padding: 14px 20px 0;\n}\n\n.ac-collage {\n  position: relative;\n  height: 330px;\n  margin: 0 auto;\n}\n\n.ac-collage__p {\n  position: absolute;\n  overflow: hidden;\n  border-radius: 10px;\n  background: linear-gradient(180deg, #16233a, #080f1c);\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  box-shadow: 0 18px 34px rgba(0, 0, 0, 0.6);\n}\n\n.ac-collage__p img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.ac-collage__p--l {\n  left: 8px;\n  top: 62px;\n  width: 152px;\n  height: 228px;\n  transform: rotate(-8deg);\n  z-index: 1;\n}\n\n.ac-collage__p--r {\n  right: 8px;\n  top: 62px;\n  width: 152px;\n  height: 228px;\n  transform: rotate(8deg);\n  z-index: 1;\n}\n\n.ac-collage__p--c {\n  left: 50%;\n  top: 6px;\n  width: 200px;\n  height: 300px;\n  margin-left: -100px;\n  z-index: 3;\n  border-color: rgba(255, 226, 168, 0.4);\n  box-shadow: 0 26px 50px rgba(0, 0, 0, 0.7), 0 0 46px rgba(255, 180, 90, 0.18);\n}\n\n.ac-collage__p--c::after {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 42%;\n  background: linear-gradient(180deg, rgba(3, 8, 16, 0), rgba(3, 8, 16, 0.86));\n}\n\n.ac-collage__cap {\n  position: absolute;\n  left: 8px;\n  right: 8px;\n  bottom: 10px;\n  z-index: 2;\n  text-align: center;\n  font-size: 16px;\n  font-weight: 800;\n  letter-spacing: 0.4px;\n  color: #ffe6b0;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.85);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.ac-coll-head {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-top: 6px;\n  min-height: 46px;\n}\n\n.ac-coll-head__ico {\n  width: 34px;\n  height: 34px;\n  margin-right: 10px;\n  color: #ffd98a;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex: 0 0 34px;\n}\n\n.ac-coll-head__ico svg {\n  width: 28px;\n  height: 28px;\n}\n\n.ac-coll-head__title {\n  margin: 0;\n  font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;\n  font-size: 23px;\n  line-height: 1.16;\n  font-weight: 800;\n  color: #ffffff;\n  text-align: left;\n  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.6);\n}\n\n.ac-coll-desc {\n  margin: 10px 4px 0;\n  font-size: 14.5px;\n  line-height: 1.52;\n  color: #b3c4da;\n  text-align: center;\n  height: 68px;\n  overflow: hidden;\n}\n\n.ac-detail__actions {\n  position: relative;\n  margin: 18px 20px 18px;\n}\n\n.ac-detail__locked {\n  display: none;\n  flex-direction: column;\n  align-items: center;\n  margin: 26px 20px 0;\n  padding: 44px 14px 30px;\n  border-radius: 18px;\n  background:\n    radial-gradient(ellipse 80% 60% at 50% 38%, rgba(52, 80, 120, 0.32), rgba(5, 10, 18, 0) 72%),\n    linear-gradient(180deg, rgba(20, 34, 54, 0.6), rgba(8, 14, 24, 0.6));\n  border: 1px solid rgba(150, 186, 235, 0.1);\n}\n\n\n\n.ac-detail.is-locked .ac-detail__locked {\n  display: flex;\n}\n\n.ac-detail__locked-gift {\n  position: relative;\n  width: 160px;\n  height: 132px;\n  transform: scale(1.25);\n  opacity: 0.95;\n  margin-bottom: 6px;\n}\n\n.ac-detail__locked-gift .ac-gift__halo {\n  opacity: 0.9;\n}\n\n.ac-detail__locked-gift .ac-gift__num {\n  color: #e9d9b8;\n  text-shadow: 0 2px 0 #4a0d11, 0 3px 0 #2f070a, 0 5px 8px rgba(0, 0, 0, 0.5);\n}\n\n.ac-detail__locked-title {\n  margin-top: 18px;\n  font-size: 24px;\n  font-weight: 800;\n  color: #f2f7ff;\n}\n\n.ac-detail__locked-text {\n  margin-top: 8px;\n  font-size: 14.5px;\n  color: #a9bdD6;\n}\n\n.ac-detail.is-locked .ac-detail__content,\n.ac-detail.is-locked .ac-detail__actions {\n  display: none;\n}\n\n\n\n/* --------------------------------------------------------------- кнопки -- */\n\n.ac-btn {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 54px;\n  padding: 0 20px;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 13px;\n  background: rgba(255, 255, 255, 0.04);\n  color: #eaf2ff;\n  font-family: inherit;\n  font-size: 17px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  cursor: pointer;\n  outline: none;\n  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, border-color 0.2s ease;\n}\n\n.ac-btn + .ac-btn {\n  margin-top: 10px;\n}\n\n.ac-btn svg {\n  width: 22px;\n  height: 22px;\n  margin-right: 10px;\n  flex: 0 0 auto;\n}\n\n.ac-btn--gold {\n  border-color: rgba(255, 236, 190, 0.85);\n  background: linear-gradient(180deg, #ffe9b0 0%, #f6d283 34%, #e6b45a 62%, #c58e2f 100%);\n  color: #2c1a03;\n  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.5);\n  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 0 30px rgba(255, 190, 90, 0.25);\n}\n\n.ac-btn--gold.is-focus {\n  box-shadow: 0 0 0 3px rgba(255, 236, 190, 0.95), 0 16px 36px rgba(0, 0, 0, 0.5), 0 0 44px rgba(255, 190, 90, 0.45);\n  transform: translateY(-2px) scale(1.012);\n}\n\n.ac-btn--glass {\n  background: linear-gradient(180deg, rgba(36, 52, 78, 0.9), rgba(16, 26, 42, 0.9));\n  border-color: rgba(150, 186, 235, 0.22);\n}\n\n.ac-btn--glass.is-focus {\n  border-color: rgba(255, 226, 168, 0.9);\n  box-shadow: 0 0 0 2px rgba(255, 226, 168, 0.45), 0 12px 28px rgba(0, 0, 0, 0.45);\n  transform: translateY(-2px);\n}\n\n.ac-btn.is-fav {\n  color: #ffd9e4;\n  border-color: rgba(255, 150, 180, 0.45);\n  background: linear-gradient(180deg, rgba(96, 26, 48, 0.8), rgba(50, 12, 26, 0.85));\n}\n\n.ac-btn.is-fav.is-on {\n  color: #ffe1ec;\n  border-color: rgba(255, 170, 195, 0.9);\n  box-shadow: 0 0 0 2px rgba(255, 150, 180, 0.35), 0 0 26px rgba(255, 110, 160, 0.25);\n}\n\n/* ------------------------------------------------------------------- низ -- */\n\n.ac-bottom {\n  position: absolute;\n  left: 332px;\n  bottom: 20px;\n  width: 1084px;\n  height: 74px;\n  z-index: 20;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 18px;\n  border-radius: 18px;\n  background: linear-gradient(180deg, rgba(14, 25, 42, 0.84), rgba(6, 12, 23, 0.9));\n  border: 1px solid rgba(140, 176, 224, 0.15);\n  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.06);\n}\n\n.ac-progress {\n  display: flex;\n  align-items: center;\n  height: 100%;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.ac-progress__ico {\n  width: 38px;\n  height: 38px;\n  margin-right: 12px;\n  color: #ffd98a;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex: 0 0 auto;\n}\n\n.ac-progress__ico svg {\n  width: 30px;\n  height: 30px;\n}\n\n.ac-progress__label {\n  font-size: 17px;\n  color: #d3dfef;\n  font-weight: 600;\n  letter-spacing: 0.2px;\n  white-space: nowrap;\n  margin-right: 18px;\n}\n\n.ac-progress__label b {\n  color: #ffe3a6;\n  font-weight: 800;\n}\n\n.ac-progress__track {\n  position: relative;\n  flex: 0 1 260px;\n  height: 10px;\n  border-radius: 6px;\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.55);\n  overflow: hidden;\n}\n\n.ac-progress__fill {\n  position: absolute;\n  left: 0;\n  top: 0;\n  bottom: 0;\n  width: 0%;\n  border-radius: 6px;\n  background: linear-gradient(90deg, #c08a2c, #f4d68a 55%, #ffeec4);\n  box-shadow: 0 0 16px rgba(255, 200, 110, 0.55);\n  transition: width 0.6s cubic-bezier(0.3, 0.8, 0.3, 1);\n}\n\n.ac-modes {\n  display: flex;\n  align-items: center;\n  flex: 0 0 auto;\n}\n\n.ac-mode {\n  display: flex;\n  align-items: center;\n  height: 46px;\n  padding: 0 18px;\n  margin-left: 10px;\n  border-radius: 12px;\n  border: 1px solid rgba(150, 186, 235, 0.2);\n  background: rgba(255, 255, 255, 0.03);\n  color: #a9bdd6;\n  font-family: inherit;\n  font-size: 14.5px;\n  font-weight: 600;\n  letter-spacing: 0.2px;\n  cursor: pointer;\n  outline: none;\n  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, color 0.2s ease;\n}\n\n.ac-mode svg {\n  width: 18px;\n  height: 18px;\n  margin-right: 8px;\n}\n\n.ac-mode.is-on {\n  color: #dff7e6;\n  border-color: rgba(96, 220, 140, 0.6);\n  background: linear-gradient(180deg, rgba(24, 74, 48, 0.78), rgba(10, 42, 26, 0.82));\n  box-shadow: 0 0 22px rgba(64, 210, 120, 0.2), inset 0 1px 0 rgba(180, 255, 210, 0.18);\n}\n\n.ac-mode[data-mode='test'].is-on {\n  color: #ffe8c2;\n  border-color: rgba(255, 196, 96, 0.62);\n  background: linear-gradient(180deg, rgba(88, 58, 16, 0.8), rgba(46, 28, 6, 0.85));\n  box-shadow: 0 0 22px rgba(255, 180, 70, 0.2), inset 0 1px 0 rgba(255, 226, 170, 0.2);\n}\n\n.ac-mode.is-focus {\n  transform: translateY(-2px);\n  box-shadow: 0 0 0 2px rgba(255, 226, 168, 0.6), 0 10px 24px rgba(0, 0, 0, 0.45);\n}\n\n/* ---------------------------------------------------------------- разделы -- */\n\n.ac-view-head {\n  display: flex;\n  align-items: baseline;\n  margin-bottom: 18px;\n}\n\n.ac-view-title {\n  margin: 0;\n  font-family: 'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;\n  font-size: 40px;\n  font-weight: 900;\n  letter-spacing: 1.2px;\n  color: #f5fbff;\n  text-shadow: 0 3px 18px rgba(0, 0, 0, 0.7);\n}\n\n.ac-view-sub {\n  margin-left: 16px;\n  font-size: 13px;\n  letter-spacing: 2px;\n  text-transform: uppercase;\n  color: #9fb2ca;\n  font-weight: 600;\n}\n\n/* подборки */\n\n.ac-coll-grid {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: flex-start;\n  width: 100%;\n}\n\n.ac-coll-card {\n  position: relative;\n  width: 340px;\n  height: 268px;\n  margin: 0 18px 18px 0;\n  padding: 0;\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 16px;\n  background: linear-gradient(180deg, rgba(18, 30, 48, 0.86), rgba(7, 13, 24, 0.92));\n  overflow: hidden;\n  cursor: pointer;\n  outline: none;\n  text-align: left;\n  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;\n}\n\n.ac-coll-card__mini {\n  position: relative;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  height: 190px;\n  padding: 14px 12px 0;\n}\n\n.ac-coll-card__poster {\n  width: 92px;\n  height: 138px;\n  margin: 0 -10px;\n  border-radius: 8px;\n  overflow: hidden;\n  background: #0d1626;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.5);\n}\n\n.ac-coll-card__poster:nth-child(1) {\n  transform: rotate(-7deg) translateY(8px);\n}\n\n.ac-coll-card__poster:nth-child(2) {\n  z-index: 2;\n  width: 108px;\n  height: 162px;\n  transform: translateY(-2px);\n}\n\n.ac-coll-card__poster:nth-child(3) {\n  transform: rotate(7deg) translateY(8px);\n}\n\n.ac-coll-card__poster img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.ac-coll-card__body {\n  padding: 6px 16px 0;\n}\n\n.ac-coll-card__title {\n  display: block;\n  font-size: 17px;\n  font-weight: 800;\n  line-height: 1.2;\n  color: #f2f7ff;\n  height: 42px;\n  overflow: hidden;\n}\n\n.ac-coll-card__count {\n  display: block;\n  margin-top: 2px;\n  font-size: 12.5px;\n  color: #93a6bf;\n  letter-spacing: 0.4px;\n}\n\n.ac-coll-card.is-focus {\n  transform: translateY(-4px) scale(1.02);\n  border-color: rgba(255, 226, 168, 0.9);\n  box-shadow: 0 0 0 2px rgba(255, 226, 168, 0.5), 0 20px 40px rgba(0, 0, 0, 0.55), 0 0 34px rgba(255, 190, 90, 0.2);\n}\n\n/* страница подборки */\n\n.ac-coll-page__head {\n  display: flex;\n  align-items: center;\n  margin-bottom: 16px;\n  padding: 14px 18px;\n  border-radius: 18px;\n  background: linear-gradient(180deg, rgba(18, 30, 48, 0.72), rgba(7, 13, 24, 0.8));\n  border: 1px solid rgba(150, 186, 235, 0.12);\n}\n\n.ac-coll-page__mini {\n  display: flex;\n  align-items: center;\n  flex: 0 0 auto;\n  margin-right: 24px;\n}\n\n.ac-coll-page__poster {\n  width: 70px;\n  height: 105px;\n  margin-right: -12px;\n  border-radius: 8px;\n  overflow: hidden;\n  background: #0d1626;\n  border: 1px solid rgba(255, 255, 255, 0.16);\n  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.55);\n}\n\n.ac-coll-page__poster:nth-child(1) {\n  transform: rotate(-6deg) translateY(4px);\n}\n\n.ac-coll-page__poster:nth-child(2) {\n  z-index: 2;\n  width: 82px;\n  height: 123px;\n}\n\n.ac-coll-page__poster:nth-child(3) {\n  transform: rotate(6deg) translateY(4px);\n}\n\n.ac-coll-page__poster img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.ac-coll-page__meta {\n  min-width: 0;\n}\n\n.ac-coll-page__title {\n  margin: 0;\n  font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;\n  font-size: 30px;\n  font-weight: 900;\n  color: #f5fbff;\n  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.6);\n}\n\n.ac-coll-page__desc {\n  margin: 6px 0 0;\n  font-size: 14.5px;\n  line-height: 1.45;\n  color: #b3c4da;\n  max-width: 1000px;\n}\n\n.ac-coll-page__count {\n  margin-top: 6px;\n  font-size: 12.5px;\n  letter-spacing: 1.6px;\n  text-transform: uppercase;\n  color: #93a6bf;\n}\n\n.ac-coll-films {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: flex-start;\n  width: 100%;\n}\n\n.ac-film-card {\n  position: relative;\n  width: 170px;\n  height: 300px;\n  margin: 0 16px 16px 0;\n  padding: 0;\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 14px;\n  background: rgba(10, 18, 30, 0.72);\n  overflow: hidden;\n  cursor: pointer;\n  outline: none;\n  text-align: left;\n  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;\n}\n\n.ac-film-card__poster {\n  width: 100%;\n  height: 232px;\n  background: #0d1626;\n  overflow: hidden;\n}\n\n.ac-film-card__poster img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.ac-film-card__title {\n  display: block;\n  padding: 8px 10px 0;\n  font-size: 13.5px;\n  font-weight: 700;\n  line-height: 1.25;\n  color: #eef4ff;\n  height: 44px;\n  overflow: hidden;\n}\n\n.ac-film-card__meta {\n  display: block;\n  padding: 2px 10px 0;\n  font-size: 11.5px;\n  color: #93a6bf;\n}\n\n.ac-film-card.is-focus {\n  transform: translateY(-4px) scale(1.03);\n  border-color: rgba(255, 226, 168, 0.9);\n  box-shadow: 0 0 0 2px rgba(255, 226, 168, 0.5), 0 18px 36px rgba(0, 0, 0, 0.55), 0 0 30px rgba(255, 190, 90, 0.2);\n}\n\n/* избранное */\n\n.ac-favs {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: flex-start;\n  width: 100%;\n  max-height: 700px;\n  overflow: hidden;\n}\n\n.ac-fav-card {\n  position: relative;\n  width: 190px;\n  height: 352px;\n  margin: 0 18px 18px 0;\n  padding: 0;\n  border: 1px solid rgba(255, 255, 255, 0.09);\n  border-radius: 14px;\n  background: rgba(10, 18, 30, 0.7);\n  overflow: hidden;\n  cursor: pointer;\n  outline: none;\n  text-align: left;\n  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;\n}\n\n.ac-fav-card img {\n  display: block;\n  width: 100%;\n  height: 272px;\n  object-fit: cover;\n  background: linear-gradient(180deg, #16233a, #080f1c);\n}\n\n.ac-fav-card__t {\n  display: block;\n  padding: 8px 10px 0;\n  font-size: 13.5px;\n  font-weight: 700;\n  line-height: 1.25;\n  color: #eef4ff;\n  height: 44px;\n  overflow: hidden;\n}\n\n.ac-fav-card__m {\n  display: block;\n  padding: 2px 10px 0;\n  font-size: 11.5px;\n  color: #93a6bf;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.ac-fav-card.is-focus {\n  transform: translateY(-4px) scale(1.03);\n  border-color: rgba(255, 226, 168, 0.9);\n  box-shadow: 0 0 0 2px rgba(255, 226, 168, 0.5), 0 18px 36px rgba(0, 0, 0, 0.55), 0 0 30px rgba(255, 190, 90, 0.2);\n}\n\n.ac-empty {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: #9fb2ca;\n  text-align: center;\n}\n\n.ac-empty__ico {\n  width: 96px;\n  height: 96px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgba(255, 216, 150, 0.55);\n  border: 1px solid rgba(255, 216, 150, 0.18);\n  background: rgba(255, 196, 96, 0.04);\n  margin-bottom: 18px;\n}\n\n.ac-empty__ico svg {\n  width: 44px;\n  height: 44px;\n}\n\n.ac-empty__title {\n  font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;\n  font-size: 24px;\n  font-weight: 800;\n  color: #e8f0fb;\n  margin-bottom: 8px;\n}\n\n.ac-empty__text {\n  font-size: 15px;\n  line-height: 1.5;\n  max-width: 460px;\n}\n\n/* настройки */\n\n.ac-settings {\n  width: 1180px;\n}\n\n.ac-set-row {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  height: 76px;\n  margin-bottom: 10px;\n  padding: 0 20px;\n  border-radius: 14px;\n  background: rgba(12, 21, 35, 0.66);\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  cursor: pointer;\n  outline: none;\n  transition: background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;\n}\n\n.ac-set-row.is-focus {\n  background: rgba(22, 36, 56, 0.85);\n  border-color: rgba(255, 226, 168, 0.85);\n  box-shadow: 0 0 0 2px rgba(255, 226, 168, 0.4), 0 12px 30px rgba(0, 0, 0, 0.45);\n  transform: translateX(3px);\n}\n\n.ac-set-label {\n  display: flex;\n  flex-direction: column;\n  min-width: 260px;\n}\n\n.ac-set-label b {\n  font-size: 18px;\n  font-weight: 700;\n  color: #eef4ff;\n}\n\n.ac-set-label span {\n  margin-top: 3px;\n  font-size: 12.5px;\n  color: #8fa3bd;\n  line-height: 1.35;\n}\n\n.ac-seg {\n  display: flex;\n  align-items: center;\n  padding: 4px;\n  border-radius: 11px;\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.07);\n}\n\n.ac-seg__opt {\n  min-width: 92px;\n  height: 38px;\n  padding: 0 12px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13.5px;\n  font-weight: 700;\n  color: #a9bdd6;\n  border: 1px solid transparent;\n}\n\n.ac-seg__opt.is-on {\n  color: #2b1a03;\n  background: linear-gradient(180deg, #f7dd9f, #d8a94e);\n  border-color: rgba(255, 244, 210, 0.8);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35), 0 0 18px rgba(255, 190, 90, 0.2);\n}\n\n.ac-slider {\n  display: flex;\n  align-items: center;\n  width: 420px;\n}\n\n.ac-slider__btn {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  border: 1px solid rgba(255, 255, 255, 0.13);\n  background: rgba(255, 255, 255, 0.05);\n  color: #eef4ff;\n  font-size: 22px;\n  font-weight: 700;\n  line-height: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: inherit;\n}\n\n.ac-slider__track {\n  position: relative;\n  flex: 1 1 auto;\n  height: 8px;\n  margin: 0 14px;\n  border-radius: 5px;\n  background: rgba(255, 255, 255, 0.09);\n  overflow: hidden;\n}\n\n.ac-slider__fill {\n  position: absolute;\n  left: 0;\n  top: 0;\n  bottom: 0;\n  border-radius: 5px;\n  background: linear-gradient(90deg, #c08a2c, #f4d68a);\n}\n\n.ac-slider__val {\n  width: 62px;\n  text-align: right;\n  font-size: 16px;\n  font-weight: 800;\n  color: #ffe3a6;\n  font-variant-numeric: tabular-nums;\n}\n\n.ac-toggle {\n  position: relative;\n  width: 66px;\n  height: 34px;\n  border-radius: 17px;\n  background: rgba(255, 255, 255, 0.12);\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  overflow: hidden;\n}\n\n.ac-toggle::after {\n  content: '';\n  position: absolute;\n  left: 3px;\n  top: 3px;\n  width: 26px;\n  height: 26px;\n  border-radius: 50%;\n  background: #e8f0fb;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);\n  transition: transform 0.22s ease, background 0.22s ease;\n}\n\n.ac-toggle.is-on {\n  background: linear-gradient(90deg, rgba(52, 150, 92, 0.8), rgba(80, 200, 130, 0.85));\n  border-color: rgba(140, 240, 180, 0.55);\n}\n\n.ac-toggle.is-on::after {\n  transform: translateX(30px);\n  background: #ffffff;\n}\n\n.ac-set-row--action {\n  justify-content: center;\n}\n\n.ac-set-row--action .ac-set-label {\n  align-items: center;\n  min-width: 0;\n}\n\n/* о проекте */\n\n.ac-about {\n  width: 1180px;\n  color: #c9d8ec;\n}\n\n.ac-about__hero {\n  display: flex;\n  align-items: center;\n  margin-bottom: 20px;\n}\n\n.ac-about__mark {\n  width: 86px;\n  height: 86px;\n  border-radius: 22px;\n  margin-right: 22px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #ffe1a0;\n  background: linear-gradient(160deg, rgba(255, 196, 96, 0.16), rgba(255, 196, 96, 0.03));\n  border: 1px solid rgba(255, 216, 150, 0.28);\n  box-shadow: 0 0 40px rgba(255, 180, 80, 0.14);\n}\n\n.ac-about__mark svg {\n  width: 48px;\n  height: 48px;\n}\n\n.ac-about__name {\n  font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 2px;\n  color: #fff6e2;\n}\n\n.ac-about__ver {\n  margin-top: 6px;\n  font-size: 13px;\n  letter-spacing: 2.4px;\n  text-transform: uppercase;\n  color: #93a6bf;\n}\n\n.ac-about__text {\n  font-size: 15.5px;\n  line-height: 1.62;\n  color: #b6c7dd;\n  max-width: 980px;\n  margin-bottom: 18px;\n}\n\n.ac-chips {\n  display: flex;\n  flex-wrap: wrap;\n  margin-bottom: 18px;\n}\n\n.ac-chip {\n  display: inline-flex;\n  align-items: center;\n  height: 40px;\n  padding: 0 16px;\n  margin: 0 10px 10px 0;\n  border-radius: 12px;\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(160, 190, 230, 0.16);\n  color: #d7e3f2;\n  font-size: 13.5px;\n  font-weight: 600;\n}\n\n.ac-chip svg {\n  width: 16px;\n  height: 16px;\n  margin-right: 8px;\n  color: #ffd98a;\n}\n\n.ac-about__grid {\n  display: flex;\n  flex-wrap: wrap;\n  width: 1180px;\n}\n\n.ac-about__item {\n  width: 372px;\n  margin: 0 16px 14px 0;\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: rgba(12, 21, 35, 0.6);\n  border: 1px solid rgba(255, 255, 255, 0.06);\n}\n\n.ac-about__item b {\n  display: block;\n  font-size: 14px;\n  color: #ffe3a6;\n  margin-bottom: 4px;\n}\n\n.ac-about__item span {\n  font-size: 13px;\n  line-height: 1.45;\n  color: #93a6bf;\n}\n\n.ac-about__foot {\n  margin-top: 4px;\n  font-size: 12px;\n  color: #7f95b3;\n  letter-spacing: 0.3px;\n}\n\n/* --------------------------------------------------------- оверлей фильма -- */\n\n.ac-open {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 1920px;\n  height: 1080px;\n  z-index: 40;\n  display: none;\n  overflow: hidden;\n}\n\n.ac-open.is-on {\n  display: block;\n}\n\n.ac-open__veil {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  background:\n    radial-gradient(ellipse 620px 520px at 50% 46%, rgba(255, 176, 76, 0.14), rgba(4, 8, 16, 0) 62%),\n    radial-gradient(ellipse 1000px 760px at 50% 48%, rgba(8, 14, 26, 0.94), rgba(2, 5, 12, 0.985) 76%);\n  opacity: 0;\n  transition: opacity 0.35s ease;\n}\n\n.ac-open.is-on .ac-open__veil {\n  opacity: 1;\n}\n\n.ac-open__scene {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n}\n\n.ac-open__beam {\n  position: absolute;\n  left: 50%;\n  top: 46%;\n  width: 1200px;\n  height: 900px;\n  margin-left: -600px;\n  margin-top: -450px;\n  background: radial-gradient(closest-side, rgba(255, 205, 130, 0.5), rgba(255, 165, 70, 0.18) 42%, rgba(255, 150, 50, 0) 72%);\n  opacity: 0;\n  transform: scale(0.5);\n  transition: opacity 0.6s ease, transform 0.9s cubic-bezier(0.2, 0.7, 0.3, 1);\n  pointer-events: none;\n}\n\n.ac-open.is-burst .ac-open__beam {\n  opacity: 1;\n  transform: scale(1.5);\n  animation: acBeamPulse 1.6s ease-in-out infinite alternate;\n}\n\n@keyframes acBeamPulse {\n  0% { opacity: 0.75; transform: scale(1.42); }\n  100% { opacity: 1; transform: scale(1.58); }\n}\n\n.ac-open__rays {\n  position: absolute;\n  left: 50%;\n  top: 47%;\n  width: 1400px;\n  height: 1400px;\n  margin-left: -700px;\n  margin-top: -700px;\n  background: conic-gradient(\n    from 0deg,\n    rgba(255, 220, 150, 0) 0deg,\n    rgba(255, 220, 150, 0.16) 8deg,\n    rgba(255, 220, 150, 0) 16deg,\n    rgba(255, 220, 150, 0) 40deg,\n    rgba(255, 220, 150, 0.12) 48deg,\n    rgba(255, 220, 150, 0) 56deg,\n    rgba(255, 220, 150, 0) 110deg,\n    rgba(255, 220, 150, 0.14) 118deg,\n    rgba(255, 220, 150, 0) 126deg,\n    rgba(255, 220, 150, 0) 200deg,\n    rgba(255, 220, 150, 0.1) 208deg,\n    rgba(255, 220, 150, 0) 216deg,\n    rgba(255, 220, 150, 0) 300deg,\n    rgba(255, 220, 150, 0.12) 308deg,\n    rgba(255, 220, 150, 0) 316deg\n  );\n  opacity: 0;\n  transition: opacity 0.8s ease;\n  -webkit-mask-image: radial-gradient(circle, rgba(0, 0, 0, 0.2) 12%, rgba(0, 0, 0, 0.85) 30%, rgba(0, 0, 0, 0) 62%);\n  mask-image: radial-gradient(circle, rgba(0, 0, 0, 0.2) 12%, rgba(0, 0, 0, 0.85) 30%, rgba(0, 0, 0, 0) 62%);\n  pointer-events: none;\n}\n\n.ac-open.is-burst .ac-open__rays {\n  opacity: 0.9;\n  animation: acSpin 26s linear infinite;\n}\n\n@keyframes acSpin {\n  0% { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n\n.ac-open__gift {\n  position: absolute;\n  left: 50%;\n  top: 45%;\n  width: 160px;\n  height: 118px;\n  margin-left: -80px;\n  margin-top: -59px;\n  transform: scale(0.2);\n  opacity: 0;\n  transition: transform 0.55s cubic-bezier(0.2, 0.8, 0.25, 1), opacity 0.4s ease;\n}\n\n.ac-open.is-zoom .ac-open__gift {\n  transform: scale(2.9);\n  opacity: 1;\n}\n\n.ac-open.is-shake .ac-open__gift {\n  animation: acShake 0.62s ease-in-out;\n}\n\n@keyframes acShake {\n  0% { transform: scale(2.9) rotate(0deg); }\n  18% { transform: scale(2.94) rotate(-2.6deg); }\n  36% { transform: scale(2.9) rotate(2.6deg); }\n  54% { transform: scale(2.96) rotate(-2deg); }\n  72% { transform: scale(2.9) rotate(1.6deg); }\n  100% { transform: scale(2.9) rotate(0deg); }\n}\n\n.ac-open .ac-gift__shadow {\n  opacity: 0;\n}\n\n.ac-open.is-lid .ac-open__gift .ac-gift__lid {\n  animation: acLidOff 0.85s cubic-bezier(0.3, 0.7, 0.4, 1) forwards;\n}\n\n@keyframes acLidOff {\n  0% { transform: perspective(460px) rotateX(-6deg) translate3d(0, 0, 0); }\n  22% { transform: perspective(460px) rotateX(-34deg) translate3d(0, -16px, 0); }\n  100% { transform: perspective(460px) rotateX(-72deg) translate3d(-8px, -120px, 0) rotateZ(-16deg); opacity: 0; }\n}\n\n.ac-open.is-lid .ac-open__gift .ac-gift__bow {\n  animation: acBowOff 0.8s ease forwards;\n}\n\n@keyframes acBowOff {\n  0% { transform: translateY(0); opacity: 1; }\n  100% { transform: translate3d(14px, -74px, 0) rotate(28deg); opacity: 0; }\n}\n\n.ac-open.is-lid .ac-open__gift .ac-gift__num {\n  animation: acNumGlow 0.8s ease forwards;\n}\n\n@keyframes acNumGlow {\n  0% { filter: none; }\n  100% { filter: drop-shadow(0 0 40px rgba(255, 220, 150, 0.95)); opacity: 0.9; }\n}\n\n.ac-open__sparks {\n  position: absolute;\n  left: 50%;\n  top: 45%;\n  width: 0;\n  height: 0;\n  pointer-events: none;\n}\n\n.ac-open__sparks i {\n  position: absolute;\n  left: 0;\n  top: 0;\n  display: block;\n  border-radius: 50%;\n  background: radial-gradient(circle, #fff8e6 0%, #ffd98a 45%, rgba(255, 190, 90, 0) 72%);\n  opacity: 0;\n}\n\n.ac-open.is-burst .ac-open__sparks i {\n  animation: acSpark 1.5s cubic-bezier(0.15, 0.7, 0.3, 1) forwards;\n}\n\n@keyframes acSpark {\n  0% { opacity: 0; transform: translate3d(0, 0, 0) scale(0.4); }\n  12% { opacity: 1; }\n  100% { opacity: 0; transform: translate3d(var(--dx), var(--dy), 0) scale(var(--sc)); }\n}\n\n.ac-open__card {\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  width: 1280px;\n  height: 700px;\n  margin-left: -640px;\n  margin-top: -350px;\n  display: flex;\n  align-items: center;\n  opacity: 0;\n  transform: translateY(26px) scale(0.97);\n  transition: opacity 0.6s ease, transform 0.7s cubic-bezier(0.2, 0.8, 0.25, 1);\n  pointer-events: none;\n}\n\n.ac-open.is-card .ac-open__card {\n  opacity: 1;\n  transform: translateY(0) scale(1);\n  pointer-events: auto;\n}\n\n.ac-open.is-card .ac-open__gift,\n.ac-open.is-card .ac-open__sparks {\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.45s ease;\n}\n\n.ac-open.is-card .ac-open__gift {\n  transform: scale(3.4);\n}\n\n.ac-open.is-card .ac-open__beam {\n  animation: none;\n  opacity: 0.35;\n  transform: scale(1.45);\n}\n\n.ac-open.is-card .ac-open__rays {\n  opacity: 0.22;\n}\n\n.ac-open__poster {\n  position: relative;\n  width: 380px;\n  height: 566px;\n  flex: 0 0 380px;\n  border-radius: 18px;\n  overflow: hidden;\n  background: linear-gradient(180deg, #16233a, #080f1c);\n  border: 1px solid rgba(255, 226, 168, 0.35);\n  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.7), 0 0 70px rgba(255, 170, 70, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.15);\n  transform: translateY(14px);\n  transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.25, 1);\n}\n\n.ac-open.is-card .ac-open__poster {\n  transform: translateY(0);\n}\n\n.ac-open__poster img {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  z-index: 2;\n}\n\n.ac-open__poster::after {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 40%;\n  background: linear-gradient(180deg, rgba(3, 8, 16, 0), rgba(3, 8, 16, 0.55));\n}\n\n.ac-open__info {\n  flex: 1 1 auto;\n  padding: 0 0 0 54px;\n  min-width: 0;\n}\n\n.ac-open__day {\n  display: inline-flex;\n  align-items: center;\n  height: 36px;\n  padding: 0 16px;\n  border-radius: 10px;\n  background: linear-gradient(180deg, rgba(255, 196, 96, 0.18), rgba(255, 196, 96, 0.05));\n  border: 1px solid rgba(255, 216, 150, 0.4);\n  color: #ffe3a6;\n  font-size: 13px;\n  font-weight: 800;\n  letter-spacing: 2.4px;\n  text-transform: uppercase;\n}\n\n.ac-open__title {\n  margin: 16px 0 0;\n  font-family: 'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;\n  font-size: 50px;\n  line-height: 1.06;\n  max-height: 108px;\n  overflow: hidden;\n  font-weight: 900;\n  letter-spacing: 0.4px;\n  color: #fff8ea;\n  text-shadow: 0 6px 30px rgba(0, 0, 0, 0.75);\n}\n\n.ac-open__meta {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  margin-top: 14px;\n  font-size: 17px;\n  font-weight: 600;\n  color: #c5d4e8;\n}\n\n.ac-open__meta .ac-star {\n  display: inline-flex;\n  align-items: center;\n  color: #ffd166;\n  font-weight: 800;\n}\n\n.ac-open__meta .ac-star svg {\n  width: 19px;\n  height: 19px;\n  margin-right: 5px;\n}\n\n.ac-open__meta i {\n  width: 4px;\n  height: 4px;\n  margin: 0 12px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.35);\n  display: inline-block;\n}\n\n.ac-open__tag {\n  margin-top: 18px;\n  font-size: 20px;\n  line-height: 1.45;\n  font-style: italic;\n  color: #ffe2b3;\n  max-width: 720px;\n}\n\n.ac-open__desc {\n  margin-top: 14px;\n  font-size: 15.5px;\n  line-height: 1.62;\n  color: #a9bdd6;\n  max-width: 740px;\n  max-height: 152px;\n  overflow: hidden;\n}\n\n.ac-open__actions {\n  display: flex;\n  align-items: center;\n  margin-top: 30px;\n}\n\n.ac-open__actions .ac-btn {\n  width: auto;\n  min-width: 220px;\n  height: 58px;\n  padding: 0 28px;\n  font-size: 18px;\n}\n\n.ac-open__actions .ac-btn + .ac-btn {\n  margin-top: 0;\n  margin-left: 14px;\n}\n\n.ac-open__hint {\n  margin-top: 22px;\n  font-size: 12.5px;\n  letter-spacing: 1.6px;\n  text-transform: uppercase;\n  color: #7f95b3;\n}\n\n.ac-open.is-fast .ac-open__veil,\n.ac-open.is-fast .ac-open__beam,\n.ac-open.is-fast .ac-open__card,\n.ac-open.is-fast .ac-open__poster,\n.ac-open.is-fast .ac-open__gift {\n  transition-duration: 0.05s;\n}\n\n.ac-open.is-fast .ac-open__sparks i {\n  animation-duration: 0.25s;\n}\n\n/* ----------------------------------------------------------- постер-заглушка -- */\n\n.ac-poster-ph {\n  position: absolute;\n  left: 0;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: rgba(255, 216, 150, 0.5);\n  background:\n    radial-gradient(ellipse 70% 60% at 50% 34%, rgba(60, 92, 138, 0.5), rgba(8, 15, 27, 0.9) 72%),\n    linear-gradient(180deg, #16233a, #080f1c);\n  z-index: 1;\n}\n\n.ac-poster-ph svg {\n  width: 46px;\n  height: 46px;\n  opacity: 0.75;\n}\n\n.ac-poster-ph span {\n  margin-top: 10px;\n  font-size: 10px;\n  letter-spacing: 3px;\n  text-transform: uppercase;\n  color: rgba(190, 208, 232, 0.55);\n}\n\n/* ------------------------------------------------------------------ тост -- */\n\n.ac-toast {\n  position: absolute;\n  left: 50%;\n  bottom: 110px;\n  z-index: 60;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  transform: translateX(-50%) translateY(12px);\n  opacity: 0;\n  transition: opacity 0.25s ease, transform 0.25s ease;\n  pointer-events: none;\n  width: 900px;\n}\n\n.ac-toast.is-on {\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n\n.ac-toast__item {\n  margin-top: 8px;\n  padding: 11px 22px;\n  border-radius: 12px;\n  background: linear-gradient(180deg, rgba(22, 38, 60, 0.97), rgba(10, 18, 30, 0.97));\n  border: 1px solid rgba(255, 216, 150, 0.38);\n  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);\n  color: #f2f7ff;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: 0.2px;\n  text-align: center;\n}\n\n/* -------------------------------------------------------------- служебное -- */\n\n.ac-hidden {\n  display: none !important;\n}\n\n.ac-root.is-compact .ac-detail {\n  display: none !important;\n}\n\n.ac-cell:focus,\n.ac-nav__item:focus,\n.ac-btn:focus,\n.ac-mode:focus,\n.ac-fav-card:focus,\n.ac-set-row:focus,\n.ac-coll-card:focus,\n.ac-film-card:focus {\n  outline: none;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .ac-aurora,\n  .ac-bokeh i,\n  .ac-open.is-burst .ac-open__rays,\n  .ac-cell.is-today .ac-gift__halo {\n    animation: none !important;\n  }\n}\n\n.ac-root.no-anim *,\n.ac-root.no-anim *::before,\n.ac-root.no-anim *::after {\n  animation-duration: 0.001s !important;\n  animation-iteration-count: 1 !important;\n  transition-duration: 0.08s !important;\n}\n";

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

  folder:
    '<path d="M3 7.6a2 2 0 0 1 2-2h4.2l2 2.3H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>' +
    '<path d="M3 11.2h18"/>',  beaker:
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
// Лавровая ветвь для строки «2026» под заголовком (без id, безопасна для повторов).
function laurelSvg(side) {
  var flip = side === 'right' ? ' transform="scale(-1,1) translate(-70,0)"' : '';
  var leaves = '';
  for (var i = 0; i < 6; i++) {
    var x = 13 + i * 10.4;
    var y = 9 + i * 6.6;
    var a = 22 + i * 10;
    leaves += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="3.1" ry="7.4" transform="rotate(' + a + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
  }
  return (
    '<svg class="ac-laurel-svg" viewBox="0 0 70 48" aria-hidden="true" focusable="false">' +
    '<g' + flip + ' fill="currentColor">' +
    '<path d="M69 46 C 50 43, 28 32, 13 9" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.7"/>' +
    leaves +
    '</g></svg>'
  );
}

/* ======================= 10-movies.js ======================= */
// AUTO-GENERATED by tools/make-data.mjs — 31 verified TMDB titles + 8 collections.
// Movie fields: d=day, id=TMDB movie id, t=title, y=release year, g=genre, tag=short hook,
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
  { d: 3, id: 8871, t: "Гринч — похититель Рождества", y: 2000, g: "Семейное фэнтези",
    tag: "Зелёный отшельник против самого шумного праздника в году.",
    p: "/kBwYWREL3MNw1tnB4akrfUFgxXh.jpg", bg: "/sy0vo1cmpKqwPRiMUiJ45jyLsX7.jpg", v: 6.8, r: 104,
    o: "Жил-был в городе Ктограде человечек, и звали его Гринч. Был он весь зеленый и волосатый, никто его не любил. Обиделся Гринч на ктовичей и ушел жить на одинокую, обдуваемую всеми ветрами гору. Сидел там в своей пещере и злился на весь свет. Больше всего Гринч ненавидел Рождество. В то время, как все население Ктограда веселилось от души, барометр и без того всегда плохого настроения Гринча показывал нечто ужасное.  Каждое Рождество становилось для зеленого отшельника страшной пыткой. И вот однажды злобный житель горы решил покончить с этим праздником раз и навсегда. Пока беззаботные ктовичи сладко спали в предпраздничную ночь, вероломный Гринч решил украсть у горожан их Рождество." },
  { d: 4, id: 5255, t: "Полярный экспресс", y: 2004, g: "Анимационное приключение",
    tag: "Волшебный поезд отправляется к Северному полюсу.",
    p: "/g4f3rVaFgVjFTSSng6FgkqBNwmM.jpg", bg: "/jtOvTVlkF8TlaOq94oNXRc9u2yp.jpg", v: 6.7, r: 100,
    o: "Необыкновенное путешествие маленького мальчика на волшебном поезде \"Полярный экспресс\" на Северный полюс к Санта-Клаусу в канун Рождества." },
  { d: 5, id: 10719, t: "Эльф", y: 2003, g: "Семейная комедия",
    tag: "Эльф из мастерской Санты впервые попадает в Нью-Йорк.",
    p: "/13xe656nxTO8P6Vu9Q8NvZr0oLW.jpg", bg: "/5nhp41gx49vXjwXuDXJwQrRFsng.jpg", v: 6.7, r: 97,
    o: "Много лет назад игривый малыш спрятался в мешке Санта-Клауса и отправился на далёкий Северный Полюс.Очутившись среди эльфов, бедный мальчуган был усыновлён одним из них, получил имя Бадди и спустя годы пытается утвердиться в сложном мире волшебных пигмеев. Одна проблема — слишком уж он высок и заметен, чтобы стать настоящим эльфом…" },
  { d: 6, id: 17979, t: "Рождественская история", y: 2009, g: "Анимационная сказка",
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
  { d: 10, id: 9021, t: "Санта-Клаус 2", y: 2002, g: "Семейная комедия",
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
  { d: 18, id: 43430, t: "Ирония судьбы, или С лёгким паром!", y: 1975, g: "Новогодняя комедия",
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
  { d: 30, id: 411, t: "Хроники Нарнии: Лев, колдунья и волшебный шкаф", y: 2005, g: "Фэнтези",
    tag: "Шкаф, который приведёт в заснеженную Нарнию.",
    p: "/2XVYzz5n5UzAKfkvekP72SgpJ3B.jpg", bg: "/tuDhEdza074bA497bO9WFEPs6O6.jpg", v: 7.1, r: 143,
    o: "Когда Лондон начинает подвергаться бомбардировкам со стороны немецких военно-воздушных сил, четверых детей отправляют в деревню к старому другу семьи. В его доме дети обнаруживают таинственный шкаф, посредством которого они попадают в сказочную страну Нарнию, где обитают фантастические люди, животные и существа. Оказывается, что эта мирная страна находится под властью злой Колдуньи, из-за которой там вечная зима. Дети должны помочь царю Аслану победить Колдунью, разрушить заклинания и освободить жителей Нарнии..." },
  { d: 31, id: 84816, t: "Щелкунчик", y: 1973, g: "Мультфильм",
    tag: "Гофман, Чайковский и новогоднее чудо в мультфильме.",
    p: "/f84uf24aiBDgaY4VbvqDDkThgW4.jpg", bg: "/p6fLYYVOeAiu89Fm3OvLKshDaZr.jpg", v: 6.9, r: 27,
    o: "Щелку́нчик — мультипликационный фильм по мотивам сказки Э. Т. А. Гофмана и балета П. И. Чайковского." }
];

var COLLECTIONS = [
  { id: "santa", title: "Фильмы про Санта-Клауса", desc: "Добрые, смешные и волшебные фильмы о Санте, Рождестве и настоящих чудесах.", films: [11395, 9021, 9279, 11881] },
  { id: "home", title: "Один дома и новогодние проказы", desc: "Кевин, Гринч и самые весёлые новогодние неприятности на экране.", films: [771, 772, 8871] },
  { id: "classic", title: "Рождественская классика", desc: "Фильмы, которые пересматривают каждое Рождество — от 1946 года до наших дней.", films: [1585, 11881, 508, 1581, 562] },
  { id: "miracles", title: "Зимние чудеса и сказки", desc: "Волшебные поезда, призраки Рождества и подарки, которые меняют всё.", films: [5255, 17979, 508965, 9479] },
  { id: "ussr", title: "Новогоднее кино СССР", desc: "Ирония судьбы, Чародеи и другие главные новогодние фильмы нашего детства.", films: [43430, 63258, 41977, 20932, 72201] },
  { id: "cartoons", title: "Мультфильмы под ёлку", desc: "Короткие и добрые истории для всей семьи — от Снеговика-почтовика до Щелкунчика.", films: [144602, 145760, 77762, 72214, 84816] },
  { id: "fantasy", title: "Сказочные миры", desc: "Хогвартс, Нарния и королевство Эльзы: большие приключения зимой.", films: [671, 411, 109445, 10719] },
  { id: "russia", title: "Новогодние хиты России", desc: "Ёлки, Ирония судьбы и новогоднее настроение в каждом кадре.", films: [57809, 85317, 43430] }
];

var DAY_COLLECTION = {
  1: "home",
  2: "home",
  3: "home",
  4: "miracles",
  5: "fantasy",
  6: "miracles",
  7: "classic",
  8: "santa",
  9: "santa",
  10: "santa",
  11: "classic",
  12: "classic",
  13: "classic",
  14: "miracles",
  15: "miracles",
  16: "santa",
  17: "cartoons",
  18: "ussr",
  19: "ussr",
  20: "ussr",
  21: "ussr",
  22: "ussr",
  23: "cartoons",
  24: "cartoons",
  25: "cartoons",
  26: "russia",
  27: "russia",
  28: "fantasy",
  29: "fantasy",
  30: "fantasy",
  31: "cartoons"
};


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
window.__AC_SCENE_DATA_URI = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTIwIDEwODAiIHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIHNsaWNlIj48ZGVmcz4KICA8bGluZWFyR3JhZGllbnQgaWQ9InNreSIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDEwMzBhIi8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuMjYiIHN0b3AtY29sb3I9IiMwNTBlMjAiLz4KICAgIDxzdG9wIG9mZnNldD0iMC40OCIgc3RvcC1jb2xvcj0iIzA4MTcyZSIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjY0IiBzdG9wLWNvbG9yPSIjMGMyMTNjIi8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuNzgiIHN0b3AtY29sb3I9IiMxNDM0NTMiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzFhM2Y2MCIvPgogIDwvbGluZWFyR3JhZGllbnQ+CiAgPHJhZGlhbEdyYWRpZW50IGlkPSJtb29uR2xvdyIgY3g9IjAuNSIgY3k9IjAuNSIgcj0iMC41Ij4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2U2ZWZmZiIgc3RvcC1vcGFjaXR5PSIwLjYiLz4KICAgIDxzdG9wIG9mZnNldD0iMC4zMiIgc3RvcC1jb2xvcj0iI2I4ZDJmNyIgc3RvcC1vcGFjaXR5PSIwLjE3Ii8+CiAgICA8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM4ZmI0ZTgiIHN0b3Atb3BhY2l0eT0iMCIvPgogIDwvcmFkaWFsR3JhZGllbnQ+CiAgPGxpbmVhckdyYWRpZW50IGlkPSJhdXJvcmFHcmVlbiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjAiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMmVlNmE4IiBzdG9wLW9wYWNpdHk9IjAiLz4KICAgIDxzdG9wIG9mZnNldD0iMC40IiBzdG9wLWNvbG9yPSIjMzVlOWFlIiBzdG9wLW9wYWNpdHk9IjAuOCIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjcyIiBzdG9wLWNvbG9yPSIjOGRmN2NkIiBzdG9wLW9wYWNpdHk9IjAuNDUiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzJlZTZhOCIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9ImF1cm9yYVZpb2xldCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjAiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjN2M0ZGYwIiBzdG9wLW9wYWNpdHk9IjAiLz4KICAgIDxzdG9wIG9mZnNldD0iMC41IiBzdG9wLWNvbG9yPSIjYTc4YmZhIiBzdG9wLW9wYWNpdHk9IjAuNjIiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzZkM2VlOCIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9ImF1cm9yYVRlYWwiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIwIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzNmZDBlMCIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuNSIgc3RvcC1jb2xvcj0iIzZmZTlmNyIgc3RvcC1vcGFjaXR5PSIwLjYiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzJlYThjOCIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9ImZpZWxkIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+CiAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM3ZDk3YjciLz4KICAgIDxzdG9wIG9mZnNldD0iMC4xNCIgc3RvcC1jb2xvcj0iIzVmN2I5ZSIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjM0IiBzdG9wLWNvbG9yPSIjM2M1NTc1Ii8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuNTUiIHN0b3AtY29sb3I9IiMyYTQwNTkiLz4KICAgIDxzdG9wIG9mZnNldD0iMC43NSIgc3RvcC1jb2xvcj0iIzFlMzE0OCIvPgogICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMTUyNDM4Ii8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8cmFkaWFsR3JhZGllbnQgaWQ9Indhcm1HbG93IiBjeD0iMC41IiBjeT0iMC41IiByPSIwLjUiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZiNDVlIiBzdG9wLW9wYWNpdHk9IjAuNCIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjQ1IiBzdG9wLWNvbG9yPSIjZmY5NDM4IiBzdG9wLW9wYWNpdHk9IjAuMTQiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOGEyYiIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgPC9yYWRpYWxHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9Indpbkdsb3ciIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZDE4YyIgc3RvcC1vcGFjaXR5PSIwLjUiLz4KICAgIDxzdG9wIG9mZnNldD0iMC42IiBzdG9wLWNvbG9yPSIjZmY5ZjQzIiBzdG9wLW9wYWNpdHk9IjAuMjIiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOGEyYiIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9ImxhbnRlcm5HbGFzcyIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZmMGM2IiBzdG9wLW9wYWNpdHk9IjAuOTYiLz4KICAgIDxzdG9wIG9mZnNldD0iMC41NSIgc3RvcC1jb2xvcj0iI2ZmYzM2NyIgc3RvcC1vcGFjaXR5PSIwLjkiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOWMzNCIgc3RvcC1vcGFjaXR5PSIwLjcyIi8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8cmFkaWFsR3JhZGllbnQgaWQ9ImxhbnRlcm5HbG93IiBjeD0iMC41IiBjeT0iMC41IiByPSIwLjUiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZjZTdhIiBzdG9wLW9wYWNpdHk9IjAuMzYiLz4KICAgIDxzdG9wIG9mZnNldD0iMC41IiBzdG9wLWNvbG9yPSIjZmY5ZDNjIiBzdG9wLW9wYWNpdHk9IjAuMTEiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOGEyYiIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgPC9yYWRpYWxHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9IndhbGxTaGFkZSIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjAiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDAwIiBzdG9wLW9wYWNpdHk9IjAuNDUiLz4KICAgIDxzdG9wIG9mZnNldD0iMC41IiBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9IjAuMDMiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAwMCIgc3RvcC1vcGFjaXR5PSIwLjUiLz4KICA8L2xpbmVhckdyYWRpZW50PgogIDxsaW5lYXJHcmFkaWVudCBpZD0iZG9vckdsb3ciIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZDc5YiIgc3RvcC1vcGFjaXR5PSIwLjkiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOWY0MyIgc3RvcC1vcGFjaXR5PSIwLjE1Ii8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9ImdpZnRCb2R5IiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+CiAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNkOTJmM2UiLz4KICAgIDxzdG9wIG9mZnNldD0iMC40NSIgc3RvcC1jb2xvcj0iI2E4MTMyNCIvPgogICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNWMwNzEyIi8+CiAgPC9saW5lYXJHcmFkaWVudD4KICA8bGluZWFyR3JhZGllbnQgaWQ9ImdpZnRMaWQiIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2Y0Njg2ZiIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjUiIHN0b3AtY29sb3I9IiNkNDJhM2IiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzhjMGUxZSIvPgogIDwvbGluZWFyR3JhZGllbnQ+CiAgPGxpbmVhckdyYWRpZW50IGlkPSJnaWZ0UmliYm9uIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMCI+CiAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM4YTVjMTMiLz4KICAgIDxzdG9wIG9mZnNldD0iMC40IiBzdG9wLWNvbG9yPSIjZjRkYzlmIi8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuNjIiIHN0b3AtY29sb3I9IiNjOTk2MmYiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzdkNGYwZiIvPgogIDwvbGluZWFyR3JhZGllbnQ+CiAgPGxpbmVhckdyYWRpZW50IGlkPSJnaWZ0Qm93IiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+CiAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZmVlYzIiLz4KICAgIDxzdG9wIG9mZnNldD0iMC41NSIgc3RvcC1jb2xvcj0iI2UyYjQ2MyIvPgogICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjOWE2YTE4Ii8+CiAgPC9saW5lYXJHcmFkaWVudD4gIDxyYWRpYWxHcmFkaWVudCBpZD0idmlnbmV0dGUiIGN4PSIwLjUiIGN5PSIwLjQ2IiByPSIwLjc4Ij4KICAgIDxzdG9wIG9mZnNldD0iMC41NSIgc3RvcC1jb2xvcj0iIzAwMDAwMCIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuODIiIHN0b3AtY29sb3I9IiMwMDAwMDAiIHN0b3Atb3BhY2l0eT0iMC4yMiIvPgogICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDAwMDAwIiBzdG9wLW9wYWNpdHk9IjAuNTUiLz4KICA8L3JhZGlhbEdyYWRpZW50PgogIDxmaWx0ZXIgaWQ9ImRvZjQiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjE5MjAiIGhlaWdodD0iMTA4MCI+PGZlR2F1c3NpYW5CbHVyIHN0ZERldmlhdGlvbj0iMy40Ii8+PC9maWx0ZXI+CiAgPGZpbHRlciBpZD0iZG9mNyIgZmlsdGVyVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSI2Ii8+PC9maWx0ZXI+CiAgPGZpbHRlciBpZD0iZG9mMTAiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjE5MjAiIGhlaWdodD0iMTA4MCI+PGZlR2F1c3NpYW5CbHVyIHN0ZERldmlhdGlvbj0iMTAiLz48L2ZpbHRlcj4KICA8ZmlsdGVyIGlkPSJkb2YxOCIgZmlsdGVyVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIxOCIvPjwvZmlsdGVyPgogIDxmaWx0ZXIgaWQ9ImRvZjI0IiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiPjxmZUdhdXNzaWFuQmx1ciBzdGREZXZpYXRpb249IjI0Ii8+PC9maWx0ZXI+CiAgPGZpbHRlciBpZD0iZG9mNDAiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjE5MjAiIGhlaWdodD0iMTA4MCI+PGZlR2F1c3NpYW5CbHVyIHN0ZERldmlhdGlvbj0iNDAiLz48L2ZpbHRlcj4KPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIGZpbGw9InVybCgjc2t5KSIvPgogIDxnIGZpbHRlcj0idXJsKCNkb2Y0MCkiIG9wYWNpdHk9IjAuOSI+CiAgICA8cGF0aCBkPSJNLTEwMCAyMDAgQyAxNjAgMTAwLCAzODAgMjUwLCA2NDAgMTYwIFMgMTAxMCA2MCwgMTI0MCAxNDAgTCAxMjQwIDMwMCBDIDEwMTAgMjM1LCA4MjAgMzM1LCA2MjAgMjgwIFMgMTYwIDM4NSwgLTEwMCA0MjUgWiIgZmlsbD0idXJsKCNhdXJvcmFHcmVlbikiIG9wYWNpdHk9IjAuNTIiLz4KICAgIDxwYXRoIGQ9Ik00MCAzMDAgQyAyNzAgMjEwLCA0NzAgMzQwLCA2OTAgMjcwIFMgOTgwIDE5MCwgMTE2MCAyNDUgTCAxMTYwIDQwMCBDIDk4MCAzNTUsIDgwMCA0MzAsIDYwMCAzODUgUyAyNjAgNDY1LCA0MCA0OTUgWiIgZmlsbD0idXJsKCNhdXJvcmFWaW9sZXQpIiBvcGFjaXR5PSIwLjM0Ii8+CiAgICA8cGF0aCBkPSJNMjYwIDEyMCBDIDQzMCA2NSwgNTcwIDE1NSwgNzcwIDEwMCBTIDEwMzAgNTAsIDExOTAgOTAgTCAxMTkwIDE5MCBDIDEwMzAgMTU1LCA4NzAgMjE1LCA3MTAgMTc1IFMgNDMwIDI0NSwgMjYwIDI3NSBaIiBmaWxsPSJ1cmwoI2F1cm9yYVRlYWwpIiBvcGFjaXR5PSIwLjE1Ii8+CiAgPC9nPgogIDxnIGZpbHRlcj0idXJsKCNkb2YyNCkiIG9wYWNpdHk9IjAuMzQiPgogICAgPHBhdGggZD0iTTQ3MCAxMCBDIDUwNSAxNTAsIDQ4MCAyNzAsIDU0MCAzOTAiIHN0cm9rZT0idXJsKCNhdXJvcmFUZWFsKSIgc3Ryb2tlLXdpZHRoPSI2MCIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC4yMiIvPgogICAgPHBhdGggZD0iTTYyOCAwIEMgNjY4IDE0MCwgNjUyIDI1MCwgNzA2IDM3MCIgc3Ryb2tlPSJ1cmwoI2F1cm9yYUdyZWVuKSIgc3Ryb2tlLXdpZHRoPSIzOCIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC4yMCIvPgogICAgPHBhdGggZD0iTTg1MiAwIEMgODk0IDEyMCwgODcwIDI0MCwgOTI4IDM1MCIgc3Ryb2tlPSJ1cmwoI2F1cm9yYVZpb2xldCkiIHN0cm9rZS13aWR0aD0iNDQiIGZpbGw9Im5vbmUiIG9wYWNpdHk9IjAuMTQiLz4KICA8L2c+CiAgPGNpcmNsZSBjeD0iMTY0MCIgY3k9IjE1MCIgcj0iMjYwIiBmaWxsPSJ1cmwoI21vb25HbG93KSIgb3BhY2l0eT0iMC41NSIvPgogIDxnIGZpbHRlcj0idXJsKCNkb2YxMCkiIG9wYWNpdHk9IjAuNSI+CiAgICA8cGF0aCBkPSJNMTIwIDQ3MCBDIDQyMCA0MDAsIDcwMCA0NTIsIDk4MCA0MjQgQyAxMjYwIDM5NiwgMTUyMCA0NDIsIDE4MDAgNDE4IiBzdHJva2U9IiM5ZmM0ZTgiIHN0cm9rZS13aWR0aD0iMjYiIGZpbGw9Im5vbmUiIG9wYWNpdHk9IjAuMTAiLz4KICAgIDxwYXRoIGQ9Ik0yNjAgNTIwIEMgNTYwIDQ3MCwgODIwIDUwOCwgMTA4MCA0ODYiIHN0cm9rZT0iIzhmYjZkZCIgc3Ryb2tlLXdpZHRoPSIxOCIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC4wOCIvPgogIDwvZz4KICA8Y2lyY2xlIGN4PSI2NzYuOSIgY3k9IjI2NC4yIiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjQzMC44IiBjeT0iMTY0LjQiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTAwLjIiIGN5PSI1MDYuNiIgcj0iMS40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMDAuMiIgY3k9IjUwNi42IiByPSI2LjEiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIxODc0LjUiIGN5PSI5OC4zIiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjE4NzQuNSIgY3k9Ijk4LjMiIHI9IjUuNyIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTMzNi44IiBjeT0iNTQzLjkiIHI9IjEuMiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iNTIzLjYiIGN5PSI0NiIgcj0iMC44IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI0MTUuNiIgY3k9IjM0Mi41IiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjEzMDYuOSIgY3k9IjE3LjciIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iNzk5LjYiIGN5PSI1MjcuOCIgcj0iMC44IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxNDY4LjEiIGN5PSIyMTEuNyIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMzM1LjQiIGN5PSI1MzIuMSIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxMzM1LjQiIGN5PSI1MzIuMSIgcj0iNiIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTQ4Ny41IiBjeT0iOTkuNyIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNzQyLjEiIGN5PSI1NDcuMyIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxNC42IiBjeT0iMjI4LjIiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTg4OC4zIiBjeT0iNDUwLjQiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMTg4OC4zIiBjeT0iNDUwLjQiIHI9IjUuNyIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTg4My40IiBjeT0iMjA3LjQiIHI9IjEuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTg4My40IiBjeT0iMjA3LjQiIHI9IjYuNCIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjQyNi43IiBjeT0iMzQ1LjUiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMTQ0MC45IiBjeT0iMTcwIiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE0NDAuOSIgY3k9IjE3MCIgcj0iNiIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjEyNTMuOSIgY3k9IjI4OC42IiByPSIwLjYiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9Ijk4LjMiIGN5PSIyOTEuOCIgcj0iMC4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSI3MjEuMyIgY3k9IjI1OS4yIiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEwNTYiIGN5PSIxMTAuMSIgcj0iMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTYxNS40IiBjeT0iNDY1LjEiIHI9IjEuMiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTEzMS4zIiBjeT0iNDEuMSIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxNjAyIiBjeT0iMjc5LjgiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMjg4LjciIGN5PSI3OC41IiByPSIwLjkiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE4MzkuNCIgY3k9IjQyOS42IiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjU1OS40IiBjeT0iMjA0LjMiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNTU5LjQiIGN5PSIyMDQuMyIgcj0iNiIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjgwNC44IiBjeT0iNDMuOCIgcj0iMC40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNzQwLjgiIGN5PSIzNzQuOSIgcj0iMS4yIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI1OTYuNyIgY3k9IjE0NS40IiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjMxOC43IiBjeT0iMjQ1IiByPSIxLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjMxOC43IiBjeT0iMjQ1IiByPSI2LjMiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSI0MjMuOSIgY3k9IjUwMy43IiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjEzMTcuNCIgY3k9IjI5Ny4xIiByPSIwLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE1NTAuNiIgY3k9IjE4NSIgcj0iMC4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIxNzc4LjQiIGN5PSIzNzguMyIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNjY3LjUiIGN5PSIyOTYuNCIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxNjY3LjUiIGN5PSIyOTYuNCIgcj0iNS44IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTE5OCIgY3k9IjQ5MC41IiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjY4MC41IiBjeT0iMzYxLjUiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTcwNC4xIiBjeT0iMjA4LjEiIHI9IjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjE2NjQuNSIgY3k9IjQ1OC43IiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE2NjQuNSIgY3k9IjQ1OC43IiByPSI2IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTE2Ni41IiBjeT0iMjM2IiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjEwODMiIGN5PSIyNzkuNSIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSI0MjEuMSIgY3k9IjQ0MS45IiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjE2NzcuNyIgY3k9IjU1NC4xIiByPSIwLjgiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjgxMC42IiBjeT0iNzQuNCIgcj0iMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTEyNi45IiBjeT0iMzk2LjIiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTI1OC41IiBjeT0iOTcuMiIgcj0iMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTAyNi40IiBjeT0iNDI5LjgiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTE1MS44IiBjeT0iNy41IiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjY0NSIgY3k9IjE0My45IiByPSIxIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxNDQ2LjkiIGN5PSIzOTIuMiIgcj0iMC44IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxMzE0LjYiIGN5PSIzMDkuNiIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIxMzE0LjYiIGN5PSIzMDkuNiIgcj0iNiIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTYxMy4xIiBjeT0iNTExLjkiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTc3NC43IiBjeT0iMjExIiByPSIwLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjIyOC4yIiBjeT0iMzY2LjYiIHI9IjAuNiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTI2NS4xIiBjeT0iMjY3LjYiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTg3LjYiIGN5PSI1IiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjExODEuNyIgY3k9IjIzNC42IiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjM5MS44IiBjeT0iMjY0LjUiIHI9IjAuOCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMzUuMyIgY3k9IjUzLjMiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMzUuMyIgY3k9IjUzLjMiIHI9IjUuNyIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iNzMyLjUiIGN5PSIzOTEiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iODE0LjEiIGN5PSI0NDIuNSIgcj0iMS4yIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI0MjAuNSIgY3k9IjU1NS4yIiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjQyMC41IiBjeT0iNTU1LjIiIHI9IjUuOCIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjExNjQuMiIgY3k9IjIyNy4yIiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9Ijk3Ny4zIiBjeT0iMjk2LjciIHI9IjAuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iNjM5LjYiIGN5PSIyNjguMiIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxMjQ0IiBjeT0iMzQ0IiByPSIwLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE2NjUuMiIgY3k9IjEzOC41IiByPSIwLjkiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjEwNTcuMiIgY3k9IjMzMy4xIiByPSIwLjkiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjgyMi41IiBjeT0iNDUzLjciIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iODIyLjUiIGN5PSI0NTMuNyIgcj0iNS45IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTMxNi42IiBjeT0iNTAuMyIgcj0iMS40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxMzE2LjYiIGN5PSI1MC4zIiByPSI2LjIiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSI5MzYuNCIgY3k9IjI5MS4yIiByPSIxLjIiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE3NDUuNCIgY3k9IjU1My4xIiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjU2Ni4yIiBjeT0iMzc3LjUiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMzUzLjkiIGN5PSI0NDAuNyIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIzNTMuOSIgY3k9IjQ0MC43IiByPSI2IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxNDY0LjgiIGN5PSIyNjQuNiIgcj0iMS4yIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSI5MjIuMSIgY3k9IjIzOC43IiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjQyNC4yIiBjeT0iNDEzLjciIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iNDI0LjIiIGN5PSI0MTMuNyIgcj0iNS45IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTEzNC44IiBjeT0iMTAxLjYiIHI9IjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE4NTUuMiIgY3k9IjU0Ni44IiByPSIwLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjY0NS41IiBjeT0iNDM0LjkiIHI9IjEuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iNjQ1LjUiIGN5PSI0MzQuOSIgcj0iNi4xIiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIyODguMiIgY3k9IjU0OC43IiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjI4OC4yIiBjeT0iNTQ4LjciIHI9IjUuOCIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMzEzLjEiIGN5PSIzODEuNiIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxMzk4LjYiIGN5PSI1MTIuNCIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIzODEuNSIgY3k9IjMyMC44IiByPSIwLjgiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjkwMS42IiBjeT0iNzIuMyIgcj0iMC40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIzMzEuMSIgY3k9IjUwNyIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxOC4xIiBjeT0iNzcuNCIgcj0iMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTM0MS44IiBjeT0iMjYiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTM0MS44IiBjeT0iMjYiIHI9IjUuOSIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjE4OSIgY3k9IjQ2OC40IiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE4NDEuMSIgY3k9IjUyMy43IiByPSIwLjkiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjQzMSIgY3k9IjMzNS4xIiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9Ijg5Ny4yIiBjeT0iMTg2LjQiIHI9IjAuNiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTIxOC42IiBjeT0iMTI2LjgiIHI9IjAuNiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMjY1LjYiIGN5PSIyNyIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI5ODkuNSIgY3k9IjE5OC4zIiByPSIxLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9Ijk4OS41IiBjeT0iMTk4LjMiIHI9IjYuMyIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjE3NTUuMiIgY3k9IjQ1MC45IiByPSIwLjkiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjE1NDkuOCIgY3k9IjE1OSIgcj0iMC40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMTY4IiBjeT0iMzEuMyIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIyNTQuMyIgY3k9IjI0LjIiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMzM5LjEiIGN5PSIyMzkiIHI9IjEuMiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMzAwLjkiIGN5PSIyNTAuMSIgcj0iMC40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIxNzcwLjgiIGN5PSI0Mi44IiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9Ijk4NyIgY3k9IjE2NiIgcj0iMS4yIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxMTUwLjkiIGN5PSIyOS43IiByPSIwLjYiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjEzMjguMSIgY3k9IjUxMiIgcj0iMC44IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxNTg3LjYiIGN5PSIzMjEuMiIgcj0iMC44IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSI0NTUuOSIgY3k9IjQ5OS4zIiByPSIwLjgiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE3OSIgY3k9IjIwLjYiIHI9IjAuNiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTkwOC44IiBjeT0iMzU3LjgiIHI9IjAuOCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTA0Mi45IiBjeT0iMjY1LjYiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTI5Mi43IiBjeT0iNDY3LjQiIHI9IjEuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTI5Mi43IiBjeT0iNDY3LjQiIHI9IjYuMyIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjE3MTYiIGN5PSIyNTcuNiIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNzE2IiBjeT0iMjU3LjYiIHI9IjUuOSIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjM2Ny43IiBjeT0iMTA3LjgiIHI9IjAuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMzk3LjUiIGN5PSIyODcuNyIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMjI5LjkiIGN5PSIxMjMuMiIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIxODUxLjUiIGN5PSIyNDAuNSIgcj0iMC42IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMDk5LjIiIGN5PSI0ODYuNSIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIxMDk5LjIiIGN5PSI0ODYuNSIgcj0iNS45IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTA3NS43IiBjeT0iMjI1LjgiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iODY3LjYiIGN5PSI1NTguNSIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI4NjcuNiIgY3k9IjU1OC41IiByPSI1LjkiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIxNTg4LjUiIGN5PSIzMzEuOSIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxODA3LjMiIGN5PSIzNDEuMiIgcj0iMC42IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxMzE5LjYiIGN5PSI1NTAuNiIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxMzQ3LjEiIGN5PSIxNzMuMiIgcj0iMC4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI0MDEuOSIgY3k9IjM0NC45IiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjE2NDcuMiIgY3k9IjI1OC42IiByPSIxLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE2NDcuMiIgY3k9IjI1OC42IiByPSI2LjYiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIxNDYyLjUiIGN5PSIyNjguOCIgcj0iMC44IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxNzAzLjQiIGN5PSIzNzAuOSIgcj0iMC40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI0MTIuMSIgY3k9IjIxLjciIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iNTEuNCIgY3k9IjM5NC4xIiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjgyMy42IiBjeT0iMjYxLjYiIHI9IjAuOCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMTM0Mi43IiBjeT0iMzQ0LjkiIHI9IjAuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTE5MS44IiBjeT0iMTcxIiByPSIxLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjExOTEuOCIgY3k9IjE3MSIgcj0iNi4yIiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTExOS41IiBjeT0iMTE0LjEiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTExOS41IiBjeT0iMTE0LjEiIHI9IjUuNyIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjE4NDQuOCIgY3k9IjM5Ny41IiByPSIwLjgiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjE3MjkuOCIgY3k9IjM4Ni4xIiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9Ijg1LjEiIGN5PSIyOTAuNiIgcj0iMC44IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIxNTA5LjIiIGN5PSIyNzIuNyIgcj0iMS40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNTA5LjIiIGN5PSIyNzIuNyIgcj0iNi4xIiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iODk0LjkiIGN5PSIyOTMiIHI9IjAuNiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMTE4LjkiIGN5PSIxMjQuNiIgcj0iMC41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI1MjAuMiIgY3k9IjUwNi4zIiByPSIwLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE5MDkuNSIgY3k9IjE4MC4yIiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE5MDkuNSIgY3k9IjE4MC4yIiByPSI2IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTg4OC4yIiBjeT0iMTU5IiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjM1Mi4xIiBjeT0iMzg1LjQiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTUzNS40IiBjeT0iMTI1LjYiIHI9IjEuMiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iODYwLjEiIGN5PSI1MDEuNyIgcj0iMS41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSI4NjAuMSIgY3k9IjUwMS43IiByPSI2LjYiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSI1NDAuMiIgY3k9IjEyMC44IiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjgyMS4xIiBjeT0iMjc3LjIiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMTU4LjYiIGN5PSI1Mi4yIiByPSIwLjYiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjkzOC43IiBjeT0iMzkwLjQiIHI9IjAuOSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTE5MS4xIiBjeT0iMjA1LjkiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTE5MS4xIiBjeT0iMjA1LjkiIHI9IjUuNiIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTE4Ni45IiBjeT0iMTQ0LjYiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTgyNC43IiBjeT0iMzc4LjYiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTI0My42IiBjeT0iMzc2LjQiIHI9IjEuMiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTU1Mi40IiBjeT0iMTIzLjkiIHI9IjAuOCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTk1LjgiIGN5PSIxNDcuOSIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI1MS4zIiBjeT0iMTg5LjEiIHI9IjEuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iNTEuMyIgY3k9IjE4OS4xIiByPSI1LjciIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIzNzkuOSIgY3k9IjQxMi41IiByPSIwLjYiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjE0MzcuMSIgY3k9IjU1My4xIiByPSIxIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxMDAwLjIiIGN5PSIzODcuNyIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMzMxLjEiIGN5PSIyMDEuMyIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxMjU4LjMiIGN5PSI1MjQuOSIgcj0iMS41IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxMjU4LjMiIGN5PSI1MjQuOSIgcj0iNi42IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxNjU0LjYiIGN5PSIxMDkuOCIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIxNTQ1LjIiIGN5PSI0NS40IiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjU3NS41IiBjeT0iNDY5LjUiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iODIuOSIgY3k9IjE0My45IiByPSIwLjUiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9Ijk4OC41IiBjeT0iMTYyLjkiIHI9IjAuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMTI5MS40IiBjeT0iMjE5LjUiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iMTAzNC4zIiBjeT0iMTQ5IiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjEwMzQuMyIgY3k9IjE0OSIgcj0iNS43IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iODg0LjgiIGN5PSI1NTAuNCIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSI5NTguMiIgY3k9IjMwOSIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMDYxLjciIGN5PSI1MTEuMyIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNTc0LjUiIGN5PSIyNjMuOCIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSI1MjQuNCIgY3k9IjE5Ny42IiByPSIxLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjUyNC40IiBjeT0iMTk3LjYiIHI9IjYuMyIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjE4MjkuMSIgY3k9IjQ5MC44IiByPSIwLjgiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjEzMDcuNiIgY3k9IjI2NC44IiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjUzNC40IiBjeT0iNTEzLjIiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iOTI2LjEiIGN5PSI1MjIuNSIgcj0iMC40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIzOTIuMyIgY3k9IjM2My42IiByPSIxIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxNDAwLjgiIGN5PSIxMDAuNyIgcj0iMS40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNDAwLjgiIGN5PSIxMDAuNyIgcj0iNi40IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTg0Ny4xIiBjeT0iNTEzLjEiIHI9IjAuNiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTY5LjciIGN5PSIzNzMuNiIgcj0iMC42IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxMjMzLjgiIGN5PSIyLjQiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNzQ5LjEiIGN5PSIyOTkuNSIgcj0iMC40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNzEyLjEiIGN5PSI0MjIiIHI9IjEuMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMTM1Ny4yIiBjeT0iODcuNiIgcj0iMSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iNTkxLjgiIGN5PSI0ODEiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTEyIiBjeT0iMzczLjEiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMTI3OS40IiBjeT0iNDEwLjQiIHI9IjAuNyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMjEwLjYiIGN5PSIxOS4yIiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjU2MS4zIiBjeT0iNDA0LjMiIHI9IjAuNiIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iNTMwLjEiIGN5PSI0MTMuMSIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI3NTcuNCIgY3k9IjIzNy4yIiByPSIwLjYiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjE3MzkuMSIgY3k9IjM2OC42IiByPSIxLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjE3MzkuMSIgY3k9IjM2OC42IiByPSI1LjkiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjE0NDUuNiIgY3k9IjMxNS45IiByPSIxLjEiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNiIvPjxjaXJjbGUgY3g9IjcwNC42IiBjeT0iNDAwLjkiIHI9IjAuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTA2LjgiIGN5PSIzMDQuMyIgcj0iMS4xIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxMjg5LjMiIGN5PSI1NTAuMyIgcj0iMC40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIzNTkiIGN5PSIxNjUuNyIgcj0iMC40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIxODgwLjUiIGN5PSI0NDMuOCIgcj0iMS40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxODgwLjUiIGN5PSI0NDMuOCIgcj0iNi41IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTQuOSIgY3k9IjE4Ny44IiByPSIxLjIiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjM2Mi40IiBjeT0iMjk3LjIiIHI9IjAuNSIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTI2Mi44IiBjeT0iMjA2LjEiIHI9IjAuOCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTI0NS43IiBjeT0iNzUuOCIgcj0iMS40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMjQ1LjciIGN5PSI3NS44IiByPSI2LjEiIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48Y2lyY2xlIGN4PSIxNzQwLjciIGN5PSIyMTAuNiIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIxMDg1LjUiIGN5PSIxMDQuMyIgcj0iMS40IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMDg1LjUiIGN5PSIxMDQuMyIgcj0iNi4zIiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMjI3LjUiIGN5PSIyMzcuNyIgcj0iMC45IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI5NTYuMSIgY3k9IjQ3Ni4zIiByPSIwLjciIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjExNDAuNSIgY3k9IjMyOC4yIiByPSIxLjIiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE5MTQuNyIgY3k9IjEwNy4xIiByPSIxLjIiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjUxNy4zIiBjeT0iMjQuOSIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSI1MTcuMyIgY3k9IjI0LjkiIHI9IjUuNyIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMCIvPjxjaXJjbGUgY3g9IjE0MjkuNiIgY3k9IjMzNy41IiByPSIwLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE3ODQuMSIgY3k9IjMyOS45IiByPSIwLjMiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjMwNi4xIiBjeT0iNTU0LjUiIHI9IjAuMyIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iNzczLjgiIGN5PSI1OS45IiByPSIxLjQiIGZpbGw9IiNlZWY0ZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9Ijc3My44IiBjeT0iNTkuOSIgcj0iNi4zIiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMjc3LjYiIGN5PSI0ODAuNCIgcj0iMC43IiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNDcyLjUiIGN5PSIyNDkuMSIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIxNDcyLjUiIGN5PSIyNDkuMSIgcj0iNS43IiBmaWxsPSIjYjlkNGZmIiBvcGFjaXR5PSIwIi8+PGNpcmNsZSBjeD0iMTA5My40IiBjeT0iMjk3LjUiIHI9IjEuNCIgZmlsbD0iI2VlZjRmZiIgb3BhY2l0eT0iMC41Ii8+PGNpcmNsZSBjeD0iMTA5My40IiBjeT0iMjk3LjUiIHI9IjYuNCIgZmlsbD0iI2I5ZDRmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iNzc2LjUiIGN5PSIzMDAuNCIgcj0iMS4zIiBmaWxsPSIjZWVmNGZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI3NzYuNSIgY3k9IjMwMC40IiByPSI1LjciIGZpbGw9IiNiOWQ0ZmYiIG9wYWNpdHk9IjAiLz48ZyBvcGFjaXR5PSIwLjYiPjxjaXJjbGUgY3g9IjI3Ny40IiBjeT0iMTk1LjciIHI9IjEuNCIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yNzAuNCAxOTUuN0gyODQuNE0yNzcuNCAxODguN1YyMDIuNyIgc3Ryb2tlPSIjZGJlOWZmIiBzdHJva2Utd2lkdGg9IjAuNTUiIG9wYWNpdHk9IjAuNDUiLz48L2c+PGcgb3BhY2l0eT0iMC42Ij48Y2lyY2xlIGN4PSI1NjIuMSIgY3k9IjIyMC44IiByPSIxLjQiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNNTU1LjEgMjIwLjhINTY5LjFNNTYyLjEgMjEzLjhWMjI3LjgiIHN0cm9rZT0iI2RiZTlmZiIgc3Ryb2tlLXdpZHRoPSIwLjU1IiBvcGFjaXR5PSIwLjQ1Ii8+PC9nPjxnIG9wYWNpdHk9IjAuNiI+PGNpcmNsZSBjeD0iMTg1LjYiIGN5PSIxMjkuOCIgcj0iMS40IiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTE3OC42IDEyOS44SDE5Mi42TTE4NS42IDEyMi44VjEzNi44IiBzdHJva2U9IiNkYmU5ZmYiIHN0cm9rZS13aWR0aD0iMC41NSIgb3BhY2l0eT0iMC40NSIvPjwvZz48ZyBvcGFjaXR5PSIwLjYiPjxjaXJjbGUgY3g9IjIyNy43IiBjeT0iMzAyLjciIHI9IjEuNCIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yMjAuNyAzMDIuN0gyMzQuN00yMjcuNyAyOTUuN1YzMDkuNyIgc3Ryb2tlPSIjZGJlOWZmIiBzdHJva2Utd2lkdGg9IjAuNTUiIG9wYWNpdHk9IjAuNDUiLz48L2c+PGcgZmlsdGVyPSJ1cmwoI2RvZjcpIiBvcGFjaXR5PSIwLjkiPgogIDxwYXRoIGQ9Ik0tODAgNjQwIEMgNjAgNTYwLCAyMjAgNTkwLCAzODAgNjIwIEMgNTYwIDY1NCwgNzAwIDU5NiwgODYwIDYxMCBDIDEwMzAgNjI2LCAxMTgwIDU5MCwgMTM0MCA2MTYgQyAxNTIwIDY0NiwgMTcwMCA1OTYsIDIwMDAgNjI2IEwyMDAwIDc4MCBMLTgwIDc4MCBaIiBmaWxsPSIjMGExNDI0Ii8+CiAgPHBhdGggZD0iTS04MCA2OTAgQyAxMjAgNjQ2LCAzMDAgNjc4LCA0NzAgNjYwIEMgNjYwIDY0MCwgODIwIDY3NiwgMTAwMCA2NjQgQyAxMTkwIDY1MiwgMTM2MCA2ODIsIDE1NDAgNjY2IEMgMTcyMCA2NTAsIDE4NjAgNjcyLCAyMDAwIDY2MiBMMjAwMCA4MjAgTC04MCA4MjAgWiIgZmlsbD0iIzA3MTExZCIgb3BhY2l0eT0iMC45Ii8+CjwvZz48ZyBvcGFjaXR5PSIwLjciIGZpbHRlcj0idXJsKCNkb2Y0KSI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMuNSA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMSBMNSAtMTEgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTExLjkgQyAtMTAuMiAtNi42IC0yMC40IC0yLjQgLTIyLjcgLTAuMSBMIC0xMS44IDIuOCBMIDAgNS41IEwgMTEuOCAyLjggTCAyMi43IC0wLjEgQyAyMC40IC0yLjQgMTAuMiAtNi42IDAgLTExLjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMC41IEMgLTkuMSAtNi45IC0xNy43IC0zLjQgLTIwLjQgLTEuMiBMIC0xMi41IC0wLjMgTCAwIDEgTCAxMi41IC0wLjMgTCAyMC40IC0xLjIgQyAxNy43IC0zLjQgOS4xIC02LjkgMCAtMTAuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjcuMSBDIC04LjMgLTIxLjIgLTE2LjUgLTE2LjYgLTE4LjQgLTE0IEwgLTkuNiAtMTAuOSBMIDAgLTEwLjkgTCA5LjYgLTEwLjkgTCAxOC40IC0xNCBDIDE2LjUgLTE2LjYgOC4zIC0yMS4yIDAgLTI3LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yNS44IEMgLTcuMyAtMjEuNiAtMTQuMyAtMTcuNyAtMTYuNSAtMTUuMyBMIC0xMC4xIC0xNC4zIEwgMCAtMTUuMSBMIDEwLjEgLTE0LjMgTCAxNi41IC0xNS4zIEMgMTQuMyAtMTcuNyA3LjMgLTIxLjYgMCAtMjUuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDIuMyBDIC02LjUgLTM2LjYgLTEzIC0zMi4xIC0xNC41IC0yOS42IEwgLTcuNSAtMjYuNSBMIDAgLTI3LjMgTCA3LjUgLTI2LjUgTCAxNC41IC0yOS42IEMgMTMgLTMyLjEgNi41IC0zNi42IDAgLTQyLjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00MS4xIEMgLTUuOCAtMzcgLTExLjMgLTMzLjEgLTEzIC0zMC44IEwgLTcuOSAtMjkuOCBMIDAgLTMxLjIgTCA3LjkgLTI5LjggTCAxMyAtMzAuOCBDIDExLjMgLTMzLjEgNS44IC0zNyAwIC00MS4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01Ny41IEMgLTQuMyAtNTIuNCAtOC41IC00OC41IC05LjUgLTQ2LjIgTCAtNC45IC00My41IEwgMCAtNDMuNyBMIDQuOSAtNDMuNSBMIDkuNSAtNDYuMiBDIDguNSAtNDguNSA0LjMgLTUyLjQgMCAtNTcuNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTU2LjQgQyAtMy44IC01Mi44IC03LjQgLTQ5LjQgLTguNSAtNDcuNCBMIC01LjIgLTQ2LjQgTCAwIC00Ny4zIEwgNS4yIC00Ni40IEwgOC41IC00Ny40IEMgNy40IC00OS40IDMuOCAtNTIuOCAwIC01Ni40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03Mi43IEMgLTIuNSAtNjguMSAtNS4xIC02NC41IC01LjcgLTYyLjUgTCAtMi45IC02MCBMIDAgLTYwLjEgTCAyLjkgLTYwIEwgNS43IC02Mi41IEMgNS4xIC02NC41IDIuNSAtNjguMSAwIC03Mi43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNzEuNyBDIC0yLjMgLTY4LjQgLTQuNCAtNjUuMyAtNS4xIC02My41IEwgLTMuMSAtNjIuNyBMIDAgLTYzLjQgTCAzLjEgLTYyLjcgTCA1LjEgLTYzLjUgQyA0LjQgLTY1LjMgMi4zIC02OC40IDAgLTcxLjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTg3LjkgQyAtMS4xIC04My42IC0yLjMgLTgwLjMgLTIuNSAtNzguMyBMIC0xLjMgLTc2IEwgMCAtNzYuNSBMIDEuMyAtNzYgTCAyLjUgLTc4LjMgQyAyLjMgLTgwLjMgMS4xIC04My42IDAgLTg3LjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04NyBDIC0xIC04My45IC0yIC04MSAtMi4zIC03OS4zIEwgLTEuNCAtNzguNSBMIDAgLTc5LjUgTCAxLjQgLTc4LjUgTCAyLjMgLTc5LjMgQyAyIC04MSAxIC04My45IDAgLTg3IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC05MS42IEwtMS4zIC04Ni4xIEwxLjMgLTg2LjEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ1LjggNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtOC4yIEw1IC04LjIgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTguOSBDIC02LjYgLTMuNyAtMTMuMyAwLjQgLTE0LjcgMi43IEwgLTcuNyA1LjUgTCAwIDQuMSBMIDcuNyA1LjUgTCAxNC43IDIuNyBDIDEzLjMgMC40IDYuNiAtMy43IDAgLTguOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTcuOCBDIC01LjkgLTQgLTExLjUgLTAuNSAtMTMuMyAxLjUgTCAtOC4xIDIuNSBMIDAgMC43IEwgOC4xIDIuNSBMIDEzLjMgMS41IEMgMTEuNSAtMC41IDUuOSAtNCAwIC03LjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTIwLjIgQyAtNi42IC0xNS43IC0xMy4zIC0xMi4zIC0xNC43IC0xMC4zIEwgLTcuNyAtOCBMIDAgLTguMSBMIDcuNyAtOCBMIDE0LjcgLTEwLjMgQyAxMy4zIC0xMi4zIDYuNiAtMTUuNyAwIC0yMC4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTkuMiBDIC01LjkgLTE2IC0xMS41IC0xMy4xIC0xMy4zIC0xMS4zIEwgLTguMSAtMTAuNSBMIDAgLTExLjIgTCA4LjEgLTEwLjUgTCAxMy4zIC0xMS4zIEMgMTEuNSAtMTMuMSA1LjkgLTE2IDAgLTE5LjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTMxLjUgQyAtNS41IC0yOCAtMTAuOSAtMjUuMiAtMTIuMSAtMjMuNyBMIC02LjMgLTIxLjggTCAwIC0yMC4zIEwgNi4zIC0yMS44IEwgMTIuMSAtMjMuNyBDIDEwLjkgLTI1LjIgNS41IC0yOCAwIC0zMS41IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzAuNiBDIC00LjggLTI4LjIgLTkuNCAtMjUuOSAtMTAuOSAtMjQuNSBMIC02LjcgLTIzLjggTCAwIC0yMy4yIEwgNi43IC0yMy44IEwgMTAuOSAtMjQuNSBDIDkuNCAtMjUuOSA0LjggLTI4LjIgMCAtMzAuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDIuOCBDIC0zLjEgLTM5IC02LjMgLTM2LjEgLTYuOSAtMzQuNCBMIC0zLjYgLTMyLjQgTCAwIC0zMi41IEwgMy42IC0zMi40IEwgNi45IC0zNC40IEMgNi4zIC0zNi4xIDMuMSAtMzkgMCAtNDIuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQxLjkgQyAtMi44IC0zOS4zIC01LjQgLTM2LjggLTYuMyAtMzUuMyBMIC0zLjggLTM0LjYgTCAwIC0zNS4yIEwgMy44IC0zNC42IEwgNi4zIC0zNS4zIEMgNS40IC0zNi44IDIuOCAtMzkuMyAwIC00MS45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01NC4xIEMgLTIuNCAtNTEuNCAtNC44IC00OS4zIC01LjMgLTQ4LjIgTCAtMi44IC00Ni43IEwgMCAtNDQuNyBMIDIuOCAtNDYuNyBMIDUuMyAtNDguMiBDIDQuOCAtNDkuMyAyLjQgLTUxLjQgMCAtNTQuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTUzLjMgQyAtMi4xIC01MS42IC00LjEgLTQ5LjggLTQuOCAtNDguNyBMIC0yLjkgLTQ4LjMgTCAwIC00Ny4xIEwgMi45IC00OC4zIEwgNC44IC00OC43IEMgNC4xIC00OS44IDIuMSAtNTEuNiAwIC01My4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02NS40IEMgLTAuOCAtNjIuOCAtMS42IC02MC44IC0xLjggLTU5LjYgTCAtMC45IC01OC4yIEwgMCAtNTYuOSBMIDAuOSAtNTguMiBMIDEuOCAtNTkuNiBDIDEuNiAtNjAuOCAwLjggLTYyLjggMCAtNjUuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTY0LjcgQyAtMC43IC02MyAtMS40IC02MS4yIC0xLjYgLTYwLjIgTCAtMSAtNTkuNyBMIDAgLTU5LjEgTCAxIC01OS43IEwgMS42IC02MC4yIEMgMS40IC02MS4yIDAuNyAtNjMgMCAtNjQuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjguMSBMLTEgLTY0IEwxIC02NCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTEwLjcgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtMTEgTDUgLTExIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMS45IEMgLTExLjYgLTUuMyAtMjMuMiAtMC4xIC0yNS44IDIuOCBMIC0xMy40IDYuNCBMIDAgNS41IEwgMTMuNCA2LjQgTCAyNS44IDIuOCBDIDIzLjIgLTAuMSAxMS42IC01LjMgMCAtMTEuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTEwLjUgQyAtMTAuMyAtNS43IC0yMC4xIC0xLjMgLTIzLjIgMS4zIEwgLTE0LjIgMi41IEwgMCAxIEwgMTQuMiAyLjUgTCAyMy4yIDEuMyBDIDIwLjEgLTEuMyAxMC4zIC01LjcgMCAtMTAuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjcuMSBDIC03LjcgLTIyLjIgLTE1LjQgLTE4LjMgLTE3LjEgLTE2LjEgTCAtOC45IC0xMy41IEwgMCAtMTAuOSBMIDguOSAtMTMuNSBMIDE3LjEgLTE2LjEgQyAxNS40IC0xOC4zIDcuNyAtMjIuMiAwIC0yNy4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjUuOCBDIC02LjggLTIyLjUgLTEzLjMgLTE5LjIgLTE1LjQgLTE3LjIgTCAtOS40IC0xNi4zIEwgMCAtMTUuMSBMIDkuNCAtMTYuMyBMIDE1LjQgLTE3LjIgQyAxMy4zIC0xOS4yIDYuOCAtMjIuNSAwIC0yNS44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00Mi40IEMgLTUuOSAtMzcuOCAtMTEuOSAtMzQuMiAtMTMuMiAtMzIuMSBMIC02LjkgLTI5LjcgTCAwIC0yNy4zIEwgNi45IC0yOS43IEwgMTMuMiAtMzIuMSBDIDExLjkgLTM0LjIgNS45IC0zNy44IDAgLTQyLjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00MS4yIEMgLTUuMyAtMzguMSAtMTAuMyAtMzUgLTExLjkgLTMzLjIgTCAtNy4yIC0zMi4zIEwgMCAtMzEuMiBMIDcuMiAtMzIuMyBMIDExLjkgLTMzLjIgQyAxMC4zIC0zNSA1LjMgLTM4LjEgMCAtNDEuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTcuNiBDIC00LjggLTUyLjUgLTkuNiAtNDguNiAtMTAuNiAtNDYuMyBMIC01LjUgLTQzLjYgTCAwIC00My43IEwgNS41IC00My42IEwgMTAuNiAtNDYuMyBDIDkuNiAtNDguNiA0LjggLTUyLjUgMCAtNTcuNiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTU2LjUgQyAtNC4zIC01Mi45IC04LjMgLTQ5LjUgLTkuNiAtNDcuNSBMIC01LjkgLTQ2LjYgTCAwIC00Ny4zIEwgNS45IC00Ni42IEwgOS42IC00Ny41IEMgOC4zIC00OS41IDQuMyAtNTIuOSAwIC01Ni41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03Mi44IEMgLTIuOSAtNjguMyAtNS43IC02NC44IC02LjQgLTYyLjggTCAtMy4zIC02MC40IEwgMCAtNjAuMSBMIDMuMyAtNjAuNCBMIDYuNCAtNjIuOCBDIDUuNyAtNjQuOCAyLjkgLTY4LjMgMCAtNzIuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTcxLjggQyAtMi41IC02OC42IC01IC02NS42IC01LjcgLTYzLjggTCAtMy41IC02MyBMIDAgLTYzLjQgTCAzLjUgLTYzIEwgNS43IC02My44IEMgNSAtNjUuNiAyLjUgLTY4LjYgMCAtNzEuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODggQyAtMS4xIC04NC4yIC0yLjMgLTgxLjIgLTIuNSAtNzkuNSBMIC0xLjMgLTc3LjUgTCAwIC03Ni42IEwgMS4zIC03Ny41IEwgMi41IC03OS41IEMgMi4zIC04MS4yIDEuMSAtODQuMiAwIC04OCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTg3LjEgQyAtMSAtODQuNSAtMiAtODEuOSAtMi4zIC04MC40IEwgLTEuNCAtNzkuNyBMIDAgLTc5LjUgTCAxLjQgLTc5LjcgTCAyLjMgLTgwLjQgQyAyIC04MS45IDEgLTg0LjUgMCAtODcuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtOTEuNyBMLTEuMyAtODYuMiBMMS4zIC04Ni4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNjguMSA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMC43IEw1IC0xMC43IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMS42IEMgLTEwIC01LjggLTIwLjEgLTEuMiAtMjIuMyAxLjMgTCAtMTEuNiA0LjQgTCAwIDUuMyBMIDExLjYgNC40IEwgMjIuMyAxLjMgQyAyMC4xIC0xLjIgMTAgLTUuOCAwIC0xMS42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTAuMiBDIC04LjkgLTYuMiAtMTcuNCAtMi4zIC0yMC4xIDAgTCAtMTIuMyAxLjEgTCAwIDAuOSBMIDEyLjMgMS4xIEwgMjAuMSAwIEMgMTcuNCAtMi4zIDguOSAtNi4yIDAgLTEwLjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI2LjQgQyAtOS4zIC0yMi4xIC0xOC43IC0xOC44IC0yMC44IC0xNi45IEwgLTEwLjggLTE0LjYgTCAwIC0xMC42IEwgMTAuOCAtMTQuNiBMIDIwLjggLTE2LjkgQyAxOC43IC0xOC44IDkuMyAtMjIuMSAwIC0yNi40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjUuMSBDIC04LjMgLTIyLjQgLTE2LjIgLTE5LjYgLTE4LjcgLTE3LjkgTCAtMTEuNCAtMTcuMSBMIDAgLTE0LjcgTCAxMS40IC0xNy4xIEwgMTguNyAtMTcuOSBDIDE2LjIgLTE5LjYgOC4zIC0yMi40IDAgLTI1LjEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQxLjIgQyAtNS42IC0zNS42IC0xMS4xIC0zMS4zIC0xMi4zIC0yOC44IEwgLTYuNCAtMjUuOCBMIDAgLTI2LjYgTCA2LjQgLTI1LjggTCAxMi4zIC0yOC44IEMgMTEuMSAtMzEuMyA1LjYgLTM1LjYgMCAtNDEuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQwIEMgLTQuOSAtMzYgLTkuNiAtMzIuMiAtMTEuMSAtMzAgTCAtNi44IC0yOSBMIDAgLTMwLjQgTCA2LjggLTI5IEwgMTEuMSAtMzAgQyA5LjYgLTMyLjIgNC45IC0zNiAwIC00MCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTYgQyAtNC45IC01MS4zIC05LjggLTQ3LjcgLTEwLjkgLTQ1LjYgTCAtNS42IC00My4xIEwgMCAtNDIuNSBMIDUuNiAtNDMuMSBMIDEwLjkgLTQ1LjYgQyA5LjggLTQ3LjcgNC45IC01MS4zIDAgLTU2IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTQuOSBDIC00LjMgLTUxLjYgLTguNSAtNDguNSAtOS44IC00Ni43IEwgLTYgLTQ1LjggTCAwIC00NiBMIDYgLTQ1LjggTCA5LjggLTQ2LjcgQyA4LjUgLTQ4LjUgNC4zIC01MS42IDAgLTU0LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTcwLjggQyAtMi41IC02Ny4zIC01LjEgLTY0LjYgLTUuNiAtNjMuMSBMIC0yLjkgLTYxLjIgTCAwIC01OC41IEwgMi45IC02MS4yIEwgNS42IC02My4xIEMgNS4xIC02NC42IDIuNSAtNjcuMyAwIC03MC44IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjkuOCBDIC0yLjMgLTY3LjUgLTQuNCAtNjUuMiAtNS4xIC02My44IEwgLTMuMSAtNjMuMiBMIDAgLTYxLjcgTCAzLjEgLTYzLjIgTCA1LjEgLTYzLjggQyA0LjQgLTY1LjIgMi4zIC02Ny41IDAgLTY5LjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTg1LjYgQyAtMSAtODEuOSAtMi4xIC03OSAtMi4zIC03Ny4zIEwgLTEuMiAtNzUuMyBMIDAgLTc0LjQgTCAxLjIgLTc1LjMgTCAyLjMgLTc3LjMgQyAyLjEgLTc5IDEgLTgxLjkgMCAtODUuNiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTg0LjcgQyAtMC45IC04Mi4xIC0xLjggLTc5LjYgLTIuMSAtNzguMiBMIC0xLjMgLTc3LjUgTCAwIC03Ny4zIEwgMS4zIC03Ny41IEwgMi4xIC03OC4yIEMgMS44IC03OS42IDAuOSAtODIuMSAwIC04NC43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04OS4xIEwtMS4yIC04My44IEwxLjIgLTgzLjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIxOC41IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTguNiBMNSAtOC42IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC05LjQgQyAtNy42IC01LjIgLTE1LjEgLTIgLTE2LjggLTAuMiBMIC04LjcgMiBMIDAgNC4zIEwgOC43IDIgTCAxNi44IC0wLjIgQyAxNS4xIC0yIDcuNiAtNS4yIDAgLTkuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTguMyBDIC02LjcgLTUuNSAtMTMuMSAtMi44IC0xNS4xIC0xLjEgTCAtOS4yIC0wLjQgTCAwIDAuOCBMIDkuMiAtMC40IEwgMTUuMSAtMS4xIEMgMTMuMSAtMi44IDYuNyAtNS41IDAgLTguMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjEuMyBDIC02IC0xNyAtMTIgLTEzLjcgLTEzLjMgLTExLjggTCAtNi45IC05LjYgTCAwIC04LjYgTCA2LjkgLTkuNiBMIDEzLjMgLTExLjggQyAxMiAtMTMuNyA2IC0xNyAwIC0yMS4zIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjAuMyBDIC01LjMgLTE3LjMgLTEwLjQgLTE0LjUgLTEyIC0xMi44IEwgLTcuMyAtMTIgTCAwIC0xMS45IEwgNy4zIC0xMiBMIDEyIC0xMi44IEMgMTAuNCAtMTQuNSA1LjMgLTE3LjMgMCAtMjAuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzMuMiBDIC01LjIgLTI5LjMgLTEwLjQgLTI2LjIgLTExLjYgLTI0LjUgTCAtNiAtMjIuNCBMIDAgLTIxLjQgTCA2IC0yMi40IEwgMTEuNiAtMjQuNSBDIDEwLjQgLTI2LjIgNS4yIC0yOS4zIDAgLTMzLjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zMi4zIEMgLTQuNiAtMjkuNiAtOS4xIC0yNi45IC0xMC40IC0yNS4zIEwgLTYuNCAtMjQuNiBMIDAgLTI0LjUgTCA2LjQgLTI0LjYgTCAxMC40IC0yNS4zIEMgOS4xIC0yNi45IDQuNiAtMjkuNiAwIC0zMi4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00NS4yIEMgLTMuMiAtNDIgLTYuNCAtMzkuNiAtNy4xIC0zOC4yIEwgLTMuNyAtMzYuNSBMIDAgLTM0LjMgTCAzLjcgLTM2LjUgTCA3LjEgLTM4LjIgQyA2LjQgLTM5LjYgMy4yIC00MiAwIC00NS4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDQuMyBDIC0yLjggLTQyLjMgLTUuNSAtNDAuMiAtNi40IC0zOC45IEwgLTMuOSAtMzguNCBMIDAgLTM3LjEgTCAzLjkgLTM4LjQgTCA2LjQgLTM4LjkgQyA1LjUgLTQwLjIgMi44IC00Mi4zIDAgLTQ0LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU3LjEgQyAtMi4yIC01NCAtNC4zIC01MS41IC00LjggLTUwLjEgTCAtMi41IC00OC41IEwgMCAtNDcuMiBMIDIuNSAtNDguNSBMIDQuOCAtNTAuMSBDIDQuMyAtNTEuNSAyLjIgLTU0IDAgLTU3LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01Ni4zIEMgLTEuOSAtNTQuMiAtMy43IC01Mi4xIC00LjMgLTUwLjggTCAtMi42IC01MC4zIEwgMCAtNDkuOCBMIDIuNiAtNTAuMyBMIDQuMyAtNTAuOCBDIDMuNyAtNTIuMSAxLjkgLTU0LjIgMCAtNTYuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjkuMSBDIC0wLjggLTY1LjQgLTEuNyAtNjIuNiAtMS45IC02MSBMIC0xIC01OS4xIEwgMCAtNjAuMSBMIDEgLTU5LjEgTCAxLjkgLTYxIEMgMS43IC02Mi42IDAuOCAtNjUuNCAwIC02OS4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjguMyBDIC0wLjcgLTY1LjcgLTEuNSAtNjMuMyAtMS43IC02MS44IEwgLTEgLTYxLjIgTCAwIC02Mi40IEwgMSAtNjEuMiBMIDEuNyAtNjEuOCBDIDEuNSAtNjMuMyAwLjcgLTY1LjcgMCAtNjguMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzEuOSBMLTEgLTY3LjYgTDEgLTY3LjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI3Ni4zIDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTExLjkgTDUgLTExLjkgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTEyLjkgQyAtMTEuNyAtNyAtMjMuNSAtMi40IC0yNi4xIDAuMyBMIC0xMy42IDMuNCBMIDAgNS45IEwgMTMuNiAzLjQgTCAyNi4xIDAuMyBDIDIzLjUgLTIuNCAxMS43IC03IDAgLTEyLjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMS40IEMgLTEwLjQgLTcuNCAtMjAuMyAtMy40IC0yMy41IC0xIEwgLTE0LjMgMCBMIDAgMS4xIEwgMTQuMyAwIEwgMjMuNSAtMSBDIDIwLjMgLTMuNCAxMC40IC03LjQgMCAtMTEuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjkuNCBDIC04LjQgLTIzLjcgLTE2LjggLTE5LjQgLTE4LjcgLTE2LjkgTCAtOS43IC0xMy45IEwgMCAtMTEuOCBMIDkuNyAtMTMuOSBMIDE4LjcgLTE2LjkgQyAxNi44IC0xOS40IDguNCAtMjMuNyAwIC0yOS40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjcuOSBDIC03LjUgLTI0LjEgLTE0LjYgLTIwLjQgLTE2LjggLTE4LjEgTCAtMTAuMyAtMTcuMSBMIDAgLTE2LjQgTCAxMC4zIC0xNy4xIEwgMTYuOCAtMTguMSBDIDE0LjYgLTIwLjQgNy41IC0yNC4xIDAgLTI3LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQ1LjggQyAtNi4zIC0zOS45IC0xMi42IC0zNS4yIC0xNCAtMzIuNiBMIC03LjMgLTI5LjQgTCAwIC0yOS42IEwgNy4zIC0yOS40IEwgMTQgLTMyLjYgQyAxMi42IC0zNS4yIDYuMyAtMzkuOSAwIC00NS44IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDQuNSBDIC01LjYgLTQwLjMgLTEwLjkgLTM2LjMgLTEyLjYgLTMzLjkgTCAtNy43IC0zMi45IEwgMCAtMzMuOCBMIDcuNyAtMzIuOSBMIDEyLjYgLTMzLjkgQyAxMC45IC0zNi4zIDUuNiAtNDAuMyAwIC00NC41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02Mi4zIEMgLTUuMSAtNTcuMiAtMTAuMiAtNTMuMyAtMTEuMyAtNTEuMSBMIC01LjkgLTQ4LjQgTCAwIC00Ny4zIEwgNS45IC00OC40IEwgMTEuMyAtNTEuMSBDIDEwLjIgLTUzLjMgNS4xIC01Ny4yIDAgLTYyLjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02MS4xIEMgLTQuNSAtNTcuNiAtOC44IC01NC4yIC0xMC4yIC01Mi4yIEwgLTYuMiAtNTEuMyBMIDAgLTUxLjIgTCA2LjIgLTUxLjMgTCAxMC4yIC01Mi4yIEMgOC44IC01NC4yIDQuNSAtNTcuNiAwIC02MS4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03OC43IEMgLTMuNCAtNzMuOSAtNi45IC03MC4xIC03LjYgLTY4IEwgLTQgLTY1LjQgTCAwIC02NS4xIEwgNCAtNjUuNCBMIDcuNiAtNjggQyA2LjkgLTcwLjEgMy40IC03My45IDAgLTc4LjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03Ny42IEMgLTMuMSAtNzQuMiAtNiAtNzEgLTYuOSAtNjkuMSBMIC00LjIgLTY4LjIgTCAwIC02OC42IEwgNC4yIC02OC4yIEwgNi45IC02OS4xIEMgNiAtNzEgMy4xIC03NC4yIDAgLTc3LjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTk1LjIgQyAtMS4yIC05MC40IC0yLjUgLTg2LjcgLTIuNyAtODQuNiBMIC0xLjQgLTgyIEwgMCAtODIuOCBMIDEuNCAtODIgTCAyLjcgLTg0LjYgQyAyLjUgLTg2LjcgMS4yIC05MC40IDAgLTk1LjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC05NC4yIEMgLTEuMSAtOTAuNyAtMi4xIC04Ny42IC0yLjUgLTg1LjcgTCAtMS41IC04NC44IEwgMCAtODYgTCAxLjUgLTg0LjggTCAyLjUgLTg1LjcgQyAyLjEgLTg3LjYgMS4xIC05MC43IDAgLTk0LjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTk5LjIgTC0xLjQgLTkzLjIgTDEuNCAtOTMuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzI2LjEgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtNy44IEw1IC03LjggTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTguNCBDIC02LjIgLTQuMiAtMTIuNCAtMSAtMTMuOCAwLjkgTCAtNy4yIDMuMSBMIDAgMy45IEwgNy4yIDMuMSBMIDEzLjggMC45IEMgMTIuNCAtMSA2LjIgLTQuMiAwIC04LjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03LjQgQyAtNS41IC00LjUgLTEwLjggLTEuNyAtMTIuNCAtMC4xIEwgLTcuNiAwLjcgTCAwIDAuNyBMIDcuNiAwLjcgTCAxMi40IC0wLjEgQyAxMC44IC0xLjcgNS41IC00LjUgMCAtNy40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0xOS4xIEMgLTUuNyAtMTUuMSAtMTEuNCAtMTEuOSAtMTIuNyAtMTAuMSBMIC02LjYgLTcuOSBMIDAgLTcuNyBMIDYuNiAtNy45IEwgMTIuNyAtMTAuMSBDIDExLjQgLTExLjkgNS43IC0xNS4xIDAgLTE5LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0xOC4yIEMgLTUuMSAtMTUuMyAtOS45IC0xMi42IC0xMS40IC0xMSBMIC03IC0xMC4zIEwgMCAtMTAuNyBMIDcgLTEwLjMgTCAxMS40IC0xMSBDIDkuOSAtMTIuNiA1LjEgLTE1LjMgMCAtMTguMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjkuOSBDIC01LjMgLTI2LjMgLTEwLjYgLTIzLjQgLTExLjggLTIxLjggTCAtNi4xIC0xOS45IEwgMCAtMTkuMyBMIDYuMSAtMTkuOSBMIDExLjggLTIxLjggQyAxMC42IC0yMy40IDUuMyAtMjYuMyAwIC0yOS45IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjkgQyAtNC43IC0yNi41IC05LjIgLTI0LjEgLTEwLjYgLTIyLjYgTCAtNi41IC0yMiBMIDAgLTIyIEwgNi41IC0yMiBMIDEwLjYgLTIyLjYgQyA5LjIgLTI0LjEgNC43IC0yNi41IDAgLTI5IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00MC42IEMgLTMuNSAtMzcuMiAtNyAtMzQuNSAtNy44IC0zMyBMIC00LjEgLTMxLjIgTCAwIC0zMC45IEwgNC4xIC0zMS4yIEwgNy44IC0zMyBDIDcgLTM0LjUgMy41IC0zNy4yIDAgLTQwLjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zOS44IEMgLTMuMSAtMzcuNCAtNi4xIC0zNS4xIC03IC0zMy44IEwgLTQuMyAtMzMuMSBMIDAgLTMzLjQgTCA0LjMgLTMzLjEgTCA3IC0zMy44IEMgNi4xIC0zNS4xIDMuMSAtMzcuNCAwIC0zOS44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01MS40IEMgLTEuOSAtNDguMiAtMy44IC00NS43IC00LjIgLTQ0LjMgTCAtMi4yIC00Mi42IEwgMCAtNDIuNCBMIDIuMiAtNDIuNiBMIDQuMiAtNDQuMyBDIDMuOCAtNDUuNyAxLjkgLTQ4LjIgMCAtNTEuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTUwLjYgQyAtMS43IC00OC40IC0zLjMgLTQ2LjIgLTMuOCAtNDUgTCAtMi4zIC00NC40IEwgMCAtNDQuOCBMIDIuMyAtNDQuNCBMIDMuOCAtNDUgQyAzLjMgLTQ2LjIgMS43IC00OC40IDAgLTUwLjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTYyLjEgQyAtMC43IC01OS4zIC0xLjMgLTU3LjEgLTEuNSAtNTUuOCBMIC0wLjggLTU0LjMgTCAwIC01NCBMIDAuOCAtNTQuMyBMIDEuNSAtNTUuOCBDIDEuMyAtNTcuMSAwLjcgLTU5LjMgMCAtNjIuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTYxLjQgQyAtMC42IC01OS41IC0xLjIgLTU3LjYgLTEuMyAtNTYuNSBMIC0wLjggLTU2IEwgMCAtNTYuMSBMIDAuOCAtNTYgTCAxLjMgLTU2LjUgQyAxLjIgLTU3LjYgMC42IC01OS41IDAgLTYxLjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY0LjcgTC0wLjkgLTYwLjggTDAuOSAtNjAuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzY3LjIgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtMTEuMyBMNSAtMTEuMyBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTIuMiBDIC05LjcgLTYuNiAtMTkuNSAtMi4zIC0yMS42IDAuMiBMIC0xMS4yIDMuMSBMIDAgNS42IEwgMTEuMiAzLjEgTCAyMS42IDAuMiBDIDE5LjUgLTIuMyA5LjcgLTYuNiAwIC0xMi4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTAuOCBDIC04LjYgLTcgLTE2LjkgLTMuMyAtMTkuNSAtMS4xIEwgLTExLjkgLTAuMSBMIDAgMSBMIDExLjkgLTAuMSBMIDE5LjUgLTEuMSBDIDE2LjkgLTMuMyA4LjYgLTcgMCAtMTAuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjcuOCBDIC05LjkgLTIzIC0xOS45IC0xOS4zIC0yMi4xIC0xNy4yIEwgLTExLjUgLTE0LjYgTCAwIC0xMS4yIEwgMTEuNSAtMTQuNiBMIDIyLjEgLTE3LjIgQyAxOS45IC0xOS4zIDkuOSAtMjMgMCAtMjcuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTI2LjUgQyAtOC44IC0yMy4zIC0xNy4yIC0yMC4xIC0xOS45IC0xOC4yIEwgLTEyLjEgLTE3LjQgTCAwIC0xNS41IEwgMTIuMSAtMTcuNCBMIDE5LjkgLTE4LjIgQyAxNy4yIC0yMC4xIDguOCAtMjMuMyAwIC0yNi41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00My40IEMgLTUuOCAtMzguOCAtMTEuNSAtMzUuMiAtMTIuOCAtMzMuMiBMIC02LjcgLTMwLjggTCAwIC0yOCBMIDYuNyAtMzAuOCBMIDEyLjggLTMzLjIgQyAxMS41IC0zNS4yIDUuOCAtMzguOCAwIC00My40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDIuMiBDIC01LjEgLTM5LjEgLTEwIC0zNi4xIC0xMS41IC0zNC4yIEwgLTcgLTMzLjQgTCAwIC0zMiBMIDcgLTMzLjQgTCAxMS41IC0zNC4yIEMgMTAgLTM2LjEgNS4xIC0zOS4xIDAgLTQyLjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU5IEMgLTQuNiAtNTMuMyAtOS4xIC00OC44IC0xMC4xIC00Ni4zIEwgLTUuMyAtNDMuMyBMIDAgLTQ0LjggTCA1LjMgLTQzLjMgTCAxMC4xIC00Ni4zIEMgOS4xIC00OC44IDQuNiAtNTMuMyAwIC01OSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTU3LjkgQyAtNC4xIC01My43IC03LjkgLTQ5LjkgLTkuMSAtNDcuNiBMIC01LjYgLTQ2LjYgTCAwIC00OC41IEwgNS42IC00Ni42IEwgOS4xIC00Ny42IEMgNy45IC00OS45IDQuMSAtNTMuNyAwIC01Ny45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03NC42IEMgLTMuMSAtNjkuNiAtNi4zIC02NS42IC03IC02My40IEwgLTMuNiAtNjAuNyBMIDAgLTYxLjYgTCAzLjYgLTYwLjcgTCA3IC02My40IEMgNi4zIC02NS42IDMuMSAtNjkuNiAwIC03NC42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNzMuNiBDIC0yLjggLTY5LjkgLTUuNCAtNjYuNSAtNi4zIC02NC41IEwgLTMuOCAtNjMuNiBMIDAgLTY1IEwgMy44IC02My42IEwgNi4zIC02NC41IEMgNS40IC02Ni41IDIuOCAtNjkuOSAwIC03My42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC05MC4yIEMgLTEuMSAtODYuNyAtMi4yIC04My45IC0yLjUgLTgyLjMgTCAtMS4zIC04MC40IEwgMCAtNzguNSBMIDEuMyAtODAuNCBMIDIuNSAtODIuMyBDIDIuMiAtODMuOSAxLjEgLTg2LjcgMCAtOTAuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTg5LjMgQyAtMSAtODYuOSAtMS45IC04NC41IC0yLjIgLTgzLjEgTCAtMS40IC04Mi41IEwgMCAtODEuNSBMIDEuNCAtODIuNSBMIDIuMiAtODMuMSBDIDEuOSAtODQuNSAxIC04Ni45IDAgLTg5LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTk0IEwtMS4zIC04OC4zIEwxLjMgLTg4LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQyNi4yIDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTcuOSBMNSAtNy45IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC04LjUgQyAtOC4xIC00LjUgLTE2LjEgLTEuMyAtMTcuOSAwLjUgTCAtOS4zIDIuNiBMIDAgMy45IEwgOS4zIDIuNiBMIDE3LjkgMC41IEMgMTYuMSAtMS4zIDguMSAtNC41IDAgLTguNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTcuNSBDIC03LjIgLTQuNyAtMTQgLTIuMSAtMTYuMSAtMC40IEwgLTkuOCAwLjMgTCAwIDAuNyBMIDkuOCAwLjMgTCAxNi4xIC0wLjQgQyAxNCAtMi4xIDcuMiAtNC43IDAgLTcuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMTkuNCBDIC01LjkgLTE1LjMgLTExLjggLTEyLjIgLTEzLjEgLTEwLjQgTCAtNi44IC04LjIgTCAwIC03LjggTCA2LjggLTguMiBMIDEzLjEgLTEwLjQgQyAxMS44IC0xMi4yIDUuOSAtMTUuMyAwIC0xOS40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTguNSBDIC01LjIgLTE1LjYgLTEwLjIgLTEyLjkgLTExLjggLTExLjMgTCAtNy4yIC0xMC42IEwgMCAtMTAuOCBMIDcuMiAtMTAuNiBMIDExLjggLTExLjMgQyAxMC4yIC0xMi45IDUuMiAtMTUuNiAwIC0xOC41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zMC4zIEMgLTUuMSAtMjYuOCAtMTAuMyAtMjQgLTExLjQgLTIyLjUgTCAtNS45IC0yMC42IEwgMCAtMTkuNSBMIDUuOSAtMjAuNiBMIDExLjQgLTIyLjUgQyAxMC4zIC0yNCA1LjEgLTI2LjggMCAtMzAuMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTI5LjQgQyAtNC42IC0yNyAtOC45IC0yNC43IC0xMC4zIC0yMy4zIEwgLTYuMyAtMjIuNiBMIDAgLTIyLjMgTCA2LjMgLTIyLjYgTCAxMC4zIC0yMy4zIEMgOC45IC0yNC43IDQuNiAtMjcgMCAtMjkuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDEuMiBDIC0zIC0zNy45IC02IC0zNS4zIC02LjcgLTMzLjggTCAtMy41IC0zMi4xIEwgMCAtMzEuMyBMIDMuNSAtMzIuMSBMIDYuNyAtMzMuOCBDIDYgLTM1LjMgMyAtMzcuOSAwIC00MS4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDAuNCBDIC0yLjcgLTM4LjEgLTUuMiAtMzUuOSAtNiAtMzQuNiBMIC0zLjcgLTM0IEwgMCAtMzMuOCBMIDMuNyAtMzQgTCA2IC0zNC42IEMgNS4yIC0zNS45IDIuNyAtMzguMSAwIC00MC40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01MiBDIC0xLjggLTQ5LjMgLTMuNiAtNDcuMiAtNCAtNDYgTCAtMi4xIC00NC42IEwgMCAtNDMgTCAyLjEgLTQ0LjYgTCA0IC00NiBDIDMuNiAtNDcuMiAxLjggLTQ5LjMgMCAtNTIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01MS4zIEMgLTEuNiAtNDkuNSAtMy4xIC00Ny43IC0zLjYgLTQ2LjYgTCAtMi4yIC00Ni4yIEwgMCAtNDUuMyBMIDIuMiAtNDYuMiBMIDMuNiAtNDYuNiBDIDMuMSAtNDcuNyAxLjYgLTQ5LjUgMCAtNTEuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjIuOSBDIC0wLjggLTYwLjIgLTEuNiAtNTguMiAtMS44IC01NyBMIC0wLjkgLTU1LjUgTCAwIC01NC43IEwgMC45IC01NS41IEwgMS44IC01NyBDIDEuNiAtNTguMiAwLjggLTYwLjIgMCAtNjIuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTYyLjMgQyAtMC43IC02MC40IC0xLjQgLTU4LjYgLTEuNiAtNTcuNiBMIC0xIC01Ny4xIEwgMCAtNTYuOSBMIDEgLTU3LjEgTCAxLjYgLTU3LjYgQyAxLjQgLTU4LjYgMC43IC02MC40IDAgLTYyLjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY1LjUgTC0wLjkgLTYxLjYgTDAuOSAtNjEuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDg2LjIgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtMTEuMiBMNSAtMTEuMiBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTIuMSBDIC0xMS4yIC01LjYgLTIyLjQgLTAuNiAtMjQuOSAyLjMgTCAtMTIuOSA1LjggTCAwIDUuNiBMIDEyLjkgNS44IEwgMjQuOSAyLjMgQyAyMi40IC0wLjYgMTEuMiAtNS42IDAgLTEyLjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMC43IEMgLTEwIC02LjEgLTE5LjQgLTEuNyAtMjIuNCAwLjkgTCAtMTMuNyAyIEwgMCAxIEwgMTMuNyAyIEwgMjIuNCAwLjkgQyAxOS40IC0xLjcgMTAgLTYuMSAwIC0xMC43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yNy42IEMgLTkgLTIxIC0xOCAtMTYgLTIwIC0xMyBMIC0xMC40IC05LjYgTCAwIC0xMS4xIEwgMTAuNCAtOS42IEwgMjAgLTEzIEMgMTggLTE2IDkgLTIxIDAgLTI3LjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yNi4zIEMgLTggLTIxLjUgLTE1LjYgLTE3LjEgLTE4IC0xNC41IEwgLTExIC0xMy4zIEwgMCAtMTUuNCBMIDExIC0xMy4zIEwgMTggLTE0LjUgQyAxNS42IC0xNy4xIDggLTIxLjUgMCAtMjYuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDMgQyAtNi41IC0zNi45IC0xMy4xIC0zMi4xIC0xNC41IC0yOS40IEwgLTcuNiAtMjYuMSBMIDAgLTI3LjggTCA3LjYgLTI2LjEgTCAxNC41IC0yOS40IEMgMTMuMSAtMzIuMSA2LjUgLTM2LjkgMCAtNDMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00MS44IEMgLTUuOCAtMzcuMyAtMTEuMyAtMzMuMiAtMTMuMSAtMzAuNyBMIC04IC0yOS42IEwgMCAtMzEuNyBMIDggLTI5LjYgTCAxMy4xIC0zMC43IEMgMTEuMyAtMzMuMiA1LjggLTM3LjMgMCAtNDEuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTguNSBDIC00LjQgLTUzLjcgLTguOSAtNTAgLTkuOSAtNDcuOCBMIC01LjEgLTQ1LjMgTCAwIC00NC40IEwgNS4xIC00NS4zIEwgOS45IC00Ny44IEMgOC45IC01MCA0LjQgLTUzLjcgMCAtNTguNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTU3LjQgQyAtMy45IC01NCAtNy43IC01MC44IC04LjkgLTQ4LjkgTCAtNS40IC00OC4xIEwgMCAtNDguMSBMIDUuNCAtNDguMSBMIDguOSAtNDguOSBDIDcuNyAtNTAuOCAzLjkgLTU0IDAgLTU3LjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTc0IEMgLTIuNiAtNjkuNyAtNS4yIC02Ni4zIC01LjcgLTY0LjQgTCAtMyAtNjIuMSBMIDAgLTYxLjEgTCAzIC02Mi4xIEwgNS43IC02NC40IEMgNS4yIC02Ni4zIDIuNiAtNjkuNyAwIC03NCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTczIEMgLTIuMyAtNzAgLTQuNSAtNjcuMSAtNS4yIC02NS40IEwgLTMuMiAtNjQuNiBMIDAgLTY0LjUgTCAzLjIgLTY0LjYgTCA1LjIgLTY1LjQgQyA0LjUgLTY3LjEgMi4zIC03MCAwIC03MyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODkuNSBDIC0xIC04NS4yIC0yIC04MS45IC0yLjIgLTgwIEwgLTEuMSAtNzcuNyBMIDAgLTc3LjggTCAxLjEgLTc3LjcgTCAyLjIgLTgwIEMgMiAtODEuOSAxIC04NS4yIDAgLTg5LjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04OC41IEMgLTAuOSAtODUuNSAtMS43IC04Mi42IC0yIC04MC45IEwgLTEuMiAtODAuMiBMIDAgLTgwLjggTCAxLjIgLTgwLjIgTCAyIC04MC45IEMgMS43IC04Mi42IDAuOSAtODUuNSAwIC04OC41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC05My4yIEwtMS4zIC04Ny42IEwxLjMgLTg3LjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUyOC43IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTEwLjggTDUgLTEwLjggTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTExLjcgQyAtOSAtNSAtMTguMSAwLjIgLTIwLjEgMy4yIEwgLTEwLjQgNi44IEwgMCA1LjQgTCAxMC40IDYuOCBMIDIwLjEgMy4yIEMgMTguMSAwLjIgOSAtNSAwIC0xMS43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTAuNCBDIC04IC01LjUgLTE1LjYgLTEgLTE4LjEgMS43IEwgLTExIDIuOSBMIDAgMSBMIDExIDIuOSBMIDE4LjEgMS43IEMgMTUuNiAtMSA4IC01LjUgMCAtMTAuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjYuNyBDIC04LjggLTIxLjMgLTE3LjUgLTE3IC0xOS41IC0xNC42IEwgLTEwLjEgLTExLjcgTCAwIC0xMC43IEwgMTAuMSAtMTEuNyBMIDE5LjUgLTE0LjYgQyAxNy41IC0xNyA4LjggLTIxLjMgMCAtMjYuNyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTI1LjUgQyAtNy44IC0yMS42IC0xNS4yIC0xOCAtMTcuNSAtMTUuOCBMIC0xMC43IC0xNC45IEwgMCAtMTQuOSBMIDEwLjcgLTE0LjkgTCAxNy41IC0xNS44IEMgMTUuMiAtMTggNy44IC0yMS42IDAgLTI1LjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQxLjcgQyAtNyAtMzYuNSAtMTMuOSAtMzIuNSAtMTUuNSAtMzAuMiBMIC04IC0yNy40IEwgMCAtMjYuOSBMIDggLTI3LjQgTCAxNS41IC0zMC4yIEMgMTMuOSAtMzIuNSA3IC0zNi41IDAgLTQxLjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00MC41IEMgLTYuMiAtMzYuOSAtMTIuMSAtMzMuNCAtMTMuOSAtMzEuNCBMIC04LjUgLTMwLjQgTCAwIC0zMC44IEwgOC41IC0zMC40IEwgMTMuOSAtMzEuNCBDIDEyLjEgLTMzLjQgNi4yIC0zNi45IDAgLTQwLjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU2LjcgQyAtNC40IC01Mi42IC04LjkgLTQ5LjMgLTkuOSAtNDcuNSBMIC01LjEgLTQ1LjMgTCAwIC00My4xIEwgNS4xIC00NS4zIEwgOS45IC00Ny41IEMgOC45IC00OS4zIDQuNCAtNTIuNiAwIC01Ni43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTUuNiBDIC00IC01Mi44IC03LjcgLTUwLjEgLTguOSAtNDguNCBMIC01LjQgLTQ3LjcgTCAwIC00Ni42IEwgNS40IC00Ny43IEwgOC45IC00OC40IEMgNy43IC01MC4xIDQgLTUyLjggMCAtNTUuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzEuNyBDIC0zLjIgLTY3LjYgLTYuNCAtNjQuNCAtNy4xIC02Mi42IEwgLTMuNyAtNjAuNCBMIDAgLTU5LjIgTCAzLjcgLTYwLjQgTCA3LjEgLTYyLjYgQyA2LjQgLTY0LjQgMy4yIC02Ny42IDAgLTcxLjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03MC43IEMgLTIuOCAtNjcuOSAtNS41IC02NS4xIC02LjQgLTYzLjUgTCAtMy45IC02Mi44IEwgMCAtNjIuNSBMIDMuOSAtNjIuOCBMIDYuNCAtNjMuNSBDIDUuNSAtNjUuMSAyLjggLTY3LjkgMCAtNzAuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODYuNyBDIC0xLjEgLTgyLjcgLTIuMSAtNzkuNyAtMi4zIC03Ny45IEwgLTEuMiAtNzUuOCBMIDAgLTc1LjQgTCAxLjIgLTc1LjggTCAyLjMgLTc3LjkgQyAyLjEgLTc5LjcgMS4xIC04Mi43IDAgLTg2LjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04NS44IEMgLTAuOSAtODMgLTEuOCAtODAuNCAtMi4xIC03OC44IEwgLTEuMyAtNzguMSBMIDAgLTc4LjMgTCAxLjMgLTc4LjEgTCAyLjEgLTc4LjggQyAxLjggLTgwLjQgMC45IC04MyAwIC04NS44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC05MC4zIEwtMS4zIC04NC45IEwxLjMgLTg0LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU5MS4zIDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTEyLjIgTDUgLTEyLjIgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTEzLjIgQyAtMTIuOSAtNi4zIC0yNS44IC0wLjkgLTI4LjYgMi4yIEwgLTE0LjkgNS45IEwgMCA2LjEgTCAxNC45IDUuOSBMIDI4LjYgMi4yIEMgMjUuOCAtMC45IDEyLjkgLTYuMyAwIC0xMy4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTEuNyBDIC0xMS41IC02LjcgLTIyLjMgLTIuMSAtMjUuOCAwLjcgTCAtMTUuOCAxLjkgTCAwIDEuMSBMIDE1LjggMS45IEwgMjUuOCAwLjcgQyAyMi4zIC0yLjEgMTEuNSAtNi43IDAgLTExLjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTMwLjEgQyAtOC4yIC0yNC40IC0xNi40IC0xOS45IC0xOC4yIC0xNy40IEwgLTkuNSAtMTQuMyBMIDAgLTEyLjEgTCA5LjUgLTE0LjMgTCAxOC4yIC0xNy40IEMgMTYuNCAtMTkuOSA4LjIgLTI0LjQgMCAtMzAuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTI4LjcgQyAtNy4zIC0yNC44IC0xNC4yIC0yMC45IC0xNi40IC0xOC42IEwgLTEwIC0xNy42IEwgMCAtMTYuOCBMIDEwIC0xNy42IEwgMTYuNCAtMTguNiBDIDE0LjIgLTIwLjkgNy4zIC0yNC44IDAgLTI4LjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQ3IEMgLTcuNSAtNDEuNSAtMTQuOSAtMzcuMiAtMTYuNiAtMzQuOCBMIC04LjYgLTMxLjggTCAwIC0zMC4zIEwgOC42IC0zMS44IEwgMTYuNiAtMzQuOCBDIDE0LjkgLTM3LjIgNy41IC00MS41IDAgLTQ3IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDUuNiBDIC02LjYgLTQxLjkgLTEzIC0zOC4yIC0xNC45IC0zNiBMIC05LjEgLTM1IEwgMCAtMzQuNiBMIDkuMSAtMzUgTCAxNC45IC0zNiBDIDEzIC0zOC4yIDYuNiAtNDEuOSAwIC00NS42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02My45IEMgLTUuMiAtNTkuMSAtMTAuMyAtNTUuNCAtMTEuNSAtNTMuMyBMIC02IC01MC43IEwgMCAtNDguNSBMIDYgLTUwLjcgTCAxMS41IC01My4zIEMgMTAuMyAtNTUuNCA1LjIgLTU5LjEgMCAtNjMuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTYyLjYgQyAtNC42IC01OS40IC05IC01Ni4yIC0xMC4zIC01NC4zIEwgLTYuMyAtNTMuNSBMIDAgLTUyLjUgTCA2LjMgLTUzLjUgTCAxMC4zIC01NC4zIEMgOSAtNTYuMiA0LjYgLTU5LjQgMCAtNjIuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODAuNyBDIC0zLjMgLTc1LjQgLTYuNyAtNzEuMiAtNy40IC02OC44IEwgLTMuOSAtNjUuOSBMIDAgLTY2LjcgTCAzLjkgLTY1LjkgTCA3LjQgLTY4LjggQyA2LjcgLTcxLjIgMy4zIC03NS40IDAgLTgwLjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03OS42IEMgLTMgLTc1LjcgLTUuOCAtNzIuMSAtNi43IC03MCBMIC00LjEgLTY5IEwgMCAtNzAuNCBMIDQuMSAtNjkgTCA2LjcgLTcwIEMgNS44IC03Mi4xIDMgLTc1LjcgMCAtNzkuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtOTcuNiBDIC0xLjMgLTkzLjggLTIuNSAtOTAuOCAtMi44IC04OS4xIEwgLTEuNCAtODcuMSBMIDAgLTg0LjkgTCAxLjQgLTg3LjEgTCAyLjggLTg5LjEgQyAyLjUgLTkwLjggMS4zIC05My44IDAgLTk3LjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC05Ni42IEMgLTEuMSAtOTQuMSAtMi4yIC05MS41IC0yLjUgLTkwIEwgLTEuNSAtODkuMyBMIDAgLTg4LjIgTCAxLjUgLTg5LjMgTCAyLjUgLTkwIEMgMi4yIC05MS41IDEuMSAtOTQuMSAwIC05Ni42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0xMDEuNyBMLTEuNCAtOTUuNiBMMS40IC05NS42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2NTQuMSA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMS40IEw1IC0xMS40IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMi40IEMgLTExLjcgLTYuMiAtMjMuNCAtMS40IC0yNiAxLjMgTCAtMTMuNSA0LjYgTCAwIDUuNyBMIDEzLjUgNC42IEwgMjYgMS4zIEMgMjMuNCAtMS40IDExLjcgLTYuMiAwIC0xMi40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTAuOSBDIC0xMC40IC02LjYgLTIwLjMgLTIuNSAtMjMuNCAwIEwgLTE0LjMgMSBMIDAgMSBMIDE0LjMgMSBMIDIzLjQgMCBDIDIwLjMgLTIuNSAxMC40IC02LjYgMCAtMTAuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjguMiBDIC04IC0yMiAtMTYuMSAtMTcuMiAtMTcuOCAtMTQuNSBMIC05LjMgLTExLjIgTCAwIC0xMS4zIEwgOS4zIC0xMS4yIEwgMTcuOCAtMTQuNSBDIDE2LjEgLTE3LjIgOCAtMjIgMCAtMjguMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTI2LjkgQyAtNy4xIC0yMi40IC0xMy45IC0xOC4zIC0xNi4xIC0xNS45IEwgLTkuOCAtMTQuOCBMIDAgLTE1LjcgTCA5LjggLTE0LjggTCAxNi4xIC0xNS45IEMgMTMuOSAtMTguMyA3LjEgLTIyLjQgMCAtMjYuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDQgQyAtNi44IC0zOCAtMTMuNSAtMzMuMyAtMTUgLTMwLjYgTCAtNy44IC0yNy40IEwgMCAtMjguNCBMIDcuOCAtMjcuNCBMIDE1IC0zMC42IEMgMTMuNSAtMzMuMyA2LjggLTM4IDAgLTQ0IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDIuOCBDIC02IC0zOC40IC0xMS43IC0zNC40IC0xMy41IC0zMS45IEwgLTguMyAtMzAuOSBMIDAgLTMyLjUgTCA4LjMgLTMwLjkgTCAxMy41IC0zMS45IEMgMTEuNyAtMzQuNCA2IC0zOC40IDAgLTQyLjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU5LjggQyAtNC4zIC01NS4yIC04LjYgLTUxLjYgLTkuNSAtNDkuNiBMIC01IC00Ny4xIEwgMCAtNDUuNSBMIDUgLTQ3LjEgTCA5LjUgLTQ5LjYgQyA4LjYgLTUxLjYgNC4zIC01NS4yIDAgLTU5LjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01OC43IEMgLTMuOCAtNTUuNSAtNy40IC01Mi40IC04LjYgLTUwLjYgTCAtNS4yIC00OS44IEwgMCAtNDkuMiBMIDUuMiAtNDkuOCBMIDguNiAtNTAuNiBDIDcuNCAtNTIuNCAzLjggLTU1LjUgMCAtNTguNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzUuNyBDIC0yLjkgLTcxLjQgLTUuOCAtNjggLTYuNCAtNjYuMSBMIC0zLjMgLTYzLjggTCAwIC02Mi41IEwgMy4zIC02My44IEwgNi40IC02Ni4xIEMgNS44IC02OCAyLjkgLTcxLjQgMCAtNzUuNyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTc0LjYgQyAtMi42IC03MS43IC01IC02OC44IC01LjggLTY3LjEgTCAtMy41IC02Ni4zIEwgMCAtNjUuOSBMIDMuNSAtNjYuMyBMIDUuOCAtNjcuMSBDIDUgLTY4LjggMi42IC03MS43IDAgLTc0LjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTkxLjUgQyAtMSAtODcuNSAtMiAtODQuNCAtMi4yIC04Mi42IEwgLTEuMiAtODAuNSBMIDAgLTc5LjYgTCAxLjIgLTgwLjUgTCAyLjIgLTgyLjYgQyAyIC04NC40IDEgLTg3LjUgMCAtOTEuNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTkwLjUgQyAtMC45IC04Ny44IC0xLjcgLTg1LjEgLTIgLTgzLjUgTCAtMS4yIC04Mi44IEwgMCAtODIuNyBMIDEuMiAtODIuOCBMIDIgLTgzLjUgQyAxLjcgLTg1LjEgMC45IC04Ny44IDAgLTkwLjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTk1LjMgTC0xLjMgLTg5LjYgTDEuMyAtODkuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjk0LjQgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtMTAuNiBMNSAtMTAuNiBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTEuNSBDIC05LjggLTYuMiAtMTkuNSAtMiAtMjEuNyAwLjMgTCAtMTEuMyAzLjIgTCAwIDUuMyBMIDExLjMgMy4yIEwgMjEuNyAwLjMgQyAxOS41IC0yIDkuOCAtNi4yIDAgLTExLjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMC4xIEMgLTguNyAtNi41IC0xNi45IC0zIC0xOS41IC0wLjggTCAtMTEuOSAwLjEgTCAwIDAuOSBMIDExLjkgMC4xIEwgMTkuNSAtMC44IEMgMTYuOSAtMyA4LjcgLTYuNSAwIC0xMC4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yNi4xIEMgLTcuNCAtMjAuMyAtMTQuOCAtMTUuNyAtMTYuNCAtMTMuMSBMIC04LjUgLTEwIEwgMCAtMTAuNSBMIDguNSAtMTAgTCAxNi40IC0xMy4xIEMgMTQuOCAtMTUuNyA3LjQgLTIwLjMgMCAtMjYuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTI0LjkgQyAtNi42IC0yMC43IC0xMi44IC0xNi44IC0xNC44IC0xNC40IEwgLTkgLTEzLjQgTCAwIC0xNC42IEwgOSAtMTMuNCBMIDE0LjggLTE0LjQgQyAxMi44IC0xNi44IDYuNiAtMjAuNyAwIC0yNC45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00MC44IEMgLTUuNSAtMzYuOCAtMTEgLTMzLjcgLTEyLjIgLTMxLjkgTCAtNi4zIC0yOS43IEwgMCAtMjYuMyBMIDYuMyAtMjkuNyBMIDEyLjIgLTMxLjkgQyAxMSAtMzMuNyA1LjUgLTM2LjggMCAtNDAuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTM5LjcgQyAtNC45IC0zNy4xIC05LjUgLTM0LjQgLTExIC0zMi44IEwgLTYuNyAtMzIgTCAwIC0zMC4xIEwgNi43IC0zMiBMIDExIC0zMi44IEMgOS41IC0zNC40IDQuOSAtMzcuMSAwIC0zOS43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01NS41IEMgLTQuMyAtNTAuNyAtOC42IC00NyAtOS41IC00NC45IEwgLTUgLTQyLjMgTCAwIC00Mi4xIEwgNSAtNDIuMyBMIDkuNSAtNDQuOSBDIDguNiAtNDcgNC4zIC01MC43IDAgLTU1LjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01NC40IEMgLTMuOCAtNTEgLTcuNCAtNDcuOSAtOC42IC00NS45IEwgLTUuMiAtNDUuMSBMIDAgLTQ1LjYgTCA1LjIgLTQ1LjEgTCA4LjYgLTQ1LjkgQyA3LjQgLTQ3LjkgMy44IC01MSAwIC01NC40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03MC4xIEMgLTIuNCAtNjYuNSAtNC45IC02My43IC01LjQgLTYyIEwgLTIuOCAtNjAuMSBMIDAgLTU3LjkgTCAyLjggLTYwLjEgTCA1LjQgLTYyIEMgNC45IC02My43IDIuNCAtNjYuNSAwIC03MC4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjkuMiBDIC0yLjIgLTY2LjcgLTQuMiAtNjQuMyAtNC45IC02Mi45IEwgLTMgLTYyLjIgTCAwIC02MS4xIEwgMyAtNjIuMiBMIDQuOSAtNjIuOSBDIDQuMiAtNjQuMyAyLjIgLTY2LjcgMCAtNjkuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODQuOCBDIC0xLjEgLTgwLjUgLTIuMyAtNzcuMSAtMi41IC03NS4yIEwgLTEuMyAtNzIuOSBMIDAgLTczLjggTCAxLjMgLTcyLjkgTCAyLjUgLTc1LjIgQyAyLjMgLTc3LjEgMS4xIC04MC41IDAgLTg0LjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04My45IEMgLTEgLTgwLjggLTIgLTc3LjkgLTIuMyAtNzYuMiBMIC0xLjQgLTc1LjQgTCAwIC03Ni42IEwgMS40IC03NS40IEwgMi4zIC03Ni4yIEMgMiAtNzcuOSAxIC04MC44IDAgLTgzLjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTg4LjMgTC0xLjIgLTgzIEwxLjIgLTgzIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3NTQuNyA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC04LjkgTDUgLTguOSBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtOS43IEMgLTkuNCAtNS44IC0xOC44IC0yLjcgLTIwLjkgLTEgTCAtMTAuOSAxLjEgTCAwIDQuNSBMIDEwLjkgMS4xIEwgMjAuOSAtMSBDIDE4LjggLTIuNyA5LjQgLTUuOCAwIC05LjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04LjYgQyAtOC4zIC02IC0xNi4zIC0zLjQgLTE4LjggLTEuOSBMIC0xMS41IC0xLjIgTCAwIDAuOCBMIDExLjUgLTEuMiBMIDE4LjggLTEuOSBDIDE2LjMgLTMuNCA4LjMgLTYgMCAtOC42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yMiBDIC02LjIgLTE4LjIgLTEyLjQgLTE1LjMgLTEzLjggLTEzLjYgTCAtNy4yIC0xMS41IEwgMCAtOC45IEwgNy4yIC0xMS41IEwgMTMuOCAtMTMuNiBDIDEyLjQgLTE1LjMgNi4yIC0xOC4yIDAgLTIyIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjEgQyAtNS41IC0xOC41IC0xMC43IC0xNS45IC0xMi40IC0xNC40IEwgLTcuNiAtMTMuNyBMIDAgLTEyLjMgTCA3LjYgLTEzLjcgTCAxMi40IC0xNC40IEMgMTAuNyAtMTUuOSA1LjUgLTE4LjUgMCAtMjEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTM0LjQgQyAtNS45IC0zMC42IC0xMS43IC0yNy42IC0xMyAtMjUuOCBMIC02LjggLTIzLjggTCAwIC0yMi4yIEwgNi44IC0yMy44IEwgMTMgLTI1LjggQyAxMS43IC0yNy42IDUuOSAtMzAuNiAwIC0zNC40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzMuNCBDIC01LjIgLTMwLjggLTEwLjEgLTI4LjIgLTExLjcgLTI2LjcgTCAtNy4yIC0yNiBMIDAgLTI1LjQgTCA3LjIgLTI2IEwgMTEuNyAtMjYuNyBDIDEwLjEgLTI4LjIgNS4yIC0zMC44IDAgLTMzLjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQ2LjggQyAtMy45IC00My42IC03LjcgLTQxLjEgLTguNiAtMzkuNyBMIC00LjUgLTM4IEwgMCAtMzUuNSBMIDQuNSAtMzggTCA4LjYgLTM5LjcgQyA3LjcgLTQxLjEgMy45IC00My42IDAgLTQ2LjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00NS45IEMgLTMuNCAtNDMuOCAtNi43IC00MS43IC03LjcgLTQwLjQgTCAtNC43IC0zOS44IEwgMCAtMzguNSBMIDQuNyAtMzkuOCBMIDcuNyAtNDAuNCBDIDYuNyAtNDEuNyAzLjQgLTQzLjggMCAtNDUuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTkuMSBDIC0yLjUgLTU1LjYgLTUuMSAtNTIuOSAtNS42IC01MS4zIEwgLTIuOSAtNDkuNCBMIDAgLTQ4LjkgTCAyLjkgLTQ5LjQgTCA1LjYgLTUxLjMgQyA1LjEgLTUyLjkgMi41IC01NS42IDAgLTU5LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01OC4zIEMgLTIuMiAtNTUuOCAtNC40IC01My41IC01LjEgLTUyLjEgTCAtMy4xIC01MS40IEwgMCAtNTEuNSBMIDMuMSAtNTEuNCBMIDUuMSAtNTIuMSBDIDQuNCAtNTMuNSAyLjIgLTU1LjggMCAtNTguMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzEuNSBDIC0wLjkgLTY4LjUgLTEuOCAtNjYuMiAtMiAtNjQuOCBMIC0xLjEgLTYzLjIgTCAwIC02Mi4yIEwgMS4xIC02My4yIEwgMiAtNjQuOCBDIDEuOCAtNjYuMiAwLjkgLTY4LjUgMCAtNzEuNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTcwLjggQyAtMC44IC02OC43IC0xLjYgLTY2LjcgLTEuOCAtNjUuNSBMIC0xLjEgLTY1IEwgMCAtNjQuNiBMIDEuMSAtNjUgTCAxLjggLTY1LjUgQyAxLjYgLTY2LjcgMC44IC02OC43IDAgLTcwLjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTc0LjUgTC0xIC03MCBMMSAtNzAgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgwMy40IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTkuOCBMNSAtOS44IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMC42IEMgLTkuOCAtNS43IC0xOS43IC0xLjkgLTIxLjkgMC4zIEwgLTExLjQgMi45IEwgMCA0LjkgTCAxMS40IDIuOSBMIDIxLjkgMC4zIEMgMTkuNyAtMS45IDkuOCAtNS43IDAgLTEwLjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC05LjMgQyAtOC44IC02IC0xNy4xIC0yLjcgLTE5LjcgLTAuOCBMIC0xMiAwLjEgTCAwIDAuOSBMIDEyIDAuMSBMIDE5LjcgLTAuOCBDIDE3LjEgLTIuNyA4LjggLTYgMCAtOS4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yNC4xIEMgLTguNCAtMTguNSAtMTYuOCAtMTQuMiAtMTguNyAtMTEuNyBMIC05LjcgLTguNyBMIDAgLTkuNyBMIDkuNyAtOC43IEwgMTguNyAtMTEuNyBDIDE2LjggLTE0LjIgOC40IC0xOC41IDAgLTI0LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yMi45IEMgLTcuNSAtMTguOSAtMTQuNiAtMTUuMSAtMTYuOCAtMTIuOSBMIC0xMC4zIC0xMS45IEwgMCAtMTMuNCBMIDEwLjMgLTExLjkgTCAxNi44IC0xMi45IEMgMTQuNiAtMTUuMSA3LjUgLTE4LjkgMCAtMjIuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzcuNiBDIC02LjUgLTMyLjkgLTEzIC0yOS4yIC0xNC41IC0yNy4xIEwgLTcuNSAtMjQuNiBMIDAgLTI0LjIgTCA3LjUgLTI0LjYgTCAxNC41IC0yNy4xIEMgMTMgLTI5LjIgNi41IC0zMi45IDAgLTM3LjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zNi41IEMgLTUuOCAtMzMuMiAtMTEuMyAtMzAuMSAtMTMgLTI4LjIgTCAtOCAtMjcuMyBMIDAgLTI3LjcgTCA4IC0yNy4zIEwgMTMgLTI4LjIgQyAxMS4zIC0zMC4xIDUuOCAtMzMuMiAwIC0zNi41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01MS4xIEMgLTQgLTQ2LjUgLTcuOSAtNDMgLTguOCAtNDEgTCAtNC42IC0zOC42IEwgMCAtMzguOCBMIDQuNiAtMzguNiBMIDguOCAtNDEgQyA3LjkgLTQzIDQgLTQ2LjUgMCAtNTEuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTUwLjEgQyAtMy41IC00Ni44IC02LjkgLTQzLjggLTcuOSAtNDIgTCAtNC45IC00MS4yIEwgMCAtNDIgTCA0LjkgLTQxLjIgTCA3LjkgLTQyIEMgNi45IC00My44IDMuNSAtNDYuOCAwIC01MC4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02NC42IEMgLTIuOCAtNjEuNSAtNS43IC01OS4yIC02LjMgLTU3LjggTCAtMy4zIC01Ni4yIEwgMCAtNTMuNCBMIDMuMyAtNTYuMiBMIDYuMyAtNTcuOCBDIDUuNyAtNTkuMiAyLjggLTYxLjUgMCAtNjQuNiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTYzLjcgQyAtMi41IC02MS43IC00LjkgLTU5LjcgLTUuNyAtNTguNSBMIC0zLjUgLTU4IEwgMCAtNTYuMyBMIDMuNSAtNTggTCA1LjcgLTU4LjUgQyA0LjkgLTU5LjcgMi41IC02MS43IDAgLTYzLjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTc4LjEgQyAtMC45IC03NC40IC0xLjggLTcxLjYgLTIgLTcwIEwgLTEgLTY4IEwgMCAtNjcuOSBMIDEgLTY4IEwgMiAtNzAgQyAxLjggLTcxLjYgMC45IC03NC40IDAgLTc4LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03Ny4zIEMgLTAuOCAtNzQuNyAtMS41IC03Mi4yIC0xLjggLTcwLjggTCAtMS4xIC03MC4xIEwgMCAtNzAuNiBMIDEuMSAtNzAuMSBMIDEuOCAtNzAuOCBDIDEuNSAtNzIuMiAwLjggLTc0LjcgMCAtNzcuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODEuMyBMLTEuMSAtNzYuNSBMMS4xIC03Ni41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4NDUuNyA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC03LjggTDUgLTcuOCBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtOC40IEMgLTYuNCAtMy43IC0xMi43IDAuMSAtMTQuMiAyLjIgTCAtNy40IDQuNyBMIDAgMy45IEwgNy40IDQuNyBMIDE0LjIgMi4yIEMgMTIuNyAwLjEgNi40IC0zLjcgMCAtOC40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNy41IEMgLTUuNyAtNCAtMTEgLTAuOCAtMTIuNyAxLjEgTCAtNy44IDIgTCAwIDAuNyBMIDcuOCAyIEwgMTIuNyAxLjEgQyAxMSAtMC44IDUuNyAtNCAwIC03LjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTE5LjIgQyAtNS4yIC0xNS40IC0xMC4zIC0xMi40IC0xMS41IC0xMC43IEwgLTYgLTguNyBMIDAgLTcuNyBMIDYgLTguNyBMIDExLjUgLTEwLjcgQyAxMC4zIC0xMi40IDUuMiAtMTUuNCAwIC0xOS4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTguMyBDIC00LjYgLTE1LjcgLTkgLTEzLjEgLTEwLjMgLTExLjYgTCAtNi4zIC0xMC45IEwgMCAtMTAuNyBMIDYuMyAtMTAuOSBMIDEwLjMgLTExLjYgQyA5IC0xMy4xIDQuNiAtMTUuNyAwIC0xOC4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zMCBDIC00LjggLTI2LjIgLTkuNiAtMjMuMyAtMTAuNyAtMjEuNiBMIC01LjYgLTE5LjYgTCAwIC0xOS40IEwgNS42IC0xOS42IEwgMTAuNyAtMjEuNiBDIDkuNiAtMjMuMyA0LjggLTI2LjIgMCAtMzAgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yOS4yIEMgLTQuMyAtMjYuNSAtOC4zIC0yMy45IC05LjYgLTIyLjQgTCAtNS45IC0yMS44IEwgMCAtMjIuMSBMIDUuOSAtMjEuOCBMIDkuNiAtMjIuNCBDIDguMyAtMjMuOSA0LjMgLTI2LjUgMCAtMjkuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDAuOCBDIC0zLjYgLTM3LjcgLTcuMyAtMzUuMyAtOC4xIC0zNCBMIC00LjIgLTMyLjQgTCAwIC0zMSBMIDQuMiAtMzIuNCBMIDguMSAtMzQgQyA3LjMgLTM1LjMgMy42IC0zNy43IDAgLTQwLjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00MCBDIC0zLjIgLTM3LjkgLTYuMyAtMzUuOSAtNy4zIC0zNC43IEwgLTQuNSAtMzQuMSBMIDAgLTMzLjUgTCA0LjUgLTM0LjEgTCA3LjMgLTM0LjcgQyA2LjMgLTM1LjkgMy4yIC0zNy45IDAgLTQwIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01MS42IEMgLTIgLTQ4LjIgLTQgLTQ1LjYgLTQuNSAtNDQuMSBMIC0yLjMgLTQyLjMgTCAwIC00Mi42IEwgMi4zIC00Mi4zIEwgNC41IC00NC4xIEMgNCAtNDUuNiAyIC00OC4yIDAgLTUxLjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01MC45IEMgLTEuOCAtNDguNSAtMy41IC00Ni4yIC00IC00NC45IEwgLTIuNSAtNDQuMyBMIDAgLTQ0LjkgTCAyLjUgLTQ0LjMgTCA0IC00NC45IEMgMy41IC00Ni4yIDEuOCAtNDguNSAwIC01MC45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02Mi40IEMgLTAuNyAtNTkuMSAtMS40IC01Ni42IC0xLjYgLTU1LjEgTCAtMC44IC01My40IEwgMCAtNTQuMiBMIDAuOCAtNTMuNCBMIDEuNiAtNTUuMSBDIDEuNCAtNTYuNiAwLjcgLTU5LjEgMCAtNjIuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTYxLjcgQyAtMC42IC01OS4zIC0xLjIgLTU3LjIgLTEuNCAtNTUuOCBMIC0wLjkgLTU1LjMgTCAwIC01Ni40IEwgMC45IC01NS4zIEwgMS40IC01NS44IEMgMS4yIC01Ny4yIDAuNiAtNTkuMyAwIC02MS43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02NSBMLTAuOSAtNjEuMSBMMC45IC02MS4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MjMgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtOC41IEw1IC04LjUgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTkuMiBDIC04LjEgLTUuMiAtMTYuMSAtMi4xIC0xNy45IC0wLjMgTCAtOS4zIDEuOCBMIDAgNC4yIEwgOS4zIDEuOCBMIDE3LjkgLTAuMyBDIDE2LjEgLTIuMSA4LjEgLTUuMiAwIC05LjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04LjEgQyAtNy4yIC01LjQgLTE0IC0yLjggLTE2LjEgLTEuMiBMIC05LjkgLTAuNSBMIDAgMC43IEwgOS45IC0wLjUgTCAxNi4xIC0xLjIgQyAxNCAtMi44IDcuMiAtNS40IDAgLTguMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjAuOSBDIC02LjcgLTE1LjkgLTEzLjQgLTEyLjEgLTE0LjggLTkuOSBMIC03LjcgLTcuMiBMIDAgLTguNCBMIDcuNyAtNy4yIEwgMTQuOCAtOS45IEMgMTMuNCAtMTIuMSA2LjcgLTE1LjkgMCAtMjAuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTE5LjkgQyAtNS45IC0xNi4yIC0xMS42IC0xMi45IC0xMy40IC0xMSBMIC04LjIgLTEwLjEgTCAwIC0xMS42IEwgOC4yIC0xMC4xIEwgMTMuNCAtMTEgQyAxMS42IC0xMi45IDUuOSAtMTYuMiAwIC0xOS45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zMi42IEMgLTUuNCAtMjguNyAtMTAuNyAtMjUuNyAtMTEuOSAtMjQgTCAtNi4yIC0yMS45IEwgMCAtMjEgTCA2LjIgLTIxLjkgTCAxMS45IC0yNCBDIDEwLjcgLTI1LjcgNS40IC0yOC43IDAgLTMyLjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zMS43IEMgLTQuOCAtMjkgLTkuMyAtMjYuNCAtMTAuNyAtMjQuOSBMIC02LjYgLTI0LjIgTCAwIC0yNCBMIDYuNiAtMjQuMiBMIDEwLjcgLTI0LjkgQyA5LjMgLTI2LjQgNC44IC0yOSAwIC0zMS43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00NC4zIEMgLTMuOCAtNDEuMyAtNy42IC0zOSAtOC41IC0zNy43IEwgLTQuNCAtMzYuMSBMIDAgLTMzLjcgTCA0LjQgLTM2LjEgTCA4LjUgLTM3LjcgQyA3LjYgLTM5IDMuOCAtNDEuMyAwIC00NC4zIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDMuNSBDIC0zLjQgLTQxLjUgLTYuNiAtMzkuNSAtNy42IC0zOC4zIEwgLTQuNyAtMzcuOCBMIDAgLTM2LjQgTCA0LjcgLTM3LjggTCA3LjYgLTM4LjMgQyA2LjYgLTM5LjUgMy40IC00MS41IDAgLTQzLjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTU2IEMgLTIuMyAtNTIuNyAtNC42IC01MC4xIC01LjEgLTQ4LjYgTCAtMi43IC00Ni45IEwgMCAtNDYuMyBMIDIuNyAtNDYuOSBMIDUuMSAtNDguNiBDIDQuNiAtNTAuMSAyLjMgLTUyLjcgMCAtNTYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01NS4yIEMgLTIgLTUyLjkgLTQgLTUwLjcgLTQuNiAtNDkuNCBMIC0yLjggLTQ4LjggTCAwIC00OC44IEwgMi44IC00OC44IEwgNC42IC00OS40IEMgNCAtNTAuNyAyIC01Mi45IDAgLTU1LjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY3LjcgQyAtMC44IC02NC43IC0xLjYgLTYyLjMgLTEuOCAtNjEgTCAtMC45IC01OS4zIEwgMCAtNTguOSBMIDAuOSAtNTkuMyBMIDEuOCAtNjEgQyAxLjYgLTYyLjMgMC44IC02NC43IDAgLTY3LjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02NyBDIC0wLjcgLTY0LjkgLTEuNCAtNjIuOSAtMS42IC02MS42IEwgLTEgLTYxLjEgTCAwIC02MS4yIEwgMSAtNjEuMSBMIDEuNiAtNjEuNiBDIDEuNCAtNjIuOSAwLjcgLTY0LjkgMCAtNjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTcwLjYgTC0xIC02Ni4zIEwxIC02Ni4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5NjAgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtOC42IEw1IC04LjYgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTkuMyBDIC04LjMgLTUuNSAtMTYuNSAtMi41IC0xOC40IC0wLjggTCAtOS41IDEuMiBMIDAgNC4zIEwgOS41IDEuMiBMIDE4LjQgLTAuOCBDIDE2LjUgLTIuNSA4LjMgLTUuNSAwIC05LjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04LjIgQyAtNy4zIC01LjggLTE0LjMgLTMuMiAtMTYuNSAtMS43IEwgLTEwLjEgLTEgTCAwIDAuOCBMIDEwLjEgLTEgTCAxNi41IC0xLjcgQyAxNC4zIC0zLjIgNy4zIC01LjggMCAtOC4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yMS4zIEMgLTYgLTE2LjkgLTExLjkgLTEzLjUgLTEzLjIgLTExLjYgTCAtNi45IC05LjMgTCAwIC04LjYgTCA2LjkgLTkuMyBMIDEzLjIgLTExLjYgQyAxMS45IC0xMy41IDYgLTE2LjkgMCAtMjEuMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTIwLjMgQyAtNS4zIC0xNy4yIC0xMC4zIC0xNC4zIC0xMS45IC0xMi42IEwgLTcuMyAtMTEuOCBMIDAgLTExLjkgTCA3LjMgLTExLjggTCAxMS45IC0xMi42IEMgMTAuMyAtMTQuMyA1LjMgLTE3LjIgMCAtMjAuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzMuMiBDIC01LjMgLTI5LjkgLTEwLjYgLTI3LjQgLTExLjggLTI1LjkgTCAtNi4xIC0yNC4yIEwgMCAtMjEuNCBMIDYuMSAtMjQuMiBMIDExLjggLTI1LjkgQyAxMC42IC0yNy40IDUuMyAtMjkuOSAwIC0zMy4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzIuMyBDIC00LjcgLTMwLjEgLTkuMiAtMjggLTEwLjYgLTI2LjYgTCAtNi41IC0yNi4xIEwgMCAtMjQuNSBMIDYuNSAtMjYuMSBMIDEwLjYgLTI2LjYgQyA5LjIgLTI4IDQuNyAtMzAuMSAwIC0zMi4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00NS4xIEMgLTQuMSAtNDEuOSAtOC4yIC0zOS40IC05LjEgLTM4IEwgLTQuNyAtMzYuMyBMIDAgLTM0LjMgTCA0LjcgLTM2LjMgTCA5LjEgLTM4IEMgOC4yIC0zOS40IDQuMSAtNDEuOSAwIC00NS4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDQuMyBDIC0zLjYgLTQyLjEgLTcuMSAtNDAgLTguMiAtMzguNyBMIC01IC0zOC4xIEwgMCAtMzcuMSBMIDUgLTM4LjEgTCA4LjIgLTM4LjcgQyA3LjEgLTQwIDMuNiAtNDIuMSAwIC00NC4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01Ny4xIEMgLTIgLTUzLjggLTQgLTUxLjMgLTQuNCAtNDkuOSBMIC0yLjMgLTQ4LjIgTCAwIC00Ny4xIEwgMi4zIC00OC4yIEwgNC40IC00OS45IEMgNCAtNTEuMyAyIC01My44IDAgLTU3LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01Ni4zIEMgLTEuOCAtNTQgLTMuNCAtNTEuOSAtNCAtNTAuNiBMIC0yLjQgLTUwIEwgMCAtNDkuNyBMIDIuNCAtNTAgTCA0IC01MC42IEMgMy40IC01MS45IDEuOCAtNTQgMCAtNTYuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjkgQyAtMC43IC02NS42IC0xLjQgLTYzIC0xLjYgLTYxLjUgTCAtMC44IC01OS42IEwgMCAtNjAgTCAwLjggLTU5LjYgTCAxLjYgLTYxLjUgQyAxLjQgLTYzIDAuNyAtNjUuNiAwIC02OSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTY4LjMgQyAtMC42IC02NS44IC0xLjIgLTYzLjYgLTEuNCAtNjIuMiBMIC0wLjkgLTYxLjYgTCAwIC02Mi4zIEwgMC45IC02MS42IEwgMS40IC02Mi4yIEMgMS4yIC02My42IDAuNiAtNjUuOCAwIC02OC4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03MS45IEwtMSAtNjcuNSBMMSAtNjcuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzMyA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC05LjggTDUgLTkuOCBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTAuNiBDIC04LjUgLTUuMiAtMTYuOSAtMC45IC0xOC44IDEuNSBMIC05LjggNC40IEwgMCA0LjkgTCA5LjggNC40IEwgMTguOCAxLjUgQyAxNi45IC0wLjkgOC41IC01LjIgMCAtMTAuNiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTkuNCBDIC03LjUgLTUuNSAtMTQuNyAtMS45IC0xNi45IDAuMyBMIC0xMC4zIDEuMiBMIDAgMC45IEwgMTAuMyAxLjIgTCAxNi45IDAuMyBDIDE0LjcgLTEuOSA3LjUgLTUuNSAwIC05LjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI0LjEgQyAtOC4xIC0xOC45IC0xNi4yIC0xNC44IC0xOCAtMTIuNSBMIC05LjQgLTkuNyBMIDAgLTkuNyBMIDkuNCAtOS43IEwgMTggLTEyLjUgQyAxNi4yIC0xNC44IDguMSAtMTguOSAwIC0yNC4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjMgQyAtNy4yIC0xOS4zIC0xNC4xIC0xNS44IC0xNi4yIC0xMy43IEwgLTkuOSAtMTIuOCBMIDAgLTEzLjUgTCA5LjkgLTEyLjggTCAxNi4yIC0xMy43IEMgMTQuMSAtMTUuOCA3LjIgLTE5LjMgMCAtMjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTM3LjcgQyAtNS4xIC0zMy43IC0xMC4zIC0zMC42IC0xMS40IC0yOC44IEwgLTUuOSAtMjYuNyBMIDAgLTI0LjMgTCA1LjkgLTI2LjcgTCAxMS40IC0yOC44IEMgMTAuMyAtMzAuNiA1LjEgLTMzLjcgMCAtMzcuNyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTM2LjYgQyAtNC42IC0zNCAtOC45IC0zMS4zIC0xMC4zIC0yOS43IEwgLTYuMyAtMjkgTCAwIC0yNy44IEwgNi4zIC0yOSBMIDEwLjMgLTI5LjcgQyA4LjkgLTMxLjMgNC42IC0zNCAwIC0zNi42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01MS4yIEMgLTQuMSAtNDYuOSAtOC4yIC00My41IC05LjIgLTQxLjUgTCAtNC44IC0zOS4yIEwgMCAtMzguOSBMIDQuOCAtMzkuMiBMIDkuMiAtNDEuNSBDIDguMiAtNDMuNSA0LjEgLTQ2LjkgMCAtNTEuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTUwLjIgQyAtMy43IC00Ny4yIC03LjEgLTQ0LjMgLTguMiAtNDIuNSBMIC01IC00MS43IEwgMCAtNDIuMSBMIDUgLTQxLjcgTCA4LjIgLTQyLjUgQyA3LjEgLTQ0LjMgMy43IC00Ny4yIDAgLTUwLjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY0LjcgQyAtMi4yIC02MC41IC00LjQgLTU3LjIgLTQuOSAtNTUuMyBMIC0yLjUgLTUzIEwgMCAtNTMuNSBMIDIuNSAtNTMgTCA0LjkgLTU1LjMgQyA0LjQgLTU3LjIgMi4yIC02MC41IDAgLTY0LjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02My44IEMgLTEuOSAtNjAuOCAtMy44IC01Ny45IC00LjQgLTU2LjIgTCAtMi43IC01NS41IEwgMCAtNTYuNCBMIDIuNyAtNTUuNSBMIDQuNCAtNTYuMiBDIDMuOCAtNTcuOSAxLjkgLTYwLjggMCAtNjMuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzguMyBDIC0wLjggLTc0LjYgLTEuNyAtNzEuOCAtMS45IC03MC4xIEwgLTEgLTY4LjIgTCAwIC02OC4xIEwgMSAtNjguMiBMIDEuOSAtNzAuMSBDIDEuNyAtNzEuOCAwLjggLTc0LjYgMCAtNzguMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTc3LjUgQyAtMC44IC03NC45IC0xLjUgLTcyLjQgLTEuNyAtNzEgTCAtMSAtNzAuMyBMIDAgLTcwLjcgTCAxIC03MC4zIEwgMS43IC03MSBDIDEuNSAtNzIuNCAwLjggLTc0LjkgMCAtNzcuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODEuNSBMLTEuMSAtNzYuNyBMMS4xIC03Ni43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDczLjUgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtOS43IEw1IC05LjcgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTEwLjUgQyAtOC42IC01LjYgLTE3LjEgLTEuOCAtMTkgMC40IEwgLTkuOSAzIEwgMCA0LjkgTCA5LjkgMyBMIDE5IDAuNCBDIDE3LjEgLTEuOCA4LjYgLTUuNiAwIC0xMC41IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOS4zIEMgLTcuNiAtNiAtMTQuOSAtMi43IC0xNy4xIC0wLjcgTCAtMTAuNSAwLjIgTCAwIDAuOSBMIDEwLjUgMC4yIEwgMTcuMSAtMC43IEMgMTQuOSAtMi43IDcuNiAtNiAwIC05LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI0IEMgLTguMiAtMTguNyAtMTYuNCAtMTQuNyAtMTguMiAtMTIuMyBMIC05LjUgLTkuNSBMIDAgLTkuNiBMIDkuNSAtOS41IEwgMTguMiAtMTIuMyBDIDE2LjQgLTE0LjcgOC4yIC0xOC43IDAgLTI0IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjIuOCBDIC03LjMgLTE5LjEgLTE0LjIgLTE1LjYgLTE2LjQgLTEzLjUgTCAtMTAgLTEyLjYgTCAwIC0xMy40IEwgMTAgLTEyLjYgTCAxNi40IC0xMy41IEMgMTQuMiAtMTUuNiA3LjMgLTE5LjEgMCAtMjIuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzcuNCBDIC01LjIgLTMzLjYgLTEwLjQgLTMwLjYgLTExLjYgLTI4LjkgTCAtNiAtMjYuOCBMIDAgLTI0LjIgTCA2IC0yNi44IEwgMTEuNiAtMjguOSBDIDEwLjQgLTMwLjYgNS4yIC0zMy42IDAgLTM3LjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zNi40IEMgLTQuNiAtMzMuOSAtOSAtMzEuMyAtMTAuNCAtMjkuOCBMIC02LjQgLTI5LjEgTCAwIC0yNy42IEwgNi40IC0yOS4xIEwgMTAuNCAtMjkuOCBDIDkgLTMxLjMgNC42IC0zMy45IDAgLTM2LjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTUwLjkgQyAtNC42IC00NyAtOS4zIC00NCAtMTAuMyAtNDIuMyBMIC01LjQgLTQwLjMgTCAwIC0zOC43IEwgNS40IC00MC4zIEwgMTAuMyAtNDIuMyBDIDkuMyAtNDQgNC42IC00NyAwIC01MC45IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDkuOSBDIC00LjEgLTQ3LjMgLTggLTQ0LjcgLTkuMyAtNDMuMiBMIC01LjcgLTQyLjUgTCAwIC00MS44IEwgNS43IC00Mi41IEwgOS4zIC00My4yIEMgOCAtNDQuNyA0LjEgLTQ3LjMgMCAtNDkuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjQuNCBDIC0yLjYgLTYxLjIgLTUuMiAtNTguOCAtNS44IC01Ny40IEwgLTMgLTU1LjcgTCAwIC01My4yIEwgMyAtNTUuNyBMIDUuOCAtNTcuNCBDIDUuMiAtNTguOCAyLjYgLTYxLjIgMCAtNjQuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTYzLjUgQyAtMi4zIC02MS40IC00LjUgLTU5LjMgLTUuMiAtNTguMSBMIC0zLjIgLTU3LjUgTCAwIC01Ni4xIEwgMy4yIC01Ny41IEwgNS4yIC01OC4xIEMgNC41IC01OS4zIDIuMyAtNjEuNCAwIC02My41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03Ny44IEMgLTAuOCAtNzQuOSAtMS42IC03Mi42IC0xLjggLTcxLjMgTCAtMC45IC02OS44IEwgMCAtNjcuNyBMIDAuOSAtNjkuOCBMIDEuOCAtNzEuMyBDIDEuNiAtNzIuNiAwLjggLTc0LjkgMCAtNzcuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTc3IEMgLTAuNyAtNzUuMSAtMS40IC03My4xIC0xLjYgLTcyIEwgLTEgLTcxLjQgTCAwIC03MC4zIEwgMSAtNzEuNCBMIDEuNiAtNzIgQyAxLjQgLTczLjEgMC43IC03NS4xIDAgLTc3IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04MSBMLTEuMSAtNzYuMiBMMS4xIC03Ni4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMTQzLjggNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtOS45IEw1IC05LjkgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTEwLjcgQyAtMTAuMiAtNS4yIC0yMC41IC0wLjkgLTIyLjggMS41IEwgLTExLjggNC40IEwgMCA0LjkgTCAxMS44IDQuNCBMIDIyLjggMS41IEMgMjAuNSAtMC45IDEwLjIgLTUuMiAwIC0xMC43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOS41IEMgLTkuMSAtNS42IC0xNy43IC0xLjkgLTIwLjUgMC4zIEwgLTEyLjUgMS4yIEwgMCAwLjkgTCAxMi41IDEuMiBMIDIwLjUgMC4zIEMgMTcuNyAtMS45IDkuMSAtNS42IDAgLTkuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjQuNCBDIC03LjcgLTIwLjMgLTE1LjQgLTE3LjEgLTE3LjEgLTE1LjIgTCAtOC45IC0xMyBMIDAgLTkuOCBMIDguOSAtMTMgTCAxNy4xIC0xNS4yIEMgMTUuNCAtMTcuMSA3LjcgLTIwLjMgMCAtMjQuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTIzLjIgQyAtNi45IC0yMC41IC0xMy40IC0xNy44IC0xNS40IC0xNi4xIEwgLTkuNCAtMTUuNCBMIDAgLTEzLjYgTCA5LjQgLTE1LjQgTCAxNS40IC0xNi4xIEMgMTMuNCAtMTcuOCA2LjkgLTIwLjUgMCAtMjMuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzguMSBDIC01LjQgLTM0LjMgLTEwLjcgLTMxLjQgLTExLjkgLTI5LjggTCAtNi4yIC0yNy44IEwgMCAtMjQuNiBMIDYuMiAtMjcuOCBMIDExLjkgLTI5LjggQyAxMC43IC0zMS40IDUuNCAtMzQuMyAwIC0zOC4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzcgQyAtNC44IC0zNC42IC05LjMgLTMyLjEgLTEwLjcgLTMwLjYgTCAtNi42IC0yOS45IEwgMCAtMjguMSBMIDYuNiAtMjkuOSBMIDEwLjcgLTMwLjYgQyA5LjMgLTMyLjEgNC44IC0zNC42IDAgLTM3IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01MS44IEMgLTQuOCAtNDcgLTkuNiAtNDMuMyAtMTAuNyAtNDEuMiBMIC01LjYgLTM4LjcgTCAwIC0zOS4zIEwgNS42IC0zOC43IEwgMTAuNyAtNDEuMiBDIDkuNiAtNDMuMyA0LjggLTQ3IDAgLTUxLjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01MC44IEMgLTQuMyAtNDcuMyAtOC4zIC00NC4yIC05LjYgLTQyLjMgTCAtNS45IC00MS40IEwgMCAtNDIuNSBMIDUuOSAtNDEuNCBMIDkuNiAtNDIuMyBDIDguMyAtNDQuMiA0LjMgLTQ3LjMgMCAtNTAuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjUuNCBDIC0yLjQgLTYxLjEgLTQuOCAtNTcuOCAtNS4zIC01NS45IEwgLTIuOCAtNTMuNiBMIDAgLTU0LjEgTCAyLjggLTUzLjYgTCA1LjMgLTU1LjkgQyA0LjggLTU3LjggMi40IC02MS4xIDAgLTY1LjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02NC41IEMgLTIuMSAtNjEuNCAtNC4yIC01OC42IC00LjggLTU2LjggTCAtMi45IC01Ni4xIEwgMCAtNTcgTCAyLjkgLTU2LjEgTCA0LjggLTU2LjggQyA0LjIgLTU4LjYgMi4xIC02MS40IDAgLTY0LjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTc5LjEgQyAtMSAtNzYuMSAtMiAtNzMuNyAtMi4yIC03Mi40IEwgLTEuMiAtNzAuOCBMIDAgLTY4LjggTCAxLjIgLTcwLjggTCAyLjIgLTcyLjQgQyAyIC03My43IDEgLTc2LjEgMCAtNzkuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTc4LjMgQyAtMC45IC03Ni4zIC0xLjcgLTc0LjMgLTIgLTczLjEgTCAtMS4yIC03Mi41IEwgMCAtNzEuNSBMIDEuMiAtNzIuNSBMIDIgLTczLjEgQyAxLjcgLTc0LjMgMC45IC03Ni4zIDAgLTc4LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTgyLjQgTC0xLjIgLTc3LjUgTDEuMiAtNzcuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTE4NS41IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTEwLjIgTDUgLTEwLjIgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTExIEMgLTEwLjggLTQuNyAtMjEuNSAwLjMgLTIzLjkgMy4yIEwgLTEyLjQgNi42IEwgMCA1LjEgTCAxMi40IDYuNiBMIDIzLjkgMy4yIEMgMjEuNSAwLjMgMTAuOCAtNC43IDAgLTExIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOS44IEMgLTkuNiAtNS4xIC0xOC43IC0wLjggLTIxLjUgMS43IEwgLTEzLjIgMi45IEwgMCAwLjkgTCAxMy4yIDIuOSBMIDIxLjUgMS43IEMgMTguNyAtMC44IDkuNiAtNS4xIDAgLTkuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjUuMSBDIC02LjggLTIxIC0xMy41IC0xNy44IC0xNSAtMTYgTCAtNy44IC0xMy44IEwgMCAtMTAuMSBMIDcuOCAtMTMuOCBMIDE1IC0xNiBDIDEzLjUgLTE3LjggNi44IC0yMSAwIC0yNS4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjMuOSBDIC02IC0yMS4zIC0xMS43IC0xOC42IC0xMy41IC0xNi45IEwgLTguMyAtMTYuMiBMIDAgLTE0IEwgOC4zIC0xNi4yIEwgMTMuNSAtMTYuOSBDIDExLjcgLTE4LjYgNiAtMjEuMyAwIC0yMy45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zOS4yIEMgLTUuNCAtMzUgLTEwLjggLTMxLjcgLTEyIC0yOS45IEwgLTYuMiAtMjcuNiBMIDAgLTI1LjMgTCA2LjIgLTI3LjYgTCAxMiAtMjkuOSBDIDEwLjggLTMxLjcgNS40IC0zNSAwIC0zOS4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzguMSBDIC00LjggLTM1LjMgLTkuNCAtMzIuNSAtMTAuOCAtMzAuOCBMIC02LjYgLTMwLjEgTCAwIC0yOC45IEwgNi42IC0zMC4xIEwgMTAuOCAtMzAuOCBDIDkuNCAtMzIuNSA0LjggLTM1LjMgMCAtMzguMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTMuMyBDIC00LjggLTQ5LjggLTkuNyAtNDcgLTEwLjcgLTQ1LjQgTCAtNS42IC00My41IEwgMCAtNDAuNSBMIDUuNiAtNDMuNSBMIDEwLjcgLTQ1LjQgQyA5LjcgLTQ3IDQuOCAtNDkuOCAwIC01My4zIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTIuMyBDIC00LjMgLTUwIC04LjQgLTQ3LjYgLTkuNyAtNDYuMiBMIC01LjkgLTQ1LjYgTCAwIC00My45IEwgNS45IC00NS42IEwgOS43IC00Ni4yIEMgOC40IC00Ny42IDQuMyAtNTAgMCAtNTIuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjcuNCBDIC0yLjcgLTYzLjYgLTUuNSAtNjAuNiAtNi4xIC01OC45IEwgLTMuMiAtNTYuOSBMIDAgLTU1LjcgTCAzLjIgLTU2LjkgTCA2LjEgLTU4LjkgQyA1LjUgLTYwLjYgMi43IC02My42IDAgLTY3LjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02Ni41IEMgLTIuNCAtNjMuOSAtNC44IC02MS4zIC01LjUgLTU5LjggTCAtMy40IC01OS4xIEwgMCAtNTguOCBMIDMuNCAtNTkuMSBMIDUuNSAtNTkuOCBDIDQuOCAtNjEuMyAyLjQgLTYzLjkgMCAtNjYuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODEuNiBDIC0wLjggLTc4LjQgLTEuNyAtNzUuOSAtMS44IC03NC41IEwgLTEgLTcyLjggTCAwIC03MC45IEwgMSAtNzIuOCBMIDEuOCAtNzQuNSBDIDEuNyAtNzUuOSAwLjggLTc4LjQgMCAtODEuNiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTgwLjcgQyAtMC43IC03OC42IC0xLjQgLTc2LjUgLTEuNyAtNzUuMiBMIC0xIC03NC43IEwgMCAtNzMuNyBMIDEgLTc0LjcgTCAxLjcgLTc1LjIgQyAxLjQgLTc2LjUgMC43IC03OC42IDAgLTgwLjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTg0LjkgTC0xLjIgLTc5LjkgTDEuMiAtNzkuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTI0NyA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC04LjggTDUgLTguOCBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtOS41IEMgLTguMSAtNC4xIC0xNi4xIDAuMiAtMTcuOSAyLjYgTCAtOS4zIDUuNSBMIDAgNC40IEwgOS4zIDUuNSBMIDE3LjkgMi42IEMgMTYuMSAwLjIgOC4xIC00LjEgMCAtOS41IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOC40IEMgLTcuMiAtNC40IC0xNCAtMC44IC0xNi4xIDEuNCBMIC05LjkgMi40IEwgMCAwLjggTCA5LjkgMi40IEwgMTYuMSAxLjQgQyAxNCAtMC44IDcuMiAtNC40IDAgLTguNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjEuNyBDIC03LjIgLTE3LjkgLTE0LjQgLTE0LjkgLTE2IC0xMy4yIEwgLTguMyAtMTEuMiBMIDAgLTguNyBMIDguMyAtMTEuMiBMIDE2IC0xMy4yIEMgMTQuNCAtMTQuOSA3LjIgLTE3LjkgMCAtMjEuNyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTIwLjcgQyAtNi40IC0xOC4xIC0xMi41IC0xNS42IC0xNC40IC0xNC4xIEwgLTguOCAtMTMuNCBMIDAgLTEyLjEgTCA4LjggLTEzLjQgTCAxNC40IC0xNC4xIEMgMTIuNSAtMTUuNiA2LjQgLTE4LjEgMCAtMjAuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzMuOSBDIC02IC0zMCAtMTEuOSAtMjcgLTEzLjIgLTI1LjMgTCAtNi45IC0yMy4yIEwgMCAtMjEuOCBMIDYuOSAtMjMuMiBMIDEzLjIgLTI1LjMgQyAxMS45IC0yNyA2IC0zMCAwIC0zMy45IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzIuOSBDIC01LjMgLTMwLjMgLTEwLjMgLTI3LjcgLTExLjkgLTI2LjIgTCAtNy4zIC0yNS41IEwgMCAtMjUgTCA3LjMgLTI1LjUgTCAxMS45IC0yNi4yIEMgMTAuMyAtMjcuNyA1LjMgLTMwLjMgMCAtMzIuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDYgQyAtMy41IC00MS43IC02LjkgLTM4LjQgLTcuNyAtMzYuNSBMIC00IC0zNC4yIEwgMCAtMzUgTCA0IC0zNC4yIEwgNy43IC0zNi41IEMgNi45IC0zOC40IDMuNSAtNDEuNyAwIC00NiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQ1LjEgQyAtMy4xIC00MiAtNiAtMzkuMiAtNi45IC0zNy41IEwgLTQuMiAtMzYuNyBMIDAgLTM3LjggTCA0LjIgLTM2LjcgTCA2LjkgLTM3LjUgQyA2IC0zOS4yIDMuMSAtNDIgMCAtNDUuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTguMiBDIC0yLjMgLTU0LjkgLTQuNSAtNTIuNCAtNSAtNTAuOSBMIC0yLjYgLTQ5LjEgTCAwIC00OC4xIEwgMi42IC00OS4xIEwgNSAtNTAuOSBDIDQuNSAtNTIuNCAyLjMgLTU0LjkgMCAtNTguMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTU3LjQgQyAtMiAtNTUuMSAtMy45IC01Mi45IC00LjUgLTUxLjYgTCAtMi44IC01MSBMIDAgLTUwLjcgTCAyLjggLTUxIEwgNC41IC01MS42IEMgMy45IC01Mi45IDIgLTU1LjEgMCAtNTcuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzAuMyBDIC0wLjkgLTY3LjUgLTEuOSAtNjUuMyAtMi4xIC02NC4xIEwgLTEuMSAtNjIuNiBMIDAgLTYxLjIgTCAxLjEgLTYyLjYgTCAyLjEgLTY0LjEgQyAxLjkgLTY1LjMgMC45IC02Ny41IDAgLTcwLjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02OS42IEMgLTAuOCAtNjcuNyAtMS42IC02NS44IC0xLjkgLTY0LjcgTCAtMS4xIC02NC4yIEwgMCAtNjMuNiBMIDEuMSAtNjQuMiBMIDEuOSAtNjQuNyBDIDEuNiAtNjUuOCAwLjggLTY3LjcgMCAtNjkuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzMuMyBMLTEgLTY4LjkgTDEgLTY4LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyOTMuNCA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMS41IEw1IC0xMS41IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMi40IEMgLTkuNSAtNy40IC0xOSAtMy41IC0yMS4xIC0xLjMgTCAtMTEgMS40IEwgMCA1LjcgTCAxMSAxLjQgTCAyMS4xIC0xLjMgQyAxOSAtMy41IDkuNSAtNy40IDAgLTEyLjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMSBDIC04LjQgLTcuNyAtMTYuNCAtNC40IC0xOSAtMi40IEwgLTExLjYgLTEuNSBMIDAgMSBMIDExLjYgLTEuNSBMIDE5IC0yLjQgQyAxNi40IC00LjQgOC40IC03LjcgMCAtMTEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI4LjMgQyAtOC45IC0yMS44IC0xNy43IC0xNi44IC0xOS43IC0xMy45IEwgLTEwLjIgLTEwLjUgTCAwIC0xMS40IEwgMTAuMiAtMTAuNSBMIDE5LjcgLTEzLjkgQyAxNy43IC0xNi44IDguOSAtMjEuOCAwIC0yOC4zIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjcgQyAtNy45IC0yMi4zIC0xNS40IC0xOCAtMTcuNyAtMTUuNCBMIC0xMC44IC0xNC4yIEwgMCAtMTUuOCBMIDEwLjggLTE0LjIgTCAxNy43IC0xNS40IEMgMTUuNCAtMTggNy45IC0yMi4zIDAgLTI3IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00NC4yIEMgLTcuNSAtMzkuOSAtMTUgLTM2LjUgLTE2LjcgLTM0LjYgTCAtOC43IC0zMi4yIEwgMCAtMjguNSBMIDguNyAtMzIuMiBMIDE2LjcgLTM0LjYgQyAxNSAtMzYuNSA3LjUgLTM5LjkgMCAtNDQuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQyLjkgQyAtNi43IC00MC4xIC0xMyAtMzcuMyAtMTUgLTM1LjUgTCAtOS4yIC0zNC43IEwgMCAtMzIuNiBMIDkuMiAtMzQuNyBMIDE1IC0zNS41IEMgMTMgLTM3LjMgNi43IC00MC4xIDAgLTQyLjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTYwLjEgQyAtNC41IC01NS4zIC05IC01MS43IC0xMCAtNDkuNiBMIC01LjIgLTQ3IEwgMCAtNDUuNiBMIDUuMiAtNDcgTCAxMCAtNDkuNiBDIDkgLTUxLjcgNC41IC01NS4zIDAgLTYwLjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01OC45IEMgLTQgLTU1LjcgLTcuOCAtNTIuNSAtOSAtNTAuNiBMIC01LjUgLTQ5LjggTCAwIC00OS40IEwgNS41IC00OS44IEwgOSAtNTAuNiBDIDcuOCAtNTIuNSA0IC01NS43IDAgLTU4LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTc2IEMgLTMuMSAtNzIuMiAtNi4yIC02OS40IC02LjkgLTY3LjcgTCAtMy42IC02NS43IEwgMCAtNjIuOCBMIDMuNiAtNjUuNyBMIDYuOSAtNjcuNyBDIDYuMiAtNjkuNCAzLjEgLTcyLjIgMCAtNzYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC03NC45IEMgLTIuNyAtNzIuNSAtNS40IC03MCAtNi4yIC02OC41IEwgLTMuOCAtNjcuOSBMIDAgLTY2LjIgTCAzLjggLTY3LjkgTCA2LjIgLTY4LjUgQyA1LjQgLTcwIDIuNyAtNzIuNSAwIC03NC45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC05MS44IEMgLTEuMiAtODcuNCAtMi4zIC04My45IC0yLjYgLTgxLjkgTCAtMS4zIC03OS41IEwgMCAtNzkuOSBMIDEuMyAtNzkuNSBMIDIuNiAtODEuOSBDIDIuMyAtODMuOSAxLjIgLTg3LjQgMCAtOTEuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTkwLjkgQyAtMSAtODcuNyAtMiAtODQuNyAtMi4zIC04Mi45IEwgLTEuNCAtODIuMSBMIDAgLTgzIEwgMS40IC04Mi4xIEwgMi4zIC04Mi45IEMgMiAtODQuNyAxIC04Ny43IDAgLTkwLjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTk1LjcgTC0xLjMgLTg5LjkgTDEuMyAtODkuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTM1Ny43IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTEwLjEgTDUgLTEwLjEgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTExIEMgLTEwLjMgLTYuMyAtMjAuNiAtMi42IC0yMi45IC0wLjUgTCAtMTEuOSAyIEwgMCA1LjEgTCAxMS45IDIgTCAyMi45IC0wLjUgQyAyMC42IC0yLjYgMTAuMyAtNi4zIDAgLTExIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtOS43IEMgLTkuMSAtNi42IC0xNy44IC0zLjQgLTIwLjYgLTEuNSBMIC0xMi42IC0wLjcgTCAwIDAuOSBMIDEyLjYgLTAuNyBMIDIwLjYgLTEuNSBDIDE3LjggLTMuNCA5LjEgLTYuNiAwIC05LjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI1IEMgLTcgLTIwLjcgLTE0LjEgLTE3LjQgLTE1LjYgLTE1LjUgTCAtOC4xIC0xMy4yIEwgMCAtMTAuMSBMIDguMSAtMTMuMiBMIDE1LjYgLTE1LjUgQyAxNC4xIC0xNy40IDcgLTIwLjcgMCAtMjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yMy44IEMgLTYuMiAtMjEgLTEyLjIgLTE4LjIgLTE0LjEgLTE2LjQgTCAtOC42IC0xNS43IEwgMCAtMTQgTCA4LjYgLTE1LjcgTCAxNC4xIC0xNi40IEMgMTIuMiAtMTguMiA2LjIgLTIxIDAgLTIzLjggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTM5LjEgQyAtNS41IC0zNC41IC0xMSAtMzEgLTEyLjIgLTI5IEwgLTYuNCAtMjYuNiBMIDAgLTI1LjIgTCA2LjQgLTI2LjYgTCAxMi4yIC0yOSBDIDExIC0zMSA1LjUgLTM0LjUgMCAtMzkuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTM4IEMgLTQuOSAtMzQuOCAtOS41IC0zMS44IC0xMSAtMzAgTCAtNi43IC0yOS4yIEwgMCAtMjguOCBMIDYuNyAtMjkuMiBMIDExIC0zMCBDIDkuNSAtMzEuOCA0LjkgLTM0LjggMCAtMzggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTUzLjEgQyAtMy44IC00OS40IC03LjYgLTQ2LjYgLTguNSAtNDUgTCAtNC40IC00MyBMIDAgLTQwLjMgTCA0LjQgLTQzIEwgOC41IC00NSBDIDcuNiAtNDYuNiAzLjggLTQ5LjQgMCAtNTMuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTUyLjEgQyAtMy40IC00OS43IC02LjYgLTQ3LjIgLTcuNiAtNDUuOCBMIC00LjcgLTQ1LjEgTCAwIC00My43IEwgNC43IC00NS4xIEwgNy42IC00NS44IEMgNi42IC00Ny4yIDMuNCAtNDkuNyAwIC01Mi4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02Ny4yIEMgLTIuOCAtNjMuNCAtNS43IC02MC40IC02LjMgLTU4LjcgTCAtMy4zIC01Ni43IEwgMCAtNTUuNSBMIDMuMyAtNTYuNyBMIDYuMyAtNTguNyBDIDUuNyAtNjAuNCAyLjggLTYzLjQgMCAtNjcuMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTY2LjIgQyAtMi41IC02My42IC00LjkgLTYxLjEgLTUuNyAtNTkuNiBMIC0zLjUgLTU4LjkgTCAwIC01OC41IEwgMy41IC01OC45IEwgNS43IC01OS42IEMgNC45IC02MS4xIDIuNSAtNjMuNiAwIC02Ni4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04MS4yIEMgLTEgLTc3LjYgLTIgLTc0LjkgLTIuMiAtNzMuMyBMIC0xLjIgLTcxLjQgTCAwIC03MC42IEwgMS4yIC03MS40IEwgMi4yIC03My4zIEMgMiAtNzQuOSAxIC03Ny42IDAgLTgxLjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04MC40IEMgLTAuOSAtNzcuOSAtMS43IC03NS41IC0yIC03NC4xIEwgLTEuMiAtNzMuNCBMIDAgLTczLjQgTCAxLjIgLTczLjQgTCAyIC03NC4xIEMgMS43IC03NS41IDAuOSAtNzcuOSAwIC04MC40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04NC42IEwtMS4yIC03OS41IEwxLjIgLTc5LjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEzOTcgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtOS43IEw1IC05LjcgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTEwLjUgQyAtOC45IC02IC0xNy44IC0yLjQgLTE5LjggLTAuNCBMIC0xMC4zIDIgTCAwIDQuOSBMIDEwLjMgMiBMIDE5LjggLTAuNCBDIDE3LjggLTIuNCA4LjkgLTYgMCAtMTAuNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTkuMyBDIC03LjkgLTYuMyAtMTUuNCAtMy4yIC0xNy44IC0xLjQgTCAtMTAuOSAtMC42IEwgMCAwLjkgTCAxMC45IC0wLjYgTCAxNy44IC0xLjQgQyAxNS40IC0zLjIgNy45IC02LjMgMCAtOS4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yNCBDIC03LjggLTE5LjkgLTE1LjYgLTE2LjggLTE3LjMgLTE1IEwgLTkgLTEyLjggTCAwIC05LjYgTCA5IC0xMi44IEwgMTcuMyAtMTUgQyAxNS42IC0xNi44IDcuOCAtMTkuOSAwIC0yNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTIyLjggQyAtNi45IC0yMC4yIC0xMy41IC0xNy41IC0xNS42IC0xNS45IEwgLTkuNSAtMTUuMiBMIDAgLTEzLjQgTCA5LjUgLTE1LjIgTCAxNS42IC0xNS45IEMgMTMuNSAtMTcuNSA2LjkgLTIwLjIgMCAtMjIuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzcuNCBDIC02LjIgLTMyLjggLTEyLjQgLTI5LjMgLTEzLjggLTI3LjIgTCAtNy4yIC0yNC44IEwgMCAtMjQuMSBMIDcuMiAtMjQuOCBMIDEzLjggLTI3LjIgQyAxMi40IC0yOS4zIDYuMiAtMzIuOCAwIC0zNy40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzYuNCBDIC01LjUgLTMzLjEgLTEwLjggLTMwLjEgLTEyLjQgLTI4LjMgTCAtNy42IC0yNy40IEwgMCAtMjcuNiBMIDcuNiAtMjcuNCBMIDEyLjQgLTI4LjMgQyAxMC44IC0zMC4xIDUuNSAtMzMuMSAwIC0zNi40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01MC45IEMgLTMuNiAtNDcuMiAtNy4yIC00NC40IC04LjEgLTQyLjggTCAtNC4yIC00MC44IEwgMCAtMzguNiBMIDQuMiAtNDAuOCBMIDguMSAtNDIuOCBDIDcuMiAtNDQuNCAzLjYgLTQ3LjIgMCAtNTAuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQ5LjkgQyAtMy4yIC00Ny41IC02LjMgLTQ1IC03LjIgLTQzLjYgTCAtNC40IC00Mi45IEwgMCAtNDEuOCBMIDQuNCAtNDIuOSBMIDcuMiAtNDMuNiBDIDYuMyAtNDUgMy4yIC00Ny41IDAgLTQ5LjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY0LjMgQyAtMi41IC02MC4yIC01IC01NyAtNS42IC01NS4xIEwgLTIuOSAtNTIuOSBMIDAgLTUzLjIgTCAyLjkgLTUyLjkgTCA1LjYgLTU1LjEgQyA1IC01NyAyLjUgLTYwLjIgMCAtNjQuMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTYzLjQgQyAtMi4yIC02MC41IC00LjQgLTU3LjcgLTUgLTU2IEwgLTMuMSAtNTUuMyBMIDAgLTU2LjEgTCAzLjEgLTU1LjMgTCA1IC01NiBDIDQuNCAtNTcuNyAyLjIgLTYwLjUgMCAtNjMuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzcuOCBDIC0xIC03NC42IC0yLjEgLTcyLjIgLTIuMyAtNzAuOCBMIC0xLjIgLTY5LjEgTCAwIC02Ny43IEwgMS4yIC02OS4xIEwgMi4zIC03MC44IEMgMi4xIC03Mi4yIDEgLTc0LjYgMCAtNzcuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTc3IEMgLTAuOSAtNzQuOCAtMS44IC03Mi43IC0yLjEgLTcxLjUgTCAtMS4zIC03MC45IEwgMCAtNzAuMyBMIDEuMyAtNzAuOSBMIDIuMSAtNzEuNSBDIDEuOCAtNzIuNyAwLjkgLTc0LjggMCAtNzcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTgxIEwtMS4xIC03Ni4yIEwxLjEgLTc2LjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE0NTQgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtOC40IEw1IC04LjQgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTkuMSBDIC03LjQgLTQuNyAtMTQuOCAtMS4zIC0xNi41IDAuNiBMIC04LjYgMyBMIDAgNC4yIEwgOC42IDMgTCAxNi41IDAuNiBDIDE0LjggLTEuMyA3LjQgLTQuNyAwIC05LjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04IEMgLTYuNiAtNSAtMTIuOSAtMi4xIC0xNC44IC0wLjMgTCAtOS4xIDAuNCBMIDAgMC43IEwgOS4xIDAuNCBMIDE0LjggLTAuMyBDIDEyLjkgLTIuMSA2LjYgLTUgMCAtOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjAuNyBDIC02LjUgLTE2LjggLTEzIC0xMy43IC0xNC41IC0xMiBMIC03LjUgLTkuOSBMIDAgLTguMyBMIDcuNSAtOS45IEwgMTQuNSAtMTIgQyAxMyAtMTMuNyA2LjUgLTE2LjggMCAtMjAuNyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTE5LjcgQyAtNS44IC0xNyAtMTEuMyAtMTQuNCAtMTMgLTEyLjkgTCAtOCAtMTIuMiBMIDAgLTExLjUgTCA4IC0xMi4yIEwgMTMgLTEyLjkgQyAxMS4zIC0xNC40IDUuOCAtMTcgMCAtMTkuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMzIuMyBDIC00LjkgLTI3LjcgLTkuOCAtMjQuMSAtMTAuOSAtMjIuMSBMIC01LjcgLTE5LjYgTCAwIC0yMC44IEwgNS43IC0xOS42IEwgMTAuOSAtMjIuMSBDIDkuOCAtMjQuMSA0LjkgLTI3LjcgMCAtMzIuMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTMxLjQgQyAtNC4zIC0yOCAtOC41IC0yNC45IC05LjggLTIzLjEgTCAtNiAtMjIuMyBMIDAgLTIzLjggTCA2IC0yMi4zIEwgOS44IC0yMy4xIEMgOC41IC0yNC45IDQuMyAtMjggMCAtMzEuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDMuOSBDIC0zLjYgLTM5LjcgLTcuMiAtMzYuNSAtOCAtMzQuNyBMIC00LjEgLTMyLjUgTCAwIC0zMy4zIEwgNC4xIC0zMi41IEwgOCAtMzQuNyBDIDcuMiAtMzYuNSAzLjYgLTM5LjcgMCAtNDMuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQzIEMgLTMuMiAtNDAgLTYuMiAtMzcuMyAtNy4yIC0zNS42IEwgLTQuNCAtMzQuOSBMIDAgLTM2LjEgTCA0LjQgLTM0LjkgTCA3LjIgLTM1LjYgQyA2LjIgLTM3LjMgMy4yIC00MCAwIC00MyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTUuNSBDIC0yLjMgLTUyLjIgLTQuNyAtNDkuNiAtNS4yIC00OC4xIEwgLTIuNyAtNDYuNCBMIDAgLTQ1LjggTCAyLjcgLTQ2LjQgTCA1LjIgLTQ4LjEgQyA0LjcgLTQ5LjYgMi4zIC01Mi4yIDAgLTU1LjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01NC43IEMgLTIuMSAtNTIuNCAtNC4xIC01MC4yIC00LjcgLTQ4LjkgTCAtMi45IC00OC4zIEwgMCAtNDguMyBMIDIuOSAtNDguMyBMIDQuNyAtNDguOSBDIDQuMSAtNTAuMiAyLjEgLTUyLjQgMCAtNTQuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjcuMSBDIC0wLjkgLTY0LjQgLTEuOCAtNjIuMyAtMiAtNjEuMSBMIC0xIC01OS43IEwgMCAtNTguMyBMIDEgLTU5LjcgTCAyIC02MS4xIEMgMS44IC02Mi4zIDAuOSAtNjQuNCAwIC02Ny4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjYuNCBDIC0wLjggLTY0LjYgLTEuNiAtNjIuOCAtMS44IC02MS43IEwgLTEuMSAtNjEuMiBMIDAgLTYwLjYgTCAxLjEgLTYxLjIgTCAxLjggLTYxLjcgQyAxLjYgLTYyLjggMC44IC02NC42IDAgLTY2LjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY5LjggTC0xIC02NS43IEwxIC02NS43IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNTAzIDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTguNCBMNSAtOC40IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC05LjEgQyAtNy4xIC00LjIgLTE0LjIgLTAuNCAtMTUuOCAxLjggTCAtOC4yIDQuNCBMIDAgNC4yIEwgOC4yIDQuNCBMIDE1LjggMS44IEMgMTQuMiAtMC40IDcuMSAtNC4yIDAgLTkuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTggQyAtNi4zIC00LjUgLTEyLjMgLTEuMyAtMTQuMiAwLjcgTCAtOC43IDEuNiBMIDAgMC43IEwgOC43IDEuNiBMIDE0LjIgMC43IEMgMTIuMyAtMS4zIDYuMyAtNC41IDAgLTggWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTIwLjggQyAtNi43IC0xNi4yIC0xMy40IC0xMi43IC0xNC45IC0xMC43IEwgLTcuNyAtOC4zIEwgMCAtOC4zIEwgNy43IC04LjMgTCAxNC45IC0xMC43IEMgMTMuNCAtMTIuNyA2LjcgLTE2LjIgMCAtMjAuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTE5LjggQyAtNiAtMTYuNSAtMTEuNiAtMTMuNSAtMTMuNCAtMTEuNyBMIC04LjIgLTEwLjkgTCAwIC0xMS42IEwgOC4yIC0xMC45IEwgMTMuNCAtMTEuNyBDIDExLjYgLTEzLjUgNiAtMTYuNSAwIC0xOS44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zMi40IEMgLTUuMyAtMjcuOSAtMTAuNiAtMjQuNSAtMTEuNyAtMjIuNSBMIC02LjEgLTIwLjEgTCAwIC0yMC45IEwgNi4xIC0yMC4xIEwgMTEuNyAtMjIuNSBDIDEwLjYgLTI0LjUgNS4zIC0yNy45IDAgLTMyLjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zMS41IEMgLTQuNyAtMjguMiAtOS4yIC0yNS4yIC0xMC42IC0yMy41IEwgLTYuNSAtMjIuNyBMIDAgLTIzLjkgTCA2LjUgLTIyLjcgTCAxMC42IC0yMy41IEMgOS4yIC0yNS4yIDQuNyAtMjguMiAwIC0zMS41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00NCBDIC0zLjggLTQwIC03LjYgLTM2LjggLTguNSAtMzUgTCAtNC40IC0zMi44IEwgMCAtMzMuNCBMIDQuNCAtMzIuOCBMIDguNSAtMzUgQyA3LjYgLTM2LjggMy44IC00MCAwIC00NCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQzLjIgQyAtMy40IC00MC4yIC02LjYgLTM3LjUgLTcuNiAtMzUuOSBMIC00LjcgLTM1LjIgTCAwIC0zNi4yIEwgNC43IC0zNS4yIEwgNy42IC0zNS45IEMgNi42IC0zNy41IDMuNCAtNDAuMiAwIC00My4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01NS43IEMgLTEuOSAtNTIuMSAtMy44IC00OS40IC00LjMgLTQ3LjggTCAtMi4yIC00NS45IEwgMCAtNDYgTCAyLjIgLTQ1LjkgTCA0LjMgLTQ3LjggQyAzLjggLTQ5LjQgMS45IC01Mi4xIDAgLTU1LjcgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01NC45IEMgLTEuNyAtNTIuNCAtMy4zIC01MCAtMy44IC00OC42IEwgLTIuMyAtNDcuOSBMIDAgLTQ4LjUgTCAyLjMgLTQ3LjkgTCAzLjggLTQ4LjYgQyAzLjMgLTUwIDEuNyAtNTIuNCAwIC01NC45IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02Ny4zIEMgLTAuNyAtNjQuNyAtMS40IC02Mi44IC0xLjUgLTYxLjYgTCAtMC44IC02MC4zIEwgMCAtNTguNSBMIDAuOCAtNjAuMyBMIDEuNSAtNjEuNiBDIDEuNCAtNjIuOCAwLjcgLTY0LjcgMCAtNjcuMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTY2LjYgQyAtMC42IC02NC45IC0xLjIgLTYzLjIgLTEuNCAtNjIuMiBMIC0wLjggLTYxLjcgTCAwIC02MC44IEwgMC44IC02MS43IEwgMS40IC02Mi4yIEMgMS4yIC02My4yIDAuNiAtNjQuOSAwIC02Ni42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03MC4xIEwtMSAtNjUuOSBMMSAtNjUuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTU2Ny40IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTEwLjEgTDUgLTEwLjEgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTExIEMgLTguOCAtNi4xIC0xNy41IC0yLjIgLTE5LjUgMCBMIC0xMC4xIDIuNiBMIDAgNS4xIEwgMTAuMSAyLjYgTCAxOS41IDAgQyAxNy41IC0yLjIgOC44IC02LjEgMCAtMTEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC05LjcgQyAtNy44IC02LjQgLTE1LjIgLTMuMSAtMTcuNSAtMS4xIEwgLTEwLjcgLTAuMyBMIDAgMC45IEwgMTAuNyAtMC4zIEwgMTcuNSAtMS4xIEMgMTUuMiAtMy4xIDcuOCAtNi40IDAgLTkuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjUgQyAtNy42IC0xOS41IC0xNS4zIC0xNS4yIC0xNyAtMTIuNyBMIC04LjggLTkuNyBMIDAgLTEwLjEgTCA4LjggLTkuNyBMIDE3IC0xMi43IEMgMTUuMyAtMTUuMiA3LjYgLTE5LjUgMCAtMjUgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yMy44IEMgLTYuOCAtMTkuOSAtMTMuMiAtMTYuMiAtMTUuMyAtMTMuOSBMIC05LjMgLTEyLjkgTCAwIC0xNCBMIDkuMyAtMTIuOSBMIDE1LjMgLTEzLjkgQyAxMy4yIC0xNi4yIDYuOCAtMTkuOSAwIC0yMy44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zOS4xIEMgLTUuMiAtMzMuNiAtMTAuNSAtMjkuMyAtMTEuNiAtMjYuOSBMIC02LjEgLTI0IEwgMCAtMjUuMiBMIDYuMSAtMjQgTCAxMS42IC0yNi45IEMgMTAuNSAtMjkuMyA1LjIgLTMzLjYgMCAtMzkuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTM4IEMgLTQuNyAtMzQgLTkuMSAtMzAuMyAtMTAuNSAtMjguMSBMIC02LjQgLTI3LjEgTCAwIC0yOC44IEwgNi40IC0yNy4xIEwgMTAuNSAtMjguMSBDIDkuMSAtMzAuMyA0LjcgLTM0IDAgLTM4IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01My4xIEMgLTQuOSAtNDguNiAtOS45IC00NS4xIC0xMSAtNDMuMSBMIC01LjcgLTQwLjcgTCAwIC00MC4zIEwgNS43IC00MC43IEwgMTEgLTQzLjEgQyA5LjkgLTQ1LjEgNC45IC00OC42IDAgLTUzLjEgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01Mi4xIEMgLTQuNCAtNDguOSAtOC42IC00NS45IC05LjkgLTQ0LjEgTCAtNiAtNDMuMyBMIDAgLTQzLjcgTCA2IC00My4zIEwgOS45IC00NC4xIEMgOC42IC00NS45IDQuNCAtNDguOSAwIC01Mi4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02Ny4xIEMgLTMgLTYzLjQgLTYuMSAtNjAuNSAtNi43IC01OC45IEwgLTMuNSAtNTYuOSBMIDAgLTU1LjUgTCAzLjUgLTU2LjkgTCA2LjcgLTU4LjkgQyA2LjEgLTYwLjUgMyAtNjMuNCAwIC02Ny4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjYuMiBDIC0yLjcgLTYzLjcgLTUuMyAtNjEuMiAtNi4xIC01OS43IEwgLTMuNyAtNTkgTCAwIC01OC41IEwgMy43IC01OSBMIDYuMSAtNTkuNyBDIDUuMyAtNjEuMiAyLjcgLTYzLjcgMCAtNjYuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODEuMiBDIC0xIC03Ny43IC0yIC03NC45IC0yLjIgLTczLjQgTCAtMS4yIC03MS41IEwgMCAtNzAuNiBMIDEuMiAtNzEuNSBMIDIuMiAtNzMuNCBDIDIgLTc0LjkgMSAtNzcuNyAwIC04MS4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtODAuMyBDIC0wLjkgLTc3LjkgLTEuNyAtNzUuNSAtMiAtNzQuMSBMIC0xLjIgLTczLjUgTCAwIC03My40IEwgMS4yIC03My41IEwgMiAtNzQuMSBDIDEuNyAtNzUuNSAwLjkgLTc3LjkgMCAtODAuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODQuNiBMLTEuMiAtNzkuNSBMMS4yIC03OS41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNjI1IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTguNiBMNSAtOC42IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC05LjMgQyAtNi45IC0zLjkgLTEzLjggMC4zIC0xNS40IDIuNyBMIC04IDUuNiBMIDAgNC4zIEwgOCA1LjYgTCAxNS40IDIuNyBDIDEzLjggMC4zIDYuOSAtMy45IDAgLTkuMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTguMiBDIC02LjEgLTQuMiAtMTIgLTAuNiAtMTMuOCAxLjUgTCAtOC40IDIuNSBMIDAgMC44IEwgOC40IDIuNSBMIDEzLjggMS41IEMgMTIgLTAuNiA2LjEgLTQuMiAwIC04LjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTIxLjEgQyAtNy4xIC0xNy4yIC0xNC4yIC0xNC4xIC0xNS44IC0xMi40IEwgLTguMiAtMTAuMyBMIDAgLTguNSBMIDguMiAtMTAuMyBMIDE1LjggLTEyLjQgQyAxNC4yIC0xNC4xIDcuMSAtMTcuMiAwIC0yMS4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjAuMSBDIC02LjMgLTE3LjQgLTEyLjMgLTE0LjggLTE0LjIgLTEzLjIgTCAtOC43IC0xMi41IEwgMCAtMTEuOCBMIDguNyAtMTIuNSBMIDE0LjIgLTEzLjIgQyAxMi4zIC0xNC44IDYuMyAtMTcuNCAwIC0yMC4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zMyBDIC00LjYgLTI5LjEgLTkuMiAtMjYuMSAtMTAuMiAtMjQuNCBMIC01LjMgLTIyLjMgTCAwIC0yMS4zIEwgNS4zIC0yMi4zIEwgMTAuMiAtMjQuNCBDIDkuMiAtMjYuMSA0LjYgLTI5LjEgMCAtMzMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zMiBDIC00LjEgLTI5LjQgLTcuOSAtMjYuOCAtOS4yIC0yNS4yIEwgLTUuNiAtMjQuNiBMIDAgLTI0LjMgTCA1LjYgLTI0LjYgTCA5LjIgLTI1LjIgQyA3LjkgLTI2LjggNC4xIC0yOS40IDAgLTMyIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00NC44IEMgLTMuMyAtNDAuOSAtNi42IC0zNy44IC03LjMgLTM2LjEgTCAtMy44IC0zNCBMIDAgLTM0IEwgMy44IC0zNCBMIDcuMyAtMzYuMSBDIDYuNiAtMzcuOCAzLjMgLTQwLjkgMCAtNDQuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQ0IEMgLTIuOSAtNDEuMSAtNS43IC0zOC41IC02LjYgLTM2LjkgTCAtNCAtMzYuMiBMIDAgLTM2LjggTCA0IC0zNi4yIEwgNi42IC0zNi45IEMgNS43IC0zOC41IDIuOSAtNDEuMSAwIC00NCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTYuNyBDIC0yIC01My44IC00LjEgLTUxLjUgLTQuNSAtNTAuMiBMIC0yLjMgLTQ4LjcgTCAwIC00Ni44IEwgMi4zIC00OC43IEwgNC41IC01MC4yIEMgNC4xIC01MS41IDIgLTUzLjggMCAtNTYuNyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTU1LjkgQyAtMS44IC01NCAtMy41IC01MiAtNC4xIC01MC45IEwgLTIuNSAtNTAuNCBMIDAgLTQ5LjQgTCAyLjUgLTUwLjQgTCA0LjEgLTUwLjkgQyAzLjUgLTUyIDEuOCAtNTQgMCAtNTUuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjguNSBDIC0wLjkgLTY1LjMgLTEuOCAtNjIuOCAtMiAtNjEuMyBMIC0xIC01OS42IEwgMCAtNTkuNiBMIDEgLTU5LjYgTCAyIC02MS4zIEMgMS44IC02Mi44IDAuOSAtNjUuMyAwIC02OC41IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjcuOCBDIC0wLjggLTY1LjUgLTEuNiAtNjMuMyAtMS44IC02MiBMIC0xLjEgLTYxLjUgTCAwIC02MS45IEwgMS4xIC02MS41IEwgMS44IC02MiBDIDEuNiAtNjMuMyAwLjggLTY1LjUgMCAtNjcuOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzEuNCBMLTEgLTY3LjEgTDEgLTY3LjEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE2NjIuMyA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC05LjkgTDUgLTkuOSBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTAuNyBDIC0xMC43IC02IC0yMS4zIC0yLjMgLTIzLjcgLTAuMSBMIC0xMi4zIDIuNCBMIDAgNSBMIDEyLjMgMi40IEwgMjMuNyAtMC4xIEMgMjEuMyAtMi4zIDEwLjcgLTYgMCAtMTAuNyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTkuNSBDIC05LjUgLTYuMyAtMTguNSAtMy4xIC0yMS4zIC0xLjIgTCAtMTMgLTAuNCBMIDAgMC45IEwgMTMgLTAuNCBMIDIxLjMgLTEuMiBDIDE4LjUgLTMuMSA5LjUgLTYuMyAwIC05LjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI0LjQgQyAtOC41IC0xOS4xIC0xNi45IC0xNC45IC0xOC44IC0xMi42IEwgLTkuOCAtOS43IEwgMCAtOS44IEwgOS44IC05LjcgTCAxOC44IC0xMi42IEMgMTYuOSAtMTQuOSA4LjUgLTE5LjEgMCAtMjQuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTIzLjMgQyAtNy41IC0xOS41IC0xNC43IC0xNS45IC0xNi45IC0xMy43IEwgLTEwLjQgLTEyLjggTCAwIC0xMy42IEwgMTAuNCAtMTIuOCBMIDE2LjkgLTEzLjcgQyAxNC43IC0xNS45IDcuNSAtMTkuNSAwIC0yMy4zIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zOC4yIEMgLTYuNSAtMzMuNyAtMTIuOSAtMzAuMyAtMTQuMyAtMjguMyBMIC03LjUgLTI2IEwgMCAtMjQuNiBMIDcuNSAtMjYgTCAxNC4zIC0yOC4zIEMgMTIuOSAtMzAuMyA2LjUgLTMzLjcgMCAtMzguMiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTM3LjEgQyAtNS43IC0zNCAtMTEuMiAtMzEuMSAtMTIuOSAtMjkuMyBMIC03LjkgLTI4LjUgTCAwIC0yOC4xIEwgNy45IC0yOC41IEwgMTIuOSAtMjkuMyBDIDExLjIgLTMxLjEgNS43IC0zNCAwIC0zNy4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01MS45IEMgLTMuOSAtNDggLTcuOSAtNDUuMSAtOC43IC00My40IEwgLTQuNSAtNDEuMyBMIDAgLTM5LjQgTCA0LjUgLTQxLjMgTCA4LjcgLTQzLjQgQyA3LjkgLTQ1LjEgMy45IC00OCAwIC01MS45IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTAuOSBDIC0zLjUgLTQ4LjMgLTYuOCAtNDUuOCAtNy45IC00NC4yIEwgLTQuOCAtNDMuNiBMIDAgLTQyLjYgTCA0LjggLTQzLjYgTCA3LjkgLTQ0LjIgQyA2LjggLTQ1LjggMy41IC00OC4zIDAgLTUwLjkgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTY1LjYgQyAtMi43IC02MS4yIC01LjQgLTU3LjggLTYgLTU1LjkgTCAtMy4xIC01My41IEwgMCAtNTQuMiBMIDMuMSAtNTMuNSBMIDYgLTU1LjkgQyA1LjQgLTU3LjggMi43IC02MS4yIDAgLTY1LjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC02NC43IEMgLTIuNCAtNjEuNSAtNC43IC01OC42IC01LjQgLTU2LjggTCAtMy4zIC01Ni4xIEwgMCAtNTcuMSBMIDMuMyAtNTYuMSBMIDUuNCAtNTYuOCBDIDQuNyAtNTguNiAyLjQgLTYxLjUgMCAtNjQuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzkuMyBDIC0wLjggLTc2IC0xLjYgLTczLjUgLTEuOCAtNzIgTCAtMC45IC03MC4zIEwgMCAtNjkgTCAwLjkgLTcwLjMgTCAxLjggLTcyIEMgMS42IC03My41IDAuOCAtNzYgMCAtNzkuMyBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTc4LjUgQyAtMC43IC03Ni4yIC0xLjQgLTc0LjEgLTEuNiAtNzIuOCBMIC0xIC03Mi4yIEwgMCAtNzEuNiBMIDEgLTcyLjIgTCAxLjYgLTcyLjggQyAxLjQgLTc0LjEgMC43IC03Ni4yIDAgLTc4LjUgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTgyLjYgTC0xLjIgLTc3LjYgTDEuMiAtNzcuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTczMS4zIDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTEwLjUgTDUgLTEwLjUgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTExLjQgQyAtOS43IC02LjggLTE5LjUgLTMuMyAtMjEuNiAtMS4zIEwgLTExLjMgMS4xIEwgMCA1LjIgTCAxMS4zIDEuMSBMIDIxLjYgLTEuMyBDIDE5LjUgLTMuMyA5LjcgLTYuOCAwIC0xMS40IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTAgQyAtOC43IC03LjEgLTE2LjkgLTQuMSAtMTkuNSAtMi4zIEwgLTExLjkgLTEuNSBMIDAgMC45IEwgMTEuOSAtMS41IEwgMTkuNSAtMi4zIEMgMTYuOSAtNC4xIDguNyAtNy4xIDAgLTEwIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yNS45IEMgLTguNSAtMjEuMyAtMTYuOSAtMTcuOCAtMTguOCAtMTUuOCBMIC05LjggLTEzLjMgTCAwIC0xMC40IEwgOS44IC0xMy4zIEwgMTguOCAtMTUuOCBDIDE2LjkgLTE3LjggOC41IC0yMS4zIDAgLTI1LjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yNC42IEMgLTcuNSAtMjEuNiAtMTQuNyAtMTguNiAtMTYuOSAtMTYuOCBMIC0xMC4zIC0xNiBMIDAgLTE0LjQgTCAxMC4zIC0xNiBMIDE2LjkgLTE2LjggQyAxNC43IC0xOC42IDcuNSAtMjEuNiAwIC0yNC42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00MC40IEMgLTcuMSAtMzUuMSAtMTQuMSAtMzEuMSAtMTUuNyAtMjguOCBMIC04LjIgLTI2IEwgMCAtMjYgTCA4LjIgLTI2IEwgMTUuNyAtMjguOCBDIDE0LjEgLTMxLjEgNy4xIC0zNS4xIDAgLTQwLjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zOS4yIEMgLTYuMyAtMzUuNSAtMTIuMiAtMzIgLTE0LjEgLTI5LjkgTCAtOC42IC0yOSBMIDAgLTI5LjggTCA4LjYgLTI5IEwgMTQuMSAtMjkuOSBDIDEyLjIgLTMyIDYuMyAtMzUuNSAwIC0zOS4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01NC45IEMgLTQuMiAtNTAuNCAtOC4zIC00Ni45IC05LjMgLTQ0LjkgTCAtNC44IC00Mi41IEwgMCAtNDEuNyBMIDQuOCAtNDIuNSBMIDkuMyAtNDQuOSBDIDguMyAtNDYuOSA0LjIgLTUwLjQgMCAtNTQuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTUzLjggQyAtMy43IC01MC43IC03LjIgLTQ3LjcgLTguMyAtNDUuOSBMIC01LjEgLTQ1LjEgTCAwIC00NS4xIEwgNS4xIC00NS4xIEwgOC4zIC00NS45IEMgNy4yIC00Ny43IDMuNyAtNTAuNyAwIC01My44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02OS40IEMgLTIuOCAtNjUuNCAtNS41IC02Mi4yIC02LjIgLTYwLjUgTCAtMy4yIC01OC4zIEwgMCAtNTcuMyBMIDMuMiAtNTguMyBMIDYuMiAtNjAuNSBDIDUuNSAtNjIuMiAyLjggLTY1LjQgMCAtNjkuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTY4LjQgQyAtMi41IC02NS42IC00LjggLTYzIC01LjUgLTYxLjMgTCAtMy40IC02MC42IEwgMCAtNjAuNSBMIDMuNCAtNjAuNiBMIDUuNSAtNjEuMyBDIDQuOCAtNjMgMi41IC02NS42IDAgLTY4LjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTgzLjkgQyAtMS4xIC03OS45IC0yLjIgLTc2LjggLTIuNCAtNzUgTCAtMS4zIC03Mi45IEwgMCAtNzMgTCAxLjMgLTcyLjkgTCAyLjQgLTc1IEMgMi4yIC03Ni44IDEuMSAtNzkuOSAwIC04My45IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtODMgQyAtMSAtODAuMiAtMS45IC03Ny41IC0yLjIgLTc1LjkgTCAtMS4zIC03NS4yIEwgMCAtNzUuOCBMIDEuMyAtNzUuMiBMIDIuMiAtNzUuOSBDIDEuOSAtNzcuNSAxIC04MC4yIDAgLTgzIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC04Ny40IEwtMS4yIC04Mi4yIEwxLjIgLTgyLjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4zIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE3ODcuMSA3MTYpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC03LjUgTDUgLTcuNSBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtOC4yIEMgLTggLTMuNiAtMTUuOSAwIC0xNy43IDIgTCAtOS4yIDQuNCBMIDAgMy44IEwgOS4yIDQuNCBMIDE3LjcgMiBDIDE1LjkgMCA4IC0zLjYgMCAtOC4yIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNy4yIEMgLTcuMSAtMy45IC0xMy44IC0wLjggLTE1LjkgMSBMIC05LjcgMS44IEwgMCAwLjcgTCA5LjcgMS44IEwgMTUuOSAxIEMgMTMuOCAtMC44IDcuMSAtMy45IDAgLTcuMiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMTguNiBDIC01LjIgLTE1LjQgLTEwLjQgLTEyLjggLTExLjUgLTExLjQgTCAtNiAtOS43IEwgMCAtNy41IEwgNiAtOS43IEwgMTEuNSAtMTEuNCBDIDEwLjQgLTEyLjggNS4yIC0xNS40IDAgLTE4LjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0xNy43IEMgLTQuNiAtMTUuNiAtOSAtMTMuNCAtMTAuNCAtMTIuMSBMIC02LjMgLTExLjUgTCAwIC0xMC40IEwgNi4zIC0xMS41IEwgMTAuNCAtMTIuMSBDIDkgLTEzLjQgNC42IC0xNS42IDAgLTE3LjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTI5LjEgQyAtNC44IC0yNS44IC05LjUgLTIzLjIgLTEwLjYgLTIxLjcgTCAtNS41IC0yMCBMIDAgLTE4LjcgTCA1LjUgLTIwIEwgMTAuNiAtMjEuNyBDIDkuNSAtMjMuMiA0LjggLTI1LjggMCAtMjkuMSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTI4LjIgQyAtNC4yIC0yNiAtOC4zIC0yMy44IC05LjUgLTIyLjUgTCAtNS44IC0yMS45IEwgMCAtMjEuNCBMIDUuOCAtMjEuOSBMIDkuNSAtMjIuNSBDIDguMyAtMjMuOCA0LjIgLTI2IDAgLTI4LjIgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTM5LjUgQyAtMy40IC0zNi42IC02LjcgLTM0LjMgLTcuNSAtMzMgTCAtMy45IC0zMS40IEwgMCAtMzAgTCAzLjkgLTMxLjQgTCA3LjUgLTMzIEMgNi43IC0zNC4zIDMuNCAtMzYuNiAwIC0zOS41IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzguNyBDIC0zIC0zNi44IC01LjggLTM0LjggLTYuNyAtMzMuNiBMIC00LjEgLTMzLjEgTCAwIC0zMi41IEwgNC4xIC0zMy4xIEwgNi43IC0zMy42IEMgNS44IC0zNC44IDMgLTM2LjggMCAtMzguNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNDkuOSBDIC0yLjIgLTQ3LjMgLTQuNCAtNDUuMyAtNC45IC00NC4yIEwgLTIuNiAtNDIuOCBMIDAgLTQxLjMgTCAyLjYgLTQyLjggTCA0LjkgLTQ0LjIgQyA0LjQgLTQ1LjMgMi4yIC00Ny4zIDAgLTQ5LjkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00OS4yIEMgLTIgLTQ3LjUgLTMuOCAtNDUuOCAtNC40IC00NC43IEwgLTIuNyAtNDQuMyBMIDAgLTQzLjUgTCAyLjcgLTQ0LjMgTCA0LjQgLTQ0LjcgQyAzLjggLTQ1LjggMiAtNDcuNSAwIC00OS4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02MC40IEMgLTAuOCAtNTcuNyAtMS42IC01NS42IC0xLjcgLTU0LjQgTCAtMC45IC01Mi45IEwgMCAtNTIuNSBMIDAuOSAtNTIuOSBMIDEuNyAtNTQuNCBDIDEuNiAtNTUuNiAwLjggLTU3LjcgMCAtNjAuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTU5LjcgQyAtMC43IC01Ny45IC0xLjQgLTU2LjEgLTEuNiAtNTUgTCAtMSAtNTQuNSBMIDAgLTU0LjYgTCAxIC01NC41IEwgMS42IC01NSBDIDEuNCAtNTYuMSAwLjcgLTU3LjkgMCAtNTkuNyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNjIuOSBMLTAuOSAtNTkuMSBMMC45IC01OS4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxODI3LjYgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtOS4yIEw1IC05LjIgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTkuOSBDIC05LjIgLTUuNiAtMTguNCAtMi4zIC0yMC41IC0wLjQgTCAtMTAuNiAxLjkgTCAwIDQuNiBMIDEwLjYgMS45IEwgMjAuNSAtMC40IEMgMTguNCAtMi4zIDkuMiAtNS42IDAgLTkuOSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTguOCBDIC04LjIgLTUuOSAtMTYgLTMgLTE4LjQgLTEuMyBMIC0xMS4zIC0wLjUgTCAwIDAuOCBMIDExLjMgLTAuNSBMIDE4LjQgLTEuMyBDIDE2IC0zIDguMiAtNS45IDAgLTguOCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjIuNiBDIC03LjMgLTE3LjUgLTE0LjYgLTEzLjUgLTE2LjIgLTExLjMgTCAtOC40IC04LjUgTCAwIC05LjEgTCA4LjQgLTguNSBMIDE2LjIgLTExLjMgQyAxNC42IC0xMy41IDcuMyAtMTcuNSAwIC0yMi42IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMjEuNiBDIC02LjUgLTE3LjkgLTEyLjcgLTE0LjQgLTE0LjYgLTEyLjQgTCAtOC45IC0xMS41IEwgMCAtMTIuNiBMIDguOSAtMTEuNSBMIDE0LjYgLTEyLjQgQyAxMi43IC0xNC40IDYuNSAtMTcuOSAwIC0yMS42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0zNS4zIEMgLTYuMiAtMzEuOCAtMTIuMyAtMjkuMSAtMTMuNyAtMjcuNSBMIC03LjEgLTI1LjYgTCAwIC0yMi44IEwgNy4xIC0yNS42IEwgMTMuNyAtMjcuNSBDIDEyLjMgLTI5LjEgNi4yIC0zMS44IDAgLTM1LjMgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0zNC4zIEMgLTUuNSAtMzIuMSAtMTAuNyAtMjkuNyAtMTIuMyAtMjguMyBMIC03LjUgLTI3LjcgTCAwIC0yNi4xIEwgNy41IC0yNy43IEwgMTIuMyAtMjguMyBDIDEwLjcgLTI5LjcgNS41IC0zMi4xIDAgLTM0LjMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQ4LjEgQyAtNC4yIC00My45IC04LjUgLTQwLjYgLTkuNCAtMzguOCBMIC00LjkgLTM2LjUgTCAwIC0zNi41IEwgNC45IC0zNi41IEwgOS40IC0zOC44IEMgOC41IC00MC42IDQuMiAtNDMuOSAwIC00OC4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNDcuMSBDIC0zLjggLTQ0LjEgLTcuMyAtNDEuNCAtOC41IC0zOS43IEwgLTUuMiAtMzguOSBMIDAgLTM5LjUgTCA1LjIgLTM4LjkgTCA4LjUgLTM5LjcgQyA3LjMgLTQxLjQgMy44IC00NC4xIDAgLTQ3LjEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTYwLjggQyAtMi4xIC01Ni45IC00LjMgLTU0IC00LjggLTUyLjMgTCAtMi41IC01MC4zIEwgMCAtNTAuMiBMIDIuNSAtNTAuMyBMIDQuOCAtNTIuMyBDIDQuMyAtNTQgMi4xIC01Ni45IDAgLTYwLjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01OS45IEMgLTEuOSAtNTcuMiAtMy43IC01NC43IC00LjMgLTUzLjEgTCAtMi42IC01Mi41IEwgMCAtNTIuOSBMIDIuNiAtNTIuNSBMIDQuMyAtNTMuMSBDIDMuNyAtNTQuNyAxLjkgLTU3LjIgMCAtNTkuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNzMuNSBDIC0wLjkgLTY5LjkgLTEuNyAtNjcuMiAtMS45IC02NS42IEwgLTEgLTYzLjcgTCAwIC02My45IEwgMSAtNjMuNyBMIDEuOSAtNjUuNiBDIDEuNyAtNjcuMiAwLjkgLTY5LjkgMCAtNzMuNSBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTcyLjcgQyAtMC44IC03MC4yIC0xLjUgLTY3LjggLTEuNyAtNjYuNCBMIC0xIC02NS44IEwgMCAtNjYuNCBMIDEgLTY1LjggTCAxLjcgLTY2LjQgQyAxLjUgLTY3LjggMC44IC03MC4yIDAgLTcyLjcgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTc2LjUgTC0xLjEgLTcxLjkgTDEuMSAtNzEuOSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTg3Mi4zIDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTEwLjggTDUgLTEwLjggTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTExLjcgQyAtOC45IC02LjggLTE3LjkgLTMuMSAtMTkuOSAtMC45IEwgLTEwLjMgMS43IEwgMCA1LjQgTCAxMC4zIDEuNyBMIDE5LjkgLTAuOSBDIDE3LjkgLTMuMSA4LjkgLTYuOCAwIC0xMS43IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTAuMyBDIC03LjkgLTcuMiAtMTUuNSAtMy45IC0xNy45IC0yIEwgLTEwLjkgLTEuMSBMIDAgMSBMIDEwLjkgLTEuMSBMIDE3LjkgLTIgQyAxNS41IC0zLjkgNy45IC03LjIgMCAtMTAuMyBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtMjYuNiBDIC04LjggLTIxLjMgLTE3LjYgLTE3LjEgLTE5LjYgLTE0LjcgTCAtMTAuMiAtMTEuOSBMIDAgLTEwLjcgTCAxMC4yIC0xMS45IEwgMTkuNiAtMTQuNyBDIDE3LjYgLTE3LjEgOC44IC0yMS4zIDAgLTI2LjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yNS40IEMgLTcuOCAtMjEuNiAtMTUuMyAtMTguMSAtMTcuNiAtMTUuOSBMIC0xMC44IC0xNSBMIDAgLTE0LjkgTCAxMC44IC0xNSBMIDE3LjYgLTE1LjkgQyAxNS4zIC0xOC4xIDcuOCAtMjEuNiAwIC0yNS40IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC00MS42IEMgLTYgLTM3IC0xMiAtMzMuNCAtMTMuMyAtMzEuMyBMIC02LjkgLTI4LjkgTCAwIC0yNi44IEwgNi45IC0yOC45IEwgMTMuMyAtMzEuMyBDIDEyIC0zMy40IDYgLTM3IDAgLTQxLjYgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC00MC40IEMgLTUuMyAtMzcuMyAtMTAuNCAtMzQuMiAtMTIgLTMyLjMgTCAtNy4zIC0zMS41IEwgMCAtMzAuNyBMIDcuMyAtMzEuNSBMIDEyIC0zMi4zIEMgMTAuNCAtMzQuMiA1LjMgLTM3LjMgMCAtNDAuNCBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTYuNSBDIC00LjcgLTUyLjMgLTkuNCAtNDkuMSAtMTAuNCAtNDcuMiBMIC01LjQgLTQ1IEwgMCAtNDIuOSBMIDUuNCAtNDUgTCAxMC40IC00Ny4yIEMgOS40IC00OS4xIDQuNyAtNTIuMyAwIC01Ni41IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNTUuNCBDIC00LjIgLTUyLjYgLTguMSAtNDkuOCAtOS40IC00OC4xIEwgLTUuNyAtNDcuNCBMIDAgLTQ2LjUgTCA1LjcgLTQ3LjQgTCA5LjQgLTQ4LjEgQyA4LjEgLTQ5LjggNC4yIC01Mi42IDAgLTU1LjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTcxLjUgQyAtMi43IC02Ny4yIC01LjUgLTYzLjkgLTYuMSAtNjIgTCAtMy4yIC01OS44IEwgMCAtNTkgTCAzLjIgLTU5LjggTCA2LjEgLTYyIEMgNS41IC02My45IDIuNyAtNjcuMiAwIC03MS41IFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNzAuNSBDIC0yLjQgLTY3LjUgLTQuNyAtNjQuNyAtNS41IC02MyBMIC0zLjMgLTYyLjIgTCAwIC02Mi4zIEwgMy4zIC02Mi4yIEwgNS41IC02MyBDIDQuNyAtNjQuNyAyLjQgLTY3LjUgMCAtNzAuNSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODYuNCBDIC0xIC04My4xIC0yIC04MC41IC0yLjIgLTc5IEwgLTEuMSAtNzcuMiBMIDAgLTc1LjIgTCAxLjEgLTc3LjIgTCAyLjIgLTc5IEMgMiAtODAuNSAxIC04My4xIDAgLTg2LjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04NS41IEMgLTAuOSAtODMuMyAtMS43IC04MS4xIC0yIC03OS43IEwgLTEuMiAtNzkuMSBMIDAgLTc4LjEgTCAxLjIgLTc5LjEgTCAyIC03OS43IEMgMS43IC04MS4xIDAuOSAtODMuMyAwIC04NS41IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC05MCBMLTEuMyAtODQuNiBMMS4zIC04NC42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxOTM1LjMgNzE2KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtMTAuNSBMNSAtMTAuNSBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtMTEuNCBDIC04LjQgLTYuMiAtMTYuOCAtMi4yIC0xOC43IDAuMSBMIC05LjcgMi45IEwgMCA1LjIgTCA5LjcgMi45IEwgMTguNyAwLjEgQyAxNi44IC0yLjIgOC40IC02LjIgMCAtMTEuNCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTEwIEMgLTcuNSAtNi41IC0xNC42IC0zLjEgLTE2LjggLTEgTCAtMTAuMyAtMC4xIEwgMCAwLjkgTCAxMC4zIC0wLjEgTCAxNi44IC0xIEMgMTQuNiAtMy4xIDcuNSAtNi41IDAgLTEwIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yNS44IEMgLTcuNCAtMjAuMiAtMTQuOSAtMTUuOSAtMTYuNSAtMTMuNCBMIC04LjYgLTEwLjQgTCAwIC0xMC40IEwgOC42IC0xMC40IEwgMTYuNSAtMTMuNCBDIDE0LjkgLTE1LjkgNy40IC0yMC4yIDAgLTI1LjggWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yNC42IEMgLTYuNiAtMjAuNiAtMTIuOSAtMTYuOSAtMTQuOSAtMTQuNiBMIC05LjEgLTEzLjYgTCAwIC0xNC40IEwgOS4xIC0xMy42IEwgMTQuOSAtMTQuNiBDIDEyLjkgLTE2LjkgNi42IC0yMC42IDAgLTI0LjYgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQwLjMgQyAtNS45IC0zNSAtMTEuNyAtMzAuOCAtMTMgLTI4LjUgTCAtNi44IC0yNS42IEwgMCAtMjYgTCA2LjggLTI1LjYgTCAxMyAtMjguNSBDIDExLjcgLTMwLjggNS45IC0zNSAwIC00MC4zIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMzkuMiBDIC01LjIgLTM1LjQgLTEwLjEgLTMxLjggLTExLjcgLTI5LjYgTCAtNy4yIC0yOC43IEwgMCAtMjkuNyBMIDcuMiAtMjguNyBMIDExLjcgLTI5LjYgQyAxMC4xIC0zMS44IDUuMiAtMzUuNCAwIC0zOS4yIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC01NC44IEMgLTMuOSAtNDkuNiAtNy43IC00NS41IC04LjYgLTQzLjEgTCAtNC41IC00MC4zIEwgMCAtNDEuNiBMIDQuNSAtNDAuMyBMIDguNiAtNDMuMSBDIDcuNyAtNDUuNSAzLjkgLTQ5LjYgMCAtNTQuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTUzLjggQyAtMy40IC00OS45IC02LjcgLTQ2LjQgLTcuNyAtNDQuMyBMIC00LjcgLTQzLjQgTCAwIC00NS4xIEwgNC43IC00My40IEwgNy43IC00NC4zIEMgNi43IC00Ni40IDMuNCAtNDkuOSAwIC01My44IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC02OS4zIEMgLTIuNyAtNjUuMSAtNS41IC02MS44IC02LjEgLTYwIEwgLTMuMiAtNTcuNyBMIDAgLTU3LjMgTCAzLjIgLTU3LjcgTCA2LjEgLTYwIEMgNS41IC02MS44IDIuNyAtNjUuMSAwIC02OS4zIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtNjguNCBDIC0yLjQgLTY1LjQgLTQuOCAtNjIuNiAtNS41IC02MC45IEwgLTMuNCAtNjAuMiBMIDAgLTYwLjQgTCAzLjQgLTYwLjIgTCA1LjUgLTYwLjkgQyA0LjggLTYyLjYgMi40IC02NS40IDAgLTY4LjQgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTgzLjggQyAtMS4xIC03OS40IC0yLjMgLTc2IC0yLjUgLTc0IEwgLTEuMyAtNzEuNyBMIDAgLTcyLjkgTCAxLjMgLTcxLjcgTCAyLjUgLTc0IEMgMi4zIC03NiAxLjEgLTc5LjQgMCAtODMuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTgzIEMgLTEgLTc5LjcgLTIgLTc2LjggLTIuMyAtNzUgTCAtMS40IC03NC4yIEwgMCAtNzUuNyBMIDEuNCAtNzQuMiBMIDIuMyAtNzUgQyAyIC03Ni44IDEgLTc5LjcgMCAtODMgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTg3LjMgTC0xLjIgLTgyLjEgTDEuMiAtODIuMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTk3OS45IDcxNikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTExLjEgTDUgLTExLjEgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTEyLjEgQyAtOC45IC02IC0xNy43IC0xLjMgLTE5LjcgMS4zIEwgLTEwLjMgNC41IEwgMCA1LjYgTCAxMC4zIDQuNSBMIDE5LjcgMS4zIEMgMTcuNyAtMS4zIDguOSAtNiAwIC0xMi4xIFoiIGZpbGw9IiMwNzExMWQiLz48cGF0aCBkPSJNMCAtMTAuNiBDIC03LjkgLTYuNCAtMTUuNCAtMi40IC0xNy43IDAgTCAtMTAuOCAxLjEgTCAwIDEgTCAxMC44IDEuMSBMIDE3LjcgMCBDIDE1LjQgLTIuNCA3LjkgLTYuNCAwIC0xMC42IFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC0yNy40IEMgLTcuNyAtMjEuNCAtMTUuNCAtMTYuNyAtMTcuMSAtMTQgTCAtOC45IC0xMC44IEwgMCAtMTEgTCA4LjkgLTEwLjggTCAxNy4xIC0xNCBDIDE1LjQgLTE2LjcgNy43IC0yMS40IDAgLTI3LjQgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC0yNi4xIEMgLTYuOCAtMjEuOCAtMTMuMyAtMTcuOCAtMTUuNCAtMTUuNCBMIC05LjQgLTE0LjMgTCAwIC0xNS4zIEwgOS40IC0xNC4zIEwgMTUuNCAtMTUuNCBDIDEzLjMgLTE3LjggNi44IC0yMS44IDAgLTI2LjEgWiIgZmlsbD0iIzlkYjhkNiIgb3BhY2l0eT0iMC4xIi8+PHBhdGggZD0iTTAgLTQyLjggQyAtNS45IC0zNi45IC0xMS44IC0zMi4zIC0xMy4xIC0yOS42IEwgLTYuOCAtMjYuNCBMIDAgLTI3LjYgTCA2LjggLTI2LjQgTCAxMy4xIC0yOS42IEMgMTEuOCAtMzIuMyA1LjkgLTM2LjkgMCAtNDIuOCBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTQxLjYgQyAtNS4zIC0zNy4zIC0xMC4yIC0zMy4zIC0xMS44IC0zMC45IEwgLTcuMiAtMjkuOSBMIDAgLTMxLjYgTCA3LjIgLTI5LjkgTCAxMS44IC0zMC45IEMgMTAuMiAtMzMuMyA1LjMgLTM3LjMgMCAtNDEuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtNTguMiBDIC00LjQgLTU0LjMgLTguOCAtNTEuMyAtOS44IC00OS42IEwgLTUuMSAtNDcuNSBMIDAgLTQ0LjIgTCA1LjEgLTQ3LjUgTCA5LjggLTQ5LjYgQyA4LjggLTUxLjMgNC40IC01NC4zIDAgLTU4LjIgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC01Ny4xIEMgLTMuOSAtNTQuNiAtNy42IC01MiAtOC44IC01MC40IEwgLTUuNCAtNDkuNyBMIDAgLTQ3LjkgTCA1LjQgLTQ5LjcgTCA4LjggLTUwLjQgQyA3LjYgLTUyIDMuOSAtNTQuNiAwIC01Ny4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMSIvPjxwYXRoIGQ9Ik0wIC03My42IEMgLTIuOSAtNjguNiAtNS43IC02NC44IC02LjQgLTYyLjUgTCAtMy4zIC01OS45IEwgMCAtNjAuOCBMIDMuMyAtNTkuOSBMIDYuNCAtNjIuNSBDIDUuNyAtNjQuOCAyLjkgLTY4LjYgMCAtNzMuNiBaIiBmaWxsPSIjMDcxMTFkIi8+PHBhdGggZD0iTTAgLTcyLjYgQyAtMi41IC02OSAtNSAtNjUuNiAtNS43IC02My42IEwgLTMuNSAtNjIuOCBMIDAgLTY0LjEgTCAzLjUgLTYyLjggTCA1LjcgLTYzLjYgQyA1IC02NS42IDIuNSAtNjkgMCAtNzIuNiBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtODkgQyAtMC45IC04NC45IC0xLjggLTgxLjcgLTIgLTc5LjkgTCAtMSAtNzcuNyBMIDAgLTc3LjQgTCAxIC03Ny43IEwgMiAtNzkuOSBDIDEuOCAtODEuNyAwLjkgLTg0LjkgMCAtODkgWiIgZmlsbD0iIzA3MTExZCIvPjxwYXRoIGQ9Ik0wIC04OC4xIEMgLTAuOCAtODUuMiAtMS42IC04Mi41IC0xLjggLTgwLjggTCAtMS4xIC04MC4xIEwgMCAtODAuNCBMIDEuMSAtODAuMSBMIDEuOCAtODAuOCBDIDEuNiAtODIuNSAwLjggLTg1LjIgMCAtODguMSBaIiBmaWxsPSIjOWRiOGQ2IiBvcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMCAtOTIuNyBMLTEuMyAtODcuMSBMMS4zIC04Ny4xIFoiIGZpbGw9IiM5ZGI4ZDYiIG9wYWNpdHk9IjAuMyIvPjwvZz48L2c+PHBhdGggZD0iTTAgNzAwIEMgMjUwIDY3NiwgNDgwIDcxMiwgNzMwIDY5MiBDIDk5MCA2NzAsIDEyMTAgNzA2LCAxNDUwIDY4NiBDIDE2NzAgNjY4LCAxODMwIDcwMCwgMTkyMCA2OTAgTDE5MjAgMTA4MCBMMCAxMDgwIFoiIGZpbGw9InVybCgjZmllbGQpIi8+PGcgZmlsdGVyPSJ1cmwoI2RvZjQpIj4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5NiA3MTIpIj48ZWxsaXBzZSBjeD0iMCIgY3k9Ii1oICogMC4yIiByeD0iMjA0IiByeT0iOTcuMiIgZmlsbD0idXJsKCN3YXJtR2xvdykiIG9wYWNpdHk9IjAuNTUiLz48cmVjdCB4PSItNjgiIHk9Ii0xMDgiIHdpZHRoPSIxMzYiIGhlaWdodD0iMTE4IiBmaWxsPSIjMGQxNjI2Ii8+PHJlY3QgeD0iLTY4IiB5PSItMTA4IiB3aWR0aD0iMTM2IiBoZWlnaHQ9IjExOCIgZmlsbD0idXJsKCN3YWxsU2hhZGUpIi8+PHBhdGggZD0iTS04MyAtMTA4IEwwIC0xNzUgTDgzIC0xMDggWiIgZmlsbD0iIzA4MGYxYSIvPjxwYXRoIGQ9Ik0tODUuNyAtMTA0IEwwIC0xNzUgTDg1LjcgLTEwNCBMNzcuNSAtOTYgTDAgLTE1NSBMLTc3LjUgLTk2IFoiIGZpbGw9IiNlOWYyZmQiIG9wYWNpdHk9IjAuODgiLz48cGF0aCBkPSJNLTkxLjEgLTEwNSBRIC03NC44IC04NiAtNTAuMyAtMTAxIFEgLTIwLjQgLTgzIDQuMSAtMTAwIFEgMzEuMyAtODMgNTUuOCAtMTAyIFEgNzYuMiAtODggOTEuMSAtMTA1IEwgODEuNiAtOTEgUSA2OCAtNzUgNDYuMiAtOTAgUSAyMS44IC03MyAwIC04OSBRIC0yMS44IC03MyAtNDYuMiAtOTAgUSAtNjggLTc1IC04MS42IC05MSBaIiBmaWxsPSIjZjNmOWZmIiBvcGFjaXR5PSIwLjYyIi8+PHJlY3QgeD0iMzIuOCIgeT0iLTE3MS42IiB3aWR0aD0iMTYiIGhlaWdodD0iNDAuMiIgZmlsbD0iIzA3MGQxNiIvPjxyZWN0IHg9IjMwLjgiIHk9Ii0xNzUiIHdpZHRoPSIyMCIgaGVpZ2h0PSI2IiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjciLz48ZyBmaWx0ZXI9InVybCgjZG9mMTgpIiBvcGFjaXR5PSIwLjE4IiBmaWxsPSIjZDNkZmVlIj4KICAgICAgPGVsbGlwc2UgY3g9IjQ2LjgiIGN5PSItMjA5IiByeD0iMTQiIHJ5PSIxMCIvPgogICAgICA8ZWxsaXBzZSBjeD0iNjAuOCIgY3k9Ii0yMzkiIHJ4PSIyMCIgcnk9IjEzIi8+CiAgICAgIDxlbGxpcHNlIGN4PSI1Mi44IiBjeT0iLTI3NSIgcng9IjI3IiByeT0iMTciLz48L2c+PHJlY3QgeD0iLTY1LjUiIHk9Ii05Mi41IiB3aWR0aD0iNDAuMyIgaGVpZ2h0PSI0OSIgZmlsbD0idXJsKCN3aW5HbG93KSIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHg9Ii01Ni41IiB5PSItODMuNSIgd2lkdGg9IjIyLjMiIGhlaWdodD0iMzEiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNLTU2LjUgLTY4SC0zNC4yTS00NS4zIC04My41Vi01Mi41IiBzdHJva2U9IiMzYjI2MTEiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUiLz48cmVjdCB4PSIyNS4yIiB5PSItOTIuNSIgd2lkdGg9IjQwLjMiIGhlaWdodD0iNDkiIGZpbGw9InVybCgjd2luR2xvdykiIG9wYWNpdHk9IjAuOTUiLz48cmVjdCB4PSIzNC4yIiB5PSItODMuNSIgd2lkdGg9IjIyLjMiIGhlaWdodD0iMzEiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNMzQuMiAtNjhINTYuNU00NS4zIC04My41Vi01Mi41IiBzdHJva2U9IiMzYjI2MTEiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUiLz48cmVjdCB4PSItOCIgeT0iLTM4LjkiIHdpZHRoPSIxNiIgaGVpZ2h0PSI0Mi45IiByeD0iMSIgZmlsbD0iIzFhMTEwOSIvPjxyZWN0IHg9Ii04IiB5PSItMzguOSIgd2lkdGg9IjE2IiBoZWlnaHQ9IjQyLjkiIHJ4PSIxIiBmaWxsPSJ1cmwoI2Rvb3JHbG93KSIgb3BhY2l0eT0iMC42OCIvPjxwYXRoIGQ9Ik0tMzAgMy4yIEwzMCAzLjIgTDc0IDE3LjMgTC03NCAxNy4zIFoiIGZpbGw9IiNmZmJiNmQiIG9wYWNpdHk9IjAuMTIiIGZpbHRlcj0idXJsKCNkb2YxMCkiLz48L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjI0IDcyMikiPjxlbGxpcHNlIGN4PSIwIiBjeT0iLWggKiAwLjIiIHJ4PSIxNTMiIHJ5PSI3My44IiBmaWxsPSJ1cmwoI3dhcm1HbG93KSIgb3BhY2l0eT0iMC41NSIvPjxyZWN0IHg9Ii01MSIgeT0iLTgyIiB3aWR0aD0iMTAyIiBoZWlnaHQ9IjkyIiBmaWxsPSIjMGQxNjI2Ii8+PHJlY3QgeD0iLTUxIiB5PSItODIiIHdpZHRoPSIxMDIiIGhlaWdodD0iOTIiIGZpbGw9InVybCgjd2FsbFNoYWRlKSIvPjxwYXRoIGQ9Ik0tNjIuMiAtODIgTDAgLTEzMS4yIEw2Mi4yIC04MiBaIiBmaWxsPSIjMDgwZjFhIi8+PHBhdGggZD0iTS02NC4zIC03OCBMMCAtMTMxLjIgTDY0LjMgLTc4IEw1OC4xIC03MCBMMCAtMTExLjIgTC01OC4xIC03MCBaIiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjg4Ii8+PHBhdGggZD0iTS02OC4zIC03OSBRIC01Ni4xIC02MCAtMzcuNyAtNzUgUSAtMTUuMyAtNTcgMy4xIC03NCBRIDIzLjUgLTU3IDQxLjggLTc2IFEgNTcuMSAtNjIgNjguMyAtNzkgTCA2MS4yIC02NSBRIDUxIC00OSAzNC43IC02NCBRIDE2LjMgLTQ3IDAgLTYzIFEgLTE2LjMgLTQ3IC0zNC43IC02NCBRIC01MSAtNDkgLTYxLjIgLTY1IFoiIGZpbGw9IiNmM2Y5ZmYiIG9wYWNpdHk9IjAuNjIiLz48cmVjdCB4PSIyMi42IiB5PSItMTI4LjciIHdpZHRoPSIxNiIgaGVpZ2h0PSIyOS41IiBmaWxsPSIjMDcwZDE2Ii8+PHJlY3QgeD0iMjAuNiIgeT0iLTEzMS4yIiB3aWR0aD0iMjAiIGhlaWdodD0iNiIgZmlsbD0iI2U5ZjJmZCIgb3BhY2l0eT0iMC43Ii8+PGcgZmlsdGVyPSJ1cmwoI2RvZjE4KSIgb3BhY2l0eT0iMC4xOCIgZmlsbD0iI2QzZGZlZSI+CiAgICAgIDxlbGxpcHNlIGN4PSIzNi42IiBjeT0iLTE2NS4yIiByeD0iMTQiIHJ5PSIxMCIvPgogICAgICA8ZWxsaXBzZSBjeD0iNTAuNiIgY3k9Ii0xOTUuMiIgcng9IjIwIiByeT0iMTMiLz4KICAgICAgPGVsbGlwc2UgY3g9IjQyLjYiIGN5PSItMjMxLjIiIHJ4PSIyNyIgcnk9IjE3Ii8+PC9nPjxyZWN0IHg9Ii00NC41IiB5PSItNzQuNiIgd2lkdGg9IjM4LjEiIGhlaWdodD0iNDUuOSIgZmlsbD0idXJsKCN3aW5HbG93KSIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHg9Ii0zNS41IiB5PSItNjUuNiIgd2lkdGg9IjIwLjEiIGhlaWdodD0iMjcuOSIgcng9IjEuNCIgZmlsbD0iI2ZmYzI3YSIvPjxwYXRoIGQ9Ik0tMzUuNSAtNTEuN0gtMTUuNU0tMjUuNSAtNjUuNlYtMzcuNyIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iNi41IiB5PSItNzQuNiIgd2lkdGg9IjM4LjEiIGhlaWdodD0iNDUuOSIgZmlsbD0idXJsKCN3aW5HbG93KSIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHg9IjE1LjUiIHk9Ii02NS42IiB3aWR0aD0iMjAuMSIgaGVpZ2h0PSIyNy45IiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTTE1LjUgLTUxLjdIMzUuNU0yNS41IC02NS42Vi0zNy43IiBzdHJva2U9IiMzYjI2MTEiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUiLz48cmVjdCB4PSItOCIgeT0iLTI5LjUiIHdpZHRoPSIxNiIgaGVpZ2h0PSIzMy41IiByeD0iMSIgZmlsbD0iIzFhMTEwOSIvPjxyZWN0IHg9Ii04IiB5PSItMjkuNSIgd2lkdGg9IjE2IiBoZWlnaHQ9IjMzLjUiIHJ4PSIxIiBmaWxsPSJ1cmwoI2Rvb3JHbG93KSIgb3BhY2l0eT0iMC42OCIvPjxwYXRoIGQ9Ik0tMzAgMi41IEwzMCAyLjUgTDc0IDEzLjEgTC03NCAxMy4xIFoiIGZpbGw9IiNmZmJiNmQiIG9wYWNpdHk9IjAuMTIiIGZpbHRlcj0idXJsKCNkb2YxMCkiLz48L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzIwIDczMikiPjxlbGxpcHNlIGN4PSIwIiBjeT0iLWggKiAwLjIiIHJ4PSIxMjAiIHJ5PSI1Ny42IiBmaWxsPSJ1cmwoI3dhcm1HbG93KSIgb3BhY2l0eT0iMC41NSIvPjxyZWN0IHg9Ii00MCIgeT0iLTY0IiB3aWR0aD0iODAiIGhlaWdodD0iNzQiIGZpbGw9IiMwZDE2MjYiLz48cmVjdCB4PSItNDAiIHk9Ii02NCIgd2lkdGg9IjgwIiBoZWlnaHQ9Ijc0IiBmaWxsPSJ1cmwoI3dhbGxTaGFkZSkiLz48cGF0aCBkPSJNLTQ4LjggLTY0IEwwIC0xMDUgTDQ4LjggLTY0IFoiIGZpbGw9IiMwODBmMWEiLz48cGF0aCBkPSJNLTUwLjQgLTYwIEwwIC0xMDUgTDUwLjQgLTYwIEw0NS42IC01MiBMMCAtODUgTC00NS42IC01MiBaIiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjg4Ii8+PHBhdGggZD0iTS01My42IC02MSBRIC00NCAtNDIgLTI5LjYgLTU3IFEgLTEyIC0zOSAyLjQgLTU2IFEgMTguNCAtMzkgMzIuOCAtNTggUSA0NC44IC00NCA1My42IC02MSBMIDQ4IC00NyBRIDQwIC0zMSAyNy4yIC00NiBRIDEyLjggLTI5IDAgLTQ1IFEgLTEyLjggLTI5IC0yNy4yIC00NiBRIC00MCAtMzEgLTQ4IC00NyBaIiBmaWxsPSIjZjNmOWZmIiBvcGFjaXR5PSIwLjYyIi8+PHJlY3QgeD0iMTYiIHk9Ii0xMDIuOSIgd2lkdGg9IjE2IiBoZWlnaHQ9IjI0LjYiIGZpbGw9IiMwNzBkMTYiLz48cmVjdCB4PSIxNCIgeT0iLTEwNSIgd2lkdGg9IjIwIiBoZWlnaHQ9IjYiIGZpbGw9IiNlOWYyZmQiIG9wYWNpdHk9IjAuNyIvPjxnIGZpbHRlcj0idXJsKCNkb2YxOCkiIG9wYWNpdHk9IjAuMTgiIGZpbGw9IiNkM2RmZWUiPgogICAgICA8ZWxsaXBzZSBjeD0iMzAiIGN5PSItMTM5IiByeD0iMTQiIHJ5PSIxMCIvPgogICAgICA8ZWxsaXBzZSBjeD0iNDQiIGN5PSItMTY5IiByeD0iMjAiIHJ5PSIxMyIvPgogICAgICA8ZWxsaXBzZSBjeD0iMzYiIGN5PSItMjA1IiByeD0iMjciIHJ5PSIxNyIvPjwvZz48cmVjdCB4PSItMzYuOCIgeT0iLTYwLjIiIHdpZHRoPSIzMy43IiBoZWlnaHQ9IjM5LjgiIGZpbGw9InVybCgjd2luR2xvdykiIG9wYWNpdHk9IjAuOTUiLz48cmVjdCB4PSItMjcuOCIgeT0iLTUxLjIiIHdpZHRoPSIxNS43IiBoZWlnaHQ9IjIxLjgiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNLTI3LjggLTQwLjNILTEyLjJNLTIwIC01MS4yVi0yOS40IiBzdHJva2U9IiMzYjI2MTEiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUiLz48cmVjdCB4PSIzLjIiIHk9Ii02MC4yIiB3aWR0aD0iMzMuNyIgaGVpZ2h0PSIzOS44IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iMTIuMiIgeT0iLTUxLjIiIHdpZHRoPSIxNS43IiBoZWlnaHQ9IjIxLjgiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNMTIuMiAtNDAuM0gyNy44TTIwIC01MS4yVi0yOS40IiBzdHJva2U9IiMzYjI2MTEiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUiLz48cmVjdCB4PSItOCIgeT0iLTIzIiB3aWR0aD0iMTYiIGhlaWdodD0iMjciIHJ4PSIxIiBmaWxsPSIjMWExMTA5Ii8+PHJlY3QgeD0iLTgiIHk9Ii0yMyIgd2lkdGg9IjE2IiBoZWlnaHQ9IjI3IiByeD0iMSIgZmlsbD0idXJsKCNkb29yR2xvdykiIG9wYWNpdHk9IjAuNjgiLz48cGF0aCBkPSJNLTMwIDEuOSBMMzAgMS45IEw3NCAxMC4yIEwtNzQgMTAuMiBaIiBmaWxsPSIjZmZiYjZkIiBvcGFjaXR5PSIwLjEyIiBmaWx0ZXI9InVybCgjZG9mMTApIi8+PC9nPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDM0IDc0NikiPjxlbGxpcHNlIGN4PSIwIiBjeT0iLWggKiAwLjIiIHJ4PSIxMzIiIHJ5PSI1OS40IiBmaWxsPSJ1cmwoI3dhcm1HbG93KSIgb3BhY2l0eT0iMC41NSIvPjxyZWN0IHg9Ii00NCIgeT0iLTY2IiB3aWR0aD0iODgiIGhlaWdodD0iNzYiIGZpbGw9IiMwZDE2MjYiLz48cmVjdCB4PSItNDQiIHk9Ii02NiIgd2lkdGg9Ijg4IiBoZWlnaHQ9Ijc2IiBmaWxsPSJ1cmwoI3dhbGxTaGFkZSkiLz48cGF0aCBkPSJNLTUzLjcgLTY2IEwwIC0xMDUuNiBMNTMuNyAtNjYgWiIgZmlsbD0iIzA4MGYxYSIvPjxwYXRoIGQ9Ik0tNTUuNCAtNjIgTDAgLTEwNS42IEw1NS40IC02MiBMNTAuMiAtNTQgTDAgLTg1LjYgTC01MC4yIC01NCBaIiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjg4Ii8+PHBhdGggZD0iTS01OSAtNjMgUSAtNDguNCAtNDQgLTMyLjYgLTU5IFEgLTEzLjIgLTQxIDIuNiAtNTggUSAyMC4yIC00MSAzNi4xIC02MCBRIDQ5LjMgLTQ2IDU5IC02MyBMIDUyLjggLTQ5IFEgNDQgLTMzIDI5LjkgLTQ4IFEgMTQuMSAtMzEgMCAtNDcgUSAtMTQuMSAtMzEgLTI5LjkgLTQ4IFEgLTQ0IC0zMyAtNTIuOCAtNDkgWiIgZmlsbD0iI2YzZjlmZiIgb3BhY2l0eT0iMC42MiIvPjxyZWN0IHg9IjE4LjQiIHk9Ii0xMDMuNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjIzLjgiIGZpbGw9IiMwNzBkMTYiLz48cmVjdCB4PSIxNi40IiB5PSItMTA1LjYiIHdpZHRoPSIyMCIgaGVpZ2h0PSI2IiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjciLz48cmVjdCB4PSItMzkuMSIgeT0iLTYxLjgiIHdpZHRoPSIzNC4yIiBoZWlnaHQ9IjQwLjQiIGZpbGw9InVybCgjd2luR2xvdykiIG9wYWNpdHk9IjAuOTUiLz48cmVjdCB4PSItMzAuMSIgeT0iLTUyLjgiIHdpZHRoPSIxNi4yIiBoZWlnaHQ9IjIyLjQiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNLTMwLjEgLTQxLjZILTEzLjlNLTIyIC01Mi44Vi0zMC40IiBzdHJva2U9IiMzYjI2MTEiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUiLz48cmVjdCB4PSI0LjkiIHk9Ii02MS44IiB3aWR0aD0iMzQuMiIgaGVpZ2h0PSI0MC40IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iMTMuOSIgeT0iLTUyLjgiIHdpZHRoPSIxNi4yIiBoZWlnaHQ9IjIyLjQiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNMTMuOSAtNDEuNkgzMC4xTTIyIC01Mi44Vi0zMC40IiBzdHJva2U9IiMzYjI2MTEiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUiLz48cmVjdCB4PSItOCIgeT0iLTIzLjgiIHdpZHRoPSIxNiIgaGVpZ2h0PSIyNy44IiByeD0iMSIgZmlsbD0iIzFhMTEwOSIvPjxyZWN0IHg9Ii04IiB5PSItMjMuOCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjI3LjgiIHJ4PSIxIiBmaWxsPSJ1cmwoI2Rvb3JHbG93KSIgb3BhY2l0eT0iMC42OCIvPjxwYXRoIGQ9Ik0tMzAgMiBMMzAgMiBMNzQgMTAuNiBMLTc0IDEwLjYgWiIgZmlsbD0iI2ZmYmI2ZCIgb3BhY2l0eT0iMC4xMiIgZmlsdGVyPSJ1cmwoI2RvZjEwKSIvPjwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzOTQgNzUwKSI+PGVsbGlwc2UgY3g9IjAiIGN5PSItaCAqIDAuMiIgcng9Ijg0IiByeT0iNDEuNCIgZmlsbD0idXJsKCN3YXJtR2xvdykiIG9wYWNpdHk9IjAuNTUiLz48cmVjdCB4PSItMjgiIHk9Ii00NiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiBmaWxsPSIjMGQxNjI2Ii8+PHJlY3QgeD0iLTI4IiB5PSItNDYiIHdpZHRoPSI1NiIgaGVpZ2h0PSI1NiIgZmlsbD0idXJsKCN3YWxsU2hhZGUpIi8+PHBhdGggZD0iTS0zNC4yIC00NiBMMCAtNzYuNCBMMzQuMiAtNDYgWiIgZmlsbD0iIzA4MGYxYSIvPjxwYXRoIGQ9Ik0tMzUuMyAtNDIgTDAgLTc2LjQgTDM1LjMgLTQyIEwzMS45IC0zNCBMMCAtNTYuNCBMLTMxLjkgLTM0IFoiIGZpbGw9IiNlOWYyZmQiIG9wYWNpdHk9IjAuODgiLz48cGF0aCBkPSJNLTM3LjUgLTQzIFEgLTMwLjggLTI0IC0yMC43IC0zOSBRIC04LjQgLTIxIDEuNyAtMzggUSAxMi45IC0yMSAyMyAtNDAgUSAzMS40IC0yNiAzNy41IC00MyBMIDMzLjYgLTI5IFEgMjggLTEzIDE5IC0yOCBRIDkgLTExIDAgLTI3IFEgLTkgLTExIC0xOSAtMjggUSAtMjggLTEzIC0zMy42IC0yOSBaIiBmaWxsPSIjZjNmOWZmIiBvcGFjaXR5PSIwLjYyIi8+PHJlY3QgeD0iOC44IiB5PSItNzQuOCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE4LjIiIGZpbGw9IiMwNzBkMTYiLz48cmVjdCB4PSI2LjgiIHk9Ii03Ni40IiB3aWR0aD0iMjAiIGhlaWdodD0iNiIgZmlsbD0iI2U5ZjJmZCIgb3BhY2l0eT0iMC43Ii8+PHJlY3QgeD0iLTI4LjYiIHk9Ii00NS44IiB3aWR0aD0iMjkuMyIgaGVpZ2h0PSIzMy42IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iLTE5LjYiIHk9Ii0zNi44IiB3aWR0aD0iMTEuMyIgaGVpZ2h0PSIxNS42IiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTS0xOS42IC0yOUgtOC40TS0xNCAtMzYuOFYtMjEuMiIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iLTAuNiIgeT0iLTQ1LjgiIHdpZHRoPSIyOS4zIiBoZWlnaHQ9IjMzLjYiIGZpbGw9InVybCgjd2luR2xvdykiIG9wYWNpdHk9IjAuOTUiLz48cmVjdCB4PSI4LjQiIHk9Ii0zNi44IiB3aWR0aD0iMTEuMyIgaGVpZ2h0PSIxNS42IiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTTguNCAtMjlIMTkuNk0xNCAtMzYuOFYtMjEuMiIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iLTgiIHk9Ii0xNi42IiB3aWR0aD0iMTYiIGhlaWdodD0iMjAuNiIgcng9IjEiIGZpbGw9IiMxYTExMDkiLz48cmVjdCB4PSItOCIgeT0iLTE2LjYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIyMC42IiByeD0iMSIgZmlsbD0idXJsKCNkb29yR2xvdykiIG9wYWNpdHk9IjAuNjgiLz48cGF0aCBkPSJNLTMwIDEuNCBMMzAgMS40IEw3NCA3LjQgTC03NCA3LjQgWiIgZmlsbD0iI2ZmYmI2ZCIgb3BhY2l0eT0iMC4xMiIgZmlsdGVyPSJ1cmwoI2RvZjEwKSIvPjwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxODA4IDcwNikiPjxlbGxpcHNlIGN4PSIwIiBjeT0iLWggKiAwLjIiIHJ4PSIyMTYiIHJ5PSIxMDQuNCIgZmlsbD0idXJsKCN3YXJtR2xvdykiIG9wYWNpdHk9IjAuNTUiLz48cmVjdCB4PSItNzIiIHk9Ii0xMTYiIHdpZHRoPSIxNDQiIGhlaWdodD0iMTI2IiBmaWxsPSIjMGQxNjI2Ii8+PHJlY3QgeD0iLTcyIiB5PSItMTE2IiB3aWR0aD0iMTQ0IiBoZWlnaHQ9IjEyNiIgZmlsbD0idXJsKCN3YWxsU2hhZGUpIi8+PHBhdGggZD0iTS04Ny44IC0xMTYgTDAgLTE4NS42IEw4Ny44IC0xMTYgWiIgZmlsbD0iIzA4MGYxYSIvPjxwYXRoIGQ9Ik0tOTAuNyAtMTEyIEwwIC0xODUuNiBMOTAuNyAtMTEyIEw4Mi4xIC0xMDQgTDAgLTE2NS42IEwtODIuMSAtMTA0IFoiIGZpbGw9IiNlOWYyZmQiIG9wYWNpdHk9IjAuODgiLz48cGF0aCBkPSJNLTk2LjUgLTExMyBRIC03OS4yIC05NCAtNTMuMyAtMTA5IFEgLTIxLjYgLTkxIDQuMyAtMTA4IFEgMzMuMSAtOTEgNTkgLTExMCBRIDgwLjYgLTk2IDk2LjUgLTExMyBMIDg2LjQgLTk5IFEgNzIgLTgzIDQ5IC05OCBRIDIzIC04MSAwIC05NyBRIC0yMyAtODEgLTQ5IC05OCBRIC03MiAtODMgLTg2LjQgLTk5IFoiIGZpbGw9IiNmM2Y5ZmYiIG9wYWNpdHk9IjAuNjIiLz48cmVjdCB4PSIzNS4yIiB5PSItMTgyLjEiIHdpZHRoPSIxNiIgaGVpZ2h0PSI0MS44IiBmaWxsPSIjMDcwZDE2Ii8+PHJlY3QgeD0iMzMuMiIgeT0iLTE4NS42IiB3aWR0aD0iMjAiIGhlaWdodD0iNiIgZmlsbD0iI2U5ZjJmZCIgb3BhY2l0eT0iMC43Ii8+PGcgZmlsdGVyPSJ1cmwoI2RvZjE4KSIgb3BhY2l0eT0iMC4xOCIgZmlsbD0iI2QzZGZlZSI+CiAgICAgIDxlbGxpcHNlIGN4PSI0OS4yIiBjeT0iLTIxOS42IiByeD0iMTQiIHJ5PSIxMCIvPgogICAgICA8ZWxsaXBzZSBjeD0iNjMuMiIgY3k9Ii0yNDkuNiIgcng9IjIwIiByeT0iMTMiLz4KICAgICAgPGVsbGlwc2UgY3g9IjU1LjIiIGN5PSItMjg1LjYiIHJ4PSIyNyIgcnk9IjE3Ii8+PC9nPjxyZWN0IHg9Ii02OC4yIiB5PSItOTcuNiIgd2lkdGg9IjQwLjMiIGhlaWdodD0iNDkiIGZpbGw9InVybCgjd2luR2xvdykiIG9wYWNpdHk9IjAuOTUiLz48cmVjdCB4PSItNTkuMiIgeT0iLTg4LjYiIHdpZHRoPSIyMi4zIiBoZWlnaHQ9IjMxIiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTS01OS4yIC03My4xSC0zNi44TS00OCAtODguNlYtNTcuNiIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iMjcuOCIgeT0iLTk3LjYiIHdpZHRoPSI0MC4zIiBoZWlnaHQ9IjQ5IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iMzYuOCIgeT0iLTg4LjYiIHdpZHRoPSIyMi4zIiBoZWlnaHQ9IjMxIiByeD0iMS40IiBmaWxsPSIjZmZjMjdhIi8+PHBhdGggZD0iTTM2LjggLTczLjFINTkuMk00OCAtODguNlYtNTcuNiIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iLTgiIHk9Ii00MS44IiB3aWR0aD0iMTYiIGhlaWdodD0iNDUuOCIgcng9IjEiIGZpbGw9IiMxYTExMDkiLz48cmVjdCB4PSItOCIgeT0iLTQxLjgiIHdpZHRoPSIxNiIgaGVpZ2h0PSI0NS44IiByeD0iMSIgZmlsbD0idXJsKCNkb29yR2xvdykiIG9wYWNpdHk9IjAuNjgiLz48cGF0aCBkPSJNLTMwIDMuNSBMMzAgMy41IEw3NCAxOC42IEwtNzQgMTguNiBaIiBmaWxsPSIjZmZiYjZkIiBvcGFjaXR5PSIwLjEyIiBmaWx0ZXI9InVybCgjZG9mMTApIi8+PC9nPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE2OTAgNzI0KSI+PGVsbGlwc2UgY3g9IjAiIGN5PSItaCAqIDAuMiIgcng9IjE0NyIgcnk9IjcwLjIiIGZpbGw9InVybCgjd2FybUdsb3cpIiBvcGFjaXR5PSIwLjU1Ii8+PHJlY3QgeD0iLTQ5IiB5PSItNzgiIHdpZHRoPSI5OCIgaGVpZ2h0PSI4OCIgZmlsbD0iIzBkMTYyNiIvPjxyZWN0IHg9Ii00OSIgeT0iLTc4IiB3aWR0aD0iOTgiIGhlaWdodD0iODgiIGZpbGw9InVybCgjd2FsbFNoYWRlKSIvPjxwYXRoIGQ9Ik0tNTkuOCAtNzggTDAgLTEyNi40IEw1OS44IC03OCBaIiBmaWxsPSIjMDgwZjFhIi8+PHBhdGggZD0iTS02MS43IC03NCBMMCAtMTI2LjQgTDYxLjcgLTc0IEw1NS45IC02NiBMMCAtMTA2LjQgTC01NS45IC02NiBaIiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjg4Ii8+PHBhdGggZD0iTS02NS43IC03NSBRIC01My45IC01NiAtMzYuMyAtNzEgUSAtMTQuNyAtNTMgMi45IC03MCBRIDIyLjUgLTUzIDQwLjIgLTcyIFEgNTQuOSAtNTggNjUuNyAtNzUgTCA1OC44IC02MSBRIDQ5IC00NSAzMy4zIC02MCBRIDE1LjcgLTQzIDAgLTU5IFEgLTE1LjcgLTQzIC0zMy4zIC02MCBRIC00OSAtNDUgLTU4LjggLTYxIFoiIGZpbGw9IiNmM2Y5ZmYiIG9wYWNpdHk9IjAuNjIiLz48cmVjdCB4PSIyMS40IiB5PSItMTIzLjkiIHdpZHRoPSIxNiIgaGVpZ2h0PSIyOSIgZmlsbD0iIzA3MGQxNiIvPjxyZWN0IHg9IjE5LjQiIHk9Ii0xMjYuNCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjYiIGZpbGw9IiNlOWYyZmQiIG9wYWNpdHk9IjAuNyIvPjxnIGZpbHRlcj0idXJsKCNkb2YxOCkiIG9wYWNpdHk9IjAuMTgiIGZpbGw9IiNkM2RmZWUiPgogICAgICA8ZWxsaXBzZSBjeD0iMzUuNCIgY3k9Ii0xNjAuNCIgcng9IjE0IiByeT0iMTAiLz4KICAgICAgPGVsbGlwc2UgY3g9IjQ5LjQiIGN5PSItMTkwLjQiIHJ4PSIyMCIgcnk9IjEzIi8+CiAgICAgIDxlbGxpcHNlIGN4PSI0MS40IiBjeT0iLTIyNi40IiByeD0iMjciIHJ5PSIxNyIvPjwvZz48cmVjdCB4PSItNDMiIHk9Ii03MS40IiB3aWR0aD0iMzcuMSIgaGVpZ2h0PSI0NC41IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iLTM0IiB5PSItNjIuNCIgd2lkdGg9IjE5LjEiIGhlaWdodD0iMjYuNSIgcng9IjEuNCIgZmlsbD0iI2ZmYzI3YSIvPjxwYXRoIGQ9Ik0tMzQgLTQ5LjFILTE1TS0yNC41IC02Mi40Vi0zNS45IiBzdHJva2U9IiMzYjI2MTEiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUiLz48cmVjdCB4PSI2IiB5PSItNzEuNCIgd2lkdGg9IjM3LjEiIGhlaWdodD0iNDQuNSIgZmlsbD0idXJsKCN3aW5HbG93KSIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHg9IjE1IiB5PSItNjIuNCIgd2lkdGg9IjE5LjEiIGhlaWdodD0iMjYuNSIgcng9IjEuNCIgZmlsbD0iI2ZmYzI3YSIvPjxwYXRoIGQ9Ik0xNSAtNDkuMUgzNE0yNC41IC02Mi40Vi0zNS45IiBzdHJva2U9IiMzYjI2MTEiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUiLz48cmVjdCB4PSItOCIgeT0iLTI4LjEiIHdpZHRoPSIxNiIgaGVpZ2h0PSIzMi4xIiByeD0iMSIgZmlsbD0iIzFhMTEwOSIvPjxyZWN0IHg9Ii04IiB5PSItMjguMSIgd2lkdGg9IjE2IiBoZWlnaHQ9IjMyLjEiIHJ4PSIxIiBmaWxsPSJ1cmwoI2Rvb3JHbG93KSIgb3BhY2l0eT0iMC42OCIvPjxwYXRoIGQ9Ik0tMzAgMi4zIEwzMCAyLjMgTDc0IDEyLjUgTC03NCAxMi41IFoiIGZpbGw9IiNmZmJiNmQiIG9wYWNpdHk9IjAuMTIiIGZpbHRlcj0idXJsKCNkb2YxMCkiLz48L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTYwOCA3MzYpIj48ZWxsaXBzZSBjeD0iMCIgY3k9Ii1oICogMC4yIiByeD0iMTAyIiByeT0iNDguNiIgZmlsbD0idXJsKCN3YXJtR2xvdykiIG9wYWNpdHk9IjAuNTUiLz48cmVjdCB4PSItMzQiIHk9Ii01NCIgd2lkdGg9IjY4IiBoZWlnaHQ9IjY0IiBmaWxsPSIjMGQxNjI2Ii8+PHJlY3QgeD0iLTM0IiB5PSItNTQiIHdpZHRoPSI2OCIgaGVpZ2h0PSI2NCIgZmlsbD0idXJsKCN3YWxsU2hhZGUpIi8+PHBhdGggZD0iTS00MS41IC01NCBMMCAtODguNiBMNDEuNSAtNTQgWiIgZmlsbD0iIzA4MGYxYSIvPjxwYXRoIGQ9Ik0tNDIuOCAtNTAgTDAgLTg4LjYgTDQyLjggLTUwIEwzOC44IC00MiBMMCAtNjguNiBMLTM4LjggLTQyIFoiIGZpbGw9IiNlOWYyZmQiIG9wYWNpdHk9IjAuODgiLz48cGF0aCBkPSJNLTQ1LjYgLTUxIFEgLTM3LjQgLTMyIC0yNS4yIC00NyBRIC0xMC4yIC0yOSAyIC00NiBRIDE1LjYgLTI5IDI3LjkgLTQ4IFEgMzguMSAtMzQgNDUuNiAtNTEgTCA0MC44IC0zNyBRIDM0IC0yMSAyMy4xIC0zNiBRIDEwLjkgLTE5IDAgLTM1IFEgLTEwLjkgLTE5IC0yMy4xIC0zNiBRIC0zNCAtMjEgLTQwLjggLTM3IFoiIGZpbGw9IiNmM2Y5ZmYiIG9wYWNpdHk9IjAuNjIiLz48cmVjdCB4PSIxMi40IiB5PSItODYuOCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjIwLjciIGZpbGw9IiMwNzBkMTYiLz48cmVjdCB4PSIxMC40IiB5PSItODguNiIgd2lkdGg9IjIwIiBoZWlnaHQ9IjYiIGZpbGw9IiNlOWYyZmQiIG9wYWNpdHk9IjAuNyIvPjxyZWN0IHg9Ii0zMi42IiB5PSItNTIuMiIgd2lkdGg9IjMxLjIiIGhlaWdodD0iMzYuNCIgZmlsbD0idXJsKCN3aW5HbG93KSIgb3BhY2l0eT0iMC45NSIvPjxyZWN0IHg9Ii0yMy42IiB5PSItNDMuMiIgd2lkdGg9IjEzLjIiIGhlaWdodD0iMTguNCIgcng9IjEuNCIgZmlsbD0iI2ZmYzI3YSIvPjxwYXRoIGQ9Ik0tMjMuNiAtMzRILTEwLjRNLTE3IC00My4yVi0yNC44IiBzdHJva2U9IiMzYjI2MTEiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUiLz48cmVjdCB4PSIxLjQiIHk9Ii01Mi4yIiB3aWR0aD0iMzEuMiIgaGVpZ2h0PSIzNi40IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iMTAuNCIgeT0iLTQzLjIiIHdpZHRoPSIxMy4yIiBoZWlnaHQ9IjE4LjQiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNMTAuNCAtMzRIMjMuNk0xNyAtNDMuMlYtMjQuOCIgc3Ryb2tlPSIjM2IyNjExIiBzdHJva2Utd2lkdGg9IjEuMiIgb3BhY2l0eT0iMC41Ii8+PHJlY3QgeD0iLTgiIHk9Ii0xOS40IiB3aWR0aD0iMTYiIGhlaWdodD0iMjMuNCIgcng9IjEiIGZpbGw9IiMxYTExMDkiLz48cmVjdCB4PSItOCIgeT0iLTE5LjQiIHdpZHRoPSIxNiIgaGVpZ2h0PSIyMy40IiByeD0iMSIgZmlsbD0idXJsKCNkb29yR2xvdykiIG9wYWNpdHk9IjAuNjgiLz48cGF0aCBkPSJNLTMwIDEuNiBMMzAgMS42IEw3NCA4LjYgTC03NCA4LjYgWiIgZmlsbD0iI2ZmYmI2ZCIgb3BhY2l0eT0iMC4xMiIgZmlsdGVyPSJ1cmwoI2RvZjEwKSIvPjwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxODkwIDcyOCkiPjxlbGxpcHNlIGN4PSIwIiBjeT0iLWggKiAwLjIiIHJ4PSIxMjYiIHJ5PSI1OS40IiBmaWxsPSJ1cmwoI3dhcm1HbG93KSIgb3BhY2l0eT0iMC41NSIvPjxyZWN0IHg9Ii00MiIgeT0iLTY2IiB3aWR0aD0iODQiIGhlaWdodD0iNzYiIGZpbGw9IiMwZDE2MjYiLz48cmVjdCB4PSItNDIiIHk9Ii02NiIgd2lkdGg9Ijg0IiBoZWlnaHQ9Ijc2IiBmaWxsPSJ1cmwoI3dhbGxTaGFkZSkiLz48cGF0aCBkPSJNLTUxLjIgLTY2IEwwIC0xMDUuNiBMNTEuMiAtNjYgWiIgZmlsbD0iIzA4MGYxYSIvPjxwYXRoIGQ9Ik0tNTIuOSAtNjIgTDAgLTEwNS42IEw1Mi45IC02MiBMNDcuOSAtNTQgTDAgLTg1LjYgTC00Ny45IC01NCBaIiBmaWxsPSIjZTlmMmZkIiBvcGFjaXR5PSIwLjg4Ii8+PHBhdGggZD0iTS01Ni4zIC02MyBRIC00Ni4yIC00NCAtMzEuMSAtNTkgUSAtMTIuNiAtNDEgMi41IC01OCBRIDE5LjMgLTQxIDM0LjQgLTYwIFEgNDcgLTQ2IDU2LjMgLTYzIEwgNTAuNCAtNDkgUSA0MiAtMzMgMjguNiAtNDggUSAxMy40IC0zMSAwIC00NyBRIC0xMy40IC0zMSAtMjguNiAtNDggUSAtNDIgLTMzIC01MC40IC00OSBaIiBmaWxsPSIjZjNmOWZmIiBvcGFjaXR5PSIwLjYyIi8+PHJlY3QgeD0iMTcuMiIgeT0iLTEwMy42IiB3aWR0aD0iMTYiIGhlaWdodD0iMjMuOCIgZmlsbD0iIzA3MGQxNiIvPjxyZWN0IHg9IjE1LjIiIHk9Ii0xMDUuNiIgd2lkdGg9IjIwIiBoZWlnaHQ9IjYiIGZpbGw9IiNlOWYyZmQiIG9wYWNpdHk9IjAuNyIvPjxnIGZpbHRlcj0idXJsKCNkb2YxOCkiIG9wYWNpdHk9IjAuMTgiIGZpbGw9IiNkM2RmZWUiPgogICAgICA8ZWxsaXBzZSBjeD0iMzEuMiIgY3k9Ii0xMzkuNiIgcng9IjE0IiByeT0iMTAiLz4KICAgICAgPGVsbGlwc2UgY3g9IjQ1LjIiIGN5PSItMTY5LjYiIHJ4PSIyMCIgcnk9IjEzIi8+CiAgICAgIDxlbGxpcHNlIGN4PSIzNy4yIiBjeT0iLTIwNS42IiByeD0iMjciIHJ5PSIxNyIvPjwvZz48cmVjdCB4PSItMzguMSIgeT0iLTYxLjgiIHdpZHRoPSIzNC4yIiBoZWlnaHQ9IjQwLjQiIGZpbGw9InVybCgjd2luR2xvdykiIG9wYWNpdHk9IjAuOTUiLz48cmVjdCB4PSItMjkuMSIgeT0iLTUyLjgiIHdpZHRoPSIxNi4yIiBoZWlnaHQ9IjIyLjQiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNLTI5LjEgLTQxLjZILTEyLjlNLTIxIC01Mi44Vi0zMC40IiBzdHJva2U9IiMzYjI2MTEiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUiLz48cmVjdCB4PSIzLjkiIHk9Ii02MS44IiB3aWR0aD0iMzQuMiIgaGVpZ2h0PSI0MC40IiBmaWxsPSJ1cmwoI3dpbkdsb3cpIiBvcGFjaXR5PSIwLjk1Ii8+PHJlY3QgeD0iMTIuOSIgeT0iLTUyLjgiIHdpZHRoPSIxNi4yIiBoZWlnaHQ9IjIyLjQiIHJ4PSIxLjQiIGZpbGw9IiNmZmMyN2EiLz48cGF0aCBkPSJNMTIuOSAtNDEuNkgyOS4xTTIxIC01Mi44Vi0zMC40IiBzdHJva2U9IiMzYjI2MTEiIHN0cm9rZS13aWR0aD0iMS4yIiBvcGFjaXR5PSIwLjUiLz48cmVjdCB4PSItOCIgeT0iLTIzLjgiIHdpZHRoPSIxNiIgaGVpZ2h0PSIyNy44IiByeD0iMSIgZmlsbD0iIzFhMTEwOSIvPjxyZWN0IHg9Ii04IiB5PSItMjMuOCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjI3LjgiIHJ4PSIxIiBmaWxsPSJ1cmwoI2Rvb3JHbG93KSIgb3BhY2l0eT0iMC42OCIvPjxwYXRoIGQ9Ik0tMzAgMiBMMzAgMiBMNzQgMTAuNiBMLTc0IDEwLjYgWiIgZmlsbD0iI2ZmYmI2ZCIgb3BhY2l0eT0iMC4xMiIgZmlsdGVyPSJ1cmwoI2RvZjEwKSIvPjwvZz4KPC9nPjxnIGZpbHRlcj0idXJsKCNkb2YyNCkiPgogIDxlbGxpcHNlIGN4PSIxMjAiIGN5PSI3NjAiIHJ4PSIyMTAiIHJ5PSIzNCIgZmlsbD0iI2ZmYmY3MiIgb3BhY2l0eT0iMC4xMiIvPgogIDxlbGxpcHNlIGN4PSIxNzgyIiBjeT0iNzU2IiByeD0iMjMwIiByeT0iMzYiIGZpbGw9IiNmZmJmNzIiIG9wYWNpdHk9IjAuMTIiLz4KPC9nPjxnIGZpbHRlcj0idXJsKCNkb2Y0KSI+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDQwIDc3Nikgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTE1LjggTDUgLTE1LjggTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTE3LjIgQyAtMTEuOSAtOC40IC0yMy45IC0xLjYgLTI2LjUgMi4zIEwgLTEzLjggNyBMIDAgNy45IEwgMTMuOCA3IEwgMjYuNSAyLjMgQyAyMy45IC0xLjYgMTEuOSAtOC40IDAgLTE3LjIgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC0xNS4yIEMgLTEwLjYgLTkgLTIwLjcgLTMuMSAtMjMuOSAwLjQgTCAtMTQuNiAxLjkgTCAwIDEuNCBMIDE0LjYgMS45IEwgMjMuOSAwLjQgQyAyMC43IC0zLjEgMTAuNiAtOSAwIC0xNS4yIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMyIvPjxwYXRoIGQ9Ik0wIC0zMi44IEMgLTEwLjkgLTI2LjMgLTIxLjggLTIxLjIgLTI0LjMgLTE4LjMgTCAtMTIuNiAtMTQuOCBMIDAgLTkgTCAxMi42IC0xNC44IEwgMjQuMyAtMTguMyBDIDIxLjggLTIxLjIgMTAuOSAtMjYuMyAwIC0zMi44IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtMzAuOSBDIC05LjcgLTI2LjcgLTE4LjkgLTIyLjMgLTIxLjggLTE5LjcgTCAtMTMuMyAtMTguNiBMIDAgLTE1LjIgTCAxMy4zIC0xOC42IEwgMjEuOCAtMTkuNyBDIDE4LjkgLTIyLjMgOS43IC0yNi43IDAgLTMwLjkgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTQ4LjUgQyAtMTAuMyAtMzkuOSAtMjAuNyAtMzMuMiAtMjMgLTI5LjQgTCAtMTEuOSAtMjQuOCBMIDAgLTI1LjggTCAxMS45IC0yNC44IEwgMjMgLTI5LjQgQyAyMC43IC0zMy4yIDEwLjMgLTM5LjkgMCAtNDguNSBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTQ2LjcgQyAtOS4yIC00MC40IC0xNy45IC0zNC43IC0yMC43IC0zMS4zIEwgLTEyLjYgLTI5LjggTCAwIC0zMS43IEwgMTIuNiAtMjkuOCBMIDIwLjcgLTMxLjMgQyAxNy45IC0zNC43IDkuMiAtNDAuNCAwIC00Ni43IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC02NC4xIEMgLTcuOSAtNTcuOSAtMTUuNyAtNTMuMSAtMTcuNSAtNTAuMyBMIC05LjEgLTQ3IEwgMCAtNDIuNyBMIDkuMSAtNDcgTCAxNy41IC01MC4zIEMgMTUuNyAtNTMuMSA3LjkgLTU3LjkgMCAtNjQuMSBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTYyLjQgQyAtNyAtNTguMyAtMTMuNiAtNTQuMiAtMTUuNyAtNTEuNyBMIC05LjYgLTUwLjYgTCAwIC00OC4zIEwgOS42IC01MC42IEwgMTUuNyAtNTEuNyBDIDEzLjYgLTU0LjIgNyAtNTguMyAwIC02Mi40IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC03OS44IEMgLTYuNiAtNzQgLTEzLjIgLTY5LjUgLTE0LjYgLTY3IEwgLTcuNiAtNjMuOSBMIDAgLTU5LjYgTCA3LjYgLTYzLjkgTCAxNC42IC02NyBDIDEzLjIgLTY5LjUgNi42IC03NCAwIC03OS44IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtNzguMiBDIC01LjkgLTc0LjQgLTExLjQgLTcwLjUgLTEzLjIgLTY4LjIgTCAtOC4xIC02Ny4yIEwgMCAtNjQuOCBMIDguMSAtNjcuMiBMIDEzLjIgLTY4LjIgQyAxMS40IC03MC41IDUuOSAtNzQuNCAwIC03OC4yIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC05NS40IEMgLTUgLTg4LjUgLTEwIC04MyAtMTEuMSAtNzkuOSBMIC01LjggLTc2LjIgTCAwIC03Ni41IEwgNS44IC03Ni4yIEwgMTEuMSAtNzkuOSBDIDEwIC04MyA1IC04OC41IDAgLTk1LjQgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC05My45IEMgLTQuNCAtODguOSAtOC42IC04NC4zIC0xMCAtODEuNSBMIC02LjEgLTgwLjMgTCAwIC04MS40IEwgNi4xIC04MC4zIEwgMTAgLTgxLjUgQyA4LjYgLTg0LjMgNC40IC04OC45IDAgLTkzLjkgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTExMS4xIEMgLTIuOCAtMTA1LjMgLTUuNiAtMTAwLjggLTYuMiAtOTguMyBMIC0zLjIgLTk1LjIgTCAwIC05My4zIEwgMy4yIC05NS4yIEwgNi4yIC05OC4zIEMgNS42IC0xMDAuOCAyLjggLTEwNS4zIDAgLTExMS4xIFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtMTA5LjcgQyAtMi41IC0xMDUuNyAtNC45IC0xMDEuOSAtNS42IC05OS42IEwgLTMuNCAtOTguNSBMIDAgLTk4IEwgMy40IC05OC41IEwgNS42IC05OS42IEMgNC45IC0xMDEuOSAyLjUgLTEwNS43IDAgLTEwOS43IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0xMjYuNyBDIC0xLjMgLTEyMi4zIC0yLjcgLTExOC44IC0zIC0xMTYuOCBMIC0xLjUgLTExNC40IEwgMCAtMTEwLjIgTCAxLjUgLTExNC40IEwgMyAtMTE2LjggQyAyLjcgLTExOC44IDEuMyAtMTIyLjMgMCAtMTI2LjcgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC0xMjUuNCBDIC0xLjIgLTEyMi42IC0yLjMgLTExOS42IC0yLjcgLTExNy44IEwgLTEuNiAtMTE3IEwgMCAtMTE0LjUgTCAxLjYgLTExNyBMIDIuNyAtMTE3LjggQyAyLjMgLTExOS42IDEuMiAtMTIyLjYgMCAtMTI1LjQgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTEzMiBMLTEuNiAtMTI0LjEgTDEuNiAtMTI0LjEgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC41Ii8+PC9nPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ4MiA3OTQpIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMS4zIEw1IC0xMS4zIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMi4yIEMgLTkuOCAtNi42IC0xOS41IC0yLjMgLTIxLjcgMC4yIEwgLTExLjMgMy4xIEwgMCA1LjYgTCAxMS4zIDMuMSBMIDIxLjcgMC4yIEMgMTkuNSAtMi4zIDkuOCAtNi42IDAgLTEyLjIgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC0xMC44IEMgLTguNyAtNyAtMTYuOSAtMy4zIC0xOS41IC0xLjEgTCAtMTEuOSAtMC4xIEwgMCAxIEwgMTEuOSAtMC4xIEwgMTkuNSAtMS4xIEMgMTYuOSAtMy4zIDguNyAtNyAwIC0xMC44IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0yMy40IEMgLTYuNiAtMTguOCAtMTMuMiAtMTUuMiAtMTQuNyAtMTMuMSBMIC03LjcgLTEwLjcgTCAwIC02LjQgTCA3LjcgLTEwLjcgTCAxNC43IC0xMy4xIEMgMTMuMiAtMTUuMiA2LjYgLTE4LjggMCAtMjMuNCBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTIyIEMgLTUuOSAtMTkuMSAtMTEuNSAtMTYgLTEzLjIgLTE0LjEgTCAtOC4xIC0xMy4zIEwgMCAtMTAuOCBMIDguMSAtMTMuMyBMIDEzLjIgLTE0LjEgQyAxMS41IC0xNiA1LjkgLTE5LjEgMCAtMjIgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTM0LjUgQyAtNi44IC0yOS4xIC0xMy41IC0yNC44IC0xNSAtMjIuNCBMIC03LjggLTE5LjUgTCAwIC0xOC40IEwgNy44IC0xOS41IEwgMTUgLTIyLjQgQyAxMy41IC0yNC44IDYuOCAtMjkuMSAwIC0zNC41IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtMzMuMiBDIC02IC0yOS40IC0xMS43IC0yNS44IC0xMy41IC0yMy42IEwgLTguMyAtMjIuNyBMIDAgLTIyLjYgTCA4LjMgLTIyLjcgTCAxMy41IC0yMy42IEMgMTEuNyAtMjUuOCA2IC0yOS40IDAgLTMzLjIgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTQ1LjcgQyAtNS40IC00MS4yIC0xMC44IC0zNy43IC0xMiAtMzUuNyBMIC02LjIgLTMzLjQgTCAwIC0zMC40IEwgNi4yIC0zMy40IEwgMTIgLTM1LjcgQyAxMC44IC0zNy43IDUuNCAtNDEuMiAwIC00NS43IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtNDQuNCBDIC00LjggLTQxLjUgLTkuMyAtMzguNSAtMTAuOCAtMzYuNyBMIC02LjYgLTM1LjkgTCAwIC0zNC40IEwgNi42IC0zNS45IEwgMTAuOCAtMzYuNyBDIDkuMyAtMzguNSA0LjggLTQxLjUgMCAtNDQuNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNTYuOCBDIC00LjMgLTUxLjUgLTguNSAtNDcuMyAtOS41IC00NC45IEwgLTQuOSAtNDIuMSBMIDAgLTQyLjQgTCA0LjkgLTQyLjEgTCA5LjUgLTQ0LjkgQyA4LjUgLTQ3LjMgNC4zIC01MS41IDAgLTU2LjggWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC01NS43IEMgLTMuOCAtNTEuOCAtNy40IC00OC4yIC04LjUgLTQ2LjEgTCAtNS4yIC00NS4yIEwgMCAtNDYuMiBMIDUuMiAtNDUuMiBMIDguNSAtNDYuMSBDIDcuNCAtNDguMiAzLjggLTUxLjggMCAtNTUuNyBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNjcuOSBDIC0yLjcgLTY0LjEgLTUuNCAtNjEuMSAtNiAtNTkuNCBMIC0zLjEgLTU3LjMgTCAwIC01NC41IEwgMy4xIC01Ny4zIEwgNiAtNTkuNCBDIDUuNCAtNjEuMSAyLjcgLTY0LjEgMCAtNjcuOSBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTY2LjkgQyAtMi40IC02NC40IC00LjcgLTYxLjggLTUuNCAtNjAuMyBMIC0zLjMgLTU5LjYgTCAwIC01OCBMIDMuMyAtNTkuNiBMIDUuNCAtNjAuMyBDIDQuNyAtNjEuOCAyLjQgLTY0LjQgMCAtNjYuOSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNzkuMSBDIC0xLjggLTc1LjUgLTMuNiAtNzIuNyAtNCAtNzEuMSBMIC0yLjEgLTY5LjIgTCAwIC02Ni41IEwgMi4xIC02OS4yIEwgNCAtNzEuMSBDIDMuNiAtNzIuNyAxLjggLTc1LjUgMCAtNzkuMSBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTc4LjEgQyAtMS42IC03NS43IC0zLjEgLTczLjMgLTMuNiAtNzEuOSBMIC0yLjIgLTcxLjMgTCAwIC02OS44IEwgMi4yIC03MS4zIEwgMy42IC03MS45IEMgMy4xIC03My4zIDEuNiAtNzUuNyAwIC03OC4xIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC05MC4yIEMgLTEgLTg2LjQgLTIgLTgzLjQgLTIuMiAtODEuNyBMIC0xLjIgLTc5LjYgTCAwIC03OC41IEwgMS4yIC03OS42IEwgMi4yIC04MS43IEMgMiAtODMuNCAxIC04Ni40IDAgLTkwLjIgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC04OS4zIEMgLTAuOSAtODYuNyAtMS43IC04NC4xIC0yIC04Mi41IEwgLTEuMiAtODEuOSBMIDAgLTgxLjUgTCAxLjIgLTgxLjkgTCAyIC04Mi41IEMgMS43IC04NC4xIDAuOSAtODYuNyAwIC04OS4zIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC05NCBMLTEuMSAtODguNCBMMS4xIC04OC40IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuNCIvPjwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNTQ2IDc4MCkgcm90YXRlKDApIj48cGF0aCBkPSJNLTUgLTE2LjMgTDUgLTE2LjMgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTE3LjcgQyAtMTIuNiAtOC41IC0yNS4yIC0xLjQgLTI4IDIuNiBMIC0xNC41IDcuNSBMIDAgOC4yIEwgMTQuNSA3LjUgTCAyOCAyLjYgQyAyNS4yIC0xLjQgMTIuNiAtOC41IDAgLTE3LjcgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC0xNS42IEMgLTExLjIgLTkuMiAtMjEuOCAtMy4xIC0yNS4yIDAuNiBMIC0xNS40IDIuMiBMIDAgMS40IEwgMTUuNCAyLjIgTCAyNS4yIDAuNiBDIDIxLjggLTMuMSAxMS4yIC05LjIgMCAtMTUuNiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMCAtMzMuOCBDIC0xMi43IC0yNC43IC0yNS40IC0xNy43IC0yOC4zIC0xMy42IEwgLTE0LjcgLTguOCBMIDAgLTkuMiBMIDE0LjcgLTguOCBMIDI4LjMgLTEzLjYgQyAyNS40IC0xNy43IDEyLjcgLTI0LjcgMCAtMzMuOCBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTMxLjggQyAtMTEuMyAtMjUuMyAtMjIgLTE5LjMgLTI1LjQgLTE1LjcgTCAtMTUuNSAtMTQgTCAwIC0xNS42IEwgMTUuNSAtMTQgTCAyNS40IC0xNS43IEMgMjIgLTE5LjMgMTEuMyAtMjUuMyAwIC0zMS44IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC00OS45IEMgLTkuOSAtNDEgLTE5LjggLTM0LjEgLTIxLjkgLTMwLjIgTCAtMTEuNCAtMjUuNCBMIDAgLTI2LjYgTCAxMS40IC0yNS40IEwgMjEuOSAtMzAuMiBDIDE5LjggLTM0LjEgOS45IC00MSAwIC00OS45IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtNDguMSBDIC04LjggLTQxLjYgLTE3LjEgLTM1LjcgLTE5LjggLTMyLjEgTCAtMTIuMSAtMzAuNSBMIDAgLTMyLjcgTCAxMi4xIC0zMC41IEwgMTkuOCAtMzIuMSBDIDE3LjEgLTM1LjcgOC44IC00MS42IDAgLTQ4LjEgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTY2LjEgQyAtNy41IC01OS4xIC0xNS4xIC01My42IC0xNi43IC01MC41IEwgLTguNyAtNDYuOCBMIDAgLTQ0IEwgOC43IC00Ni44IEwgMTYuNyAtNTAuNSBDIDE1LjEgLTUzLjYgNy41IC01OS4xIDAgLTY2LjEgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC02NC4zIEMgLTYuNyAtNTkuNSAtMTMuMSAtNTQuOSAtMTUuMSAtNTIuMSBMIC05LjIgLTUwLjkgTCAwIC00OS43IEwgOS4yIC01MC45IEwgMTUuMSAtNTIuMSBDIDEzLjEgLTU0LjkgNi43IC01OS41IDAgLTY0LjMgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTgyLjIgQyAtNyAtNzUuNiAtMTMuOSAtNzAuNSAtMTUuNSAtNjcuNSBMIC04IC02NCBMIDAgLTYxLjQgTCA4IC02NCBMIDE1LjUgLTY3LjUgQyAxMy45IC03MC41IDcgLTc1LjYgMCAtODIuMiBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTgwLjUgQyAtNi4yIC03NiAtMTIuMSAtNzEuNiAtMTMuOSAtNjkgTCAtOC41IC02Ny44IEwgMCAtNjYuOCBMIDguNSAtNjcuOCBMIDEzLjkgLTY5IEMgMTIuMSAtNzEuNiA2LjIgLTc2IDAgLTgwLjUgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTk4LjMgQyAtNCAtOTEuMSAtNy45IC04NS40IC04LjggLTgyLjIgTCAtNC42IC03OC4zIEwgMCAtNzguOCBMIDQuNiAtNzguMyBMIDguOCAtODIuMiBDIDcuOSAtODUuNCA0IC05MS4xIDAgLTk4LjMgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC05Ni43IEMgLTMuNSAtOTEuNSAtNi45IC04Ni43IC03LjkgLTgzLjggTCAtNC45IC04Mi41IEwgMCAtODMuOSBMIDQuOSAtODIuNSBMIDcuOSAtODMuOCBDIDYuOSAtODYuNyAzLjUgLTkxLjUgMCAtOTYuNyBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMTE0LjQgQyAtMyAtMTA3LjQgLTUuOSAtMTAxLjkgLTYuNiAtOTguOCBMIC0zLjQgLTk1IEwgMCAtOTYuMiBMIDMuNCAtOTUgTCA2LjYgLTk4LjggQyA1LjkgLTEwMS45IDMgLTEwNy40IDAgLTExNC40IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtMTEzIEMgLTIuNiAtMTA3LjkgLTUuMSAtMTAzLjIgLTUuOSAtMTAwLjMgTCAtMy42IC05OS4xIEwgMCAtMTAwLjkgTCAzLjYgLTk5LjEgTCA1LjkgLTEwMC4zIEMgNS4xIC0xMDMuMiAyLjYgLTEwNy45IDAgLTExMyBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMTMwLjYgQyAtMS40IC0xMjQuMSAtMi43IC0xMTkgLTMgLTExNi4yIEwgLTEuNiAtMTEyLjcgTCAwIC0xMTMuNiBMIDEuNiAtMTEyLjcgTCAzIC0xMTYuMiBDIDIuNyAtMTE5IDEuNCAtMTI0LjEgMCAtMTMwLjYgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC0xMjkuMiBDIC0xLjIgLTEyNC41IC0yLjQgLTEyMC4yIC0yLjcgLTExNy42IEwgLTEuNyAtMTE2LjQgTCAwIC0xMTggTCAxLjcgLTExNi40IEwgMi43IC0xMTcuNiBDIDIuNCAtMTIwLjIgMS4yIC0xMjQuNSAwIC0xMjkuMiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMTM2IEwtMS42IC0xMjcuOCBMMS42IC0xMjcuOCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjUiLz48L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTUxMCA4MDApIHJvdGF0ZSgwKSI+PHBhdGggZD0iTS01IC0xMC44IEw1IC0xMC44IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0xMS43IEMgLTkuNiAtNS44IC0xOS4zIC0xLjIgLTIxLjQgMS40IEwgLTExLjEgNC42IEwgMCA1LjQgTCAxMS4xIDQuNiBMIDIxLjQgMS40IEMgMTkuMyAtMS4yIDkuNiAtNS44IDAgLTExLjcgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC0xMC4zIEMgLTguNiAtNi4yIC0xNi43IC0yLjMgLTE5LjMgMC4xIEwgLTExLjggMS4yIEwgMCAxIEwgMTEuOCAxLjIgTCAxOS4zIDAuMSBDIDE2LjcgLTIuMyA4LjYgLTYuMiAwIC0xMC4zIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0yMi40IEMgLTcuNSAtMTYuOSAtMTUuMSAtMTIuNyAtMTYuNyAtMTAuMyBMIC04LjcgLTcuNCBMIDAgLTYuMSBMIDguNyAtNy40IEwgMTYuNyAtMTAuMyBDIDE1LjEgLTEyLjcgNy41IC0xNi45IDAgLTIyLjQgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC0yMS4xIEMgLTYuNyAtMTcuMyAtMTMgLTEzLjcgLTE1LjEgLTExLjUgTCAtOS4yIC0xMC41IEwgMCAtMTAuMyBMIDkuMiAtMTAuNSBMIDE1LjEgLTExLjUgQyAxMyAtMTMuNyA2LjcgLTE3LjMgMCAtMjEuMSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMzMgQyAtNi42IC0yNy41IC0xMy4xIC0yMy4zIC0xNC42IC0yMC44IEwgLTcuNiAtMTcuOSBMIDAgLTE3LjYgTCA3LjYgLTE3LjkgTCAxNC42IC0yMC44IEMgMTMuMSAtMjMuMyA2LjYgLTI3LjUgMCAtMzMgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC0zMS44IEMgLTUuOCAtMjcuOSAtMTEuNCAtMjQuMiAtMTMuMSAtMjIgTCAtOCAtMjEuMSBMIDAgLTIxLjYgTCA4IC0yMS4xIEwgMTMuMSAtMjIgQyAxMS40IC0yNC4yIDUuOCAtMjcuOSAwIC0zMS44IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC00My43IEMgLTUuNyAtMzkuMSAtMTEuNSAtMzUuNiAtMTIuOCAtMzMuNiBMIC02LjYgLTMxLjEgTCAwIC0yOS4xIEwgNi42IC0zMS4xIEwgMTIuOCAtMzMuNiBDIDExLjUgLTM1LjYgNS43IC0zOS4xIDAgLTQzLjcgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC00Mi41IEMgLTUuMSAtMzkuNCAtOS45IC0zNi40IC0xMS41IC0zNC42IEwgLTcgLTMzLjggTCAwIC0zMi45IEwgNyAtMzMuOCBMIDExLjUgLTM0LjYgQyA5LjkgLTM2LjQgNS4xIC0zOS40IDAgLTQyLjUgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTU0LjQgQyAtNC4zIC01MC41IC04LjYgLTQ3LjQgLTkuNiAtNDUuNyBMIC01IC00My42IEwgMCAtNDAuNiBMIDUgLTQzLjYgTCA5LjYgLTQ1LjcgQyA4LjYgLTQ3LjQgNC4zIC01MC41IDAgLTU0LjQgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC01My4zIEMgLTMuOCAtNTAuNyAtNy41IC00OC4xIC04LjYgLTQ2LjUgTCAtNS4zIC00NS44IEwgMCAtNDQuMiBMIDUuMyAtNDUuOCBMIDguNiAtNDYuNSBDIDcuNSAtNDguMSAzLjggLTUwLjcgMCAtNTMuMyBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNjUuMSBDIC0yLjggLTYxLjEgLTUuNSAtNTguMSAtNi4xIC01Ni40IEwgLTMuMiAtNTQuMyBMIDAgLTUyLjEgTCAzLjIgLTU0LjMgTCA2LjEgLTU2LjQgQyA1LjUgLTU4LjEgMi44IC02MS4xIDAgLTY1LjEgWiIgZmlsbD0iIzA2MGQxOCIvPjxwYXRoIGQ9Ik0wIC02NCBDIC0yLjQgLTYxLjQgLTQuOCAtNTguOCAtNS41IC01Ny4yIEwgLTMuNCAtNTYuNSBMIDAgLTU1LjUgTCAzLjQgLTU2LjUgTCA1LjUgLTU3LjIgQyA0LjggLTU4LjggMi40IC02MS40IDAgLTY0IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC03NS43IEMgLTIuMiAtNzEuMiAtNC40IC02Ny43IC00LjkgLTY1LjcgTCAtMi42IC02My40IEwgMCAtNjMuNiBMIDIuNiAtNjMuNCBMIDQuOSAtNjUuNyBDIDQuNCAtNjcuNyAyLjIgLTcxLjIgMCAtNzUuNyBaIiBmaWxsPSIjMDYwZDE4Ii8+PHBhdGggZD0iTTAgLTc0LjggQyAtMiAtNzEuNSAtMy44IC02OC41IC00LjQgLTY2LjcgTCAtMi43IC02NS45IEwgMCAtNjYuOCBMIDIuNyAtNjUuOSBMIDQuNCAtNjYuNyBDIDMuOCAtNjguNSAyIC03MS41IDAgLTc0LjggWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTg2LjQgQyAtMC45IC04Mi4xIC0xLjkgLTc4LjggLTIuMSAtNzYuOSBMIC0xLjEgLTc0LjYgTCAwIC03NS4xIEwgMS4xIC03NC42IEwgMi4xIC03Ni45IEMgMS45IC03OC44IDAuOSAtODIuMSAwIC04Ni40IFoiIGZpbGw9IiMwNjBkMTgiLz48cGF0aCBkPSJNMCAtODUuNSBDIC0wLjggLTgyLjQgLTEuNiAtNzkuNSAtMS45IC03Ny44IEwgLTEuMSAtNzcuMSBMIDAgLTc4LjEgTCAxLjEgLTc3LjEgTCAxLjkgLTc3LjggQyAxLjYgLTc5LjUgMC44IC04Mi40IDAgLTg1LjUgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTkwIEwtMS4xIC04NC42IEwxLjEgLTg0LjYgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC40Ii8+PC9nPgo8L2c+PGcgZmlsdGVyPSJ1cmwoI2RvZjI0KSI+CiAgPGVsbGlwc2UgY3g9IjMzMCIgY3k9IjkwMCIgcng9IjU2MCIgcnk9IjEyMCIgZmlsbD0iIzhmYjBkNCIgb3BhY2l0eT0iMC4xMyIvPgogIDxlbGxpcHNlIGN4PSIxNTYwIiBjeT0iOTIwIiByeD0iNjAwIiByeT0iMTMwIiBmaWxsPSIjOGZiMGQ0IiBvcGFjaXR5PSIwLjExIi8+CiAgPGVsbGlwc2UgY3g9Ijk2MCIgY3k9Ijg4MCIgcng9Ijc2MCIgcnk9IjE1MCIgZmlsbD0iIzBhMTYyNiIgb3BhY2l0eT0iMC4zNCIvPgogIDxlbGxpcHNlIGN4PSI5NjAiIGN5PSIxMDEwIiByeD0iOTAwIiByeT0iMTUwIiBmaWxsPSIjMGExNDI0IiBvcGFjaXR5PSIwLjQiLz4KICA8ZWxsaXBzZSBjeD0iMzAwIiBjeT0iMTA0MCIgcng9IjYyMCIgcnk9IjE1MCIgZmlsbD0iI2U5ZjNmZiIgb3BhY2l0eT0iMC4xNiIvPgogIDxlbGxpcHNlIGN4PSIxNjYwIiBjeT0iMTA1NCIgcng9IjY0MCIgcnk9IjE1MCIgZmlsbD0iI2U5ZjNmZiIgb3BhY2l0eT0iMC4xMyIvPgo8L2c+PHBhdGggZD0iTS00MCA5MDAgQyAyMjAgODU2LCA0NzAgOTE4LCA3NjAgOTAwIEMgMTA0MCA4ODIsIDEzMDAgOTIyLCAxNjAwIDkwMCBDIDE3NDAgODkwLCAxODYwIDkwNCwgMTk2MCA4OTgiIHN0cm9rZT0iI2U2ZjFmZiIgc3Ryb2tlLXdpZHRoPSIzIiBmaWxsPSJub25lIiBvcGFjaXR5PSIwLjEzIiBmaWx0ZXI9InVybCgjZG9mMTApIi8+PGcgZmlsdGVyPSJ1cmwoI2RvZjQpIiBvcGFjaXR5PSIwLjk3Ij4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNiAxMTA0KSByb3RhdGUoMCkiPjxwYXRoIGQ9Ik0tNSAtNjAgTDUgLTYwIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC02NSBDIC00My43IC0zMi43IC04Ny4zIC03LjUgLTk3IDYuOCBMIC01MC41IDI0LjEgTCAwIDMwIEwgNTAuNSAyNC4xIEwgOTcgNi44IEMgODcuMyAtNy41IDQzLjcgLTMyLjcgMCAtNjUgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC01Ny40IEMgLTM4LjggLTM0LjggLTc1LjcgLTEzLjMgLTg3LjMgLTAuNCBMIC01My40IDUuNCBMIDAgNS4zIEwgNTMuNCA1LjQgTCA4Ny4zIC0wLjQgQyA3NS43IC0xMy4zIDM4LjggLTM0LjggMCAtNTcuNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMCAtMTE2LjkgQyAtNDYuMyAtOTAgLTkyLjUgLTY5IC0xMDIuOCAtNTcgTCAtNTMuNSAtNDIuNyBMIDAgLTI1LjkgTCA1My41IC00Mi43IEwgMTAyLjggLTU3IEMgOTIuNSAtNjkgNDYuMyAtOTAgMCAtMTE2LjkgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0xMDkuNiBDIC00MS4xIC05MS43IC04MC4yIC03My44IC05Mi41IC02MyBMIC01Ni41IC01OC4yIEwgMCAtNDkuNiBMIDU2LjUgLTU4LjIgTCA5Mi41IC02MyBDIDgwLjIgLTczLjggNDEuMSAtOTEuNyAwIC0xMDkuNiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMCAtMTY4LjcgQyAtMzUuNCAtMTM1LjkgLTcwLjkgLTExMC40IC03OC44IC05NS45IEwgLTQxIC03OC40IEwgMCAtODEuOSBMIDQxIC03OC40IEwgNzguOCAtOTUuOSBDIDcwLjkgLTExMC40IDM1LjQgLTEzNS45IDAgLTE2OC43IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMTYxLjggQyAtMzEuNSAtMTM4LjEgLTYxLjQgLTExNi4zIC03MC45IC0xMDMuMSBMIC00My4zIC05Ny4zIEwgMCAtMTA0LjUgTCA0My4zIC05Ny4zIEwgNzAuOSAtMTAzLjEgQyA2MS40IC0xMTYuMyAzMS41IC0xMzguMSAwIC0xNjEuOCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMCAtMjIwLjYgQyAtMzIuMiAtMTkzLjMgLTY0LjUgLTE3Mi4xIC03MS43IC0xNTkuOSBMIC0zNy4zIC0xNDUuNCBMIDAgLTEzNy44IEwgMzcuMyAtMTQ1LjQgTCA3MS43IC0xNTkuOSBDIDY0LjUgLTE3Mi4xIDMyLjIgLTE5My4zIDAgLTIyMC42IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMjE0IEMgLTI4LjcgLTE5NS4xIC01NS45IC0xNzYuOSAtNjQuNSAtMTY2IEwgLTM5LjQgLTE2MS4yIEwgMCAtMTU5LjMgTCAzOS40IC0xNjEuMiBMIDY0LjUgLTE2NiBDIDU1LjkgLTE3Ni45IDI4LjcgLTE5NS4xIDAgLTIxNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMCAtMjcyLjUgQyAtMjguNyAtMjQ4LjUgLTU3LjQgLTIyOS44IC02My44IC0yMTkuMSBMIC0zMy4yIC0yMDYuMyBMIDAgLTE5My43IEwgMzMuMiAtMjA2LjMgTCA2My44IC0yMTkuMSBDIDU3LjQgLTIyOS44IDI4LjcgLTI0OC41IDAgLTI3Mi41IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMjY2LjIgQyAtMjUuNSAtMjUwLjEgLTQ5LjggLTIzNC4xIC01Ny40IC0yMjQuNCBMIC0zNS4xIC0yMjAuMiBMIDAgLTIxNC4yIEwgMzUuMSAtMjIwLjIgTCA1Ny40IC0yMjQuNCBDIDQ5LjggLTIzNC4xIDI1LjUgLTI1MC4xIDAgLTI2Ni4yIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMyIvPjxwYXRoIGQ9Ik0wIC0zMjQuNCBDIC0yMy42IC0zMDMgLTQ3LjIgLTI4Ni40IC01Mi41IC0yNzYuOSBMIC0yNy4zIC0yNjUuNSBMIDAgLTI0OS43IEwgMjcuMyAtMjY1LjUgTCA1Mi41IC0yNzYuOSBDIDQ3LjIgLTI4Ni40IDIzLjYgLTMwMyAwIC0zMjQuNCBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTMxOC40IEMgLTIxIC0zMDQuNCAtNDAuOSAtMjkwLjIgLTQ3LjIgLTI4MS42IEwgLTI4LjkgLTI3Ny44IEwgMCAtMjY5LjEgTCAyOC45IC0yNzcuOCBMIDQ3LjIgLTI4MS42IEMgNDAuOSAtMjkwLjIgMjEgLTMwNC40IDAgLTMxOC40IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0zNzYuMiBDIC0xNCAtMzU1LjggLTI4IC0zMzkuOSAtMzEuMSAtMzMwLjggTCAtMTYuMiAtMzE5LjkgTCAwIC0zMDUuNiBMIDE2LjIgLTMxOS45IEwgMzEuMSAtMzMwLjggQyAyOCAtMzM5LjkgMTQgLTM1NS44IDAgLTM3Ni4yIFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMzcwLjYgQyAtMTIuNCAtMzU3LjIgLTI0LjIgLTM0My41IC0yOCAtMzM1LjQgTCAtMTcuMSAtMzMxLjcgTCAwIC0zMjQgTCAxNy4xIC0zMzEuNyBMIDI4IC0zMzUuNCBDIDI0LjIgLTM0My41IDEyLjQgLTM1Ny4yIDAgLTM3MC42IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC00MjguMSBDIC0xMS4xIC00MDcuMSAtMjIuMyAtMzkwLjggLTI0LjggLTM4MS40IEwgLTEyLjkgLTM3MC4yIEwgMCAtMzYxLjYgTCAxMi45IC0zNzAuMiBMIDI0LjggLTM4MS40IEMgMjIuMyAtMzkwLjggMTEuMSAtNDA3LjEgMCAtNDI4LjEgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC00MjIuOCBDIC05LjkgLTQwOC41IC0xOS4zIC0zOTQuNSAtMjIuMyAtMzg2LjEgTCAtMTMuNiAtMzgyLjMgTCAwIC0zNzguOSBMIDEzLjYgLTM4Mi4zIEwgMjIuMyAtMzg2LjEgQyAxOS4zIC0zOTQuNSA5LjkgLTQwOC41IDAgLTQyMi44IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC00ODAgQyAtNSAtNDYwLjUgLTkuOSAtNDQ1LjQgLTExIC00MzYuNyBMIC01LjcgLTQyNi4zIEwgMCAtNDE3LjUgTCA1LjcgLTQyNi4zIEwgMTEgLTQzNi43IEMgOS45IC00NDUuNCA1IC00NjAuNSAwIC00ODAgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC00NzUgQyAtNC40IC00NjEuOCAtOC42IC00NDguOCAtOS45IC00NDEgTCAtNi4xIC00MzcuNiBMIDAgLTQzMy43IEwgNi4xIC00MzcuNiBMIDkuOSAtNDQxIEMgOC42IC00NDguOCA0LjQgLTQ2MS44IDAgLTQ3NSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNTAwIEwtNS45IC00NzAgTDUuOSAtNDcwIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuNSIvPjwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNTIgMTEyMikgcm90YXRlKC0yKSI+PHBhdGggZD0iTS01IC00NC42IEw1IC00NC42IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC00OC40IEMgLTM1LjQgLTIzLjUgLTcwLjggLTQuMiAtNzguNyA2LjkgTCAtNDAuOSAyMC4xIEwgMCAyMi4zIEwgNDAuOSAyMC4xIEwgNzguNyA2LjkgQyA3MC44IC00LjIgMzUuNCAtMjMuNSAwIC00OC40IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtNDIuNyBDIC0zMS41IC0yNS4yIC02MS40IC04LjYgLTcwLjggMS4zIEwgLTQzLjMgNS44IEwgMCAzLjkgTCA0My4zIDUuOCBMIDcwLjggMS4zIEMgNjEuNCAtOC42IDMxLjUgLTI1LjIgMCAtNDIuNyBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMCAtOTIuNSBDIC0yOC4xIC03My4yIC01Ni4yIC01OC4yIC02Mi41IC00OS42IEwgLTMyLjUgLTM5LjQgTCAwIC0yNS4yIEwgMzIuNSAtMzkuNCBMIDYyLjUgLTQ5LjYgQyA1Ni4yIC01OC4yIDI4LjEgLTczLjIgMCAtOTIuNSBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTg3LjEgQyAtMjUgLTc0LjUgLTQ4LjcgLTYxLjYgLTU2LjIgLTUzLjkgTCAtMzQuNCAtNTAuNSBMIDAgLTQyLjcgTCAzNC40IC01MC41IEwgNTYuMiAtNTMuOSBDIDQ4LjcgLTYxLjYgMjUgLTc0LjUgMCAtODcuMSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMTM2LjYgQyAtMjguOCAtMTE4LjMgLTU3LjYgLTEwNC4xIC02NCAtOTUuOSBMIC0zMy4zIC04Ni4yIEwgMCAtNzIuOCBMIDMzLjMgLTg2LjIgTCA2NCAtOTUuOSBDIDU3LjYgLTEwNC4xIDI4LjggLTExOC4zIDAgLTEzNi42IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMTMxLjUgQyAtMjUuNiAtMTE5LjUgLTQ5LjkgLTEwNy4zIC01Ny42IC0xMDAgTCAtMzUuMiAtOTYuNyBMIDAgLTg5LjQgTCAzNS4yIC05Ni43IEwgNTcuNiAtMTAwIEMgNDkuOSAtMTA3LjMgMjUuNiAtMTE5LjUgMCAtMTMxLjUgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTE4MC43IEMgLTIwLjMgLTE2MC44IC00MC43IC0xNDUuMyAtNDUuMiAtMTM2LjUgTCAtMjMuNSAtMTI1LjggTCAwIC0xMjAuNCBMIDIzLjUgLTEyNS44IEwgNDUuMiAtMTM2LjUgQyA0MC43IC0xNDUuMyAyMC4zIC0xNjAuOCAwIC0xODAuNyBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTE3NS45IEMgLTE4LjEgLTE2Mi4xIC0zNS4zIC0xNDguOCAtNDAuNyAtMTQwLjkgTCAtMjQuOSAtMTM3LjMgTCAwIC0xMzYuMSBMIDI0LjkgLTEzNy4zIEwgNDAuNyAtMTQwLjkgQyAzNS4zIC0xNDguOCAxOC4xIC0xNjIuMSAwIC0xNzUuOSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMjI0LjggQyAtMTkuNSAtMjA3LjggLTM5LjEgLTE5NC41IC00My40IC0xODYuOSBMIC0yMi42IC0xNzcuOSBMIDAgLTE2Ny45IEwgMjIuNiAtMTc3LjkgTCA0My40IC0xODYuOSBDIDM5LjEgLTE5NC41IDE5LjUgLTIwNy44IDAgLTIyNC44IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMjIwLjIgQyAtMTcuNCAtMjA4LjkgLTMzLjkgLTE5Ny41IC0zOS4xIC0xOTAuNyBMIC0yMy45IC0xODcuNyBMIDAgLTE4Mi43IEwgMjMuOSAtMTg3LjcgTCAzOS4xIC0xOTAuNyBDIDMzLjkgLTE5Ny41IDE3LjQgLTIwOC45IDAgLTIyMC4yIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0yNjguOSBDIC0xMi4yIC0yNTEuMSAtMjQuNCAtMjM3LjIgLTI3LjEgLTIyOS4yIEwgLTE0LjEgLTIxOS43IEwgMCAtMjE1LjUgTCAxNC4xIC0yMTkuNyBMIDI3LjEgLTIyOS4yIEMgMjQuNCAtMjM3LjIgMTIuMiAtMjUxLjEgMCAtMjY4LjkgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0yNjQuNiBDIC0xMC44IC0yNTIuMiAtMjEuMSAtMjQwLjMgLTI0LjQgLTIzMy4yIEwgLTE0LjkgLTIzMCBMIDAgLTIyOS40IEwgMTQuOSAtMjMwIEwgMjQuNCAtMjMzLjIgQyAyMS4xIC0yNDAuMyAxMC44IC0yNTIuMiAwIC0yNjQuNiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMzEzIEMgLTcuMyAtMjk4LjQgLTE0LjUgLTI4Ny4xIC0xNi4yIC0yODAuNiBMIC04LjQgLTI3Mi44IEwgMCAtMjYzLjEgTCA4LjQgLTI3Mi44IEwgMTYuMiAtMjgwLjYgQyAxNC41IC0yODcuMSA3LjMgLTI5OC40IDAgLTMxMyBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTMwOSBDIC02LjUgLTI5OS40IC0xMi42IC0yODkuNyAtMTQuNSAtMjgzLjggTCAtOC45IC0yODEuMiBMIDAgLTI3NiBMIDguOSAtMjgxLjIgTCAxNC41IC0yODMuOCBDIDEyLjYgLTI4OS43IDYuNSAtMjk5LjQgMCAtMzA5IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0zNTcuMSBDIC0zLjMgLTM0MC41IC02LjYgLTMyNy42IC03LjMgLTMyMC4yIEwgLTMuOCAtMzExLjMgTCAwIC0zMTAuNiBMIDMuOCAtMzExLjMgTCA3LjMgLTMyMC4yIEMgNi42IC0zMjcuNiAzLjMgLTM0MC41IDAgLTM1Ny4xIFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMzUzLjQgQyAtMi45IC0zNDEuNiAtNS43IC0zMzAuNSAtNi42IC0zMjMuOSBMIC00IC0zMjAuOSBMIDAgLTMyMi43IEwgNCAtMzIwLjkgTCA2LjYgLTMyMy45IEMgNS43IC0zMzAuNSAyLjkgLTM0MS42IDAgLTM1My40IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0zNzIgTC00LjQgLTM0OS43IEw0LjQgLTM0OS43IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuNSIvPjwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNTIgMTE0MCkgcm90YXRlKDIpIj48cGF0aCBkPSJNLTUgLTI2LjkgTDUgLTI2LjkgTDMgNiBMLTMgNiBaIiBmaWxsPSIjMDgxMTFkIi8+PHBhdGggZD0iTTAgLTI5LjEgQyAtMTguMyAtMTMuOCAtMzYuNiAtMS45IC00MC43IDUgTCAtMjEuMiAxMy4xIEwgMCAxMy40IEwgMjEuMiAxMy4xIEwgNDAuNyA1IEMgMzYuNiAtMS45IDE4LjMgLTEzLjggMCAtMjkuMSBaIiBmaWxsPSIjMDUwYzE3Ii8+PHBhdGggZD0iTTAgLTI1LjcgQyAtMTYuMyAtMTQuOCAtMzEuNyAtNC42IC0zNi42IDEuNiBMIC0yMi40IDQuMyBMIDAgMi40IEwgMjIuNCA0LjMgTCAzNi42IDEuNiBDIDMxLjcgLTQuNiAxNi4zIC0xNC44IDAgLTI1LjcgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTYwLjEgQyAtMTYuNyAtNDcuNCAtMzMuNCAtMzcuNSAtMzcuMSAtMzEuOCBMIC0xOS4zIC0yNS4xIEwgMCAtMjAgTCAxOS4zIC0yNS4xIEwgMzcuMSAtMzEuOCBDIDMzLjQgLTM3LjUgMTYuNyAtNDcuNCAwIC02MC4xIFoiIGZpbGw9IiMwNTBjMTciLz48cGF0aCBkPSJNMCAtNTYuOSBDIC0xNC44IC00OC4yIC0yOC45IC0zOS44IC0zMy40IC0zNC43IEwgLTIwLjQgLTMyLjQgTCAwIC0zMC40IEwgMjAuNCAtMzIuNCBMIDMzLjQgLTM0LjcgQyAyOC45IC0zOS44IDE0LjggLTQ4LjIgMCAtNTYuOSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtOTEuMSBDIC0xMy42IC03Ni40IC0yNy4zIC02NSAtMzAuMyAtNTguNSBMIC0xNS44IC01MC43IEwgMCAtNTMuNCBMIDE1LjggLTUwLjcgTCAzMC4zIC01OC41IEMgMjcuMyAtNjUgMTMuNiAtNzYuNCAwIC05MS4xIFoiIGZpbGw9IiMwNTBjMTciLz48cGF0aCBkPSJNMCAtODguMSBDIC0xMi4xIC03Ny40IC0yMy43IC02Ny43IC0yNy4zIC02MS44IEwgLTE2LjcgLTU5LjIgTCAwIC02My4yIEwgMTYuNyAtNTkuMiBMIDI3LjMgLTYxLjggQyAyMy43IC02Ny43IDEyLjEgLTc3LjQgMCAtODguMSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMTIyLjEgQyAtMTIuMiAtMTA4LjcgLTI0LjUgLTk4LjMgLTI3LjIgLTkyLjQgTCAtMTQuMSAtODUuMyBMIDAgLTg2LjggTCAxNC4xIC04NS4zIEwgMjcuMiAtOTIuNCBDIDI0LjUgLTk4LjMgMTIuMiAtMTA4LjcgMCAtMTIyLjEgWiIgZmlsbD0iIzA1MGMxNyIvPjxwYXRoIGQ9Ik0wIC0xMTkuMyBDIC0xMC45IC0xMDkuNiAtMjEuMiAtMTAwLjcgLTI0LjUgLTk1LjQgTCAtMTUgLTkzIEwgMCAtOTYgTCAxNSAtOTMgTCAyNC41IC05NS40IEMgMjEuMiAtMTAwLjcgMTAuOSAtMTA5LjYgMCAtMTE5LjMgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTE1My4xIEMgLTggLTE0Mi4zIC0xNiAtMTMzLjkgLTE3LjggLTEyOS4xIEwgLTkuMiAtMTIzLjMgTCAwIC0xMjAuMiBMIDkuMiAtMTIzLjMgTCAxNy44IC0xMjkuMSBDIDE2IC0xMzMuOSA4IC0xNDIuMyAwIC0xNTMuMSBaIiBmaWxsPSIjMDUwYzE3Ii8+PHBhdGggZD0iTTAgLTE1MC40IEMgLTcuMSAtMTQzIC0xMy45IC0xMzUuOCAtMTYgLTEzMS41IEwgLTkuOCAtMTI5LjUgTCAwIC0xMjguOCBMIDkuOCAtMTI5LjUgTCAxNiAtMTMxLjUgQyAxMy45IC0xMzUuOCA3LjEgLTE0MyAwIC0xNTAuNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMTg0LjEgQyAtNS40IC0xNzQuNCAtMTAuOCAtMTY2LjkgLTEyIC0xNjIuNiBMIC02LjIgLTE1Ny40IEwgMCAtMTUzLjYgTCA2LjIgLTE1Ny40IEwgMTIgLTE2Mi42IEMgMTAuOCAtMTY2LjkgNS40IC0xNzQuNCAwIC0xODQuMSBaIiBmaWxsPSIjMDUwYzE3Ii8+PHBhdGggZD0iTTAgLTE4MS42IEMgLTQuOCAtMTc1IC05LjMgLTE2OC42IC0xMC44IC0xNjQuNyBMIC02LjYgLTE2MyBMIDAgLTE2MS41IEwgNi42IC0xNjMgTCAxMC44IC0xNjQuNyBDIDkuMyAtMTY4LjYgNC44IC0xNzUgMCAtMTgxLjYgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTIxNSBDIC0yIC0yMDQuNiAtNCAtMTk2LjUgLTQuNSAtMTkxLjkgTCAtMi4zIC0xODYuMyBMIDAgLTE4NyBMIDIuMyAtMTg2LjMgTCA0LjUgLTE5MS45IEMgNCAtMTk2LjUgMiAtMjA0LjYgMCAtMjE1IFoiIGZpbGw9IiMwNTBjMTciLz48cGF0aCBkPSJNMCAtMjEyLjggQyAtMS44IC0yMDUuMyAtMy41IC0xOTguNCAtNCAtMTk0LjIgTCAtMi41IC0xOTIuNCBMIDAgLTE5NC4zIEwgMi41IC0xOTIuNCBMIDQgLTE5NC4yIEMgMy41IC0xOTguNCAxLjggLTIwNS4zIDAgLTIxMi44IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0yMjQgTC0yLjYgLTIxMC42IEwyLjYgLTIxMC42IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuNCIvPjwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxODAyIDExMDApIHJvdGF0ZSgxKSI+PHBhdGggZD0iTS01IC01OC4xIEw1IC01OC4xIEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC02Mi45IEMgLTQ3LjUgLTM3IC05NS4xIC0xNi44IC0xMDUuNyAtNS4yIEwgLTU0LjkgOC42IEwgMCAyOSBMIDU0LjkgOC42IEwgMTA1LjcgLTUuMiBDIDk1LjEgLTE2LjggNDcuNSAtMzcgMCAtNjIuOSBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTU1LjYgQyAtNDIuMyAtMzguNyAtODIuNCAtMjEuNCAtOTUuMSAtMTEgTCAtNTguMSAtNi40IEwgMCA1LjEgTCA1OC4xIC02LjQgTCA5NS4xIC0xMSBDIDgyLjQgLTIxLjQgNDIuMyAtMzguNyAwIC01NS42IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMyIvPjxwYXRoIGQ9Ik0wIC0xMTMuMSBDIC00MC44IC04NC4xIC04MS41IC02MS41IC05MC42IC00OC42IEwgLTQ3LjEgLTMzLjEgTCAwIC0yNS4xIEwgNDcuMSAtMzMuMSBMIDkwLjYgLTQ4LjYgQyA4MS41IC02MS41IDQwLjggLTg0LjEgMCAtMTEzLjEgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0xMDYuMSBDIC0zNi4yIC04NiAtNzAuNyAtNjYuNyAtODEuNSAtNTUgTCAtNDkuOCAtNDkuOSBMIDAgLTQ4IEwgNDkuOCAtNDkuOSBMIDgxLjUgLTU1IEMgNzAuNyAtNjYuNyAzNi4yIC04NiAwIC0xMDYuMSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMCAtMTYzLjMgQyAtMzUuMiAtMTM1LjMgLTcwLjQgLTExMy40IC03OC4yIC0xMDAuOSBMIC00MC43IC04NS45IEwgMCAtNzkuMyBMIDQwLjcgLTg1LjkgTCA3OC4yIC0xMDAuOSBDIDcwLjQgLTExMy40IDM1LjIgLTEzNS4zIDAgLTE2My4zIFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMTU2LjYgQyAtMzEuMyAtMTM3LjEgLTYxIC0xMTguNCAtNzAuNCAtMTA3LjIgTCAtNDMgLTEwMi4yIEwgMCAtMTAxLjEgTCA0MyAtMTAyLjIgTCA3MC40IC0xMDcuMiBDIDYxIC0xMTguNCAzMS4zIC0xMzcuMSAwIC0xNTYuNiBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMCAtMjEzLjYgQyAtMzEuMyAtMTgyLjIgLTYyLjYgLTE1Ny45IC02OS41IC0xNDQgTCAtMzYuMiAtMTI3LjMgTCAwIC0xMzMuNCBMIDM2LjIgLTEyNy4zIEwgNjkuNSAtMTQ0IEMgNjIuNiAtMTU3LjkgMzEuMyAtMTgyLjIgMCAtMjEzLjYgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0yMDcuMiBDIC0yNy44IC0xODQuMyAtNTQuMiAtMTYzLjQgLTYyLjYgLTE1MC45IEwgLTM4LjIgLTE0NS40IEwgMCAtMTU0LjIgTCAzOC4yIC0xNDUuNCBMIDYyLjYgLTE1MC45IEMgNTQuMiAtMTYzLjQgMjcuOCAtMTg0LjMgMCAtMjA3LjIgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTAgLTI2My44IEMgLTIxLjkgLTIzOC42IC00My44IC0yMTkuMSAtNDguNyAtMjA3LjkgTCAtMjUuMyAtMTk0LjUgTCAwIC0xODcuNSBMIDI1LjMgLTE5NC41IEwgNDguNyAtMjA3LjkgQyA0My44IC0yMTkuMSAyMS45IC0yMzguNiAwIC0yNjMuOCBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTI1Ny43IEMgLTE5LjUgLTI0MC4zIC0zOCAtMjIzLjYgLTQzLjggLTIxMy41IEwgLTI2LjggLTIwOSBMIDAgLTIwNy40IEwgMjYuOCAtMjA5IEwgNDMuOCAtMjEzLjUgQyAzOCAtMjIzLjYgMTkuNSAtMjQwLjMgMCAtMjU3LjcgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTAgLTMxNCBDIC0xOC43IC0yODcuOSAtMzcuNSAtMjY3LjUgLTQxLjYgLTI1NS45IEwgLTIxLjYgLTI0MiBMIDAgLTI0MS43IEwgMjEuNiAtMjQyIEwgNDEuNiAtMjU1LjkgQyAzNy41IC0yNjcuNSAxOC43IC0yODcuOSAwIC0zMTQgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0zMDguMiBDIC0xNi43IC0yODkuNiAtMzIuNSAtMjcyLjIgLTM3LjUgLTI2MS43IEwgLTIyLjkgLTI1Ny4xIEwgMCAtMjYwLjUgTCAyMi45IC0yNTcuMSBMIDM3LjUgLTI2MS43IEMgMzIuNSAtMjcyLjIgMTYuNyAtMjg5LjYgMCAtMzA4LjIgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTM2NC4yIEMgLTE1LjcgLTMzNy43IC0zMS40IC0zMTcuMSAtMzQuOSAtMzA1LjQgTCAtMTguMiAtMjkxLjMgTCAwIC0yOTUuOCBMIDE4LjIgLTI5MS4zIEwgMzQuOSAtMzA1LjQgQyAzMS40IC0zMTcuMSAxNS43IC0zMzcuNyAwIC0zNjQuMiBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTM1OC43IEMgLTE0IC0zMzkuNSAtMjcuMiAtMzIxLjkgLTMxLjQgLTMxMS4zIEwgLTE5LjIgLTMwNi42IEwgMCAtMzEzLjYgTCAxOS4yIC0zMDYuNiBMIDMxLjQgLTMxMS4zIEMgMjcuMiAtMzIxLjkgMTQgLTMzOS41IDAgLTM1OC43IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC00MTQuNCBDIC0xMC41IC0zOTUuOCAtMjEgLTM4MS4zIC0yMy40IC0zNzMgTCAtMTIuMiAtMzYzLjEgTCAwIC0zNTAgTCAxMi4yIC0zNjMuMSBMIDIzLjQgLTM3MyBDIDIxIC0zODEuMyAxMC41IC0zOTUuOCAwIC00MTQuNCBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTQwOS4zIEMgLTkuNCAtMzk3IC0xOC4yIC0zODQuNiAtMjEgLTM3Ny4yIEwgLTEyLjkgLTM3My45IEwgMCAtMzY2LjcgTCAxMi45IC0zNzMuOSBMIDIxIC0zNzcuMiBDIDE4LjIgLTM4NC42IDkuNCAtMzk3IDAgLTQwOS4zIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC00NjQuNiBDIC00LjkgLTQ0Mi4xIC05LjkgLTQyNC42IC0xMSAtNDE0LjYgTCAtNS43IC00MDIuNSBMIDAgLTQwNC4xIEwgNS43IC00MDIuNSBMIDExIC00MTQuNiBDIDkuOSAtNDI0LjYgNC45IC00NDIuMSAwIC00NjQuNiBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTQ1OS44IEMgLTQuNCAtNDQzLjYgLTguNSAtNDI4LjYgLTkuOSAtNDE5LjYgTCAtNiAtNDE1LjYgTCAwIC00MTkuOSBMIDYgLTQxNS42IEwgOS45IC00MTkuNiBDIDguNSAtNDI4LjYgNC40IC00NDMuNiAwIC00NTkuOCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNDg0IEwtNS43IC00NTUgTDUuNyAtNDU1IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuNSIvPjwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxODc4IDExMjQpIHJvdGF0ZSgtMikiPjxwYXRoIGQ9Ik0tNSAtNDIuMiBMNSAtNDIuMiBMMyA2IEwtMyA2IFoiIGZpbGw9IiMwODExMWQiLz48cGF0aCBkPSJNMCAtNDUuOCBDIC0zNi40IC0yMi40IC03Mi43IC00LjIgLTgwLjggNi4yIEwgLTQyIDE4LjcgTCAwIDIxLjEgTCA0MiAxOC43IEwgODAuOCA2LjIgQyA3Mi43IC00LjIgMzYuNCAtMjIuNCAwIC00NS44IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtNDAuNCBDIC0zMi4zIC0yMy45IC02MyAtOC40IC03Mi43IDEgTCAtNDQuNCA1LjIgTCAwIDMuNyBMIDQ0LjQgNS4yIEwgNzIuNyAxIEMgNjMgLTguNCAzMi4zIC0yMy45IDAgLTQwLjQgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTAgLTg3LjUgQyAtMzAuMSAtNjQuOSAtNjAuMyAtNDcuNCAtNjcgLTM3LjQgTCAtMzQuOCAtMjUuMyBMIDAgLTIzLjkgTCAzNC44IC0yNS4zIEwgNjcgLTM3LjQgQyA2MC4zIC00Ny40IDMwLjEgLTY0LjkgMCAtODcuNSBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTgyLjQgQyAtMjYuOCAtNjYuNCAtNTIuMiAtNTEuNCAtNjAuMyAtNDIuNCBMIC0zNi44IC0zOC40IEwgMCAtNDAuNCBMIDM2LjggLTM4LjQgTCA2MC4zIC00Mi40IEMgNTIuMiAtNTEuNCAyNi44IC02Ni40IDAgLTgyLjQgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTEyOS4yIEMgLTI3IC0xMDYuMiAtNTMuOSAtODguMyAtNTkuOSAtNzggTCAtMzEuMiAtNjUuNyBMIDAgLTY4LjkgTCAzMS4yIC02NS43IEwgNTkuOSAtNzggQyA1My45IC04OC4zIDI3IC0xMDYuMiAwIC0xMjkuMiBaIiBmaWxsPSIjMDQwYTEzIi8+PHBhdGggZD0iTTAgLTEyNC40IEMgLTI0IC0xMDcuNyAtNDYuOCAtOTIuNCAtNTMuOSAtODMuMSBMIC0zMyAtNzkuMSBMIDAgLTg0LjYgTCAzMyAtNzkuMSBMIDUzLjkgLTgzLjEgQyA0Ni44IC05Mi40IDI0IC0xMDcuNyAwIC0xMjQuNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMTcxIEMgLTIwIC0xNTEuOSAtNDAgLTEzNy4xIC00NC40IC0xMjguNiBMIC0yMy4xIC0xMTguNSBMIDAgLTExMy45IEwgMjMuMSAtMTE4LjUgTCA0NC40IC0xMjguNiBDIDQwIC0xMzcuMSAyMCAtMTUxLjkgMCAtMTcxIFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMTY2LjQgQyAtMTcuOCAtMTUzLjIgLTM0LjcgLTE0MC41IC00MCAtMTMyLjkgTCAtMjQuNCAtMTI5LjUgTCAwIC0xMjguNyBMIDI0LjQgLTEyOS41IEwgNDAgLTEzMi45IEMgMzQuNyAtMTQwLjUgMTcuOCAtMTUzLjIgMCAtMTY2LjQgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTIxMi43IEMgLTE3LjMgLTE5Ni4xIC0zNC41IC0xODMuMSAtMzguNCAtMTc1LjggTCAtMjAgLTE2Ni45IEwgMCAtMTU4LjkgTCAyMCAtMTY2LjkgTCAzOC40IC0xNzUuOCBDIDM0LjUgLTE4My4xIDE3LjMgLTE5Ni4xIDAgLTIxMi43IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMjA4LjQgQyAtMTUuMyAtMTk3LjIgLTI5LjkgLTE4Ni4xIC0zNC41IC0xNzkuNSBMIC0yMS4xIC0xNzYuNSBMIDAgLTE3Mi45IEwgMjEuMSAtMTc2LjUgTCAzNC41IC0xNzkuNSBDIDI5LjkgLTE4Ni4xIDE1LjMgLTE5Ny4yIDAgLTIwOC40IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0yNTQuNCBDIC0xMy42IC0yNDAuMSAtMjcuMiAtMjI5IC0zMC4zIC0yMjIuNiBMIC0xNS43IC0yMTUgTCAwIC0yMDMuOSBMIDE1LjcgLTIxNSBMIDMwLjMgLTIyMi42IEMgMjcuMiAtMjI5IDEzLjYgLTI0MC4xIDAgLTI1NC40IFoiIGZpbGw9IiMwNDBhMTMiLz48cGF0aCBkPSJNMCAtMjUwLjQgQyAtMTIuMSAtMjQxLjEgLTIzLjYgLTIzMS41IC0yNy4yIC0yMjUuOCBMIC0xNi42IC0yMjMuMiBMIDAgLTIxNyBMIDE2LjYgLTIyMy4yIEwgMjcuMiAtMjI1LjggQyAyMy42IC0yMzEuNSAxMi4xIC0yNDEuMSAwIC0yNTAuNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMjk2LjIgQyAtOC4xIC0yNzguNSAtMTYuMiAtMjY0LjcgLTE4LjEgLTI1Ni45IEwgLTkuNCAtMjQ3LjQgTCAwIC0yNDguOSBMIDkuNCAtMjQ3LjQgTCAxOC4xIC0yNTYuOSBDIDE2LjIgLTI2NC43IDguMSAtMjc4LjUgMCAtMjk2LjIgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0yOTIuNCBDIC03LjIgLTI3OS43IC0xNC4xIC0yNjcuOSAtMTYuMiAtMjYwLjggTCAtOS45IC0yNTcuNyBMIDAgLTI2MS4yIEwgOS45IC0yNTcuNyBMIDE2LjIgLTI2MC44IEMgMTQuMSAtMjY3LjkgNy4yIC0yNzkuNyAwIC0yOTIuNCBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMzM3LjkgQyAtMy4zIC0zMjUgLTYuNSAtMzE1IC03LjIgLTMwOS4zIEwgLTMuOCAtMzAyLjQgTCAwIC0yOTMuOSBMIDMuOCAtMzAyLjQgTCA3LjIgLTMwOS4zIEMgNi41IC0zMTUgMy4zIC0zMjUgMCAtMzM3LjkgWiIgZmlsbD0iIzA0MGExMyIvPjxwYXRoIGQ9Ik0wIC0zMzQuNCBDIC0yLjkgLTMyNS45IC01LjYgLTMxNy4zIC02LjUgLTMxMi4yIEwgLTQgLTMwOS45IEwgMCAtMzA1LjQgTCA0IC0zMDkuOSBMIDYuNSAtMzEyLjIgQyA1LjYgLTMxNy4zIDIuOSAtMzI1LjkgMCAtMzM0LjQgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTM1MiBMLTQuMSAtMzMwLjkgTDQuMSAtMzMwLjkgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC41Ii8+PC9nPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE3MTIgMTE0Mikgcm90YXRlKC0zKSI+PHBhdGggZD0iTS01IC0yMy41IEw1IC0yMy41IEwzIDYgTC0zIDYgWiIgZmlsbD0iIzA4MTExZCIvPjxwYXRoIGQ9Ik0wIC0yNS41IEMgLTE4IC0xMy41IC0zNiAtNC4yIC00MCAxLjEgTCAtMjAuOCA3LjUgTCAwIDExLjggTCAyMC44IDcuNSBMIDQwIDEuMSBDIDM2IC00LjIgMTggLTEzLjUgMCAtMjUuNSBaIiBmaWxsPSIjMDUwYzE3Ii8+PHBhdGggZD0iTTAgLTIyLjUgQyAtMTYgLTE0LjMgLTMxLjIgLTYuMyAtMzYgLTEuNSBMIC0yMiAwLjYgTCAwIDIuMSBMIDIyIDAuNiBMIDM2IC0xLjUgQyAzMS4yIC02LjMgMTYgLTE0LjMgMCAtMjIuNSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtNTIuNiBDIC0xNS44IC0zOS42IC0zMS41IC0yOS40IC0zNSAtMjMuNiBMIC0xOC4yIC0xNi43IEwgMCAtMTcuNSBMIDE4LjIgLTE2LjcgTCAzNSAtMjMuNiBDIDMxLjUgLTI5LjQgMTUuOCAtMzkuNiAwIC01Mi42IFoiIGZpbGw9IiMwNTBjMTciLz48cGF0aCBkPSJNMCAtNDkuOCBDIC0xNCAtNDAuNCAtMjcuMyAtMzEuOCAtMzEuNSAtMjYuNSBMIC0xOS4zIC0yNC4yIEwgMCAtMjYuNiBMIDE5LjMgLTI0LjIgTCAzMS41IC0yNi41IEMgMjcuMyAtMzEuOCAxNCAtNDAuNCAwIC00OS44IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC03OS43IEMgLTEyLjkgLTY3LjYgLTI1LjkgLTU4LjMgLTI4LjcgLTUyLjkgTCAtMTQuOSAtNDYuNSBMIDAgLTQ2LjcgTCAxNC45IC00Ni41IEwgMjguNyAtNTIuOSBDIDI1LjkgLTU4LjMgMTIuOSAtNjcuNiAwIC03OS43IFoiIGZpbGw9IiMwNTBjMTciLz48cGF0aCBkPSJNMCAtNzcuMSBDIC0xMS41IC02OC41IC0yMi40IC02MC40IC0yNS45IC01NS42IEwgLTE1LjggLTUzLjQgTCAwIC01NS4zIEwgMTUuOCAtNTMuNCBMIDI1LjkgLTU1LjYgQyAyMi40IC02MC40IDExLjUgLTY4LjUgMCAtNzcuMSBaIiBmaWxsPSIjYmVkNGVmIiBvcGFjaXR5PSIwLjIiLz48cGF0aCBkPSJNMCAtMTA2LjggQyAtMTEuNiAtOTcuNCAtMjMuMiAtOTAuMSAtMjUuOCAtODUuOSBMIC0xMy40IC04MC45IEwgMCAtNzUuOSBMIDEzLjQgLTgwLjkgTCAyNS44IC04NS45IEMgMjMuMiAtOTAuMSAxMS42IC05Ny40IDAgLTEwNi44IFoiIGZpbGw9IiMwNTBjMTciLz48cGF0aCBkPSJNMCAtMTA0LjQgQyAtMTAuMyAtOTguMSAtMjAuMSAtOTEuOCAtMjMuMiAtODggTCAtMTQuMiAtODYuNCBMIDAgLTg0IEwgMTQuMiAtODYuNCBMIDIzLjIgLTg4IEMgMjAuMSAtOTEuOCAxMC4zIC05OC4xIDAgLTEwNC40IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0xMzMuOSBDIC02LjcgLTEyNS4xIC0xMy40IC0xMTguMyAtMTQuOSAtMTE0LjQgTCAtNy43IC0xMDkuNyBMIDAgLTEwNS4yIEwgNy43IC0xMDkuNyBMIDE0LjkgLTExNC40IEMgMTMuNCAtMTE4LjMgNi43IC0xMjUuMSAwIC0xMzMuOSBaIiBmaWxsPSIjMDUwYzE3Ii8+PHBhdGggZD0iTTAgLTEzMS42IEMgLTYgLTEyNS43IC0xMS42IC0xMTkuOSAtMTMuNCAtMTE2LjQgTCAtOC4yIC0xMTQuOCBMIDAgLTExMi43IEwgOC4yIC0xMTQuOCBMIDEzLjQgLTExNi40IEMgMTEuNiAtMTE5LjkgNiAtMTI1LjcgMCAtMTMxLjYgWiIgZmlsbD0iI2JlZDRlZiIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTAgLTE2MSBDIC00LjMgLTE1Mi4zIC04LjYgLTE0NS40IC05LjYgLTE0MS41IEwgLTUgLTEzNi45IEwgMCAtMTM0LjQgTCA1IC0xMzYuOSBMIDkuNiAtMTQxLjUgQyA4LjYgLTE0NS40IDQuMyAtMTUyLjMgMCAtMTYxIFoiIGZpbGw9IiMwNTBjMTciLz48cGF0aCBkPSJNMCAtMTU4LjkgQyAtMy44IC0xNTIuOSAtNy41IC0xNDcgLTguNiAtMTQzLjUgTCAtNS4zIC0xNDEuOSBMIDAgLTE0MS4zIEwgNS4zIC0xNDEuOSBMIDguNiAtMTQzLjUgQyA3LjUgLTE0NyAzLjggLTE1Mi45IDAgLTE1OC45IFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0xODguMiBDIC0xLjcgLTE3OC4zIC0zLjQgLTE3MC42IC0zLjggLTE2Ni4yIEwgLTIgLTE2MC45IEwgMCAtMTYzLjcgTCAyIC0xNjAuOSBMIDMuOCAtMTY2LjIgQyAzLjQgLTE3MC42IDEuNyAtMTc4LjMgMCAtMTg4LjIgWiIgZmlsbD0iIzA1MGMxNyIvPjxwYXRoIGQ9Ik0wIC0xODYuMiBDIC0xLjUgLTE3OC45IC0zIC0xNzIuMyAtMy40IC0xNjguNCBMIC0yLjEgLTE2Ni42IEwgMCAtMTcwIEwgMi4xIC0xNjYuNiBMIDMuNCAtMTY4LjQgQyAzIC0xNzIuMyAxLjUgLTE3OC45IDAgLTE4Ni4yIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuMiIvPjxwYXRoIGQ9Ik0wIC0xOTYgTC0yLjMgLTE4NC4yIEwyLjMgLTE4NC4yIFoiIGZpbGw9IiNiZWQ0ZWYiIG9wYWNpdHk9IjAuNCIvPjwvZz4KPC9nPjxnIGZpbHRlcj0idXJsKCNkb2Y0KSI+PHBhdGggZD0iTTMwIDY2OCBRIDE0MSA3MDcgMjUyIDYzOCIgc3Ryb2tlPSIjMDYwYzE2IiBzdHJva2Utd2lkdGg9IjEuNiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iNjY4IiByPSIyMy40IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMzAiIGN5PSI2NjgiIHI9IjEwLjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIzMCIgY3k9IjY2OCIgcj0iNSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iNjY4IiByPSIzLjMiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSI0NC44IiBjeT0iNjcyLjciIHI9IjI0LjQiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSI0NC44IiBjeT0iNjcyLjciIHI9IjExLjEiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSI0NC44IiBjeT0iNjcyLjciIHI9IjUuMiIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjQ0LjgiIGN5PSI2NzIuNyIgcj0iMy41IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iNTkuNiIgY3k9IjY3Ni41IiByPSIyNC4xIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iNTkuNiIgY3k9IjY3Ni41IiByPSIxMSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjU5LjYiIGN5PSI2NzYuNSIgcj0iNS4yIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iNTkuNiIgY3k9IjY3Ni41IiByPSIzLjQiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSI3NC40IiBjeT0iNjc5LjMiIHI9IjIzLjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSI3NC40IiBjeT0iNjc5LjMiIHI9IjEwLjgiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSI3NC40IiBjeT0iNjc5LjMiIHI9IjUuMSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9Ijc0LjQiIGN5PSI2NzkuMyIgcj0iMy40IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iODkuMiIgY3k9IjY4MS4xIiByPSIyNC4yIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iODkuMiIgY3k9IjY4MS4xIiByPSIxMS4xIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iODkuMiIgY3k9IjY4MS4xIiByPSI1LjIiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSI4OS4yIiBjeT0iNjgxLjEiIHI9IjMuNSIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjEwNCIgY3k9IjY4MiIgcj0iMTguOSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjEwNCIgY3k9IjY4MiIgcj0iOC43IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTA0IiBjeT0iNjgyIiByPSI0LjEiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxMDQiIGN5PSI2ODIiIHI9IjIuNyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjExOC44IiBjeT0iNjgxLjkiIHI9IjIzLjMiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxMTguOCIgY3k9IjY4MS45IiByPSIxMC43IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTE4LjgiIGN5PSI2ODEuOSIgcj0iNSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjExOC44IiBjeT0iNjgxLjkiIHI9IjMuMyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjEzMy42IiBjeT0iNjgwLjkiIHI9IjIxLjgiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxMzMuNiIgY3k9IjY4MC45IiByPSIxMCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjEzMy42IiBjeT0iNjgwLjkiIHI9IjQuNyIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjEzMy42IiBjeT0iNjgwLjkiIHI9IjMuMSIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE0OC40IiBjeT0iNjc4LjkiIHI9IjIwLjkiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNDguNCIgY3k9IjY3OC45IiByPSI5LjYiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNDguNCIgY3k9IjY3OC45IiByPSI0LjUiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNDguNCIgY3k9IjY3OC45IiByPSIzIiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTYzLjIiIGN5PSI2NzUuOSIgcj0iMjMuOSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE2My4yIiBjeT0iNjc1LjkiIHI9IjEwLjkiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNjMuMiIgY3k9IjY3NS45IiByPSI1LjEiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNjMuMiIgY3k9IjY3NS45IiByPSIzLjQiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNzgiIGN5PSI2NzIiIHI9IjIzLjQiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNzgiIGN5PSI2NzIiIHI9IjEwLjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNzgiIGN5PSI2NzIiIHI9IjUiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNzgiIGN5PSI2NzIiIHI9IjMuMyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE5Mi44IiBjeT0iNjY3LjEiIHI9IjIwLjQiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxOTIuOCIgY3k9IjY2Ny4xIiByPSI5LjMiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxOTIuOCIgY3k9IjY2Ny4xIiByPSI0LjQiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxOTIuOCIgY3k9IjY2Ny4xIiByPSIyLjkiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIyMDcuNiIgY3k9IjY2MS4zIiByPSIyMS42IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMjA3LjYiIGN5PSI2NjEuMyIgcj0iOS45IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMjA3LjYiIGN5PSI2NjEuMyIgcj0iNC42IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMjA3LjYiIGN5PSI2NjEuMyIgcj0iMy4xIiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMjIyLjQiIGN5PSI2NTQuNSIgcj0iMjAuMSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjIyMi40IiBjeT0iNjU0LjUiIHI9IjkuMiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjIyMi40IiBjeT0iNjU0LjUiIHI9IjQuMyIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjIyMi40IiBjeT0iNjU0LjUiIHI9IjIuOSIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjIzNy4yIiBjeT0iNjQ2LjciIHI9IjIxLjQiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIyMzcuMiIgY3k9IjY0Ni43IiByPSI5LjgiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIyMzcuMiIgY3k9IjY0Ni43IiByPSI0LjYiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIyMzcuMiIgY3k9IjY0Ni43IiByPSIzLjEiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIyNTIiIGN5PSI2MzgiIHI9IjIzLjIiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIyNTIiIGN5PSI2MzgiIHI9IjEwLjYiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIyNTIiIGN5PSI2MzgiIHI9IjUiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIyNTIiIGN5PSI2MzgiIHI9IjMuMyIgZmlsbD0iI2ZmZjhlOCIvPjwvZz48ZyBmaWx0ZXI9InVybCgjZG9mNCkiPjxwYXRoIGQ9Ik0xNjUyIDY0NCBRIDE3NzAgNzA5IDE4ODggNjcwIiBzdHJva2U9IiMwNjBjMTYiIHN0cm9rZS13aWR0aD0iMS42IiBmaWxsPSJub25lIi8+PGNpcmNsZSBjeD0iMTY1MiIgY3k9IjY0NCIgcj0iMjQuOCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE2NTIiIGN5PSI2NDQiIHI9IjExLjMiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNjUyIiBjeT0iNjQ0IiByPSI1LjMiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNjUyIiBjeT0iNjQ0IiByPSIzLjUiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNjY3LjciIGN5PSI2NTIuMiIgcj0iMjQuMyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE2NjcuNyIgY3k9IjY1Mi4yIiByPSIxMS4xIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTY2Ny43IiBjeT0iNjUyLjIiIHI9IjUuMiIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE2NjcuNyIgY3k9IjY1Mi4yIiByPSIzLjUiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNjgzLjUiIGN5PSI2NTkuNSIgcj0iMTkuMyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE2ODMuNSIgY3k9IjY1OS41IiByPSI4LjgiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNjgzLjUiIGN5PSI2NTkuNSIgcj0iNC4xIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTY4My41IiBjeT0iNjU5LjUiIHI9IjIuOCIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE2OTkuMiIgY3k9IjY2NS44IiByPSIyMC4yIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTY5OS4yIiBjeT0iNjY1LjgiIHI9IjkuMyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE2OTkuMiIgY3k9IjY2NS44IiByPSI0LjMiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNjk5LjIiIGN5PSI2NjUuOCIgcj0iMi45IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTcxNC45IiBjeT0iNjcxLjMiIHI9IjIzLjQiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNzE0LjkiIGN5PSI2NzEuMyIgcj0iMTAuNyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE3MTQuOSIgY3k9IjY3MS4zIiByPSI1IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTcxNC45IiBjeT0iNjcxLjMiIHI9IjMuMyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE3MzAuNyIgY3k9IjY3NS44IiByPSIyMS4zIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTczMC43IiBjeT0iNjc1LjgiIHI9IjkuOCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE3MzAuNyIgY3k9IjY3NS44IiByPSI0LjYiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNzMwLjciIGN5PSI2NzUuOCIgcj0iMyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE3NDYuNCIgY3k9IjY3OS40IiByPSIyMi42IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTc0Ni40IiBjeT0iNjc5LjQiIHI9IjEwLjMiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNzQ2LjQiIGN5PSI2NzkuNCIgcj0iNC45IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTc0Ni40IiBjeT0iNjc5LjQiIHI9IjMuMiIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE3NjIuMSIgY3k9IjY4MiIgcj0iMjEuNyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE3NjIuMSIgY3k9IjY4MiIgcj0iOS45IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTc2Mi4xIiBjeT0iNjgyIiByPSI0LjYiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNzYyLjEiIGN5PSI2ODIiIHI9IjMuMSIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE3NzcuOSIgY3k9IjY4My44IiByPSIyMC45IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTc3Ny45IiBjeT0iNjgzLjgiIHI9IjkuNiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE3NzcuOSIgY3k9IjY4My44IiByPSI0LjUiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNzc3LjkiIGN5PSI2ODMuOCIgcj0iMyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE3OTMuNiIgY3k9IjY4NC42IiByPSIxOC4yIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTc5My42IiBjeT0iNjg0LjYiIHI9IjguMyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE3OTMuNiIgY3k9IjY4NC42IiByPSIzLjkiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNzkzLjYiIGN5PSI2ODQuNiIgcj0iMi42IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTgwOS4zIiBjeT0iNjg0LjQiIHI9IjE4IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTgwOS4zIiBjeT0iNjg0LjQiIHI9IjguMiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE4MDkuMyIgY3k9IjY4NC40IiByPSIzLjkiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxODA5LjMiIGN5PSI2ODQuNCIgcj0iMi42IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTgyNS4xIiBjeT0iNjgzLjQiIHI9IjIxLjEiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxODI1LjEiIGN5PSI2ODMuNCIgcj0iOS42IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTgyNS4xIiBjeT0iNjgzLjQiIHI9IjQuNSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE4MjUuMSIgY3k9IjY4My40IiByPSIzIiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTg0MC44IiBjeT0iNjgxLjQiIHI9IjIzLjIiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxODQwLjgiIGN5PSI2ODEuNCIgcj0iMTAuNiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE4NDAuOCIgY3k9IjY4MS40IiByPSI1IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTg0MC44IiBjeT0iNjgxLjQiIHI9IjMuMyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE4NTYuNSIgY3k9IjY3OC42IiByPSIxOC44IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTg1Ni41IiBjeT0iNjc4LjYiIHI9IjguNiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE4NTYuNSIgY3k9IjY3OC42IiByPSI0IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTg1Ni41IiBjeT0iNjc4LjYiIHI9IjIuNyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE4NzIuMyIgY3k9IjY3NC43IiByPSIyMC45IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTg3Mi4zIiBjeT0iNjc0LjciIHI9IjkuNiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE4NzIuMyIgY3k9IjY3NC43IiByPSI0LjUiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxODcyLjMiIGN5PSI2NzQuNyIgcj0iMyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE4ODgiIGN5PSI2NzAiIHI9IjIwLjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxODg4IiBjeT0iNjcwIiByPSI5LjUiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxODg4IiBjeT0iNjcwIiByPSI0LjQiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxODg4IiBjeT0iNjcwIiByPSIzIiBmaWxsPSIjZmZmOGU4Ii8+PC9nPjxnIGZpbHRlcj0idXJsKCNkb2Y0KSI+PHBhdGggZD0iTTk2IDk1MiBRIDIwMyA5NzMgMzEwIDkxOCIgc3Ryb2tlPSIjMDYwYzE2IiBzdHJva2Utd2lkdGg9IjEuNiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9Ijk2IiBjeT0iOTUyIiByPSIxNi42IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iOTYiIGN5PSI5NTIiIHI9IjcuNiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9Ijk2IiBjeT0iOTUyIiByPSIzLjYiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSI5NiIgY3k9Ijk1MiIgcj0iMi40IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTE1LjUiIGN5PSI5NTUuMiIgcj0iMTYuNSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjExNS41IiBjeT0iOTU1LjIiIHI9IjcuNSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjExNS41IiBjeT0iOTU1LjIiIHI9IjMuNSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjExNS41IiBjeT0iOTU1LjIiIHI9IjIuNCIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjEzNC45IiBjeT0iOTU3LjEiIHI9IjE1LjMiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxMzQuOSIgY3k9Ijk1Ny4xIiByPSI3IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTM0LjkiIGN5PSI5NTcuMSIgcj0iMy4zIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTM0LjkiIGN5PSI5NTcuMSIgcj0iMi4yIiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTU0LjQiIGN5PSI5NTcuOCIgcj0iMTYuOCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE1NC40IiBjeT0iOTU3LjgiIHI9IjcuNyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE1NC40IiBjeT0iOTU3LjgiIHI9IjMuNiIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE1NC40IiBjeT0iOTU3LjgiIHI9IjIuNCIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE3My44IiBjeT0iOTU3LjIiIHI9IjE1LjkiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNzMuOCIgY3k9Ijk1Ny4yIiByPSI3LjMiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNzMuOCIgY3k9Ijk1Ny4yIiByPSIzLjQiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNzMuOCIgY3k9Ijk1Ny4yIiByPSIyLjMiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxOTMuMyIgY3k9Ijk1NS40IiByPSIxNi40IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTkzLjMiIGN5PSI5NTUuNCIgcj0iNy41IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTkzLjMiIGN5PSI5NTUuNCIgcj0iMy41IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTkzLjMiIGN5PSI5NTUuNCIgcj0iMi4zIiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMjEyLjciIGN5PSI5NTIuMyIgcj0iMTguMyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjIxMi43IiBjeT0iOTUyLjMiIHI9IjguNCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjIxMi43IiBjeT0iOTUyLjMiIHI9IjMuOSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjIxMi43IiBjeT0iOTUyLjMiIHI9IjIuNiIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjIzMi4yIiBjeT0iOTQ4IiByPSIxOS4xIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMjMyLjIiIGN5PSI5NDgiIHI9IjguNyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjIzMi4yIiBjeT0iOTQ4IiByPSI0LjEiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIyMzIuMiIgY3k9Ijk0OCIgcj0iMi43IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMjUxLjYiIGN5PSI5NDIuMyIgcj0iMTguNyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjI1MS42IiBjeT0iOTQyLjMiIHI9IjguNSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjI1MS42IiBjeT0iOTQyLjMiIHI9IjQiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIyNTEuNiIgY3k9Ijk0Mi4zIiByPSIyLjciIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIyNzEuMSIgY3k9IjkzNS41IiByPSIxNC45IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMjcxLjEiIGN5PSI5MzUuNSIgcj0iNi44IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMjcxLjEiIGN5PSI5MzUuNSIgcj0iMy4yIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMjcxLjEiIGN5PSI5MzUuNSIgcj0iMi4xIiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMjkwLjUiIGN5PSI5MjcuNCIgcj0iMTUuNiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjI5MC41IiBjeT0iOTI3LjQiIHI9IjcuMSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjI5MC41IiBjeT0iOTI3LjQiIHI9IjMuMyIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjI5MC41IiBjeT0iOTI3LjQiIHI9IjIuMiIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjMxMCIgY3k9IjkxOCIgcj0iMTcuNSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjMxMCIgY3k9IjkxOCIgcj0iOCIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjMxMCIgY3k9IjkxOCIgcj0iMy43IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMzEwIiBjeT0iOTE4IiByPSIyLjUiIGZpbGw9IiNmZmY4ZTgiLz48L2c+PGcgZmlsdGVyPSJ1cmwoI2RvZjQpIj48cGF0aCBkPSJNMTYwMCA5MzYgUSAxNzM4IDk4NiAxODc2IDk2NCIgc3Ryb2tlPSIjMDYwYzE2IiBzdHJva2Utd2lkdGg9IjEuNiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjE2MDAiIGN5PSI5MzYiIHI9IjE4LjQiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNjAwIiBjeT0iOTM2IiByPSI4LjQiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNjAwIiBjeT0iOTM2IiByPSIzLjkiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNjAwIiBjeT0iOTM2IiByPSIyLjYiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxNjIxLjIiIGN5PSI5NDMuMyIgcj0iMTYuNyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE2MjEuMiIgY3k9Ijk0My4zIiByPSI3LjYiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNjIxLjIiIGN5PSI5NDMuMyIgcj0iMy42IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTYyMS4yIiBjeT0iOTQzLjMiIHI9IjIuNCIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE2NDIuNSIgY3k9Ijk0OS43IiByPSIxOS44IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTY0Mi41IiBjeT0iOTQ5LjciIHI9IjkiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNjQyLjUiIGN5PSI5NDkuNyIgcj0iNC4yIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTY0Mi41IiBjeT0iOTQ5LjciIHI9IjIuOCIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE2NjMuNyIgY3k9Ijk1NS4yIiByPSIxNS4zIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTY2My43IiBjeT0iOTU1LjIiIHI9IjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNjYzLjciIGN5PSI5NTUuMiIgcj0iMy4zIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTY2My43IiBjeT0iOTU1LjIiIHI9IjIuMiIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE2ODQuOSIgY3k9Ijk2MCIgcj0iMTcuMSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE2ODQuOSIgY3k9Ijk2MCIgcj0iNy44IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTY4NC45IiBjeT0iOTYwIiByPSIzLjciIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNjg0LjkiIGN5PSI5NjAiIHI9IjIuNCIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE3MDYuMiIgY3k9Ijk2My44IiByPSIxOC41IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTcwNi4yIiBjeT0iOTYzLjgiIHI9IjguNSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE3MDYuMiIgY3k9Ijk2My44IiByPSI0IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTcwNi4yIiBjeT0iOTYzLjgiIHI9IjIuNiIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE3MjcuNCIgY3k9Ijk2Ni44IiByPSIxNi42IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTcyNy40IiBjeT0iOTY2LjgiIHI9IjcuNiIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE3MjcuNCIgY3k9Ijk2Ni44IiByPSIzLjYiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNzI3LjQiIGN5PSI5NjYuOCIgcj0iMi40IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTc0OC42IiBjeT0iOTY5IiByPSIxNS4xIiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTc0OC42IiBjeT0iOTY5IiByPSI2LjkiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxNzQ4LjYiIGN5PSI5NjkiIHI9IjMuMiIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE3NDguNiIgY3k9Ijk2OSIgcj0iMi4yIiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTc2OS44IiBjeT0iOTcwLjMiIHI9IjE4LjYiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNzY5LjgiIGN5PSI5NzAuMyIgcj0iOC41IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTc2OS44IiBjeT0iOTcwLjMiIHI9IjQiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNzY5LjgiIGN5PSI5NzAuMyIgcj0iMi43IiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTc5MS4xIiBjeT0iOTcwLjciIHI9IjE1LjQiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNzkxLjEiIGN5PSI5NzAuNyIgcj0iNyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE3OTEuMSIgY3k9Ijk3MC43IiByPSIzLjMiIGZpbGw9IiNmZmU5YzIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIxNzkxLjEiIGN5PSI5NzAuNyIgcj0iMi4yIiBmaWxsPSIjZmZmOGU4Ii8+PGNpcmNsZSBjeD0iMTgxMi4zIiBjeT0iOTcwLjMiIHI9IjE2LjMiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxODEyLjMiIGN5PSI5NzAuMyIgcj0iNy41IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTgxMi4zIiBjeT0iOTcwLjMiIHI9IjMuNSIgZmlsbD0iI2ZmZTljMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjE4MTIuMyIgY3k9Ijk3MC4zIiByPSIyLjMiIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxODMzLjUiIGN5PSI5NjkuMSIgcj0iMTkuMSIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4wNSIvPjxjaXJjbGUgY3g9IjE4MzMuNSIgY3k9Ijk2OS4xIiByPSI4LjciIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMTMiLz48Y2lyY2xlIGN4PSIxODMzLjUiIGN5PSI5NjkuMSIgcj0iNC4xIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTgzMy41IiBjeT0iOTY5LjEiIHI9IjIuNyIgZmlsbD0iI2ZmZjhlOCIvPjxjaXJjbGUgY3g9IjE4NTQuOCIgY3k9Ijk2NyIgcj0iMTkiIGZpbGw9IiNmZmQ3OWEiIG9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxODU0LjgiIGN5PSI5NjciIHI9IjguNyIgZmlsbD0iI2ZmZDc5YSIgb3BhY2l0eT0iMC4xMyIvPjxjaXJjbGUgY3g9IjE4NTQuOCIgY3k9Ijk2NyIgcj0iNC4xIiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTg1NC44IiBjeT0iOTY3IiByPSIyLjciIGZpbGw9IiNmZmY4ZTgiLz48Y2lyY2xlIGN4PSIxODc2IiBjeT0iOTY0IiByPSIxNi40IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjA1Ii8+PGNpcmNsZSBjeD0iMTg3NiIgY3k9Ijk2NCIgcj0iNy41IiBmaWxsPSIjZmZkNzlhIiBvcGFjaXR5PSIwLjEzIi8+PGNpcmNsZSBjeD0iMTg3NiIgY3k9Ijk2NCIgcj0iMy41IiBmaWxsPSIjZmZlOWMyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMTg3NiIgY3k9Ijk2NCIgcj0iMi4zIiBmaWxsPSIjZmZmOGU4Ii8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyNiA4MjQpIHNjYWxlKDEpIj4KICAgIDxlbGxpcHNlIGN4PSIwIiBjeT0iMTUwIiByeD0iMTcwIiByeT0iNTQiIGZpbGw9InVybCgjbGFudGVybkdsb3cpIiBvcGFjaXR5PSIwLjg1Ii8+CiAgICA8ZWxsaXBzZSBjeD0iMCIgY3k9IjU2IiByeD0iNTIiIHJ5PSIyMCIgZmlsbD0iI2ZmZTNiMCIgb3BhY2l0eT0iMC4xNCIvPgogICAgPHBhdGggZD0iTS00IC02MCBDIDggLTc4LCAtOCAtODgsIDIgLTEwNiIgc3Ryb2tlPSIjMjIyYzQyIiBzdHJva2Utd2lkdGg9IjMiIGZpbGw9Im5vbmUiLz4KICAgIDxwYXRoIGQ9Ik0tMTggLTUyIEwxOCAtNTIgTDIzIC0zOCBMLTIzIC0zOCBaIiBmaWxsPSIjMTIxOTI3Ii8+CiAgICA8cmVjdCB4PSItMjEiIHk9Ii00MCIgd2lkdGg9IjQyIiBoZWlnaHQ9Ijg0IiByeD0iNSIgZmlsbD0iIzBkMTQyMCIvPgogICAgPHJlY3QgeD0iLTE2IiB5PSItMzMiIHdpZHRoPSIzMiIgaGVpZ2h0PSI3MCIgcng9IjMiIGZpbGw9InVybCgjbGFudGVybkdsYXNzKSIvPgogICAgPHBhdGggZD0iTS0xNiAtMzMgTDE2IDM3IE0xNiAtMzMgTC0xNiAzNyIgc3Ryb2tlPSIjMWIyNDM0IiBzdHJva2Utd2lkdGg9IjIuNCIgb3BhY2l0eT0iMC44NSIvPgogICAgPHJlY3QgeD0iLTI0IiB5PSI0MiIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjgiIHJ4PSIyIiBmaWxsPSIjMTIxOTI3Ii8+CiAgICA8ZWxsaXBzZSBjeD0iMCIgY3k9IjMiIHJ4PSIxMSIgcnk9IjE3IiBmaWxsPSIjZmZmOGU0Ii8+CiAgICA8ZWxsaXBzZSBjeD0iMCIgY3k9IjMiIHJ4PSIzMCIgcnk9IjQwIiBmaWxsPSIjZmZjZjg2IiBvcGFjaXR5PSIwLjM0IiBmaWx0ZXI9InVybCgjZG9mMTgpIi8+CiAgICA8ZWxsaXBzZSBjeD0iMCIgY3k9IjE1MCIgcng9Ijg4IiByeT0iMjIiIGZpbGw9IiNmZmQ3OWIiIG9wYWNpdHk9IjAuMTIiLz4KICA8L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTgzNCA4MzgpIHNjYWxlKDAuODYpIj4KICAgIDxlbGxpcHNlIGN4PSIwIiBjeT0iMTUwIiByeD0iMTcwIiByeT0iNTQiIGZpbGw9InVybCgjbGFudGVybkdsb3cpIiBvcGFjaXR5PSIwLjg1Ii8+CiAgICA8ZWxsaXBzZSBjeD0iMCIgY3k9IjU2IiByeD0iNTIiIHJ5PSIyMCIgZmlsbD0iI2ZmZTNiMCIgb3BhY2l0eT0iMC4xNCIvPgogICAgPHBhdGggZD0iTS00IC02MCBDIDggLTc4LCAtOCAtODgsIDIgLTEwNiIgc3Ryb2tlPSIjMjIyYzQyIiBzdHJva2Utd2lkdGg9IjMiIGZpbGw9Im5vbmUiLz4KICAgIDxwYXRoIGQ9Ik0tMTggLTUyIEwxOCAtNTIgTDIzIC0zOCBMLTIzIC0zOCBaIiBmaWxsPSIjMTIxOTI3Ii8+CiAgICA8cmVjdCB4PSItMjEiIHk9Ii00MCIgd2lkdGg9IjQyIiBoZWlnaHQ9Ijg0IiByeD0iNSIgZmlsbD0iIzBkMTQyMCIvPgogICAgPHJlY3QgeD0iLTE2IiB5PSItMzMiIHdpZHRoPSIzMiIgaGVpZ2h0PSI3MCIgcng9IjMiIGZpbGw9InVybCgjbGFudGVybkdsYXNzKSIvPgogICAgPHBhdGggZD0iTS0xNiAtMzMgTDE2IDM3IE0xNiAtMzMgTC0xNiAzNyIgc3Ryb2tlPSIjMWIyNDM0IiBzdHJva2Utd2lkdGg9IjIuNCIgb3BhY2l0eT0iMC44NSIvPgogICAgPHJlY3QgeD0iLTI0IiB5PSI0MiIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjgiIHJ4PSIyIiBmaWxsPSIjMTIxOTI3Ii8+CiAgICA8ZWxsaXBzZSBjeD0iMCIgY3k9IjMiIHJ4PSIxMSIgcnk9IjE3IiBmaWxsPSIjZmZmOGU0Ii8+CiAgICA8ZWxsaXBzZSBjeD0iMCIgY3k9IjMiIHJ4PSIzMCIgcnk9IjQwIiBmaWxsPSIjZmZjZjg2IiBvcGFjaXR5PSIwLjM0IiBmaWx0ZXI9InVybCgjZG9mMTgpIi8+CiAgICA8ZWxsaXBzZSBjeD0iMCIgY3k9IjE1MCIgcng9Ijg4IiByeT0iMjIiIGZpbGw9IiNmZmQ3OWIiIG9wYWNpdHk9IjAuMTIiLz4KICA8L2c+PGNpcmNsZSBjeD0iMTAyLjkiIGN5PSI5NDcuNiIgcj0iMS4xIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIyOTguOCIgY3k9Ijk0Mi4xIiByPSIwLjUiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjUxNi4zIiBjeT0iMTAyNC41IiByPSIxIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxNDE4LjMiIGN5PSI3NjEiIHI9IjAuOSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTcxNS44IiBjeT0iMTA0My44IiByPSIwLjkiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjI5My45IiBjeT0iMTAzOS43IiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjExNzIuNSIgY3k9IjgxNi4xIiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE4NjAuMiIgY3k9IjgwMi44IiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjY2Mi43IiBjeT0iODM3IiByPSIwLjciIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjY2OC43IiBjeT0iOTY2LjQiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMjUzLjUiIGN5PSI5MjYuOCIgcj0iMS4yIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxMTQ5LjciIGN5PSI5MjUuNyIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iNDIuMyIgY3k9IjgwNS41IiByPSIwLjciIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE3MDcuMyIgY3k9Ijg4Ny40IiByPSIwLjkiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEzNTgiIGN5PSI5OTUuMyIgcj0iMS40IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMzM3LjEiIGN5PSI4MzEuMiIgcj0iMC43IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxODU3LjUiIGN5PSI4NjAuMSIgcj0iMC42IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIzMzMuNSIgY3k9IjgxMCIgcj0iMS4yIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMzk0LjYiIGN5PSI5OTQuNSIgcj0iMS40IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI3OS44IiBjeT0iNzc0LjYiIHI9IjAuNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTc0NC4yIiBjeT0iODYzLjQiIHI9IjEuNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iODI2LjQiIGN5PSIxMDA2LjgiIHI9IjAuNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTczMy45IiBjeT0iODM5LjkiIHI9IjEuNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iOTU5LjIiIGN5PSI5MDUuMSIgcj0iMC43IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxODIzLjUiIGN5PSIxMDAwLjEiIHI9IjAuNyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iODY1LjMiIGN5PSI4OTkuOSIgcj0iMS41IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxNDQ0IiBjeT0iODU0LjEiIHI9IjEuMiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTE4LjkiIGN5PSI5NTAiIHI9IjAuNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTQ5LjciIGN5PSIxMDQxLjkiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iODM2LjIiIGN5PSI4NDAuNSIgcj0iMS40IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI4MDAuMiIgY3k9Ijk0My40IiByPSIwLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjU5Mi42IiBjeT0iMTAwNy40IiByPSIxLjMiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjEyMzguOCIgY3k9IjEwMTcuMiIgcj0iMC42IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI4ODUiIGN5PSI4MDAuMyIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTY4MC42IiBjeT0iODExLjciIHI9IjEuMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iNDAwLjgiIGN5PSI5MDguOSIgcj0iMS40IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSI1OTQuNCIgY3k9Ijk1Ni40IiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE1MjYiIGN5PSI5NTkuNyIgcj0iMS41IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxMDgzLjciIGN5PSI3NjcuNSIgcj0iMC45IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNzkwIiBjeT0iODUzLjEiIHI9IjAuNyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNTYwLjQiIGN5PSI5MDciIHI9IjAuNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTIzMi40IiBjeT0iMTAzNy41IiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjE0MjIuNyIgY3k9Ijg3My40IiByPSIwLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9Ijk4MS4xIiBjeT0iOTAyLjEiIHI9IjAuOCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iNDU4LjQiIGN5PSI4ODYuNiIgcj0iMS4yIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMDcxLjMiIGN5PSI5OTkuNSIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iNzkyLjgiIGN5PSI3OTkuNCIgcj0iMS41IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSI5NTMuNCIgY3k9IjEwNDcuNCIgcj0iMC43IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI2Mi42IiBjeT0iODkzLjIiIHI9IjEuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTg2MS4yIiBjeT0iODQwLjEiIHI9IjEuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iNjIxLjciIGN5PSI5NDEuMSIgcj0iMS40IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxNzQ5LjEiIGN5PSI3OTQuNSIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTE3MS4yIiBjeT0iODAyLjMiIHI9IjAuOCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTIxNC4yIiBjeT0iOTU4LjUiIHI9IjEuMiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTQ3NS42IiBjeT0iOTg2LjgiIHI9IjEuMiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTM2My44IiBjeT0iNzc1LjgiIHI9IjEuMyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTMzNy42IiBjeT0iOTg0LjIiIHI9IjEuMiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNzE0LjMiIGN5PSI4NjQuNiIgcj0iMS4zIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNDg1LjkiIGN5PSIxMDEzLjIiIHI9IjEuMyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNDQzLjgiIGN5PSIxMDE0LjkiIHI9IjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEwNzIuNCIgY3k9IjkxMi4zIiByPSIxLjMiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEyMDEuMSIgY3k9Ijc3MiIgcj0iMS4zIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMDMyIiBjeT0iOTY2LjkiIHI9IjAuNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTE5MC4xIiBjeT0iOTU3LjEiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTUxMyIgY3k9IjEwMzAiIHI9IjAuOSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iNzgwLjEiIGN5PSIxMDI4LjgiIHI9IjAuOSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTE3MS44IiBjeT0iODAzLjciIHI9IjEuMiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iNjYyLjUiIGN5PSIxMDA0LjIiIHI9IjEuMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTYxNi44IiBjeT0iOTI1IiByPSIxIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIyNzMuNyIgY3k9IjEwMzguOSIgcj0iMS41IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxMTU5LjYiIGN5PSIxMDA0LjUiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTA1OS43IiBjeT0iOTkzLjgiIHI9IjEuMiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iNTgxLjIiIGN5PSIxMDE2LjMiIHI9IjEuMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iNjMyLjkiIGN5PSI5MTYiIHI9IjEuMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTU3MS4zIiBjeT0iOTUzLjUiIHI9IjAuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTMxMS41IiBjeT0iODAxLjIiIHI9IjEuMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTUyNy40IiBjeT0iODAyIiByPSIwLjgiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE4ODUuNyIgY3k9IjgyMC4zIiByPSIwLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjEzMTkuMiIgY3k9IjEwMjYuNyIgcj0iMS4xIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxMjE0IiBjeT0iOTM3IiByPSIxLjQiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjQ2OC4zIiBjeT0iODkxLjYiIHI9IjEuMyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMjM0LjMiIGN5PSIxMDM2LjkiIHI9IjEuNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTYxMSIgY3k9Ijg0My42IiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE3OC4yIiBjeT0iOTM0LjkiIHI9IjAuNyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMjU2LjYiIGN5PSI3ODIuNiIgcj0iMS4xIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxNjYxLjYiIGN5PSIxMDA3LjUiIHI9IjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE2NDAuNyIgY3k9Ijk1NC4zIiByPSIxLjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjU4LjgiIGN5PSI5ODguMSIgcj0iMC44IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIxODQwLjciIGN5PSI4NTcuMyIgcj0iMS40IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIyNjYuNyIgY3k9IjEwMTcuNyIgcj0iMS4zIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxNDk2LjgiIGN5PSI4ODIuNSIgcj0iMS4yIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNDcwLjciIGN5PSI5MTEuNyIgcj0iMC45IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIyNDIuMyIgY3k9Ijk4Ni4yIiByPSIwLjUiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjczNC4yIiBjeT0iOTY0LjkiIHI9IjEuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTg1MC4yIiBjeT0iNzg5LjIiIHI9IjAuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNTk2LjYiIGN5PSIxMDI0LjUiIHI9IjEuMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNDEyLjQiIGN5PSI4MTYuNiIgcj0iMC42IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxNzU5LjEiIGN5PSIxMDQ0LjQiIHI9IjEuMiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTMyOC44IiBjeT0iMTAzOC40IiByPSIxLjUiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjQ3OS42IiBjeT0iMTAyNC45IiByPSIxLjQiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE4MjkuNSIgY3k9Ijc4NS4yIiByPSIwLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9Ijg1Ny45IiBjeT0iODM2LjMiIHI9IjEuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTE2MC45IiBjeT0iODAyLjUiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTg4MC42IiBjeT0iOTg5LjIiIHI9IjAuOSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTYzNy40IiBjeT0iNzY3LjYiIHI9IjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9Ijk1MCIgY3k9Ijk5MC4xIiByPSIwLjgiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEyMjEuNCIgY3k9Ijk0Mi40IiByPSIwLjkiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE4MDEuNyIgY3k9Ijg4My44IiByPSIxLjMiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE0OTYuNyIgY3k9Ijc5NS40IiByPSIxLjMiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEwMzQuOSIgY3k9IjkwNy4yIiByPSIxIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSIxNjk1LjQiIGN5PSI5OTEuNyIgcj0iMC44IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIzMTYuNCIgY3k9IjEwMTcuOCIgcj0iMS4zIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjEiLz48Y2lyY2xlIGN4PSI3Mi45IiBjeT0iODk0LjIiIHI9IjEuMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTMyNC45IiBjeT0iODE5LjUiIHI9IjEuMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTE0NS42IiBjeT0iMTA1NS42IiByPSIwLjgiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEwMTUuMSIgY3k9Ijg5Ni40IiByPSIwLjciIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjEwMzcuMyIgY3k9IjEwMTUiIHI9IjEuMiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iMTQ2Ny41IiBjeT0iMTA1MS45IiByPSIxLjMiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjExODYuMSIgY3k9Ijk5Ni4yIiByPSIxLjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjU2Ny43IiBjeT0iODQ1LjgiIHI9IjEuNSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iNDI3LjgiIGN5PSI5NjAiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTQyNyIgY3k9IjkxNS41IiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE4MDQuOCIgY3k9IjgwMy4xIiByPSIxLjIiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE2Ni40IiBjeT0iNzcwLjUiIHI9IjEuMyIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMTU1NC45IiBjeT0iMTAwMi4yIiByPSIxLjYiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjM4NyIgY3k9Ijg1My40IiByPSIxIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI3NjUuMiIgY3k9Ijk1Mi42IiByPSIxLjEiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuMiIvPjxjaXJjbGUgY3g9IjE1MjAiIGN5PSI4MDIuMiIgcj0iMS41IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjIiLz48Y2lyY2xlIGN4PSIzNjcuOSIgY3k9Ijg2MCIgcj0iMS41IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSIxNzA2LjUiIGN5PSI5NTQuOSIgcj0iMS40IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjEiLz48ZyBmaWx0ZXI9InVybCgjZG9mNCkiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDk2IDEwNzIpIj48ZWxsaXBzZSBjeD0iMCIgY3k9IjgiIHJ4PSIxMDkuMSIgcnk9IjIwLjgiIGZpbGw9IiMwNTBiMTQiIG9wYWNpdHk9IjAuNSIvPjxyZWN0IHg9Ii02OC42IiB5PSItODUuOCIgd2lkdGg9IjEzNy4zIiBoZWlnaHQ9Ijg1LjgiIHJ4PSI3IiBmaWxsPSJ1cmwoI2dpZnRCb2R5KSIvPjxyZWN0IHg9Ii03NC42IiB5PSItMTAxLjgiIHdpZHRoPSIxNDkuMyIgaGVpZ2h0PSIxNyIgcng9IjYiIGZpbGw9InVybCgjZ2lmdExpZCkiLz48cmVjdCB4PSItNzEuNiIgeT0iLTExMi44IiB3aWR0aD0iMTQzLjMiIGhlaWdodD0iMTMiIHJ4PSI3IiBmaWxsPSIjZWVmNmZmIiBvcGFjaXR5PSIwLjkyIi8+PHJlY3QgeD0iLTEwLjYiIHk9Ii0xMDEuOCIgd2lkdGg9IjIxLjEiIGhlaWdodD0iMTAzLjgiIGZpbGw9InVybCgjZ2lmdFJpYmJvbikiIG9wYWNpdHk9IjAuOTUiLz48cmVjdCB4PSItNjguNiIgeT0iLTQ5LjgiIHdpZHRoPSIxMzcuMyIgaGVpZ2h0PSIxMyIgZmlsbD0idXJsKCNnaWZ0UmliYm9uKSIgb3BhY2l0eT0iMC45Ii8+PHBhdGggZD0iTTAgLTExNS44IEMgLTUyLjggLTE0OS44LCAtNzcuNCAtMTIxLjgsIC0yOC4yIC0xMTEuOCBaIiBmaWxsPSJ1cmwoI2dpZnRCb3cpIi8+PHBhdGggZD0iTTAgLTExNS44IEMgNTIuOCAtMTQ5LjgsIDc3LjQgLTEyMS44LCAyOC4yIC0xMTEuOCBaIiBmaWxsPSJ1cmwoI2dpZnRCb3cpIi8+PGVsbGlwc2UgY3g9IjAiIGN5PSItMTE0LjgiIHJ4PSI5LjciIHJ5PSIxMS40IiBmaWxsPSIjZjdkZmEyIi8+PC9nPjwvZz48ZyBmaWx0ZXI9InVybCgjZG9mNDApIj4KICA8ZWxsaXBzZSBjeD0iOTYwIiBjeT0iNjIwIiByeD0iNzIwIiByeT0iMzYwIiBmaWxsPSIjMDIwNjBmIiBvcGFjaXR5PSIwLjQiLz4KICA8ZWxsaXBzZSBjeD0iOTYwIiBjeT0iNTQwIiByeD0iOTgwIiByeT0iMzAwIiBmaWxsPSIjMDMwODEyIiBvcGFjaXR5PSIwLjE4Ii8+CjwvZz48cmVjdCB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiBmaWxsPSJ1cmwoI3ZpZ25ldHRlKSIvPjwvc3ZnPg==';


/* ======================= 70-ui.js ======================= */
﻿/*******************************************************************************
 * ADVENT CINEMA 2026 — экран.
 *
 * Композиция повторяет референс:
 *   бренд слева · ледяной заголовок по центру · карточки таймера справа,
 *   меню из 5 пунктов · сетка подарков 6 x 6 (31 день) · панель дня с коллажем
 *   из трёх постеров и кнопкой «Открыть подборку» · нижняя строка прогресса.
 *
 * Интерфейс строится один раз: переключаются готовые секции, у подарков
 * меняются только классы и текст.
 ******************************************************************************/

function Screen(ctx) {
  this.ctx = ctx;
  this.root = null;
  this.refs = {};
  this.view = 'calendar';
  this.selected = 1;
  this.runtime = {};
  this.filmOpen = false;
  this.collectionId = null;
  this.collectionFrom = 'calendar';
  this._lastClock = '';
  this._lastDate = '';
  this._lastProgress = -1;
  this._unbind = [];
  this._confirmReset = 0;
  this._destroyed = false;
  this._toastTimers = [];
}

/* ------------------------------------------------------------- построение -- */

Screen.prototype.build = function () {
  if (this.root) return this.root;
  var self = this;
  var root = el('div', 'ac-root');
  root.setAttribute('data-ac', 'root');
  this.root = root;
  this.refs.root = root;

  /* фон */
  var scene = el('div', 'ac-scene');
  if (window.__AC_SCENE_DATA_URI) {
    scene.style.backgroundImage = 'url("' + window.__AC_SCENE_DATA_URI + '")';
  }
  root.appendChild(scene);
  root.appendChild(el('div', 'ac-scene-tint'));
  root.appendChild(el('div', 'ac-aurora'));

  var bokeh = el('div', 'ac-bokeh');
  for (var b = 0; b < 8; b++) bokeh.appendChild(el('i'));
  root.appendChild(bokeh);

  var canvas = el('canvas', 'ac-snow');
  root.appendChild(canvas);
  this.refs.snowCanvas = canvas;
  root.appendChild(el('div', 'ac-vignette'));

  var stage = el('div', 'ac-stage');
  root.appendChild(stage);
  this.refs.stage = stage;

  this.buildHeader(stage);

  var content = el('div', 'ac-content');
  stage.appendChild(content);

  this.buildSide(content);

  var main = el('main', 'ac-main');
  content.appendChild(main);
  this.refs.main = main;

  /* календарь */
  var calView = el('section', 'ac-view ac-view--calendar is-on');
  calView.setAttribute('data-pane', 'calendar');
  var grid = el('div', 'ac-grid');
  calView.appendChild(grid);
  main.appendChild(calView);
  this.refs.calView = calView;
  this.refs.grid = grid;
  for (var day = 1; day <= DAYS; day++) grid.appendChild(this.buildGift(day));

  /* подборки */
  var collView = el('section', 'ac-view ac-view--collections');
  collView.setAttribute('data-pane', 'collections');
  var collHead = el('div', 'ac-view-head');
  collHead.appendChild(el('h2', 'ac-view-title', 'Подборки'));
  collHead.appendChild(el('span', 'ac-view-sub', 'тематические коллекции'));
  collView.appendChild(collHead);
  var collGrid = el('div', 'ac-coll-grid');
  collView.appendChild(collGrid);
  main.appendChild(collView);
  this.refs.collView = collView;
  this.refs.collGrid = collGrid;

  /* страница подборки */
  var oneView = el('section', 'ac-view ac-view--collection');
  oneView.setAttribute('data-pane', 'collection');
  var oneHead = el('div', 'ac-coll-page__head');
  var oneMini = el('div', 'ac-coll-page__mini');
  oneHead.appendChild(oneMini);
  var oneMeta = el('div', 'ac-coll-page__meta');
  var oneTitle = el('h2', 'ac-coll-page__title', '');
  var oneDesc = el('p', 'ac-coll-page__desc', '');
  var oneCount = el('div', 'ac-coll-page__count', '');
  oneMeta.appendChild(oneTitle);
  oneMeta.appendChild(oneDesc);
  oneMeta.appendChild(oneCount);
  oneHead.appendChild(oneMeta);
  oneView.appendChild(oneHead);
  var oneFilms = el('div', 'ac-coll-films');
  oneView.appendChild(oneFilms);
  main.appendChild(oneView);
  this.refs.collPage = oneView;
  this.refs.collPageMini = oneMini;
  this.refs.collPageTitle = oneTitle;
  this.refs.collPageDesc = oneDesc;
  this.refs.collPageCount = oneCount;
  this.refs.collPageFilms = oneFilms;

  /* избранное */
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

  /* настройки */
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

  /* о проекте */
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

  content.appendChild(this.buildDetail());
  stage.appendChild(this.buildBottom());
  stage.appendChild(this.buildOverlay());

  var toast = el('div', 'ac-toast');
  stage.appendChild(toast);
  this.refs.toast = toast;

  return root;
};

/* ---------------------------------------------------------------- шапка -- */

Screen.prototype.buildHeader = function (stage) {
  var top = el('header', 'ac-top');
  stage.appendChild(top);

  var brand = el('div', 'ac-brand');
  var brandIco = el('span', 'ac-brand__ico');
  brandIco.innerHTML = icon('snowflake', 44);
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

  var year = el('div', 'ac-year');
  var laurelL = el('span', 'ac-laurel');
  laurelL.innerHTML = laurelSvg('left');
  year.appendChild(laurelL);
  year.appendChild(el('span', 'ac-year__txt', '2026'));
  var laurelR = el('span', 'ac-laurel ac-laurel--r');
  laurelR.innerHTML = laurelSvg('right');
  year.appendChild(laurelR);
  titles.appendChild(year);

  var ribbon = el('div', 'ac-ribbon');
  ribbon.appendChild(el('span', 'ac-ribbon__txt', 'Адвент-календарь с фильмами, мультфильмами и сказками'));
  titles.appendChild(ribbon);
  top.appendChild(titles);

  var clocks = el('div', 'ac-clocks');
  var cardA = el('div', 'ac-clock');
  var icoA = el('div', 'ac-clock__ico');
  icoA.innerHTML = icon('calendar', 26);
  cardA.appendChild(icoA);
  var bodyA = el('div', 'ac-clock__body');
  var labelA = el('div', 'ac-clock__label', 'До следующего подарка:');
  bodyA.appendChild(labelA);
  var valueA = el('div', 'ac-clock__value', '--:--:--');
  bodyA.appendChild(valueA);
  cardA.appendChild(bodyA);
  clocks.appendChild(cardA);

  clocks.appendChild(el('div', 'ac-clocks__divider'));

  var cardB = el('div', 'ac-clock ac-clock--date');
  var icoB = el('div', 'ac-clock__ico');
  icoB.innerHTML = icon('calendar', 26);
  cardB.appendChild(icoB);
  var bodyB = el('div', 'ac-clock__body');
  bodyB.appendChild(el('div', 'ac-clock__label', 'Сегодня:'));
  var valueB = el('div', 'ac-clock__value', '—');
  bodyB.appendChild(valueB);
  cardB.appendChild(bodyB);
  clocks.appendChild(cardB);
  top.appendChild(clocks);

  this.refs.clockValue = valueA;
  this.refs.clockLabel = labelA;
  this.refs.dateValue = valueB;
};

/* ---------------------------------------------------------------- меню -- */

Screen.prototype.buildSide = function (content) {
  var self = this;
  var side = el('aside', 'ac-side');
  var nav = el('nav', 'ac-nav');
  var items = [
    { id: 'calendar', label: 'Календарь', ico: 'home' },
    { id: 'collections', label: 'Подборки', ico: 'folder' },
    { id: 'favourites', label: 'Избранное', ico: 'heart', badge: true },
    { id: 'settings', label: 'Настройки', ico: 'gear' },
    { id: 'about', label: 'О проекте', ico: 'info' },
  ];
  this.refs.navItems = {};
  for (var n = 0; n < items.length; n++) {
    (function (item, index) {
      var btn = el('button', 'ac-nav__item' + (index === 0 ? ' is-active' : ''));
      btn.setAttribute('data-view', item.id);
      btn.setAttribute('data-focus', '1');
      var ico = el('span', 'ac-nav__ico');
      ico.innerHTML = icon(item.ico, 26);
      btn.appendChild(ico);
      btn.appendChild(el('span', 'ac-nav__label', item.label));
      if (item.badge) {
        var badge = el('em', 'ac-nav__badge', '0');
        btn.appendChild(badge);
        self.refs.favBadge = badge;
      }
      btn.addEventListener('click', function () {
        self.setView(item.id);
        if (self.ctx.onView) self.ctx.onView(item.id);
      });
      nav.appendChild(btn);
      self.refs.navItems[item.id] = btn;
    })(items[n], n);
  }
  side.appendChild(nav);
  content.appendChild(side);
  this.refs.side = side;
};

/* -------------------------------------------------------------- подарок -- */

Screen.prototype.buildGift = function (day) {
  var self = this;
  var cell = el('button', 'ac-cell');
  cell.setAttribute('data-day', String(day));
  cell.setAttribute('data-focus', '1');
  cell.setAttribute('data-pal', String(((day - 1) % 3) + 1));
  cell.setAttribute('aria-label', 'День ' + day);
  if (day === DAYS && DAYS % 6 === 1) cell.style.marginLeft = '452px';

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
  return cell;
};

/* ---------------------------------------------------------------- панель -- */

Screen.prototype.buildDetail = function () {
  var self = this;
  var detail = el('aside', 'ac-detail');
  this.refs.detail = detail;

  var sign = el('div', 'ac-sign');
  sign.appendChild(el('span', 'ac-sign__txt', 'День 1'));
  sign.appendChild(el('i', 'ac-sign__snow'));
  detail.appendChild(sign);
  this.refs.detailSign = sign;
  this.refs.detailSignTxt = sign.querySelectorAll('.ac-sign__txt')[0] || sign.childNodes[0];

  var content = el('div', 'ac-detail__content');
  detail.appendChild(content);
  this.refs.detailContent = content;

  var collage = el('div', 'ac-collage');
  var pL = el('div', 'ac-collage__p ac-collage__p--l');
  var iL = el('img');
  iL.setAttribute('alt', '');
  iL.setAttribute('decoding', 'async');
  pL.appendChild(iL);
  var pC = el('div', 'ac-collage__p ac-collage__p--c');
  var iC = el('img');
  iC.setAttribute('alt', '');
  iC.setAttribute('decoding', 'async');
  pC.appendChild(iC);
  var cap = el('div', 'ac-collage__cap', '');
  pC.appendChild(cap);
  var pR = el('div', 'ac-collage__p ac-collage__p--r');
  var iR = el('img');
  iR.setAttribute('alt', '');
  iR.setAttribute('decoding', 'async');
  pR.appendChild(iR);
  collage.appendChild(pL);
  collage.appendChild(pC);
  collage.appendChild(pR);
  content.appendChild(collage);
  this.refs.collageL = iL;
  this.refs.collageC = iC;
  this.refs.collageR = iR;
  this.refs.collageCap = cap;

  var head = el('div', 'ac-coll-head');
  var headIco = el('span', 'ac-coll-head__ico');
  headIco.innerHTML = icon('gift', 26);
  head.appendChild(headIco);
  var headTitle = el('h3', 'ac-coll-head__title', '');
  head.appendChild(headTitle);
  content.appendChild(head);
  this.refs.detailTitle = headTitle;

  var desc = el('p', 'ac-coll-desc', '');
  content.appendChild(desc);
  this.refs.detailDesc = desc;

  var locked = el('div', 'ac-detail__locked');
  var lockedGift = el('div', 'ac-detail__locked-gift');
  var g = el('div', 'ac-gift');
  g.appendChild(el('div', 'ac-gift__halo'));
  g.appendChild(el('div', 'ac-gift__shadow'));
  g.appendChild(el('div', 'ac-gift__body'));
  g.appendChild(el('div', 'ac-gift__lid'));
  var gbow = el('div', 'ac-gift__bow');
  gbow.innerHTML = BOW_SVG;
  g.appendChild(gbow);
  g.appendChild(el('div', 'ac-gift__num', '1'));
  var gstate = el('div', 'ac-gift__state');
  gstate.innerHTML = icon('lock', 15);
  g.appendChild(gstate);
  lockedGift.appendChild(g);
  locked.appendChild(lockedGift);
  locked.appendChild(el('div', 'ac-detail__locked-title', 'Сюрприз дня'));
  locked.appendChild(el('div', 'ac-detail__locked-text', ''));
  detail.appendChild(locked);
  this.refs.detailLocked = locked;
  this.refs.detailLockedNum = g.querySelectorAll('.ac-gift__num')[0];
  this.refs.detailLockedText = locked.childNodes[2];

  var actions = el('div', 'ac-detail__actions');
  var primary = el('button', 'ac-btn ac-btn--gold');
  primary.setAttribute('data-act', 'collection');
  primary.setAttribute('data-focus', '1');
  primary.innerHTML = icon('play', 20) + '<span>Открыть подборку</span>';
  primary.addEventListener('click', function () {
    self.detailPrimary();
  });
  actions.appendChild(primary);
  detail.appendChild(actions);
  this.refs.detailActions = actions;
  this.refs.detailPrimary = primary;

  return detail;
};

/* ------------------------------------------------------------------ низ -- */

Screen.prototype.buildBottom = function () {
  var self = this;
  var bottom = el('footer', 'ac-bottom');

  var progress = el('div', 'ac-progress');
  var pIco = el('div', 'ac-progress__ico');
  pIco.innerHTML = icon('gift', 28);
  progress.appendChild(pIco);
  var pLabel = el('div', 'ac-progress__label');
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
  testBtn.innerHTML = icon('beaker', 19) + '<span>Тестовый режим</span>';
  testBtn.addEventListener('click', function () {
    self.setMode('test');
    if (self.ctx.onMode) self.ctx.onMode('test');
  });
  modes.appendChild(testBtn);

  var festiveBtn = el('button', 'ac-mode is-on');
  festiveBtn.setAttribute('data-mode', 'festive');
  festiveBtn.setAttribute('data-focus', '1');
  festiveBtn.innerHTML = icon('check', 19) + '<span>Праздничный режим</span>';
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

/* ------------------------------------------------------------- настройки -- */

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
  box.appendChild(snowRow);
  this.refs.settingRows.push({ key: 'snow', node: snowRow, type: 'seg', opts: snowOpts, min: 0, max: 3 });

  var musicRow = row('Музыка', 'Тихая фоновая мелодия после первого нажатия');
  var musicToggle = el('div', 'ac-toggle');
  musicRow.appendChild(musicToggle);
  box.appendChild(musicRow);
  this.refs.settingRows.push({ key: 'musicOn', node: musicRow, type: 'toggle', toggle: musicToggle });

  var musicVol = row('Громкость музыки', 'По умолчанию 12%');
  var sliderA = this.buildSlider('music', musicVol);
  box.appendChild(musicVol);
  this.refs.settingRows.push({ key: 'music', node: musicVol, type: 'slider', slider: sliderA, min: 0, max: 100, step: 5 });

  var sfxVol = row('Громкость эффектов', 'Колокольчики, распаковка, магия');
  var sliderB = this.buildSlider('sfx', sfxVol);
  box.appendChild(sfxVol);
  this.refs.settingRows.push({ key: 'sfx', node: sfxVol, type: 'slider', slider: sliderB, min: 0, max: 100, step: 5 });

  var animRow = row('Анимации', 'Отключите на слабых ТВ-приставках');
  var animToggle = el('div', 'ac-toggle');
  animRow.appendChild(animToggle);
  box.appendChild(animRow);
  this.refs.settingRows.push({ key: 'animations', node: animRow, type: 'toggle', toggle: animToggle });

  var autoRow = row('Открывать при запуске', 'Показывать календарь сразу после старта Lampa');
  var autoToggle = el('div', 'ac-toggle');
  autoRow.appendChild(autoToggle);
  box.appendChild(autoRow);
  this.refs.settingRows.push({ key: 'autoOpen', node: autoRow, type: 'toggle', toggle: autoToggle });

  var resetRow = el('div', 'ac-set-row ac-set-row--action');
  resetRow.setAttribute('data-focus', '1');
  var rl = el('div', 'ac-set-label');
  var rb = el('b', '', 'Сбросить прогресс');
  var rs = el('span', '', 'Снять отметки со всех открытых подарков');
  rl.appendChild(rb);
  rl.appendChild(rs);
  resetRow.appendChild(rl);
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
  htxt.appendChild(el('div', 'ac-about__ver', 'версия ' + VERSION + ' · 31 день · 8 подборок'));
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
    ['folder', '8 тематических подборок'],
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

/* ------------------------------------------------------------ состояние -- */

Screen.prototype.metaHtml = function (movie, withGenre) {
  var html = '';
  html += '<span>' + movie.y + '</span>';
  if (withGenre) html += '<i></i><span>' + escapeHtml(movie.g) + '</span>';
  html += '<i></i><span class="ac-star">' + icon('star', 15) + escapeHtml(String(movie.v)) + '</span>';
  if (movie.r) html += '<i></i><span>' + movie.r + ' мин</span>';
  return html;
};

Screen.prototype.updateGift = function (day) {
  var cell = this.refs['cell' + day];
  var state = this.refs['state' + day];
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

  if (state) {
    if (isOpened) {
      state.innerHTML = icon('check', 15);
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

/* ------------------------------------------------------------- день/панель -- */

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

// Три постера для коллажа: фильм дня в центре + два соседа из подборки.
Screen.prototype.collageForDay = function (day) {
  var dayMovie = this.movieView(movieByDay(day));
  var coll = collectionForDay(day);
  var others = [];
  if (coll) {
    for (var i = 0; i < coll.films.length; i++) {
      if (coll.films[i] !== dayMovie.id) {
        var m = movieById(coll.films[i]);
        if (m) others.push(this.movieView(m));
      }
    }
  }
  if (others.length < 2) {
    for (var j = 0; j < MOVIES.length && others.length < 2; j++) {
      if (MOVIES[j].id !== dayMovie.id && others.indexOf(MOVIES[j]) < 0) others.push(this.movieView(MOVIES[j]));
    }
  }
  return [others[0], dayMovie, others[1]];
};

Screen.prototype.updateDetail = function () {
  var day = this.selected;
  var canOpen = this.ctx.canOpen(day) || Store.isOpened(day);
  var detail = this.refs.detail;
  var coll = collectionForDay(day);
  var movie = this.movieView(movieByDay(day));

  setText(this.refs.detailSignTxt, 'День ' + day);

  if (!canOpen) {
    addCls(detail, 'is-locked');
    rmCls(detail, 'is-open');
    if (this.refs.detailLockedNum) setText(this.refs.detailLockedNum, String(day));
    setText(this.refs.detailLockedText, 'Подарок откроется ' + this.openDateLabel(day).toLowerCase());
    return;
  }

  rmCls(detail, 'is-locked');
  addCls(detail, 'is-open');

  var posters = this.collageForDay(day);
  var imgs = [this.refs.collageL, this.refs.collageC, this.refs.collageR];
  for (var i = 0; i < 3; i++) {
    var src = posters[i] ? posterUrl(posters[i].p, 'w342') : '';
    if (src && imgs[i].getAttribute('src') !== src) imgs[i].setAttribute('src', src);
  }
  setText(this.refs.collageCap, movie.t);
  setText(this.refs.detailTitle, coll ? coll.title : movie.t);
  setText(this.refs.detailDesc, coll ? coll.desc : movie.tag);
};

Screen.prototype.openDateLabel = function (day) {
  return day + ' декабря ' + new Date().getFullYear();
};

Screen.prototype.detailPrimary = function () {
  if (this.refs.detail && hasCls(this.refs.detail, 'is-locked')) {
    this.ctx.notify('Подарок откроется ' + this.openDateLabel(this.selected).toLowerCase());
    this.ctx.sound('error');
    return;
  }
  var coll = collectionForDay(this.selected);
  if (coll) this.openCollection(coll.id, 'calendar');
};

/* --------------------------------------------------------------- подборки -- */

Screen.prototype.renderCollections = function () {
  var box = this.refs.collGrid;
  box.innerHTML = '';
  this.refs.collCards = [];
  var self = this;
  for (var i = 0; i < COLLECTIONS.length; i++) {
    (function (coll) {
      var card = el('button', 'ac-coll-card');
      card.setAttribute('data-focus', '1');
      card.setAttribute('data-collection', coll.id);

      var mini = el('div', 'ac-coll-card__mini');
      var posters = collectionMovies(coll).slice(0, 3);
      for (var p = 0; p < 3; p++) {
        var ph = el('div', 'ac-coll-card__poster');
        if (posters[p]) {
          var img = el('img');
          img.setAttribute('alt', '');
          img.setAttribute('loading', 'lazy');
          img.setAttribute('decoding', 'async');
          img.setAttribute('src', posterUrl(posters[p].p, 'w342'));
          ph.appendChild(img);
        }
        mini.appendChild(ph);
      }
      card.appendChild(mini);

      var body = el('div', 'ac-coll-card__body');
      body.appendChild(el('span', 'ac-coll-card__title', coll.title));
      body.appendChild(el('span', 'ac-coll-card__count', coll.films.length + ' ' + declOfNum(coll.films.length, ['фильм', 'фильма', 'фильмов'])));
      card.appendChild(body);

      card.addEventListener('click', function () {
        self.openCollection(coll.id, 'collections');
      });
      box.appendChild(card);
      self.refs.collCards.push(card);
    })(COLLECTIONS[i]);
  }
};

Screen.prototype.openCollection = function (id, from) {
  var coll = collectionById(id);
  if (!coll) return;
  this.collectionId = id;
  this.collectionFrom = from || 'calendar';
  this.setView('collection');
  this.renderCollectionPage(coll);
  if (this.ctx.onView) this.ctx.onView('collection');
};

Screen.prototype.renderCollectionPage = function (coll) {
  var self = this;
  var mini = this.refs.collPageMini;
  mini.innerHTML = '';
  var posters = collectionMovies(coll).slice(0, 3);
  for (var p = 0; p < 3; p++) {
    var ph = el('div', 'ac-coll-page__poster');
    if (posters[p]) {
      var img = el('img');
      img.setAttribute('alt', '');
      img.setAttribute('decoding', 'async');
      img.setAttribute('src', posterUrl(posters[p].p, 'w342'));
      ph.appendChild(img);
    }
    mini.appendChild(ph);
  }
  setText(this.refs.collPageTitle, coll.title);
  setText(this.refs.collPageDesc, coll.desc);
  var n = coll.films.length;
  setText(this.refs.collPageCount, n + ' ' + declOfNum(n, ['фильм', 'фильма', 'фильмов']) + ' · 31 день календаря');

  var box = this.refs.collPageFilms;
  box.innerHTML = '';
  this.refs.collFilmCards = [];
  var movies = collectionMovies(coll);
  for (var i = 0; i < movies.length; i++) {
    (function (movie) {
      var card = el('button', 'ac-film-card');
      card.setAttribute('data-focus', '1');
      card.setAttribute('data-id', String(movie.id));
      var ph = el('div', 'ac-film-card__poster');
      var img = el('img');
      img.setAttribute('alt', '');
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');
      img.setAttribute('src', posterUrl(movie.p, 'w342'));
      ph.appendChild(img);
      card.appendChild(ph);
      card.appendChild(el('span', 'ac-film-card__title', movie.t));
      card.appendChild(el('span', 'ac-film-card__meta', movie.y + ' · ★ ' + movie.v));
      card.addEventListener('click', function () {
        self.openFilm(movie);
      });
      box.appendChild(card);
      self.refs.collFilmCards.push(card);
    })(movies[i]);
  }
};

/* ------------------------------------------------------------------ views -- */

Screen.prototype.setView = function (view) {
  var panes = {
    calendar: this.refs.calView,
    collections: this.refs.collView,
    collection: this.refs.collPage,
    favourites: this.refs.favView,
    settings: this.refs.setView,
    about: this.refs.aboutView,
  };
  if (!panes[view]) view = 'calendar';
  this.view = view;

  for (var k in panes) {
    if (!Object.prototype.hasOwnProperty.call(panes, k)) continue;
    if (k === view) addCls(panes[k], 'is-on');
    else rmCls(panes[k], 'is-on');
  }

  var navKey = view === 'collection' ? 'collections' : view;
  for (var v in this.refs.navItems) {
    if (!Object.prototype.hasOwnProperty.call(this.refs.navItems, v)) continue;
    if (v === navKey) addCls(this.refs.navItems[v], 'is-active');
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
  if (view === 'collections') this.renderCollections();
  if (view === 'settings') this.syncSettings();
};

Screen.prototype.renderFavourites = function () {
  var list = Store.favMovies();
  var box = this.refs.favs;
  box.innerHTML = '';
  this.refs.favCards = [];
  if (!list.length) {
    this.refs.favEmpty.style.display = 'flex';
    this.updateFavBadge();
    return;
  }
  this.refs.favEmpty.style.display = 'none';
  var self = this;
  for (var i = 0; i < list.length; i++) {
    (function (movie) {
      var card = el('button', 'ac-fav-card');
      card.setAttribute('data-focus', '1');
      card.setAttribute('data-id', String(movie.id));
      var img = el('img');
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');
      img.setAttribute('alt', movie.t);
      img.setAttribute('src', thumbUrl(movie.p));
      card.appendChild(img);
      card.appendChild(el('span', 'ac-fav-card__t', movie.t));
      card.appendChild(el('span', 'ac-fav-card__m', movie.y + ' · ' + movie.g));
      card.addEventListener('click', function () {
        self.openFilm(movie);
      });
      box.appendChild(card);
      self.refs.favCards.push(card);
    })(list[i]);
  }
  this.updateFavBadge();
};

Screen.prototype.updateFavBadge = function () {
  var count = Store.favs().length;
  if (this.refs.favBadge) {
    setText(this.refs.favBadge, String(count));
    if (count) addCls(this.refs.favBadge, 'is-on');
    else rmCls(this.refs.favBadge, 'is-on');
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
  this.updateFavBadge();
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

/* ------------------------------------------------------------ часы/прогресс -- */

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
  if (this._toastTimers.length > 6) clearTimeout(this._toastTimers.shift());
};

Screen.prototype.updateClock = function () {
  var d = new Date();
  var dateTxt = dateLabel(d);
  if (dateTxt !== this._lastDate) {
    this._lastDate = dateTxt;
    setText(this.refs.dateValue, dateTxt);
  }

  if (d.getMonth() !== 11) {
    var target = new Date(d.getFullYear(), 11, 1, 0, 0, 0, 0);
    var ms = Math.max(0, target.getTime() - d.getTime());
    var days = Math.floor(ms / 86400000);
    var txt = days > 0 ? days + ' ' + declOfNum(days, ['день', 'дня', 'дней']) : countdownText(ms);
    setText(this.refs.clockLabel, 'До открытия календаря:');
    if (txt !== this._lastClock) {
      this._lastClock = txt;
      setText(this.refs.clockValue, txt);
    }
    return;
  }

  var isLast = d.getDate() >= DAYS;
  var msLeft = msToMidnight(d);
  setText(this.refs.clockLabel, isLast ? 'До Нового года:' : 'До следующего подарка:');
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
  this.updateFavBadge();
  if (this.view === 'favourites') this.renderFavourites();
  if (this.view === 'collections') this.renderCollections();
};

/* ---------------------------------------------------------------- layout -- */

Screen.prototype.layout = function () {
  var w = window.innerWidth || 1920;
  var h = window.innerHeight || 1080;
  var scale = Math.min(w / 1920, h / 1080);
  var left = Math.round((w - 1920 * scale) / 2);
  var top = Math.round((h - 1080 * scale) / 2);
  if (this.refs.stage) {
    this.refs.stage.style.transform = 'translate3d(' + left + 'px,' + top + 'px,0) scale(' + scale + ')';
  }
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
  for (var t = 0; t < this._toastTimers.length; t++) clearTimeout(this._toastTimers[t]);
  this._toastTimers = [];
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


/* ======================= 72-collections.js ======================= */
/*******************************************************************************
 * Подборки: данные и вспомогательные функции.
 *
 * Каждый день календаря привязан к тематической подборке (COLLECTIONS).
 * В правой панели показывается коллаж из трёх постеров подборки и её описание,
 * кнопка «Открыть подборку» ведёт на страницу со всеми фильмами коллекции.
 ******************************************************************************/

function collectionById(id) {
  for (var i = 0; i < COLLECTIONS.length; i++) {
    if (COLLECTIONS[i].id === id) return COLLECTIONS[i];
  }
  return null;
}

function collectionForDay(day) {
  day = clamp(toInt(day, 1), 1, DAYS);
  var id = DAY_COLLECTION[day];
  return id ? collectionById(id) : null;
}

function collectionMovies(coll) {
  var out = [];
  if (!coll) return out;
  for (var i = 0; i < coll.films.length; i++) {
    var movie = movieById(coll.films[i]);
    if (movie) out.push(movie);
  }
  return out;
}

// Сколько дней календаря относятся к подборке — для подписи на карточке.
function collectionDaysCount(coll) {
  var n = 0;
  if (!coll) return n;
  for (var day = 1; day <= DAYS; day++) {
    if (DAY_COLLECTION[day] === coll.id) n++;
  }
  return n;
}

// Первый день календаря, который открывает эту подборку.
function collectionFirstDay(coll) {
  if (!coll) return 1;
  for (var day = 1; day <= DAYS; day++) {
    if (DAY_COLLECTION[day] === coll.id) return day;
  }
  return 1;
}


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
/*******************************************************************************
 * Навигация.
 *
 * Один движок фокуса на весь экран: меню (5 пунктов), сетка подарков 6 x 6,
 * панель дня, нижняя строка, подборки, страница подборки, избранное, настройки
 * и оверлей фильма. Слушает keydown (capture) и методы Lampa-контроллера;
 * защита 110 мс убирает двойные срабатывания с двух источников.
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
    this.applyFocus(true, true);
  },

  /* -------------------------------------------------------------- клавиши -- */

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

  /* --------------------------------------------------------- контроллер -- */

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

  /* ------------------------------------------------------------ элементы -- */

  sideEls: function () {
    var s = this.screen;
    return [
      s.refs.navItems.calendar,
      s.refs.navItems.collections,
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
    if (!s.refs.detailActions || hasCls(s.refs.detail, 'is-locked')) return [];
    return [s.refs.detailPrimary];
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
    if (s.view === 'collections') return s.refs.collCards || [];
    if (s.view === 'collection') return s.refs.collFilmCards || [];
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

  /* --------------------------------------------------------------- фокус -- */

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

  /* -------------------------------------------------------------- handle -- */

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
    var col = (day - 1) % 6;
    if (action === 'left') {
      if (col > 0) {
        this.idx = day - 2;
        return true;
      }
      this.setRegion('side', 0, true);
      return false;
    }
    if (action === 'right') {
      if (col < 5 && day < DAYS) {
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
      if (day > 6) {
        this.idx = day - 7;
        return true;
      }
      this.setRegion('side', 0, true);
      return false;
    }
    if (action === 'down') {
      if (day + 6 <= DAYS) {
        this.idx = day + 5;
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
    return false;
  },

  moveDetail: function (action) {
    var els = this.detailEls();
    if (!els.length) {
      this.region = 'grid';
      this.idx = this.screen.selected - 1;
      return true;
    }
    if (action === 'left' || action === 'up') {
      if (action === 'up' && this.idx > 0) {
        this.idx--;
        return true;
      }
      this.region = 'grid';
      this.idx = this.screen.selected - 1;
      return true;
    }
    if (action === 'down') {
      this.region = 'bottom';
      this.idx = 0;
      return true;
    }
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
        this.idx = 3;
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

    var cols = s.view === 'collections' ? 4 : s.view === 'collection' ? 6 : 6;

    if (action === 'left') {
      if (this.idx % cols > 0) {
        this.idx--;
        return true;
      }
      this.region = 'side';
      this.idx = s.view === 'collections' || s.view === 'collection' ? 1 : 2;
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
      this.idx = s.view === 'collections' || s.view === 'collection' ? 1 : 2;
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
      s.detailPrimary();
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

      if (s.view === 'collections') {
        if (s.ctx.sound) s.ctx.sound('select');
        var cid = node.getAttribute('data-collection');
        if (cid) s.openCollection(cid, 'collections');
        return;
      }

      if (s.view === 'collection' || s.view === 'favourites') {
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
    if (action === 'enter') this.activateFocused();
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
    if (s.view === 'collection') {
      var from = s.collectionFrom;
      s.setView(from === 'collections' ? 'collections' : 'calendar');
      if (s.ctx.onView) s.ctx.onView(s.view);
      if (from === 'collections') {
        this.setRegion('view', 0, true);
      } else {
        this.focusGridDay(s.selected, true);
      }
      if (s.ctx.sound) s.ctx.sound('back');
      return;
    }
    if (s.view !== 'calendar') {
      var prev = s.view;
      s.setView('calendar');
      if (s.ctx.onView) s.ctx.onView('calendar');
      this.setRegion('side', prev === 'collections' ? 1 : prev === 'favourites' ? 2 : prev === 'settings' ? 3 : 4, true);
      if (s.ctx.sound) s.ctx.sound('back');
      return;
    }
    if (this.region === 'bottom' || this.region === 'detail') {
      this.focusGridDay(s.selected, true);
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
    } else if (view === 'settings' || view === 'favourites' || view === 'collections' || view === 'collection') {
      if (Nav.viewEls().length) Nav.setRegion('view', 0, true);
      else Nav.setRegion('side', view === 'settings' ? 3 : view === 'favourites' ? 2 : 1, true);
    } else if (view === 'about') {
      Nav.setRegion('side', 4, true);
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

/* ------------------------------------------------ пункт в меню Lampa -- */

var MENU_CLASS = 'ac26-menu-item';
var menuRetryTimer = null;

function acMenuIcon() {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M12 2v20M3.6 6.8l16.8 10.4M20.4 6.8L3.6 17.2"/>' +
    '<path d="M12 6.2l2.6-2.6M12 6.2L9.4 3.6M12 17.8l2.6 2.6M12 17.8l-2.6 2.6"/>' +
    '</svg>'
  );
}

function acMenuOpen() {
  openCalendar();
}

function findMenuList() {
  try {
    if (isFn(document.querySelector)) {
      var direct = document.querySelector('.menu .menu__list') || document.querySelector('.menu__list');
      if (direct) return direct;
    }
  } catch (e) {}
  try {
    var all = isFn(document.querySelectorAll) ? document.querySelectorAll('.menu__list') : [];
    for (var i = 0; i < all.length; i++) return all[i];
  } catch (e2) {}
  return null;
}

function menuButtonMounted() {
  try {
    if (isFn(document.querySelector) && document.querySelector('.' + MENU_CLASS)) return true;
    var all = isFn(document.querySelectorAll) ? document.querySelectorAll('.' + MENU_CLASS) : [];
    return !!(all && all.length);
  } catch (e) {
    return false;
  }
}

// Добавляет один пункт «ADVENT CINEMA» в штатное боковое меню Lampa.
// Сначала пробуем официальный Lampa.Menu.addButton, затем вставляем li в
// .menu .menu__list — так же, как это делают другие плагины этого окружения.
function mountMenuButton() {
  try {
    if (!window.Lampa || !document.body) return false;
    if (menuButtonMounted()) return true;

    if (Lampa.Menu && isFn(Lampa.Menu.addButton)) {
      var row = null;
      try {
        row = Lampa.Menu.addButton(acMenuIcon(), 'ADVENT CINEMA', acMenuOpen);
      } catch (e) {
        row = null;
      }
      if (row) {
        try {
          if (row.classList) row.classList.add(MENU_CLASS);
          else if (isFn(row.addClass)) row.addClass(MENU_CLASS);
        } catch (e2) {}
        return true;
      }
    }

    var list = findMenuList();
    if (!list) return false;

    var li = document.createElement('li');
    li.className = 'menu__item selector ' + MENU_CLASS;

    var ico = document.createElement('div');
    ico.className = 'menu__ico';
    ico.innerHTML = acMenuIcon();
    li.appendChild(ico);

    var text = document.createElement('div');
    text.className = 'menu__text';
    text.appendChild(document.createTextNode('ADVENT CINEMA'));
    li.appendChild(text);

    li.addEventListener('click', acMenuOpen);
    li.addEventListener('keydown', function (e) {
      var code = e.keyCode || e.which;
      if (code === 13) {
        stopEvent(e);
        acMenuOpen();
      }
    });
    // Lampa навигирует по .selector и посылает jQuery-событие hover:enter.
    if (window.$ && isFn(window.$)) {
      try {
        window.$(li).on('hover:enter', acMenuOpen);
      } catch (e3) {}
    }

    list.appendChild(li);
    return true;
  } catch (err) {
    logError('menu', err);
    return false;
  }
}

function ensureMenuButton() {
  if (mountMenuButton()) return;
  if (menuRetryTimer) return;
  var attempts = 0;
  menuRetryTimer = setInterval(function () {
    attempts++;
    if (mountMenuButton() || attempts >= 40) {
      clearInterval(menuRetryTimer);
      menuRetryTimer = null;
    }
  }, 400);
}

function bindMenuEvents() {
  if (window.__acMenuBound) return;
  window.__acMenuBound = true;
  try {
    if (window.Lampa && Lampa.Listener && isFn(Lampa.Listener.follow)) {
      Lampa.Listener.follow('menu', function (e) {
        if (!e || !e.type || e.type === 'end' || e.type === 'start' || e.type === 'render') {
          mountMenuButton();
        }
      });
      Lampa.Listener.follow('app', function (e) {
        if (e && e.type === 'ready') {
          mountMenuButton();
        }
      });
    }
  } catch (e) {
    logError('menu:listener', e);
  }
}
function bootAdventCinema() {
  if (window.__acBooted) {
    bindMenuEvents();
    ensureMenuButton();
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
  bindMenuEvents();

  if (!window.Lampa || !Lampa.Component) return;
  Lampa.Component.add(COMPONENT, AdventCinema);
  ensureMenuButton();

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
