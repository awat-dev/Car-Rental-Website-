class menuHeader extends HTMLElement {
  connectedCallback() {
    if (this.dataset.renderd === "true") {
      return;
    }

    this.dataset.renderd = "true";

    this.innerHTML = `
      <nav
        id="navbar"
        class="absolute top-0 right-0 h-full w-60 py-5 px-5 bg-blue-200 transform translate-x-100 transition-all duration-200 ease-in md:translate-x-0 md:static md:bg-transparent md:w-auto"
      >
        <div class="flex justify-end">
          <button
            type="button"
            id="close-menu-btn"
            class="cursor-pointer md:hidden"
          >
            <i class="fa fa-xmark text-2xl"></i>
          </button>
        </div>

        <ul class="flex flex-col gap-5 md:flex-row md:gap-4 lg:gap-8">
          <li class="font-extralight text-[16px]">
            <a href="#">رزرو خودرو </a>
          </li>
          <li class="font-extralight text-[16px]">
            <a href="#">خدمات خودرو </a>
          </li>
          <li class="font-extralight text-[16px]"><a href="#">بلاگ</a></li>
          <li class="font-extralight text-[16px]"><a href="#">درباره ما</a></li>
          <li class="font-extralight text-[16px]">
            <a href="#">تماس با ما</a>
          </li>
        </ul>
      </nav>
    `;
  }
}
if (!customElements.get("menu-header")) {
  customElements.define("menu-header", menuHeader);
}
