"use client";

import { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error("[JLH GlobalError]", error);
    }
  }, [error]);

  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <title>Erro inesperado — JLH Planejados</title>
        <style>{`
          *, *::before, *::after { box-sizing: border-box; }
          html, body {
            margin: 0;
            padding: 0;
            background-color: #141210;
            color: #F5F2EB;
            font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
            -webkit-font-smoothing: antialiased;
            overflow-x: hidden;
          }
          .jlh-ge-shell {
            position: relative;
            min-height: 100svh;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: calc(env(safe-area-inset-top, 0px) + 28px) clamp(20px, 4vw, 64px) calc(env(safe-area-inset-bottom, 0px) + 28px);
            background-color: #141210;
            background-image: radial-gradient(circle at 46% 48%, rgba(197, 164, 126, 0.095), transparent 58%);
          }
          .jlh-ge-container {
            width: 100%;
            max-width: 1312px;
            margin-inline: auto;
          }
          .jlh-ge-actions {
            display: flex;
            flex-direction: column;
            gap: 14px;
            margin-top: 32px;
          }
          .jlh-ge-btn-primary {
            display: inline-flex;
            align-items: center;
            justify-content: space-between;
            gap: 14px;
            min-height: 54px;
            padding: 8px 8px 8px 24px;
            border-radius: 9999px;
            border: 1px solid rgba(245, 242, 235, 0.85);
            background-color: #F5F2EB;
            color: #141210;
            font-family: inherit;
            font-size: 15px;
            font-weight: 500;
            letter-spacing: -0.01em;
            cursor: pointer;
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.75), 0 12px 30px rgba(0, 0, 0, 0.28);
            transition: background-color 180ms ease, transform 160ms ease;
          }
          .jlh-ge-btn-primary:hover {
            background-color: #FAF8F4;
          }
          .jlh-ge-btn-primary:active {
            transform: scale(0.97);
          }
          .jlh-ge-btn-secondary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            min-height: 54px;
            padding: 0 24px;
            border-radius: 9999px;
            border: 1px solid rgba(245, 242, 235, 0.14);
            background-color: rgba(28, 25, 22, 0.85);
            color: #F5F2EB;
            font-family: inherit;
            font-size: 15px;
            font-weight: 500;
            text-decoration: none;
            transition: border-color 180ms ease, background-color 180ms ease;
          }
          .jlh-ge-btn-secondary:hover {
            border-color: rgba(197, 164, 126, 0.45);
            background-color: #1C1916;
          }
          .jlh-ge-btn-primary:focus-visible,
          .jlh-ge-btn-secondary:focus-visible,
          .jlh-ge-brand-link:focus-visible {
            outline: 2px solid #C5A47E;
            outline-offset: 3px;
          }
          .jlh-ge-footer {
            display: flex;
            flex-direction: column;
            gap: 6px;
            padding-top: 20px;
            border-top: 1px solid rgba(245, 242, 235, 0.1);
            font-size: 12px;
            color: rgba(245, 242, 235, 0.45);
          }
          @media (min-width: 640px) {
            .jlh-ge-actions {
              flex-direction: row;
              align-items: center;
            }
            .jlh-ge-footer {
              flex-direction: row;
              align-items: center;
              justify-content: space-between;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .jlh-ge-btn-primary,
            .jlh-ge-btn-secondary {
              transition: none;
            }
            .jlh-ge-btn-primary:active {
              transform: none;
            }
          }
        `}</style>
      </head>
      <body>
        <div className="jlh-ge-shell">
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "calc(env(safe-area-inset-top, 0px) + 16px)",
              left: 16,
              width: 12,
              height: 12,
              borderTop: "1px solid rgba(197, 164, 126, 0.35)",
              borderLeft: "1px solid rgba(197, 164, 126, 0.35)",
              pointerEvents: "none",
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "calc(env(safe-area-inset-top, 0px) + 16px)",
              right: 16,
              width: 12,
              height: 12,
              borderTop: "1px solid rgba(197, 164, 126, 0.35)",
              borderRight: "1px solid rgba(197, 164, 126, 0.35)",
              pointerEvents: "none",
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: "calc(env(safe-area-inset-bottom, 0px) + 16px)",
              left: 16,
              width: 12,
              height: 12,
              borderBottom: "1px solid rgba(197, 164, 126, 0.35)",
              borderLeft: "1px solid rgba(197, 164, 126, 0.35)",
              pointerEvents: "none",
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: "calc(env(safe-area-inset-bottom, 0px) + 16px)",
              right: 16,
              width: 12,
              height: 12,
              borderBottom: "1px solid rgba(197, 164, 126, 0.35)",
              borderRight: "1px solid rgba(197, 164, 126, 0.35)",
              pointerEvents: "none",
            }}
          />

          <header className="jlh-ge-container">
            <a
              href="/"
              className="jlh-ge-brand-link"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 14,
                textDecoration: "none",
                color: "#F5F2EB",
              }}
            >
              <img
                src="/images/imagem_2026-12-04_001420710.png"
                alt="JLH Planejados — Marcenaria de móveis sob medida"
                width={44}
                height={44}
                style={{
                  width: 44,
                  height: 44,
                  objectFit: "contain",
                  display: "block",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  width: 1,
                  height: 28,
                  backgroundColor: "rgba(197, 164, 126, 0.35)",
                }}
              />
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.22em",
                }}
              >
                JLH PLANEJADOS
              </span>
            </a>
          </header>

          <main
            className="jlh-ge-container"
            style={{ marginBlock: "auto", paddingBlock: 48 }}
          >
            <div style={{ maxWidth: 640 }}>
              <div
                aria-hidden="true"
                style={{
                  width: 128,
                  height: 1,
                  marginBottom: 28,
                  background:
                    "linear-gradient(to right, rgba(197, 164, 126, 0.7), rgba(197, 164, 126, 0.15))",
                }}
              />

              {/* avoid-ai-design-ignore: SD5 */}
              <h1
                style={{
                  margin: 0,
                  fontSize: "clamp(2rem, 4.6vw, 3.25rem)",
                  fontWeight: 600,
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                  color: "#F5F2EB",
                }}
              >
                Algo <span style={{ color: "#C5A47E" }}>interrompeu</span> o
                carregamento.
              </h1>

              <p
                style={{
                  marginTop: 16,
                  marginBottom: 0,
                  maxWidth: "46ch",
                  fontSize: 16,
                  lineHeight: 1.6,
                  color: "rgba(245, 242, 235, 0.7)",
                }}
              >
                Tivemos uma instabilidade inesperada ao carregar o site.
                Recarregue a página ou fale diretamente com a nossa equipe.
              </p>

              <div className="jlh-ge-actions">
                <button
                  type="button"
                  onClick={() => reset()}
                  className="jlh-ge-btn-primary"
                >
                  <span>Recarregar página</span>
                  <span
                    aria-hidden="true"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 36,
                      height: 36,
                      borderRadius: "9999px",
                      backgroundColor: "#141210",
                      color: "#F5F2EB",
                      flexShrink: 0,
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </button>

                <a
                  href="https://wa.me/5511995562828"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="jlh-ge-btn-secondary"
                >
                  <span>Falar no WhatsApp</span>
                  <span aria-hidden="true" style={{ color: "#C5A47E" }}>
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </main>

          <footer className="jlh-ge-container jlh-ge-footer">
            <span>© 2026 JLH Planejados. Todos os direitos reservados.</span>
            <span>
              R. das Américas, 60 — Campo Limpo Paulista · seg–sex 08:00–18:00
            </span>
          </footer>
        </div>
      </body>
    </html>
  );
}
