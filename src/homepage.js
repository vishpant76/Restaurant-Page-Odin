/* function createHomepage2() {
  const contentEle = document.getElementById("content");
  const headingSection = document.createElement("section");
  const h1Ele = document.createElement("h1");
  h1Ele.textContent = "Yoru Cafe";
  // contentEle.appendChild(h1Ele);
  const pEle = document.createElement("p");
  pEle.textContent =
    "Lorem, ipsum dolor sit amet consectetur adipisicing elit.";
  headingSection.append(h1Ele, pEle);
  contentEle.appendChild(headingSection);
} */

function createHomepage() {
  // header
  const heroHeader = document.createElement("div");
  heroHeader.classList.add("hero-header");
  // title
  const h1 = document.createElement("h1");
  h1.textContent = "The Golden Griddle";
  // heroHeader.appendChild(h1)
  // subtitle
  const p = document.createElement("p");
  p.classList.add("subtitle");
  p.textContent = "Where the experience is never compromised";
  heroHeader.append(h1, p);
  // testimonial article
  const article = document.createElement("article");
  article.classList.add("testimonial");

  const honeyBorder = document.createElement("div");
  honeyBorder.classList.add("honey-border");

  const testimonialText = document.createElement("p");
  testimonialText.textContent =
    "\"The porridge here is never too hot, never too cold—it's always just right. The atmosphere makes you feel like you've stepped right into a storybook.\"";

  const author = document.createElement("span");
  author.classList.add("author");
  author.textContent = "- Jidori";

  // nesting
  honeyBorder.append(testimonialText, author);
  article.appendChild(honeyBorder);
  // add to main container
  // const container = document.querySelector('.container');
  const contentBox = document.createElement("section");
  contentBox.classList.add("content-box");

  const container = document.querySelector(".container");
  contentBox.append(heroHeader, article);
  // container.appendChild(contentBox);

  // Opening Hours
  const infoGrid = document.createElement("section");
  infoGrid.classList.add("info-grid");
  const infoCard = document.createElement("div");
  infoCard.classList.add("info-card");
  const hoursHeading = document.createElement("h3");
  hoursHeading.textContent = "Hours of Operation";

  const hoursData = [
    { day: "Mon - Thu", time: "7am - 8pm" },
    { day: "Fri - Sat", time: "6am - 10pm" },
    { day: "Sunday", time: "8am - 4pm" },
  ];

  const ul = document.createElement("ul");
  hoursData.forEach((item) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = `${item.day}: `;
    li.appendChild(span);
    li.appendChild(document.createTextNode(item.time));
    ul.appendChild(li);
  });
  infoCard.append(hoursHeading, ul);
  infoGrid.append(infoCard);

  contentBox.appendChild(infoGrid);

  // Location
  const locationInfoCard = document.createElement("div");
  locationInfoCard.classList.add("info-card");
  const h3Location = document.createElement("h3");
  h3Location.textContent = "Location";
  const locationText = document.createElement("p");
  locationText.innerText = "123 Deep Woods Lane\nEvergreen Forest, EF 00123";

  locationInfoCard.append(h3Location, locationText);
  infoGrid.appendChild(locationInfoCard);
  container.appendChild(contentBox);
}
export { createHomepage };
