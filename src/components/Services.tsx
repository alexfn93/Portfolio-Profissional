import {
  HiCommandLine,
  HiComputerDesktop,
  HiDevicePhoneMobile,
  HiCloud,
  HiOutlineGlobeEuropeAfrica,
} from "react-icons/hi2"

export default function Services() {
  const services = [
    {
      title: "Controladoria & Finanças",
      description:
        "Análise de custos, formação de preço, controle de margens, conciliação e fechamento gerencial.",
      icon: <HiComputerDesktop className="h-10 w-10" />,
    },
    {
      title: "Análise de Dados & BI",
      description:
        "Tratamento e cruzamento de bases, KPIs e dashboards com Excel avançado e Power BI.",
      icon: <HiCommandLine className="h-10 w-10" />,
    },
    {
      title: "Processos & Operações",
      description:
        "Mapeamento de fluxos, padronização de rotinas, redução de gargalos e organização de backoffice.",
      icon: <HiDevicePhoneMobile className="h-10 w-10" />,
    },
    {
      title: "Automação & Tech",
      description:
        "Scripts, bancos de dados e ferramentas digitais para eliminar tarefas manuais e ganhar escala.",
      icon: <HiCloud className="h-10 w-10" />,
    },
    {
      title: "Sistemas & ERP",
      description:
        "Rotinas em sistemas corporativos, cadastros, faturamento e suporte operacional integrado.",
      icon: <HiOutlineGlobeEuropeAfrica className="h-10 w-10" />,
    },
  ]

  return (
    <section className="container mx-auto my-12 max-w-5xl p-4">
      <div className="p-4 text-center">
        <p className="text-sm font-semibold uppercase text-blue-600">
          O que eu entrego na prática
        </p>
        <h2 className="mb-2 font-bold text-blue-900">
          <span className="mr-2 font-headline text-3xl">Áreas</span>
          <span className="font-handwriting text-4xl">de Atuação</span>
        </h2>
        <p className="mx-auto max-w-2xl text-sm text-gray-600">
          Atuação orientada a dados, eficiência operacional e controle financeiro — conectando análise de processos, planilhas estratégicas e tecnologia para apoiar decisões.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {services.map((service, index) => (
          <div
            className="flex h-full flex-col rounded-lg bg-blue-700 p-4 text-white"
            key={`service-${index}`}
          >
            <div className="mb-3">{service.icon}</div>
            <h3 className="mb-2 flex min-h-[3rem] items-start text-lg font-bold leading-snug">
              {service.title}
            </h3>
            <p className="text-sm leading-relaxed text-blue-50">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}