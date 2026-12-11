const faq = [
  {
    question: 'O que é o Hoplias?',
    answer: `<strong>Plataforma em Nuvem para Processamento de Imagens em Metáfase</strong><br/>
      O Hoplias é uma solução em nuvem projetada para o processamento de imagens de metáfase com montagem supervisionada. Cada etapa do processamento pode ser ajustada, permitindo que o usuário refine o resultado com maior precisão.<br/><br/>
      <strong>Personalização Completa</strong><br/>
      A plataforma oferece ferramentas para ajustes manuais que melhoram a qualidade dos resultados, além de um processo de automação que se adapta continuamente às correções e supervisões realizadas pelo usuário.`,
  },
  {
    question: 'Quais espécies o Hoplias monta automaticamente e possui modelos treinados?',
    answer: `<strong>Modelos em Desenvolvimento</strong><br/>
      O Hoplias não possui modelos treinados para todas as espécies. O desenvolvimento de novos modelos ocorre em ciclos, e atualmente já conta com modelos treinados para alguns tipos de peixes, cromossomos humanos e plantas.<br/><br/>
      <strong>Expansão Contínua</strong><br/>
      Modelos adicionais estão em construção, buscando aumentar a precisão e ampliar a cobertura para novas espécies conforme o uso da plataforma e feedback dos usuários.`,
  },
  {
    question: 'Posso usar o Hoplias mesmo sem modelos ideais para minha espécie?',
    answer: `<strong>Treinamento e Aprendizado Contínuo</strong><br/>
      Sim! O Hoplias inicia um novo processo de aprendizado supervisionado à medida que você ajusta e corrige os processos. Com o tempo, os modelos serão ajustados e aprimorados, aumentando a acurácia e melhorando os resultados automaticamente.<br/><br/>
      <strong>Aplicação para Diferentes Espécies</strong><br/>
      Em alguns casos, modelos treinados podem ser utilizados em espécies similares, acelerando o processamento e adaptação ao seu caso.`,
  },
  {
    question: 'O treinamento de modelos usando minhas imagens é seguro?',
    answer: `<strong>Segurança e Privacidade Garantidas</strong><br/>
      No Hoplias, seguimos rigorosas políticas de segurança e privacidade, com foco no anonimato total dos dados. Nenhum dado pessoal é armazenado ou utilizado para identificação.<br/><br/>
      <strong>Conformidade com a LGPD</strong><br/>
      A plataforma está em conformidade com a Lei Geral de Proteção de Dados do Brasil (LGPD), assegurando o tratamento responsável e seguro das informações processadas.`,
  },
  {
    question: 'O resultado automático sem intervenção ou supervisão é confiável?',
    answer: `<strong>Supervisão Recomendada para Melhor Qualidade</strong><br/>
      O Hoplias é uma ferramenta em evolução e, embora ofereça resultados automáticos, sempre recomendamos que o usuário realize supervisões e ajustes para maior confiabilidade nos resultados. O acompanhamento e ajustes aumentam significativamente a qualidade final.`,
  },
  {
    question: 'O sistema corrige sobreposição automaticamente?',
    answer: `<strong>Recursos para Correção Manual</strong><br/>
      Atualmente, o sistema oferece uma ferramenta de contorno/recorte nas etapas iniciais, permitindo ao usuário delinear cromossomos manualmente.<br/><br/>
      <strong>Automação em Desenvolvimento</strong><br/>
      Estamos trabalhando para disponibilizar uma automação de correção de sobreposição em breve. Para guias e instruções, <a href="link_para_guia_delineamento">clique aqui</a>.`,
  },
  {
    question: 'Como realizar a supervisão de imagens com um número alto de cromossomos?',
    answer: `<strong>Gerenciamento por Etapas</strong><br/>
      O Hoplias facilita o acompanhamento através do status de montagem:<br/><br/>
      <ul>
        <li><strong>Planejamento</strong>: organização inicial do processo</li>
        <li><strong>Iniciado</strong>: início da montagem</li>
        <li><strong>Concluído</strong>: montagem finalizada</li>
        <li><strong>Centromero</strong>: detecção de pontos específicos</li>
        <li><strong>Classificação</strong>: categorização dos cromossomos</li>
      </ul><br/>
      <strong>Processo Gradual</strong><br/>
      Cada etapa é salva automaticamente, permitindo que você realize o processo em várias sessões e revise criteriosamente os cromossomos. A pré-análise pode ser realizada de forma rápida, com ajustes detalhados em fases posteriores.`,
  },
];

export default faq;
