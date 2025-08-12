// Scroll suave para todas as âncoras internas da sidebar
document.querySelectorAll('.sidebar a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      // Fechar sidebar se estiver aberta
      if (typeof closeSidebar === "function") closeSidebar();
    }
  });
});
document.querySelectorAll('a[href="#inicio"]').forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const overlay = document.getElementById("overlay");

sidebarToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
});

overlay.addEventListener("click", () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
});

document.querySelectorAll(".skill-item img").forEach((img) => {
  img.addEventListener("click", function () {
    const textMap = {
      CCNAv7:
        "O CCNAv7 (Cisco Certified Network Associate versão 7) é um curso de formação em redes de computadores desenvolvido pela Cisco Networking Academy. Ele tem como objetivo preparar os alunos para atuar como profissionais de redes, cobrindo fundamentos essenciais como roteamento, comutação, segurança básica de rede e conectividade com redes WAN. A versão 7 foi atualizada para refletir as demandas atuais do mercado, dividida em três módulos: Introduction to Networks (ITN), Switching, Routing, and Wireless Essentials (SRWE) e Enterprise Networking, Security, and Automation (ENSA). O curso também serve como preparação para a certificação CCNA oficial da Cisco.",
      HTML5:
        "HTML5 é a quinta versão do HTML, que é a linguagem usada para criar o conteúdo de páginas da web. Com HTML5, é possível organizar textos, imagens, vídeos, formulários e outros elementos que aparecem em um site. Ele trouxe várias melhorias em relação às versões anteriores, como suporte nativo para vídeos e áudios sem precisar de plugins, novas tags para organizar melhor o conteúdo (como <header>, <footer>, <article>), e mais recursos para criar aplicativos da web mais interativos. Em resumo, o HTML5 é a base de qualquer site moderno e ajuda a estruturar tudo o que será exibido na tela.",
      CSS3: "CSS3 é a terceira versão do CSS, uma linguagem usada para definir a aparência de páginas da web. Enquanto o HTML organiza o conteúdo (como textos, imagens e botões), o CSS3 cuida da parte visual, como cores, tamanhos, fontes, posições dos elementos e até animações. Ele permite, por exemplo, deixar um botão com cantos arredondados, aplicar sombras, criar efeitos de transição e fazer com que o site funcione bem em celulares e computadores. Com o CSS3, ficou muito mais fácil e poderoso criar páginas bonitas e modernas.",
      JavaScript:
        "JavaScript é uma linguagem de programação usada para tornar as páginas da web interativas. Enquanto o HTML organiza o conteúdo e o CSS define o visual, o JavaScript dá vida ao site. Com ele, é possível fazer coisas como mostrar mensagens ao clicar em botões, validar formulários, criar carrosséis de imagens, atualizar partes da página sem recarregar e muito mais. É uma peça essencial na construção de sites modernos, porque permite que o usuário interaja com a página de forma dinâmica, como em redes sociais, lojas online e aplicativos web.",
    };
    const skill = this.alt;
    document.getElementById("popup-text").textContent = textMap[skill] || skill;
    document.getElementById("skill-popup").style.display = "flex";
    document.getElementById("overlay").classList.add("active");
  });
});

document.getElementById("popup-close").onclick = closePopup;
document.getElementById("overlay").onclick = closePopup;

function closePopup() {
  document.getElementById("skill-popup").style.display = "none";
  overlay.classList.remove("active");
}

document.querySelectorAll(".projeto-thumb").forEach((img) => {
  img.addEventListener("click", function (e) {
    e.preventDefault();
    const projetoItem = this.closest(".projeto-item");
    const title = projetoItem.querySelector("h3").textContent;
    const desc = projetoItem.querySelector("p").textContent;
    const link = projetoItem.querySelector("a").getAttribute("href");
    const imgSrc = this.getAttribute("src");
    const popupLink = document.getElementById("projeto-popup-link");
    popupLink.href = link;
    popupLink.textContent = title;
    popupLink.setAttribute("target", "_blank");
    document.getElementById("projeto-popup-img").src = imgSrc;
    document.getElementById("projeto-popup-img").alt = "Preview " + title;
    document.getElementById("projeto-popup-desc").textContent = desc;
    document.getElementById("projeto-popup").style.display = "flex";
    overlay.classList.add("active");
  });
});

document.getElementById("projeto-popup-close").onclick = closeProjetoPopup;
overlay.addEventListener("click", closeProjetoPopup);

function closeProjetoPopup() {
  document.getElementById("projeto-popup").style.display = "none";
  overlay.classList.remove("active");
}
