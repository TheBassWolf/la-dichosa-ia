export class UI {
  constructor(manager) {
      this.manager = manager;
      this.main = document.getElementById("mainContent");
  }

  init() {
      document.querySelectorAll(".nav-btn").forEach(btn => {
          btn.addEventListener("click", () => {
              const section = btn.dataset.section;
              this.render(section);
          });
      });

      this.render("inicio");
  }

  render(section) {
      this.main.innerHTML = this.manager.getSection(section);

      document.querySelectorAll(".problem-btn").forEach(btn => {
          btn.addEventListener("click", () => {
              const problem = btn.dataset.problem;
              this.render(problem);
          });
      });
  }
}