const copyButton = document.querySelector("[data-copy]");
const toast = document.querySelector(".toast");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.copy);
    toast.classList.add("is-visible");
    window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
  } catch {
    toast.textContent = "请手动复制微信号";
    toast.classList.add("is-visible");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
