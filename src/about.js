function renderAboutTab() {
  const contentBox = document.createElement("section");
  contentBox.classList.add("content-box");
  const container = document.querySelector(".container");

  //
  const heroHeader = document.createElement("header");
  heroHeader.classList.add("hero-header");
  const h1 = document.createElement("h1");
  const pStory = document.createElement("p");
  pStory.classList.add("subtitle");

  h1.textContent = "Our Story";
  pStory.textContent = "A Tale of Porridge and Passion";
  heroHeader.append(h1, pStory);

  //
  const aboutFlex = document.createElement("div");
  aboutFlex.classList.add("about-flex");
  const aboutText = document.createElement("div");
  aboutText.classList.add("about-text");
  const h3 = document.createElement("h3");
  const pAbout1 = document.createElement("p");
  const pAbout2 = document.createElement("p");

  const aboutImage = document.createElement("div");
  aboutImage.classList.add("about-image-placeholder");
  const aboutImageText = document.createElement("span");

  h3.textContent = "Founded in the Deep Woods";
  pAbout1.textContent =
    "The Golden Griddle wasn't always a famous breakfast destination. It started in a small cabin with a single cast-iron skillet and a dream to make the perfect bowl of porridge.";
  pAbout2.textContent =
    "Today, we serve travelers from all over the forest, ensuring that every seat is comfortable, every meal is fresh, and every guest feels right at home.";
  aboutImageText.textContent = "Founder's Photo";

  aboutText.append(h3, pAbout1, pAbout2);
  aboutImage.appendChild(aboutImageText);
  aboutFlex.append(aboutText, aboutImage);

  contentBox.append(heroHeader, aboutFlex);
  container.appendChild(contentBox);
}

export { renderAboutTab };
