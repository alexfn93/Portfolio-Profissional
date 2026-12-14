//const anoNascimento = 1993;
//const idade = new Date().getFullYear() - anoNascimento;

//const formação = `Bacharel em Ciências da Computação (2023 - 2026) e Pós-Graduação em Controladoria e Finanças (2023 - 2024)`;
const foco = "Análise de Dados, Controladoria e Finanças";

export default function About() {
  return (
    <section className="container mx-auto my-4 max-w-5xl p-4">
      <div className="relative p-4 text-center">
        <h2 className="relative z-50 mb-2 font-bold text-blue-900">
          <span className="mr-2 font-headline text-3xl">Sobre</span>
          <span className="font-handwriting text-4xl">Mim</span>
        </h2>
        <p className="relative text-sm text-gray-600">
          Olá! Sou Alex Fernandes Nunes, graduado em Ciências da Computação e pós-graduando em Controladoria e Finanças. Minha trajetória une experiência prática em gestão de equipes, rotinas administrativas e eficiência operacional com análise de dados e controle financeiro.

          Ao longo da minha atuação, estruturei processos, acompanhei indicadores de desempenho (KPIs), organizei fluxos operacionais e trabalhei na melhoria de margens e resultados. Hoje, aplico o racícionio lógico da computação junto às ferramentas de controladoria para transformar dados dispersos em diagnósticos claros, precificação estratégica e suporte seguro à tomada de decisão.
  
        </p>
        <div className="absolute left-1/2 top-3 z-0 h-10 w-10 rounded-lg bg-blue-100/40" />
      </div>

      <div className="mx-auto mt-20 max-w-lg">
        <div className="relative w-full rounded-lg bg-blue-100 p-4 pt-16 md:min-h-72 md:py-5 md:ps-52">
          <div className="relative h-full w-full rounded-lg bg-gray-50 p-4">
            <p className="font-handwriting text-lg font-bold">Olá,</p>
            <p>
              <span className="mr-1">Meu nome é</span>
              <span className="font-headline font-bold uppercase text-blue-900">
                Alex Fernandes Nunes
              </span>
            </p>

            <table className="mt-4 w-full text-sm">
              <tbody>
                <tr>
                  <td className="font-headline font-bold uppercase text-blue-900">
                    Foco:
                  </td>
                  <td>{foco}</td>
                </tr>
                <tr>
                  <td className="font-headline font-bold uppercase text-blue-900">
                    Celular:
                  </td>
                  <td>
                    <a
                      href="https://contate.me/alexfullstackdev"
                      target="_blank"
                      className="underline hover:text-blue-800"
                    >
                      +55 21 99919-5737
                    </a>
                  </td>
                </tr>
                <tr>
                  <td className="font-headline font-bold uppercase text-blue-900">
                    Email:
                  </td>
                  <td>
                    <a
                      href="mailto:alexfn.dev.job@gmail.com?subject=&body="
                      target="_blank"
                      className="underline hover:text-blue-800"
                    >
                      alexfn.dev.job@gmail.com
                    </a>
                  </td>
                </tr>
                <tr>
                  <td className="font-headline font-bold uppercase text-blue-900">
                    Endereço:
                  </td>
                  <td>
                    <a
                      href="https://goo.gl/maps/PyNWLN1eQL8VMqxe8"
                      target="_blank"
                      className="underline hover:text-blue-800"
                    >
                      Rio de Janeiro - RJ
                    </a>
                  </td>
                </tr>
                <tr>
                  <td className="font-headline font-bold uppercase text-blue-900">
                    Disponível:
                  </td>
                  <td>
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500"></span>
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="absolute left-1/2 -top-12 h-24 w-24 -translate-x-1/2 overflow-hidden rounded-lg bg-gray-600 bg-[url(https://i.ibb.co/sVtXrvz/Perfil-fundo-azul.png)] bg-cover bg-center md:-left-12 md:top-0 md:h-72 md:w-56 md:translate-x-0"></div>
        </div>
      </div>
    </section>
  )
}
