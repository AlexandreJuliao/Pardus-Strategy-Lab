import type { LegalSection } from "@/components/legal/LegalDoc";
import CookieSettingsButton from "@/components/legal/CookieSettingsButton";
import { LEGAL, SUBPROCESSORS } from "@/lib/legal";

// O texto da Política de Privacidade, por secções. Vive aqui, e não na página,
// porque é usado em dois sítios: a página /privacidade e a janela que a
// Calculadora abre por cima de si própria (components/calculadora), onde não
// se pode sair da página.

export const SECCOES_PRIVACIDADE: LegalSection[] = [
  {
    id: "responsavel",
    title: "Responsável pelo tratamento",
    content: (
      <>
        <p className="lead">
          Esta política explica como são tratados os dados pessoais no âmbito do
          website <strong>{LEGAL.site.replace("https://", "")}</strong> e da
          plataforma de gestão da {LEGAL.tradeName}.
        </p>
        <p>O responsável pelo tratamento dos dados é:</p>
        <ul>
          <li>
            <strong>{LEGAL.legalName}</strong> ({LEGAL.tradeName})
          </li>
          <li>{LEGAL.status}</li>
          <li>NIF: {LEGAL.nif}</li>
          <li>Morada: {LEGAL.address}</li>
          <li>
            Contacto:{" "}
            <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>
            {" · "}
            {LEGAL.phone}
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "ambito",
    title: "A quem se aplica",
    content: (
      <>
        <p>Esta política cobre três grupos de pessoas:</p>
        <ul>
          <li>
            <strong>Visitantes do website</strong>: quem navega ou preenche o
            formulário de contacto.
          </li>
          <li>
            <strong>Clientes e potenciais clientes</strong>: quem contrata ou
            avalia os nossos serviços.
          </li>
          <li>
            <strong>Titulares de contas geridas</strong>: clientes que nos
            autorizam a gerir as suas páginas e contas de redes sociais e
            publicidade (Meta/Facebook/Instagram, LinkedIn, TikTok) através da
            nossa plataforma.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "dados",
    title: "Que dados recolhemos",
    content: (
      <>
        <h3>Do website</h3>
        <ul>
          <li>
            Dados de contacto que nos dás no formulário: nome, telemóvel, email,
            o nome e a localidade do teu negócio e, se quiseres, o site ou
            Instagram e a mensagem que escreves.
          </li>
          <li>
            A origem do pedido: a página onde o preencheste e, quando chegas por
            um anúncio, a campanha que te trouxe (parâmetros do endereço). Não
            guardamos nada no teu browser para isso.
          </li>
          <li>
            Se usares a <strong>Calculadora de Crescimento</strong>{" "}
            (pardus-lab.com/calculadora): o primeiro nome, o nome do negócio, o
            email, o telemóvel e as respostas sobre o negócio (área, tamanho da
            equipa, o que já tem, como chegam os clientes, volume e valor médio
            das vendas, onde perde tempo, prioridades e intenção de investimento),
            mais o texto e a hora do consentimento que deste. Usamo-los para
            preparar o diagnóstico, enviá-lo por email, preparar
            um relatório sobre o teu negócio e falar contigo sobre o pedido.
          </li>
          <li>
            Para preparar a conversa, consultamos informação pública sobre o
            teu negócio: site, perfil no Google, redes sociais e anúncios.
          </li>
          <li>
            Se nos deres o teu telemóvel, a nossa <strong>assistente virtual</strong>{" "}
            (com inteligência artificial) pode escrever-te pelo WhatsApp sobre o
            teu pedido: algumas perguntas para preparar a conversa e marcar uma
            reunião. Guardamos essa conversa junto do teu pedido. Podes pedir
            para falar com uma pessoa a qualquer momento, ou escrever{" "}
            <strong>PARAR</strong> para não voltarmos a contactar-te.
          </li>
          <li>
            Dados técnicos mínimos de funcionamento e de segurança (ex.: tipo de
            dispositivo, páginas visitadas), conforme a secção de{" "}
            <a href="#cookies">Cookies</a>.
          </li>
        </ul>
        <h3>Das integrações de redes sociais e publicidade</h3>
        <p>
          Quando um cliente nos autoriza (via início de sessão seguro / OAuth) a
          gerir os seus ativos, acedemos apenas ao necessário para prestar o
          serviço:
        </p>
        <ul>
          <li>
            Identificadores e tokens de acesso das contas/páginas autorizadas.
          </li>
          <li>
            Conteúdos e publicações que criamos ou agendamos em nome do titular.
          </li>
          <li>
            Métricas e estatísticas das páginas, publicações e campanhas
            (insights) para reporte.
          </li>
          <li>
            Quando o cliente usa <strong>anúncios de geração de contactos</strong>{" "}
            (Lead Ads), os dados submetidos pelos interessados nesses formulários
            — tipicamente nome, email e telefone —, que entregamos ao cliente
            titular da campanha e usamos exclusivamente para esse fim.
          </li>
          <li>
            Quando o cliente ativa funcionalidades de{" "}
            <strong>mensagens automáticas / chatbot</strong>, as mensagens
            trocadas nas páginas ou contas autorizadas, usadas
            exclusivamente para responder e prestar apoio em nome do titular.
          </li>
        </ul>
        <p>
          Recolhemos apenas o necessário para o serviço, nunca acedemos a contas
          sem autorização expressa do respetivo titular, e não usamos estes
          dados para qualquer finalidade além da prestação do serviço a esse
          titular.
        </p>
      </>
    ),
  },
  {
    id: "finalidades",
    title: "Finalidades e bases legais",
    content: (
      <>
        <ul>
          <li>
            <strong>Responder a contactos e pedidos</strong>, incluindo pelo
            WhatsApp com o apoio de uma assistente virtual, e até dois lembretes
            se ainda não tivermos conseguido falar contigo. Base: diligências
            pré-contratuais / interesse legítimo.
          </li>
          <li>
            <strong>Enviar o resultado da Calculadora de Crescimento</strong>{" "}
            (o diagnóstico e, depois, um relatório) e contactar-te por email e
            WhatsApp sobre esse pedido. Base: consentimento, dado na caixa do
            último passo e revogável a qualquer momento (pelo link
            «Deixar de receber» nos emails, escrevendo PARAR no WhatsApp ou para
            o nosso email).
          </li>
          <li>
            <strong>Prestar os serviços contratados</strong> (gestão de redes,
            publicidade, desenvolvimento). Base: execução do contrato.
          </li>
          <li>
            <strong>Gerir contas de redes sociais e campanhas</strong> em nome
            dos clientes. Base: execução do contrato com o cliente, que é o
            titular/controlador desses dados.
          </li>
          <li>
            <strong>Comunicações de marketing</strong> (quando aplicável). Base:
            consentimento, revogável a qualquer momento.
          </li>
          <li>
            <strong>Cumprir obrigações legais</strong> (ex.: faturação,
            contabilidade). Base: obrigação legal.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "meta",
    title: "Uso das plataformas Meta, LinkedIn e TikTok",
    content: (
      <>
        <p>
          A nossa plataforma usa as APIs oficiais da Meta (Facebook e Instagram),
          do LinkedIn e do TikTok para gerir os ativos que os clientes nos
          autorizam.
        </p>
        <ul>
          <li>
            Usamos os dados obtidos por estas APIs <strong>exclusivamente</strong>{" "}
            para prestar o serviço ao titular da conta (publicar, agendar, medir
            resultados e reportar).
          </li>
          <li>
            <strong>Não vendemos</strong> dados obtidos por estas plataformas nem
            os usamos para publicidade própria não relacionada.
          </li>
          <li>
            Cumprimos os termos e políticas de cada plataforma, incluindo as{" "}
            <em>Meta Platform Terms</em> e as <em>Developer Policies</em>.
          </li>
          <li>
            O acesso pode ser revogado pelo titular a qualquer momento nas
            definições da respetiva rede social, ou por pedido a nós (ver{" "}
            <a href="/eliminacao-de-dados">Eliminação de Dados</a>).
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "subprocessadores",
    title: "Com quem partilhamos dados",
    content: (
      <>
        <p>
          Não vendemos dados pessoais. Recorremos a prestadores de serviços
          (subprocessadores) que os tratam por nossa conta, sob contrato e apenas
          para as finalidades acima:
        </p>
        <ul>
          {SUBPROCESSORS.map((s) => (
            <li key={s.name}>
              <strong>{s.name}</strong>: {s.purpose} ({s.location}).
            </li>
          ))}
        </ul>
        <p>
          Podemos ainda divulgar dados quando exigido por lei ou por autoridade
          competente.
        </p>
      </>
    ),
  },
  {
    id: "transferencias",
    title: "Transferências internacionais",
    content: (
      <p>
        Sempre que um subprocessador trate dados fora do Espaço Económico
        Europeu, essa transferência é feita com salvaguardas adequadas,
        tipicamente as <strong>Cláusulas Contratuais-Tipo</strong> aprovadas pela
        Comissão Europeia, garantindo um nível de proteção equivalente ao do
        RGPD.
      </p>
    ),
  },
  {
    id: "conservacao",
    title: "Durante quanto tempo guardamos",
    content: (
      <ul>
        <li>
          Contactos do website, incluindo os pedidos da Calculadora de
          Crescimento e as respetivas respostas: até 24 meses após o último
          contacto, salvo se resultar uma relação contratual.
        </li>
        <li>
          Dados de clientes e faturação: pelo prazo legal aplicável (em regra, 10
          anos para documentos fiscais).
        </li>
        <li>
          Tokens e dados de contas geridas: enquanto durar a autorização; são
          eliminados quando o serviço termina ou o acesso é revogado.
        </li>
        <li>
          Contactos recebidos por Lead Ads: enquanto durar o contrato com o
          cliente titular da campanha, ou até pedido de eliminação do próprio
          titular dos dados.
        </li>
      </ul>
    ),
  },
  {
    id: "direitos",
    title: "Os teus direitos",
    content: (
      <>
        <p>Ao abrigo do RGPD, tens direito a:</p>
        <ul>
          <li>Aceder aos teus dados e obter uma cópia;</li>
          <li>Retificar dados incorretos ou desatualizados;</li>
          <li>Apagar os teus dados (&quot;direito a ser esquecido&quot;);</li>
          <li>Limitar ou opor-te a determinados tratamentos;</li>
          <li>Portabilidade dos dados;</li>
          <li>Retirar o consentimento a qualquer momento.</li>
        </ul>
        <p>
          Para exercer qualquer destes direitos, escreve para{" "}
          <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>.
          Tens também o direito de apresentar reclamação à autoridade de
          controlo: {LEGAL.supervisoryAuthority}.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    content: (
      <>
        <p>
          Usamos cookies essenciais ao funcionamento do site e,{" "}
          <strong>só se aceitares</strong> no aviso que aparece na primeira
          visita, ferramentas de medição e de publicidade:
        </p>
        <ul>
          <li>
            <strong>Meta Pixel</strong> (Meta Platforms Ireland): medir e
            otimizar os nossos anúncios no Facebook e no Instagram e mostrá-los
            a quem já visitou o site. Cookies <code>_fbp</code> e{" "}
            <code>_fbc</code>, durante 90 dias.
          </li>
          <li>
            <strong>Google Analytics 4</strong> (Google Ireland): estatísticas
            de visitas. Cookies <code>_ga</code> e <code>_ga_…</code>, durante 2
            anos.
          </li>
          <li>
            <strong>Google Ads</strong> (Google Ireland): medir que anúncios do
            Google trazem clientes. Não usa cookies no teu navegador: se
            chegaste por um anúncio Google, o identificador do clique
            (<code>gclid</code>) segue com o teu pedido e, quando o contacto
            avança (reunião, proposta ou cliente), comunicamos ao Google Ads
            esse identificador e a data. Nunca o teu nome, email ou telemóvel.
          </li>
        </ul>
        <p>
          Se não aceitares, nenhuma destas ferramentas é carregada no teu
          navegador.
        </p>
        <p>
          Na Calculadora de Crescimento guardamos no armazenamento da sessão do
          navegador (<code>sessionStorage</code>) um identificador aleatório,
          que não diz quem és e se apaga ao fechar o separador. Serve para
          juntar os passos da mesma visita (contar quantas pessoas chegam a
          cada passo) e para ligar as respostas ao pedido que envias. É
          essencial ao funcionamento da Calculadora.
        </p>
        <p>
          Usamos ainda o <strong>PostHog</strong> (servidores na União
          Europeia) em modo sem cookies: não guarda nada no teu navegador e
          conta visitas de forma agregada.
        </p>
        <p>
          Quando envias um pedido de contacto sem teres aceitado os cookies, o
          nosso servidor avisa o Google Analytics de que entrou um pedido: só o
          formulário e a página de origem, com um identificador aleatório e sem
          dados teus. Serve para sabermos quantos contactos o site gera, e nada
          fica guardado no teu navegador.
        </p>
        <p>
          Quando envias um pedido de contacto (no formulário ou na Calculadora
          de Crescimento), o nosso servidor comunica-o também à Meta, pela{" "}
          <strong>Conversions API</strong>, mesmo que não tenhas aceitado os
          cookies. Seguem o teu email, nome, telemóvel e país, cada um
          transformado num código irreversível (hash SHA-256) que a Meta compara
          com as contas de Facebook e Instagram, mais o endereço IP, o tipo de
          navegador, a página e o nome do formulário; nada mais do que
          preencheste (mensagem, negócio ou respostas da Calculadora). Os
          identificadores do Meta Pixel (<code>_fbp</code> e <code>_fbc</code>)
          só seguem se tiveres aceitado os cookies. Serve para sabermos que
          anúncios trazem contactos e para a Meta aprender a quem os mostrar.
          Base: interesse legítimo. Podes opor-te escrevendo para{" "}
          <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>; se
          preferires que nada siga para a Meta, fala connosco por email ou
          telefone em vez de usares o formulário.
        </p>
        <p>
          A tua escolha fica guardada num cookie essencial,{" "}
          <code>pardus_consent_v2</code>, durante 6 meses; depois disso voltamos a
          perguntar. Podes mudar a tua escolha a qualquer momento em
          «Definições de cookies», no rodapé, ou{" "}
          <CookieSettingsButton className="text-gold underline underline-offset-2 hover:text-gold-bright">
            aqui
          </CookieSettingsButton>
          . Se recusares depois de teres aceitado, apagamos do teu navegador os
          cookies do Meta Pixel e do Google Analytics.
        </p>
      </>
    ),
  },
  {
    id: "seguranca",
    title: "Segurança",
    content: (
      <p>
        Aplicamos medidas técnicas e organizativas adequadas (encriptação em
        trânsito via HTTPS, controlo de acessos, autenticação e minimização de
        dados) para proteger a informação contra acesso, perda ou divulgação não
        autorizados.
      </p>
    ),
  },
  {
    id: "alteracoes",
    title: "Alterações a esta política",
    content: (
      <p>
        Podemos atualizar esta política para refletir mudanças legais ou nos
        nossos serviços. A versão em vigor é sempre a publicada nesta página, com
        a data de atualização indicada no índice.
      </p>
    ),
  },
];

