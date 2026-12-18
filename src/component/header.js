class header extends HTMLElement {
  connectedCallback() {
    if (this.dataset.renderd === "true") {
      return;
    }

    this.dataset.rendered = "true";
    this.innerHTML = `
      <header
      class="fixed left-1/2 -translate-x-1/2 w-full flex justify-between items-center py-2 px-4 bg-white max-w-[90%] md:max-w-[85%] mx-auto rounded-b-2xl z-50"
    >
      <button type="button" id="open-menu-btn" class="cursor-pointer md:hidden">
        <i class="fa fa-bars text-2xl"></i>
      </button>

      <a href="./index.html"><img src="./public/img/Logo.png" alt="" class="hidden lg:block" /> </a>

      <menu-header></menu-header>

      <menu-btn></menu-btn>

    </header>
    `;

    const navbar = this.querySelector("#navbar");
    const closeMenuButton = this.querySelector("#close-menu-btn");
    const openMenuButton = this.querySelector("#open-menu-btn");

    openMenuButton.addEventListener("click", () => {
      navbar.classList.add("translate-x-0");
      navbar.classList.remove("translate-x-100");
    });

    closeMenuButton.addEventListener("click", () => {
      navbar.classList.remove("translate-x-0");
      navbar.classList.add("translate-x-100");
    });
  }
}

if (!customElements.get("header-site")) {
  customElements.define("header-site", header);
}
