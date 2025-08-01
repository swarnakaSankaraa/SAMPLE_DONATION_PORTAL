export default class TextComponent extends HTMLElement {
  constructor() {
    super();

    this.val = Number(this.getAttribute("val")) || 0;

    const shadowRoot = this.attachShadow({ mode: "open" });

    shadowRoot.innerHTML = `
      <div>
        <div id="title"></div>
        <div id="description"></div>
        <div id="valDisplay"></div>
        <button id="incBtn">Click me</button>
      </div>
    `;
  }

  connectedCallback() {
    this.updateContent();
    this.shadowRoot
      .getElementById("incBtn")
      .addEventListener("click", () => this.myFunction());
  }

  static get observedAttributes() {
    return ["title", "description", "val"];
  }

  attributeChangedCallback(name, newValue) {
    if (name === "val") {
      this.val = Number(newValue) || 0;
    }
    this.updateContent();
  }

  myFunction() {
    this.val += 1;
    console.log("this.val: ", this.val);
    // this.updateContent(); // reflect the new value in the UI
  }

  updateContent() {
    const title = this.getAttribute("title") || "sample_title";
    const description =
      this.getAttribute("description") || "sample_description";

    this.shadowRoot.getElementById("title").textContent = title;
    this.shadowRoot.getElementById("description").textContent = description;
    this.shadowRoot.getElementById("valDisplay").textContent = this.val;
  }
}

customElements.define("text-component", TextComponent);
