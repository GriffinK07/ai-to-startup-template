(function () {
  "use strict";

  const serviceGrid = document.getElementById("service-grid");
  const serviceList = document.getElementById("service-list");
  const serviceSearch = document.getElementById("service-search");
  const emptyMessage = document.getElementById("empty-message");
  const dialog = document.getElementById("request-dialog");
  const requestForm = document.getElementById("request-form");
  const requestService = document.getElementById("request-service");
  const requestContent = document.getElementById("request-content");
  const requestSuccess = document.getElementById("request-success");
  const toast = document.getElementById("toast");
  let toastTimer;
  let selectedLocation = "";

  document.title = STARTUP.name + " — local help, right when you need it";

  function makeIcon(service) {
    const icon = document.createElement("span");
    icon.className = "service-icon icon-" + service.color;
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = service.icon;
    return icon;
  }

  function makeRequestButton(service, className) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className || "request-link";
    button.textContent = "Request help →";
    button.setAttribute("aria-label", "Request " + service.name);
    button.addEventListener("click", function () {
      openRequest(service.id);
    });
    return button;
  }

  function makeServiceCard(service) {
    const card = document.createElement("article");
    card.className = "service-card";
    card.append(makeIcon(service));

    const title = document.createElement("h3");
    title.textContent = service.name;
    const description = document.createElement("p");
    description.textContent = service.description;

    const footer = document.createElement("div");
    footer.className = "service-card-footer";
    footer.append(makeRequestButton(service));
    card.append(title, description, footer);
    return card;
  }

  function makeServiceRow(service) {
    const row = document.createElement("article");
    row.className = "service-row";
    row.append(makeIcon(service));

    const description = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = service.name;
    const summary = document.createElement("p");
    summary.textContent = service.description;
    description.append(title, summary);

    const category = document.createElement("span");
    category.className = "service-category";
    category.textContent = service.category;
    row.append(description, category, makeRequestButton(service));
    return row;
  }

  function renderServices() {
    serviceGrid.replaceChildren.apply(serviceGrid, SERVICES
      .filter(function (service) { return service.featured; })
      .map(makeServiceCard));

    const query = serviceSearch.value.trim().toLowerCase();
    const matches = SERVICES.filter(function (service) {
      return (service.name + " " + service.category + " " + service.description)
        .toLowerCase().includes(query);
    });
    serviceList.replaceChildren.apply(serviceList, matches.map(makeServiceRow));
    emptyMessage.hidden = matches.length > 0;
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("visible");
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("visible");
    }, 3500);
  }

  function openRequest(serviceId) {
    requestForm.reset();
    document.getElementById("request-location").value = selectedLocation;
    requestContent.hidden = false;
    requestSuccess.hidden = true;
    requestService.value = serviceId;
    dialog.showModal();
  }

  SERVICES.forEach(function (service) {
    const option = document.createElement("option");
    option.value = service.id;
    option.textContent = service.name;
    requestService.append(option);
  });

  serviceSearch.addEventListener("input", renderServices);

  document.getElementById("location-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const location = document.getElementById("location-input").value.trim();
    if (!location) {
      document.getElementById("location-input").focus();
      return;
    }
    selectedLocation = location;
    showToast("Location set to " + location + ". Sample services are shown for demonstration.");
    document.getElementById("services").scrollIntoView({ behavior: "smooth" });
  });

  requestForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!requestForm.reportValidity()) return;

    const formData = new FormData(requestForm);
    const service = SERVICES.find(function (item) { return item.id === formData.get("service"); });
    const summary = document.getElementById("success-summary");
    summary.replaceChildren();
    [
      ["Service", service.name],
      ["Details", formData.get("details")],
      ["Area", formData.get("location")],
      ["When", formData.get("when")]
    ].forEach(function (item) {
      const line = document.createElement("div");
      const label = document.createElement("strong");
      label.textContent = item[0] + ": ";
      line.append(label, document.createTextNode(item[1]));
      summary.append(line);
    });
    requestContent.hidden = true;
    requestSuccess.hidden = false;
  });

  document.getElementById("dialog-close").addEventListener("click", function () {
    dialog.close();
  });
  document.getElementById("success-done").addEventListener("click", function () {
    dialog.close();
  });
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  const loginDialog = document.getElementById("login-dialog");
  const loginForm = document.getElementById("login-form");
  const loginContent = document.getElementById("login-content");
  const loginSuccess = document.getElementById("login-success");

  function openLoginDialog() {
    loginForm.reset();
    loginContent.hidden = false;
    loginSuccess.hidden = true;
    loginDialog.showModal();
  }

  document.getElementById("login-open").addEventListener("click", openLoginDialog);
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!loginForm.reportValidity()) return;

    loginForm.reset();
    loginContent.hidden = true;
    loginSuccess.hidden = false;
  });
  document.getElementById("login-dialog-close").addEventListener("click", function () {
    loginDialog.close();
  });
  document.getElementById("login-done").addEventListener("click", function () {
    loginDialog.close();
  });
  loginDialog.addEventListener("click", function (event) {
    if (event.target === loginDialog) loginDialog.close();
  });
  loginDialog.addEventListener("close", function () {
    loginForm.reset();
  });

  const contractorStartDialog = document.getElementById("contractor-start-dialog");
  const contractorStartForm = document.getElementById("contractor-start-form");
  const contractorStartContent = document.getElementById("contractor-start-content");
  const contractorStartSuccess = document.getElementById("contractor-start-success");

  document.getElementById("contractor-get-started").addEventListener("click", function () {
    contractorStartForm.reset();
    contractorStartContent.hidden = false;
    contractorStartSuccess.hidden = true;
    contractorStartDialog.showModal();
  });
  contractorStartForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!contractorStartForm.reportValidity()) return;

    contractorStartForm.reset();
    contractorStartContent.hidden = true;
    contractorStartSuccess.hidden = false;
  });
  document.getElementById("contractor-start-dialog-close").addEventListener("click", function () {
    contractorStartDialog.close();
  });
  document.getElementById("contractor-start-done").addEventListener("click", function () {
    contractorStartDialog.close();
  });
  contractorStartDialog.addEventListener("click", function (event) {
    if (event.target === contractorStartDialog) contractorStartDialog.close();
  });
  contractorStartDialog.addEventListener("close", function () {
    contractorStartForm.reset();
  });

  const projectSlides = Array.from(document.querySelectorAll(".completed-card"));
  const projectDots = Array.from(document.querySelectorAll(".carousel-pagination button"));
  const projectCount = document.getElementById("project-count");
  let activeProject = 0;

  function showProject(index) {
    activeProject = (index + projectSlides.length) % projectSlides.length;
    projectSlides.forEach(function (slide, slideIndex) {
      slide.hidden = slideIndex !== activeProject;
      projectDots[slideIndex].setAttribute("aria-current", slideIndex === activeProject ? "true" : "false");
    });
    projectCount.textContent = (activeProject + 1) + " / " + projectSlides.length;
  }

  document.getElementById("project-previous").addEventListener("click", function () {
    showProject(activeProject - 1);
  });
  document.getElementById("project-next").addEventListener("click", function () {
    showProject(activeProject + 1);
  });
  projectDots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
      showProject(index);
    });
  });

  const jobsGrid = document.getElementById("jobs-grid");
  SAMPLE_JOBS.forEach(function (job) {
    const card = document.createElement("article");
    card.className = "job-card";

    const top = document.createElement("div");
    top.className = "job-card-top";
    const tag = document.createElement("span");
    tag.className = "job-tag";
    tag.textContent = job.tag;
    top.append(tag);

    const title = document.createElement("h3");
    title.textContent = job.title;
    const category = document.createElement("p");
    category.className = "job-category";
    category.textContent = job.category;
    const details = document.createElement("p");
    details.className = "job-details";
    details.textContent = job.details;
    const meta = document.createElement("div");
    meta.className = "job-meta";
    const distance = document.createElement("span");
    distance.textContent = "⌖ " + job.distance;
    const timing = document.createElement("span");
    timing.textContent = "◷ " + job.timing;
    meta.append(distance, timing);

    const accept = document.createElement("button");
    accept.type = "button";
    accept.className = "button button-green";
    accept.textContent = "Take this demo job";
    accept.addEventListener("click", function () {
      accept.textContent = "Demo acceptance recorded ✓";
      accept.classList.add("accepted");
      accept.disabled = true;
      showToast("Demo only — no real contract was created.");
    });
    card.append(top, title, category, details, meta, accept);
    jobsGrid.append(card);
  });

  function showPage() {
    const isDriverPage = window.location.hash === "#drivers" || window.location.hash === "#open-jobs";
    const isCompletedPage = window.location.hash === "#completed-projects";
    document.querySelectorAll("[data-page]").forEach(function (page) {
      if (isDriverPage) {
        page.hidden = page.id !== "drivers";
      } else if (isCompletedPage) {
        page.hidden = page.id !== "completed-projects";
      } else {
        page.hidden = page.id !== "home";
      }
    });
    document.querySelectorAll(".main-nav a").forEach(function (link) {
      link.removeAttribute("aria-current");
    });
    if (window.location.hash === "#drivers" || window.location.hash === "#completed-projects" || !window.location.hash) {
      window.scrollTo(0, 0);
    } else {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }

  window.addEventListener("hashchange", showPage);
  renderServices();
  showPage();
})();
