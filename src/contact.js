function renderContactPage() {
  const contentBox = document.createElement("section");
  contentBox.classList.add("content-box");
  const container = document.querySelector(".container");

  // Create header section
  const header = document.createElement("header");
  header.classList.add("hero-header");

  const h1 = document.createElement("h1");
  h1.textContent = "Get in Touch";

  const subtitle = document.createElement("p");
  subtitle.classList.add("subtitle");
  subtitle.textContent = "We'd love to hear from you!";

  header.append(h1, subtitle);
  contentBox.appendChild(header);

  // Create form element
  const contactForm = document.createElement("form");
  contactForm.classList.add("contact-form");

  // Helper function for form groups
  function createFormField(
    labelText,
    inputType,
    id,
    placeholder,
    isTextArea = false,
  ) {
    const group = document.createElement("div");
    group.classList.add("form-group");

    const label = document.createElement("label");
    label.setAttribute("for", id);
    label.textContent = labelText;

    let input;
    if (isTextArea) {
      input = document.createElement("textarea");
      input.setAttribute("rows", "5");
    } else {
      input = document.createElement("input");
      input.setAttribute("type", inputType);
    }
    input.id = id;
    input.setAttribute("placeholder", placeholder);

    group.append(label, input);
    return group;
  }

  // 4. Create and Append specific fields
  const nameField = createFormField("Name", "text", "name", "Papa Bear");
  const emailField = createFormField(
    "Email",
    "email",
    "email",
    "papa@forest.com",
  );
  const messageField = createFormField(
    "Message",
    "",
    "message",
    "Is the porridge ready?",
    true,
  );

  contactForm.append(nameField, emailField, messageField);

  // Create submit btn
  const submitBtn = document.createElement("button");
  submitBtn.setAttribute("type", "submit");
  submitBtn.classList.add("submit-btn");
  submitBtn.textContent = "Send Message";

  contactForm.appendChild(submitBtn);
  contentBox.appendChild(contactForm);

  container.appendChild(contentBox);

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
  });
}

export { renderContactPage };
