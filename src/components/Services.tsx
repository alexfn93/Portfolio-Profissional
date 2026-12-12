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
        "Análise de custos, formação de preço, controle de margens de lucro, conciliação e apoio ao fechamento gerencial.",
      icon: <HiComputerDesktop className="h-12 w-12" />,
    },
    {
      title: "Análise de Dados & BI",
      description: "Tratamento e cruzamento de bases, indicadores de desempenho (KPIs) e dashboards claros com Excel avançado e Power BI.",
      icon: <HiCommandLine className="h-12 w-12" />,
    },
    {
      title: "Processos & Operações",
      description: "Mapeamento de fluxos, padronização de rotinas administrativas, redução de gargalos e organização de atendimento/backoffice.",
      icon: <HiDevicePhoneMobile className="h-12 w-12" />,
    },
    {
      title: "Automação & Tecnologia",
      description: "Uso de scripts, bancos de dados e ferramentas digitais para eliminar tarefas manuais repetitivas e ganhar produtividade.",
      icon: <HiCloud className="h-12 w-12" />,
    },
    {
      title: "Sistemas & ERP",
      description: "Vivência com rotinas administrativas em sistemas corporativos, cadastros, faturamento e suporte operacional integrado.",
      icon: <HiOutlineGlobeEuropeAfrica className="h-12 w-12" />,
    },
  ]

  return (
    <section className="container mx-auto my-12 max-w-4xl p-4">
      <div className="p-4 text-center">
        <p className="text-sm font-semibold uppercase text-blue-600">
          O que eu entrego na prática
        </p>
        <h2 className="mb-2 font-bold text-blue-900">
          <span className="mr-2 font-headline text-3xl">Áreas</span>
          <span className="font-handwriting text-4xl">de Atuação</span>
        </h2>
        <p className=" text-sm text-gray-600">
          Atuação orientada a dados, eficiência operacional e controle financeiro — conectando análise de processos, planilhas estratégicas e tecnologia para apoiar decisões.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-2 md:flex-row">
        {services.map((service, index) => (
          <div
            className="basis-1/3 rounded-lg bg-blue-700 p-4 text-white"
            key={`service-${index}`}
          >
            <div className="mb-2">{service.icon}</div>
            <h3 className="text-xl font-bold">{service.title}</h3>
            <p className="text-sm">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
