export default function FloripaTransferSite() {
  const services = [
    {
      title: 'Transfer Aeroporto',
      desc: 'Transporte confortável e pontual entre o aeroporto, hotéis, pousadas e praias de Florianópolis.',
    },
    {
      title: 'Passeios pela Ilha',
      desc: 'Conheça os melhores pontos turísticos, praias e mirantes com quem realmente conhece a ilha.',
    },
    {
      title: 'Motorista Particular',
      desc: 'Atendimento executivo para eventos, viagens, restaurantes e deslocamentos personalizados.',
    },
  ];

  const destinations = [
    'Jurerê Internacional',
    'Campeche',
    'Ingleses',
    'Lagoa da Conceição',
    'Canasvieiras',
    'Barra da Lagoa',
  ];

  return (
    <div className="min-h-screen bg-white text-gray-600">
      {/* HERO */}
      <section className="relative bg-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img
  src="https://images.unsplash.com/photo-1619546952812-520e98064a52?q=80&w=1600&auto=format&fit=crop"
  alt="Ponte Hercílio Luz"
  className="w-full h-full object-cover brightness-75"
/>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <p className="uppercase tracking-[3px] text-xl md:text-2xl font-bold text-white mb-4">
              Rodrigo UPER Transfer e viagens  em Florianópolis
            </p>

         <h1 className="text-4xl md:text-6xl font-bold leading-relaxed mb-6">
  Conforto, segurança <br />
  e experiência local.
</h1>

<p className="text-xl text-gray-200">
  Morador da ilha desde 2020 <br />
  Mais de 7000 viagens Uber/99.
</p>
            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              EX segurança do gugu e rodrigo faro da tv record,<br />cursos de escolta ,<br />atendimento vip e mais.
              Motorista experiente ,com direção defensiva ,empatia,etica e educação</p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/5500000000000"
                className="bg-green-500 hover:bg-green-600 transition px-8 py-4 rounded-2xl font-semibold text-lg"
              >
                Solicitar uma viagem ou Transfer
              </a>

              <a
                href="#servicos"
                className="border border-white hover:bg-white hover:text-black transition px-8 py-4 rounded-2xl font-semibold text-lg"
              >
                Ver Serviços disponiveis 
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200&auto=format&fit=crop"
            alt="Motorista Executivo"
            className="rounded-3xl shadow-2xl w-full h-[350px] object-cover"
          />
        </div>

        <div>
          <p className="text-blue-600 font-semibold mb-4 uppercase tracking-[3px]">
            Sobre o Serviço
          </p>

          <h2 className="text-4xl font-bold mb-6">
            Atendimento profissional para turistas e moradores.
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Atendimento personalizado para quem busca conforto, pontualidade e tranquilidade em Florianópolis.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Conhecimento completo da ilha, trânsito, horários de pico, praias e roteiros turísticos.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-100 rounded-2xl p-5">
              <h3 className="text-3xl font-bold">3+</h3>
              <p className="text-gray-600">Anos de experiência</p>
            </div>

            <div className="bg-gray-100 rounded-2xl p-5">
              <h3 className="text-3xl font-bold">100%</h3>
              <p className="text-gray-600">Atendimento personalizado</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="bg-gray-100 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold uppercase tracking-[3px] mb-3">
              Serviços
            </p>

            <h2 className="text-5xl font-bold mb-6">
              O que oferecemos
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition"
              >
                <h3 className="text-2xl font-bold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINOS */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-blue-600 font-semibold uppercase tracking-[3px] mb-3">
            Destinos
          </p>

          <h2 className="text-5xl font-bold">
            Principais regiões atendidas
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {destinations.map((place, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-black to-gray-800 text-white rounded-3xl p-8 text-center text-2xl font-semibold shadow-xl"
            >
              {place}
            </div>
          ))}
        </div>
      </section>

      {/* FORMULÁRIO */}
      <section className="bg-black text-white py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-[3px] text-gray-400 mb-4">
              Solicite um orçamento
            </p>

            <h2 className="text-5xl font-bold mb-6 leading-tight">
              Reserve seu transfer agora.
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed">
              Atendimento rápido via WhatsApp para reservas, dúvidas e agendamentos.
            </p>
          </div>

          <div className="bg-white text-black rounded-3xl p-8 shadow-2xl">
            <form className="space-y-5">
              <input
                type="text"
                placeholder="Seu nome"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="text"
                placeholder="WhatsApp"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="text"
                placeholder="Origem"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="text"
                placeholder="Destino"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none"
              />

              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 transition text-white py-4 rounded-2xl font-bold text-lg"
              >
                Solicitar Orçamento
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 text-gray-400 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h3 className="text-white text-2xl font-bold mb-2">
              Floripa Transfer
            </h3>

            <p>
              Transporte executivo em Florianópolis.
            </p>
          </div>

          <div>
            <p>WhatsApp: (48) 99999-9999</p>
            <p>Florianópolis - SC</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
