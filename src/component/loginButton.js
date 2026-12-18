class loginButton extends HTMLElement {
  connectedCallback() {
    if (this.dataset.renderd === "true") {
      return;
    }

    this.dataset.renderd = "true";

    this.innerHTML = `
       <button
        type="button"
        class="bg-blue-500 py-2 px-4 rounded-2xl text-white"
      >
        <a href="#">ورود / ثبت نام </a>
      </button>
    `;
  }
}

if (!customElements.get("menu-btn")) {
  customElements.define("menu-btn", loginButton);
}
