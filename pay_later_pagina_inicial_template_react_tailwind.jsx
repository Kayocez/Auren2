import React from "react";

// PayLater - Landing page template inspirado em floapay.pt
// Uso: coloque este ficheiro num projeto React (Vite/CRA/Next) com TailwindCSS.
// Backend: API REST para simular ofertas, aplicação, e KYC (ver notas no final deste ficheiro).

export default function PayLaterHome() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Top Nav */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-pink-500 rounded-md flex items-center justify-center text-white font-bold">PL</div>
            <nav className="hidden md:flex gap-6 text-sm">
              <a className="hover:underline" href="#produtos">Produtos</a>
              <a className="hover:underline" href="#vantagens">Vantagens</a>
              <a className="hover:underline" href="#clientes">Clientes</a>
              <a className="hover:underline" href="#contacto">Contacto</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <a className="text-sm" href="#parceiros">Quero ser parceiro</a>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm">Iniciar sessão</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Pagamento parcelado simples para aumentar as suas vendas</h1>
            <p className="mt-6 text-lg text-gray-600">Ofereça aos seus clientes a possibilidade de pagar em 3 ou 4 prestações sem fricção. Integração rápida, UX testada e conversões melhores.</p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="#demo" className="inline-flex items-center justify-center px-6 py-3 bg-indigo-600 text-white rounded-md shadow">Solicitar demonstração</a>
              <a href="#produtos" className="inline-flex items-center justify-center px-6 py-3 border rounded-md">Ver produtos</a>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="font-semibold">+25% Ticket médio</dt>
                <dd className="text-gray-500">Média observada em retalhistas parceiros</dd>
              </div>
              <div>
                <dt className="font-semibold">Integração em <br/> dias</dt>
                <dd className="text-gray-500">SDKs e API REST simples</dd>
              </div>
            </dl>
          </div>

          {/* Mockup / Calculator */}
          <div className="bg-gray-50 rounded-2xl p-6 shadow-md">
            <div className="mb-4">
              <h3 className="text-xl font-semibold">Simule o parcelamento</h3>
              <p className="text-sm text-gray-500">Introduza o valor do carrinho e veja as opções.</p>
            </div>
            <InstallmentSimulator />
          </div>
        </div>
      </section>

      {/* Produtos / Vantagens */}
      <section id="produtos" className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold">Soluções de pagamento</h2>
        <p className="mt-3 text-gray-600">Modalidades adaptadas ao seu negócio: 3x, 4x, mini-crédito, soluções para POS e call centers.</p>

        <div id="vantagens" className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard title="Checkout simples" desc="UX testada para conversões superiores e fricção mínima." />
          <FeatureCard title="Risco e crédito" desc="Análise de risco em tempo real com scoring e integração de data providers." />
          <FeatureCard title="Suporte 24/7" desc="Gestão de clientes e suporte integrado para merchant e consumidor." />
        </div>
      </section>

      {/* Testemunhos */}
      <section id="clientes" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-2xl font-bold">O que os nossos parceiros dizem</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Testimonial name="Paulo Pimenta" role="CEO - Kuanto Kusta" text="A integração foi muito simples e as conversões subiram." />
            <Testimonial name="Carlos Sousa" role="Administrador - iStore" text="Excelente nível de segurança nas transações." />
            <Testimonial name="Florent M-B" role="Cdiscount" text="70% dos clientes utilizam a solução para compras maiores." />
          </div>
        </div>
      </section>

      {/* CTA / Contacto */}
      <footer id="contacto" className="bg-indigo-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-2xl font-bold">Pronto para aumentar as vendas?</h4>
            <p className="mt-2 text-sm opacity-90">Contacte a nossa equipa e peça uma demonstração personalizada.</p>
          </div>
          <div className="flex gap-4">
            <a href="#demo" className="bg-white text-indigo-700 px-5 py-3 rounded-md font-semibold">Quero saber mais</a>
            <a href="#parceiros" className="border border-white px-5 py-3 rounded-md">Seja parceiro</a>
          </div>
        </div>
      </footer>

      <div className="text-center text-xs text-gray-400 py-6">Um crédito compromete-o e deve ser reembolsado. Verifique as suas capacidades de reembolso antes de se comprometer.</div>
    </div>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-gray-500 text-sm">{desc}</p>
    </div>
  );
}

function Testimonial({ name, role, text }) {
  return (
    <blockquote className="bg-gray-50 p-6 rounded-lg shadow-sm">
      <p className="text-gray-700">“{text}”</p>
      <footer className="mt-4 text-sm text-gray-500">{name} — {role}</footer>
    </blockquote>
  );
}

function InstallmentSimulator() {
  const [amount, setAmount] = React.useState(250);
  const plans = [
    { id: '3x', installments: 3, apr: 0 },
    { id: '4x', installments: 4, apr: 0 },
  ];

  return (
    <div>
      <label className="block text-sm text-gray-600">Valor do carrinho (€)</label>
      <input
        type="range"
        min={50}
        max={2000}
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        className="w-full mt-3"
      />
      <div className="mt-2 flex items-center justify-between text-sm">
        <span>€{amount}</span>
        <span className="text-gray-500">Limites 50€ - 2000€</span>
      </div>

      <div className="mt-4 space-y-3">
        {plans.map((p) => (
          <div key={p.id} className="p-3 rounded-md border flex items-center justify-between">
            <div>
              <div className="font-medium">{p.installments}x</div>
              <div className="text-xs text-gray-500">APR {p.apr}% • Sem juros (exemplo)</div>
            </div>
            <div className="text-sm font-semibold">€{(amount / p.installments).toFixed(2)}/mês</div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-3">
        <button className="flex-1 bg-indigo-600 text-white py-2 rounded-md">Aplicar a esta opção</button>
        <button className="flex-1 border py-2 rounded-md">Saber mais</button>
      </div>
    </div>
  );
}

/*
  NOTAS IMPORTANTES (back-end, segurança e legal):

  1) Integração com PSP/Issuer: para um serviço real semelhante a Floa/Klarna terá de integrar com instituições financeiras
     ou bancos (parceiros emissores) e provedores de gateway de pagamentos (Stripe, Adyen) dependendo do modelo.

  2) Requisitos legais e licenciamento: serviços de crédito exigem licenciamento nacional/europeu (e.g. autorização de instituição
     de crédito ou instituição de pagamento/credíticia). Consulte um advogado/regulador.

  3) KYC e AML: implemente verificação de identidade (eIDAS, documento + selfie) e listagens PEP/Sanções.

  4) PCI-DSS: se armazenar dados de cartões ou processar pagamentos, cumpra PCI-DSS ou use tokenização com PSP.

  5) Back-end exemplo (simplificado):

     - /api/simulate POST { amount } -> devolve planos e prestações
     - /api/apply POST { customer, plan, documents } -> inicia fluxo de KYC + scoring
     - /api/webhook/payment POST -> recebe notificações do PSP

     Tech stack recomendado (inicial): Node.js + Express + PostgreSQL + Redis + Docker + Keycloak/3rd party ID verification.

  6) Logs, monitorização, e proteção: rate-limiting, WAF, encriptação at-rest, backups e alerting.

  7) Roadmap técnico mínimo:
     - MVP: Landing + Simulador + Formulário de contacto
     - Fase 2: Integração PSP (tokenização), API merchant, dashboard merchant
     - Fase 3: Motor de scoring, KYC automatizado, regras de fraude

  Se quiser, posso gerar também:
   • O repositório completo (estrutura de pastas) para frontend + backend
   • Código do backend em Express (endpoints + migrações SQL)
   • Scripts Docker Compose para dev
   • Plano de compliance e checklist técnico

  Diga qual(is) desses itens quer que eu gere a seguir e eu crio ficheiros prontos para copiar/colar.
*/
