import IntroClock from "@/components/intro/IntroClock";

/**
 * Tela de carregamento (~1,7 s) ao entrar ou atualizar a página.
 * Só CSS: aparece já no primeiro quadro e some sozinha, mesmo se o
 * JavaScript falhar. Navegações internas não a mostram de novo.
 * Tempos e cores em globals.css (.agave-preloader*).
 */
export default function Preloader() {
  return (
    <>
      <div aria-hidden="true" className="agave-preloader">
        <div className="agave-preloader-stage">
          <div className="agave-preloader-logo">
            {/* eslint-disable-next-line @next/next/no-img-element -- mesmo arquivo usado na máscara do brilho */}
            <img src="/logo-agave.png" alt="" width={491} height={126} decoding="async" />
            <span className="agave-preloader-shine">
              <span />
            </span>
          </div>
          <div className="agave-preloader-reflection">
            {/* eslint-disable-next-line @next/next/no-img-element -- reflexo espelhado da logo */}
            <img src="/logo-agave.png" alt="" width={491} height={126} decoding="async" />
          </div>
          <span className="agave-preloader-line">
            <span />
          </span>
        </div>
      </div>
      <IntroClock />
    </>
  );
}
