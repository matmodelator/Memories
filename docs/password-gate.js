document.addEventListener("DOMContentLoaded", function () {
  const passwords = {
    hidden: "hidden123",
    secret: "secret123",
    privat: "privat123"
  };

  const pageType = document.body.dataset.access;
  const correctPassword = passwords[pageType];

  const gate = document.createElement("div");

  gate.innerHTML = `
    <div id="password-gate-box">
      <div id="password-gate-title">Введите пароль</div>

      <form id="password-form" autocomplete="off">
        <div id="password-field">
          <input
            type="password"
            id="page-password"
            autocomplete="off"
            autocapitalize="off"
            autocorrect="off"
            spellcheck="false"
          >
          <button
            type="button"
            id="password-eye"
            title="Показать пароль"
          >👁</button>
        </div>

        <button type="submit" id="password-btn">Открыть</button>
      </form>

      <div id="password-error"></div>
    </div>
  `;

  gate.style.position = "fixed";
  gate.style.inset = "0";
  gate.style.background = "rgba(0,0,0,0.35)";
  gate.style.backdropFilter = "blur(8px)";
  gate.style.webkitBackdropFilter = "blur(8px)";
  gate.style.display = "flex";
  gate.style.alignItems = "center";
  gate.style.justifyContent = "center";
  gate.style.zIndex = "999999";

  document.body.appendChild(gate);

  const box = gate.querySelector("#password-gate-box");
  const title = gate.querySelector("#password-gate-title");
  const form = gate.querySelector("#password-form");
  const field = gate.querySelector("#password-field");
  const input = gate.querySelector("#page-password");
  const eye = gate.querySelector("#password-eye");
  const button = gate.querySelector("#password-btn");
  const error = gate.querySelector("#password-error");

  box.style.width = "320px";
  box.style.maxWidth = "calc(100vw - 32px)";
  box.style.padding = "24px";
  box.style.borderRadius = "16px";
  box.style.background = "rgba(20,20,20,0.98)";
  box.style.border = "1px solid rgba(255,255,255,0.18)";
  box.style.boxSizing = "border-box";
  box.style.textAlign = "center";

  title.style.marginBottom = "14px";
  title.style.fontSize = "20px";
  title.style.color = "#fff";

  field.style.position = "relative";
  field.style.marginBottom = "12px";

  input.style.display = "block";
  input.style.width = "100%";
  input.style.boxSizing = "border-box";
  input.style.padding = "10px 48px 10px 12px";
  input.style.borderRadius = "10px";
  input.style.border = "1px solid rgba(255,255,255,0.2)";
  input.style.background = "rgba(255,255,255,0.08)";
  input.style.color = "#fff";
  input.style.fontSize = "16px";

  eye.style.position = "absolute";
  eye.style.top = "0";
  eye.style.right = "0";
  eye.style.height = "100%";
  eye.style.width = "44px";
  eye.style.padding = "0";
  eye.style.border = "0";
  eye.style.background = "transparent";
  eye.style.color = "#fff";
  eye.style.fontSize = "19px";
  eye.style.cursor = "pointer";

  button.style.padding = "10px 18px";
  button.style.border = "0";
  button.style.borderRadius = "10px";
  button.style.fontSize = "16px";
  button.style.cursor = "pointer";

  error.style.marginTop = "10px";
  error.style.minHeight = "20px";
  error.style.color = "#ff8a8a";
  error.style.fontSize = "14px";

  box.addEventListener("click", function (event) {
    event.stopPropagation();
  });

  gate.addEventListener("click", function (event) {
    if (event.target === gate) {
      history.back();
    }
  });

  eye.addEventListener("click", function () {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    eye.title = show ? "Скрыть пароль" : "Показать пароль";
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (input.value === correctPassword) {
      gate.remove();
    } else {
      window.location.href = "/Memories/404.html";
    }
  });
});
