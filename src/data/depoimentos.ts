export type Depoimento = {
  slug: string;
  nome: string;
  cargo: string;
  empresa: "Be.Aliant" | "Revizia" | "Paynet";
  selo?: string;
  linkedin: string;
  /** null enquanto a foto não chegar — o card mostra as iniciais. */
  foto: string | null;
  /** O card só aparece no site quando este campo estiver preenchido. */
  texto: string;
};

export const depoimentos: Depoimento[] = [
  {
    slug: "wesley-passos",
    nome: "Wesley Faria Passos",
    cargo: "Customer Support Manager",
    empresa: "Be.Aliant",
    selo: "Gestor",
    linkedin: "https://www.linkedin.com/in/wesleyfariapassos/",
    foto: "/img/depoimentos/wesley-passos.webp",
    texto:
      "Registro meu reconhecimento pelo profissionalismo do Gabriel como Desenvolvedor Front-End Júnior na Be.Aliant. Ele demonstra excelente capacidade técnica, agilidade e domínio das tecnologias, conduz as demandas com rapidez e apresenta soluções para os desafios do dia a dia. Também se destaca pela postura colaborativa, pelo bom humor e pela disposição em contribuir além das suas atribuições. Um profissional importante para o time.",
  },
  {
    slug: "leonardo-leal",
    nome: "Leonardo Leal Araújo",
    cargo: "Desenvolvedor",
    empresa: "Be.Aliant",
    linkedin: "https://www.linkedin.com/in/leonardo-leal-ara%C3%BAjo/",
    foto: "/img/depoimentos/leonardo-leal.webp",
    texto:
      "Trabalhar com o Gabriel é muito bom. Além de ótimo profissional, ele é uma excelente pessoa: fácil de trabalhar, leve no dia a dia e sempre disposto a ajudar. Sempre que eu ou o time precisamos, ele está de prontidão.",
  },
  {
    slug: "thais-fonseca",
    nome: "Thaís Fonseca",
    cargo: "Analista Pleno Tecnologia, Suporte",
    empresa: "Be.Aliant",
    linkedin: "https://www.linkedin.com/in/thaisfdasilva/",
    foto: "/img/depoimentos/thais-fonseca.webp",
    texto: "",
  },
  {
    slug: "gabriel-neves",
    nome: "Gabriel Neves",
    cargo: "Consultor de Customer Success",
    empresa: "Be.Aliant",
    linkedin: "https://www.linkedin.com/in/gabrielwneves/",
    foto: "/img/depoimentos/gabriel-neves.webp",
    texto:
      "Tenho o privilégio de dividir a jornada profissional com o Gabriel, alguém que une competência, integridade e maturidade. Ele não só entrega resultados: inspira confiança e eleva o padrão de excelência por onde passa. Tenho certeza de que ainda vai muito longe.",
  },
  {
    slug: "ricardo-santos",
    nome: "Ricardo A. Santos",
    cargo: "Desenvolvedor",
    empresa: "Revizia",
    linkedin: "https://www.linkedin.com/in/ricardo-asantos/",
    foto: "/img/depoimentos/ricardo-santos.webp",
    texto:
      "Tive o prazer de trabalhar com o Gabriel na Revizia, onde eu atuava no back-end e ele no front-end. Como a maior parte das nossas entregas era feita em conjunto, acompanhei de perto o trabalho dele no dia a dia, e posso dizer que foi uma das parcerias mais produtivas que já tive.",
  },
  {
    slug: "vagner-cavalheri",
    nome: "Vagner Martins Cavalheri",
    cargo: "Desenvolvedor",
    empresa: "Revizia",
    selo: "Mentor",
    linkedin: "https://www.linkedin.com/in/vagner-martins-cavalheri-02a49a97/",
    foto: "/img/depoimentos/vagner-cavalheri.webp",
    texto: "",
  },
  {
    slug: "widiney-interaminense",
    nome: "Widiney Henrique Interaminense",
    cargo: "Front-End Angular Developer",
    empresa: "Revizia",
    selo: "Mentor",
    linkedin: "https://www.linkedin.com/in/widiney-interaminense/",
    foto: "/img/depoimentos/widiney-interaminense.webp",
    texto:
      "Acompanhei o desenvolvimento do Gabriel como estagiário de front-end com foco em Angular. Desde o início, mostrou proatividade, curiosidade técnica e uma capacidade admirável de aprender rápido. Destacou-se pela atenção aos detalhes, pelo código organizado e pelo compromisso com boas práticas, além da ótima comunicação e abertura a feedbacks. Um talento promissor, que recomendo fortemente.",
  },
  {
    slug: "isabela-delgado",
    nome: "Isabela Delgado",
    cargo: "Líder de Sucesso do Cliente, Suporte e Onboarding",
    empresa: "Revizia",
    linkedin: "https://www.linkedin.com/in/isabela-delgado-764289239/",
    foto: "/img/depoimentos/isabela-delgado.webp",
    texto:
      "Tive o prazer de trabalhar com o Gabriel na Revizia e foi muito gratificante acompanhar seu desenvolvimento profissional. Sempre se destacou pela pontualidade, proatividade, dedicação e, principalmente, pela rapidez com que aprendia coisas novas. Está sempre disposto a ajudar e a contribuir com o time, tornando o dia a dia mais leve e colaborativo. Não tenho dúvidas de que terá um futuro profissional brilhante!",
  },
  {
    slug: "guilherme-ferreira",
    nome: "Guilherme Ferreira",
    cargo: "Desenvolvedor",
    empresa: "Paynet",
    linkedin: "https://www.linkedin.com/in/guilherme-f-s/",
    foto: "/img/depoimentos/guilherme-ferreira.webp",
    texto:
      "Tive a oportunidade de trabalhar com o Gabriel, e foi um prazer compartilhar ideias e o ambiente de trabalho com ele. É um profissional muito dedicado, sempre disposto a aprender, com uma facilidade enorme de absorver novos conhecimentos e muito interesse em contribuir e interagir ao longo dos projetos. Recomendo de olhos fechados!",
  },
  {
    slug: "guilherme-zalla",
    nome: "Guilherme Zalla",
    cargo: "Desenvolvedor",
    empresa: "Paynet",
    linkedin: "https://www.linkedin.com/in/guilhermezalla/",
    foto: "/img/depoimentos/guilherme-zalla.webp",
    texto:
      "Trabalhei com o Gabriel no tempo da Paynet e foi um prazer tê-lo como colega de equipe. Sempre demonstrou comprometimento, proatividade e atenção às demandas da empresa, destacando-se pela eficiência, dedicação e disposição para colaborar com a equipe. É um excelente profissional, com quem tive uma ótima experiência de trabalho e que recomendo com confiança.",
  },
];

export const depoimentosPublicados = depoimentos.filter((d) => d.texto.trim().length > 0);
