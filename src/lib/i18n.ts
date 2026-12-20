"use client";

import { useEffect, useState } from "react";
import { EbookItem } from "@/data/catalog";

export type Lang = "pt" | "es";

function readLangFromBrowser(): Lang {
  if (typeof window === "undefined") return "pt";
  try {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang")?.toLowerCase();
    if (qLang === "pt" || qLang === "es") {
      document.cookie = `cdc_lang=${qLang}; path=/; max-age=31536000; SameSite=Lax`;
      localStorage.setItem("cdc_lang", qLang);
      return qLang;
    }
    const match = document.cookie.match(/(?:^|;\s*)cdc_lang=(pt|es)/);
    if (match && (match[1] === "pt" || match[1] === "es")) {
      return match[1];
    }
    const stored = localStorage.getItem("cdc_lang");
    if (stored === "pt" || stored === "es") return stored;
    if (navigator.language?.toLowerCase().startsWith("es")) return "es";
  } catch {}
  return "pt";
}

export function setSiteLang(lang: Lang) {
  if (typeof window === "undefined") return;
  try {
    document.cookie = `cdc_lang=${lang}; path=/; max-age=31536000; SameSite=Lax`;
    localStorage.setItem("cdc_lang", lang);
    document.documentElement.lang = lang === "es" ? "es" : "pt-BR";
    window.dispatchEvent(new CustomEvent("cdc_lang_change", { detail: lang }));
  } catch {}
}

export function useLang(): [Lang, (l: Lang) => void] {
  const [lang, setLangState] = useState<Lang>("pt");

  useEffect(() => {
    const initial = readLangFromBrowser();
    setLangState(initial);
    document.documentElement.lang = initial === "es" ? "es" : "pt-BR";

    const handler = (e: Event) => {
      const next = (e as CustomEvent<Lang>).detail;
      if (next === "pt" || next === "es") setLangState(next);
    };
    window.addEventListener("cdc_lang_change", handler);
    return () => window.removeEventListener("cdc_lang_change", handler);
  }, []);

  const update = (next: Lang) => {
    setLangState(next);
    setSiteLang(next);
  };

  return [lang, update];
}

export const UI_TEXT = {
  pt: {
    navVitrine: "Vitrine",
    navCatalogo: "Catálogo",
    navCombo: "Combo",
    navDuvidas: "Dúvidas",
    navPaginas: "Espie por dentro",
    navDescricao: "Descrição",
    navAvaliacoes: "Avaliações",
    minhaConta: "Minha Conta",
    sacola: "Sacola",
    comprarAgora: "Comprar agora →",
    comprarAgoraShort: "Comprar agora",
    abrindoPagamento: "Abrindo pagamento...",
    naSacola: "✓ Na sacola",
    addSacola: "+ Sacola",
    addSacolaLong: "+ Adicionar à sacola",
    verSacola: "✓ Na sacola (ver sacola)",
    verPaginasDetalhes: "Ver páginas e detalhes →",
    verDetalhes: "Ver detalhes",
    espiarPaginasAvaliacoes: "Espiar páginas e avaliações →",
    verArrow: "Ver →",
    pausar: "Pausar",
    continuar: "Continuar",
    pausarVitrine: "Pausar vitrine",
    continuarVitrine: "Continuar vitrine",
    colecaoCompleta: "Coleção Completa",
    conhecaTodos: "Conheça Todos os E-books",
    lojaDigital: "Loja Digital",
    escolhaProximoGuia: "Escolha o Seu Próximo Guia",
    buscarPlaceholder: "Buscar por Tarot, Numerologia, Mãos...",
    pdfImediato: "PDF imediato",
    melhorCustoBeneficio: "Melhor Custo-Benefício",
    comboTitulo: "2 E-books + 1 Caderno de Anotações para Imprimir",
    comboDesc:
      "Leve os guias completos e o Caderno de Anotações em um único pagamento e receba tudo liberado na sua biblioteca imediatamente.",
    comboDescCurta:
      "Leve 100 Tiragens + 78 Arcanos + Caderno de Tiragens com desconto especial.",
    ofertaEspecialSite: "Oferta Especial do Site",
    de: "De",
    queroCombo: "Quero o Combo Completo →",
    perguntasFrequentes: "Perguntas Frequentes",
    suporte: "Suporte",
    politicaPrivacidade: "Política de Privacidade",
    termosUso: "Termos de uso",
    atendimento: "Atendimento",
    suaSacola: "Sua Sacola",
    pagamentoUnicoStripe: "Pagamento único seguro via Stripe",
    sacolaVazia: "Sua sacola está vazia.",
    continuarExplorando: "Continuar explorando",
    total: "Total",
    finalizarStripe: "Finalizar tudo na Stripe →",
    redirecionandoStripe: "Redirecionando para Stripe...",
    removidoSacola: "Removido da sacola.",
    adicionadoSacola: "Adicionado à sacola!",
    erroConexao: "Erro de conexão ao iniciar o pagamento.",
    inicio: "Início",
    espiarPaginasBtn: (n: number) => `Espiar ${n} páginas internas ↓`,
    avaliacaoSingular: "avaliação",
    avaliacaoPlural: "avaliações",
    pagamentoUnicoInfo: (pag: string) =>
      `Pagamento único • ${pag} • Entrega imediata em PDF`,
    selo1: "✦ Liberação automática em Minha Conta",
    selo2: "✦ Checkout criptografado Stripe",
    selo3: "✦ Garantia incondicional de 7 dias",
    amostraConteudo: "Amostra do Conteúdo",
    amostraTitulo: "Leia 10% do e-book",
    amostraSub: (n: number, total: number) => `As primeiras ${n} das ${total} páginas, do jeito que estão no PDF.`,
    paginaN: (n: number) => `Página ${n}`,
    espiePorDentro: "Espie Algumas Páginas por Dentro",
    cliqueAmpliar: "Clique em qualquer página para ampliar",
    ampliar: "Ampliar ↗",
    previaPag: (n: number) => `✦ Prévia • Pág. 0${n}`,
    lerArrow: "Ler ↗",
    sobreEbook: "Sobre o E-book",
    descricaoCompleta: "Descrição Completa",
    oQueVaiEncontrar: "O que você vai encontrar neste guia",
    fichaTecnica: "Ficha Técnica",
    ftFormato: "Formato",
    ftIdioma: "Idioma",
    ftAcesso: "Acesso",
    ftOndeLer: "Onde ler",
    quemJaLeu: "Quem Já Leu",
    avaliacoesLeitores: "Avaliações de Leitores",
    compraVerificada: "✓ Compra verificada",
    completeBiblioteca: "Complete sua Biblioteca",
    ebooksRelacionados: "E-books Relacionados",
    verCatalogoCompleto: "Ver catálogo completo →",
    paginaDe: (a: number, b: number) => `Página ${a} de ${b}`,
    anterior: "‹ Anterior",
    proxima: "Próxima ›",
    comprarCompleto: (preco: string) => `Comprar e-book completo (${preco})`,
    voltarLoja: "← Voltar para a loja",
    carregandoBiblioteca: "Carregando sua biblioteca...",
    acessarMeusEbooks: "Acessar Meus E-books",
    digiteEmailCompra:
      "Digite o mesmo e-mail usado na compra. Você receberá um link seguro para entrar sem precisar de senha.",
    enviarLinkAcesso: "Enviar link de acesso →",
    enviandoLink: "Enviando link mágico de acesso...",
    linkEnviado:
      "Pronto! Confira sua caixa de entrada e clique no link para entrar.",
    gerandoDownload: "Gerando link seguro de download...",
    erroDownload: "Não foi possível gerar o download.",
    minhaBiblioteca: "Minha Biblioteca",
    conectadoComo: "Conectado como",
    sair: "Sair",
    nenhumEbook: "Nenhum e-book encontrado neste e-mail ainda.",
    nenhumEbookSub:
      "Se você acabou de finalizar o pagamento, aguarde alguns segundos e recarregue a página.",
    explorarCatalogo: "Explorar Catálogo",
    baixarPdf: "Baixar PDF →",
    pagamentoConfirmado: "Pagamento Confirmado!",
    sucessoDesc:
      "Seus e-books já foram liberados automaticamente na sua biblioteca. Clique abaixo e entre com o mesmo e-mail usado na compra para baixar os PDFs.",
    acessarMeusEbooksBtn: "Acessar Meus E-books →",
    voltarParaLojaBtn: "Voltar para a Loja",
    // ---- Novo visual da loja (v18) ----
    anuncios: [
      "PDF liberado na hora, depois do pagamento",
      "Checkout seguro pela Stripe",
      "Garantia de 7 dias",
    ],
    anuncioCurto: "PDF na hora · Stripe · Garantia de 7 dias",
    anunciosDestaque: ["PDF liberado", "PDF na hora", "Stripe", "7 dias"],
    navTemas: "Temas",
    navColecao: "Coleção",
    navComoFunciona: "Como funciona",
    navSignificado: "Arcanos Maiores",
    navMenores: "Arcanos Menores",
    navArtigos: "Artigos",
    heroEyebrow: "Loja de e-books esotéricos",
    heroTitulo: "Guias práticos para ler os sinais do seu caminho.",
    heroSub:
      "Tarô, astrologia, quiromancia, numerologia e espiritualidade em e-books ilustrados. Compre, baixe o PDF e comece a praticar hoje, no celular ou impresso.",
    heroCta: "Ver a coleção",
    heroCta2: "Conhecer o combo",
    statGuias: "guias ilustrados",
    statPreco: "cada guia, pagamento único",
    statGarantiaValor: "7 dias",
    statGarantia: "de garantia incondicional",
    temasEyebrow: "Explore por tema",
    temasTitulo: "Um guia para cada caminho.",
    temasSub: "Escolha um tema e a coleção abaixo se ajusta na hora.",
    guiaSingular: "guia",
    guiaPlural: "guias",
    comboTemaSub: "3 PDFs com desconto",
    todosGuias: "Todos os e-books",
    ebooksCount: (n: number) => `${n} e-books`,
    semResultados: "Nenhum guia encontrado para essa busca.",
    limparBusca: "Limpar busca",
    buscar: "Buscar",
    comprar: "Comprar",
    addSacolaAria: "Adicionar à sacola",
    removerSacolaAria: "Tirar da sacola",
    comoEyebrow: "Como funciona",
    comoTitulo: "Do clique à primeira leitura em minutos.",
    passos: [
      {
        t: "Escolha seus guias",
        d: "Adicione quantos e-books quiser na sacola e finalize tudo de uma vez só.",
      },
      {
        t: "Pague com segurança",
        d: "O pagamento acontece no checkout seguro da Stripe, sem complicação.",
      },
      {
        t: "Baixe em Minha Conta",
        d: "Entre com o mesmo e-mail da compra e baixe o PDF quantas vezes quiser.",
      },
    ],
    avalEyebrow: "Quem já leu",
    avalTitulo: "O que dizem os leitores",
    sobreLivro: "sobre",
    comboHeadline: "2 e-books + 1 caderno para imprimir.",
    queroComboCurto: "Quero o combo",
    verCombo: "Ver o combo",
    duvidasEyebrow: "Dúvidas",
    footerTagline:
      "Guias práticos de tarô, astrologia, quiromancia, numerologia e espiritualidade, em PDF ilustrado.",
    footerLoja: "Loja",
    footerAjuda: "Ajuda",
    economize: (v: string) => `Economize ${v}`,
    faq: [
      {
        q: "Como recebo os e-books após a compra?",
        a: "Assim que o pagamento é confirmado, seus e-books são liberados automaticamente em Minha Conta (acesso com o mesmo e-mail usado na compra) para baixar em PDF quantas vezes quiser.",
      },
      {
        q: "Posso comprar mais de um e-book no mesmo pagamento?",
        a: "Sim! Basta adicionar quantos e-books quiser na sacola e finalizar tudo de uma só vez no checkout seguro da Stripe.",
      },
      {
        q: "Posso ler no celular ou imprimir?",
        a: "Sim. Todos os guias do selo O Caminho das Cartas são entregues em PDF com leitura confortável no celular, tablet ou computador, e contam com fichas próprias para impressão.",
      },
      {
        q: "Qual é a garantia?",
        a: "Todos os materiais contam com garantia incondicional de 7 dias. Se não gostar, basta escrever para darlan.machado.mp@gmail.com.",
      },
    ],
    catLabels: {
      Todos: "Todos",
      Tarot: "Tarot",
      Numerologia: "Numerologia",
      Quiromancia: "Quiromancia",
      Astrologia: "Astrologia",
      Espiritualidade: "Espiritualidade",
      Combo: "Combo",
    } as Record<string, string>,
  },
  es: {
    navVitrine: "Vitrina",
    navCatalogo: "Catálogo",
    navCombo: "Combo",
    navDuvidas: "Dudas",
    navPaginas: "Ver por dentro",
    navDescricao: "Descripción",
    navAvaliacoes: "Reseñas",
    minhaConta: "Mi Cuenta",
    sacola: "Bolsa",
    comprarAgora: "Comprar ahora →",
    comprarAgoraShort: "Comprar ahora",
    abrindoPagamento: "Abriendo pago...",
    naSacola: "✓ En la bolsa",
    addSacola: "+ Bolsa",
    addSacolaLong: "+ Añadir a la bolsa",
    verSacola: "✓ En la bolsa (ver bolsa)",
    verPaginasDetalhes: "Ver páginas y detalles →",
    verDetalhes: "Ver detalles",
    espiarPaginasAvaliacoes: "Ver páginas y reseñas →",
    verArrow: "Ver →",
    pausar: "Pausar",
    continuar: "Continuar",
    pausarVitrine: "Pausar vitrina",
    continuarVitrine: "Continuar vitrina",
    colecaoCompleta: "Colección en Español",
    conhecaTodos: "Conoce Todos los E-books",
    lojaDigital: "Tienda Digital",
    escolhaProximoGuia: "Elige Tu Próxima Guía",
    buscarPlaceholder: "Buscar Tarot, Numerología, Manos...",
    pdfImediato: "PDF inmediato",
    melhorCustoBeneficio: "Mejor Relación Calidad-Precio",
    comboTitulo: "2 E-books de Tarot + Guía de 22 Cristales en Español",
    comboDesc:
      "Llévate 100 Tiradas de Tarot + Descifrando los 78 Arcanos + Cristales del Camino en un solo pago y recíbelo todo desbloqueado en tu biblioteca al instante.",
    comboDescCurta:
      "Llévate 100 Tiradas + 78 Arcanos + Cristales del Camino con descuento especial.",
    ofertaEspecialSite: "Oferta Especial de la Tienda",
    de: "Antes",
    queroCombo: "Quiero el Combo Completo →",
    perguntasFrequentes: "Preguntas Frecuentes",
    suporte: "Soporte",
    politicaPrivacidade: "Política de Privacidad",
    termosUso: "Términos de uso",
    atendimento: "Atención al cliente",
    suaSacola: "Tu Bolsa",
    pagamentoUnicoStripe: "Pago único seguro con Stripe",
    sacolaVazia: "Tu bolsa está vacía.",
    continuarExplorando: "Seguir explorando",
    total: "Total",
    finalizarStripe: "Finalizar todo en Stripe →",
    redirecionandoStripe: "Redirigiendo a Stripe...",
    removidoSacola: "Eliminado de la bolsa.",
    adicionadoSacola: "¡Añadido a la bolsa!",
    erroConexao: "Error de conexión al iniciar el pago.",
    inicio: "Inicio",
    espiarPaginasBtn: (n: number) => `Ver ${n} páginas por dentro ↓`,
    avaliacaoSingular: "reseña",
    avaliacaoPlural: "reseñas",
    pagamentoUnicoInfo: (pag: string) =>
      `Pago único • ${pag} • Entrega inmediata en PDF`,
    selo1: "✦ Acceso automático en Mi Cuenta",
    selo2: "✦ Pago cifrado con Stripe",
    selo3: "✦ Garantía incondicional de 7 días",
    amostraConteudo: "Muestra del Contenido",
    amostraTitulo: "Lee el 10% del e-book",
    amostraSub: (n: number, total: number) => `Las primeras ${n} de las ${total} páginas, tal como están en el PDF.`,
    paginaN: (n: number) => `Página ${n}`,
    espiePorDentro: "Mira Algunas Páginas por Dentro",
    cliqueAmpliar: "Haz clic en cualquier página para ampliar",
    ampliar: "Ampliar ↗",
    previaPag: (n: number) => `✦ Muestra • Pág. 0${n}`,
    lerArrow: "Ver ↗",
    sobreEbook: "Sobre el E-book",
    descricaoCompleta: "Descripción Completa",
    oQueVaiEncontrar: "Lo que encontrarás en esta guía",
    fichaTecnica: "Ficha Técnica",
    ftFormato: "Formato",
    ftIdioma: "Idioma",
    ftAcesso: "Acceso",
    ftOndeLer: "Dónde leer",
    quemJaLeu: "Quienes Ya Lo Leyeron",
    avaliacoesLeitores: "Reseñas de Lectores",
    compraVerificada: "✓ Compra verificada",
    completeBiblioteca: "Completa tu Biblioteca",
    ebooksRelacionados: "E-books Relacionados",
    verCatalogoCompleto: "Ver catálogo completo →",
    paginaDe: (a: number, b: number) => `Página ${a} de ${b}`,
    anterior: "‹ Anterior",
    proxima: "Siguiente ›",
    comprarCompleto: (preco: string) => `Comprar e-book completo (${preco})`,
    voltarLoja: "← Volver a la tienda",
    carregandoBiblioteca: "Cargando tu biblioteca...",
    acessarMeusEbooks: "Acceder a Mis E-books",
    digiteEmailCompra:
      "Ingresa el mismo correo usado en tu compra. Recibirás un enlace seguro para entrar sin contraseña.",
    enviarLinkAcesso: "Enviar enlace de acceso →",
    enviandoLink: "Enviando enlace mágico de acceso...",
    linkEnviado:
      "¡Listo! Revisa tu bandeja de entrada y haz clic en el enlace para entrar.",
    gerandoDownload: "Generando enlace seguro de descarga...",
    erroDownload: "No se pudo generar la descarga.",
    minhaBiblioteca: "Mi Biblioteca",
    conectadoComo: "Conectado como",
    sair: "Cerrar sesión",
    nenhumEbook: "Aún no encontramos e-books en este correo.",
    nenhumEbookSub:
      "Si acabas de completar el pago, espera unos segundos y recarga la página.",
    explorarCatalogo: "Explorar Catálogo",
    baixarPdf: "Descargar PDF →",
    pagamentoConfirmado: "¡Pago Confirmado!",
    sucessoDesc:
      "Tus e-books ya fueron liberados automáticamente en tu biblioteca. Haz clic abajo y entra con el mismo correo de tu compra para descargar los PDFs.",
    acessarMeusEbooksBtn: "Acceder a Mis E-books →",
    voltarParaLojaBtn: "Volver a la Tienda",
    // ---- Nuevo visual de la tienda (v18) ----
    anuncios: [
      "PDF disponible al instante, después del pago",
      "Pago seguro con Stripe",
      "Garantía de 7 días",
    ],
    anuncioCurto: "PDF al instante · Stripe · Garantía de 7 días",
    anunciosDestaque: ["PDF disponible", "PDF al instante", "Stripe", "7 días"],
    navTemas: "Temas",
    navColecao: "Colección",
    navComoFunciona: "Cómo funciona",
    navSignificado: "Arcanos Mayores",
    navMenores: "Arcanos Menores",
    navArtigos: "Artículos",
    heroEyebrow: "Tienda de e-books esotéricos",
    heroTitulo: "Guías prácticas para leer las señales de tu camino.",
    heroSub:
      "Tarot, astrología, quiromancia, numerología y espiritualidad en e-books ilustrados. Compra, descarga el PDF y empieza a practicar hoy, en el celular o impreso.",
    heroCta: "Ver la colección",
    heroCta2: "Conocer el combo",
    statGuias: "guías ilustradas",
    statPreco: "cada guía, pago único",
    statGarantiaValor: "7 días",
    statGarantia: "de garantía incondicional",
    temasEyebrow: "Explora por tema",
    temasTitulo: "Una guía para cada camino.",
    temasSub: "Elige un tema y la colección de abajo se ajusta al instante.",
    guiaSingular: "guía",
    guiaPlural: "guías",
    comboTemaSub: "3 PDFs con descuento",
    todosGuias: "Todos los e-books",
    ebooksCount: (n: number) => `${n} e-books`,
    semResultados: "No encontramos guías para esta búsqueda.",
    limparBusca: "Limpiar búsqueda",
    buscar: "Buscar",
    comprar: "Comprar",
    addSacolaAria: "Añadir a la bolsa",
    removerSacolaAria: "Quitar de la bolsa",
    comoEyebrow: "Cómo funciona",
    comoTitulo: "Del clic a la primera lectura en minutos.",
    passos: [
      {
        t: "Elige tus guías",
        d: "Añade todos los e-books que quieras a la bolsa y paga todo de una sola vez.",
      },
      {
        t: "Paga con seguridad",
        d: "El pago se hace en el checkout seguro de Stripe, sin complicaciones.",
      },
      {
        t: "Descarga en Mi Cuenta",
        d: "Entra con el mismo correo de la compra y descarga el PDF las veces que quieras.",
      },
    ],
    avalEyebrow: "Quienes ya lo leyeron",
    avalTitulo: "Lo que dicen los lectores",
    sobreLivro: "sobre",
    comboHeadline: "3 guías de tarot en un solo pago.",
    queroComboCurto: "Quiero el combo",
    verCombo: "Ver el combo",
    duvidasEyebrow: "Dudas",
    footerTagline:
      "Guías prácticas de tarot, astrología, quiromancia, numerología y espiritualidad, en PDF ilustrado.",
    footerLoja: "Tienda",
    footerAjuda: "Ayuda",
    economize: (v: string) => `Ahorra ${v}`,
    faq: [
      {
        q: "¿Cómo recibo los e-books después de comprar?",
        a: "En cuanto se confirma el pago, tus e-books se desbloquean automáticamente en Mi Cuenta (entrando con el mismo correo de la compra) para descargar en PDF las veces que quieras.",
      },
      {
        q: "¿Puedo comprar varios e-books en un solo pago?",
        a: "¡Sí! Solo añade todos los e-books que quieras a la bolsa y paga todo junto en el checkout seguro de Stripe.",
      },
      {
        q: "¿Puedo leerlos en el celular o imprimirlos?",
        a: "Sí. Todas las guías de El Camino de las Cartas se entregan en PDF en español con lectura cómoda en celular, tablet o computadora, y cuentan con fichas listas para imprimir.",
      },
      {
        q: "¿Cuál es la garantía?",
        a: "Todos los materiales tienen garantía incondicional de 7 días. Si no te encanta, solo escríbenos a darlan.machado.mp@gmail.com.",
      },
    ],
    catLabels: {
      Todos: "Todos",
      Tarot: "Tarot",
      Numerologia: "Numerología",
      Quiromancia: "Quiromancia",
      Astrologia: "Astrología",
      Espiritualidade: "Espiritualidad",
      Combo: "Combo",
    } as Record<string, string>,
  },
};

/**
 * Os livros PT e ES agora são produtos separados e nativos em `catalog.ts`,
 * portanto esta função apenas retorna o livro recebido preservando compatibilidade.
 */
export function localizeBook(book: EbookItem, _lang?: Lang): EbookItem {
  return book;
}
