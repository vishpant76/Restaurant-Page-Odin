function displayMenu() {
  /*     const contentBox = document.createElement("section");
  contentBox.classList.add("content-box");
  const container = document.querySelector(".container");
  container.appendChild(contentBox); */

  const contentBox = document.createElement("section");
  contentBox.classList.add("content-box");
  const container = document.querySelector(".container");

  const menuData = [
    {
      name: "Forest Berry Hotcakes",
      description:
        "Fluffy buttermilk pancakes topped with wild blackberries and a drizzle of clover honey.",
    },
    {
      name: "The 'Just Right' Porridge",
      description:
        "Steel-cut oats slow-cooked with cinnamon, nutmeg, and topped with sliced orchard apples.",
    },
    {
      name: "Bear's Breakfast Scramble",
      description:
        "Three farm-fresh eggs scrambled with forest mushrooms, spinach, and sharp cheddar cheese.",
    },
    {
      name: "Honey Glazed Toast",
      description:
        "Thick-cut sourdough bread toasted over an open flame and glazed with our signature honey butter.",
    },
  ];
  const menuGrid = document.createElement("div");
  menuGrid.classList.add("menu-grid");

  menuData.forEach((item) => {
    // create card
    const card = document.createElement("div");
    card.classList.add("menu-card");
    // create image placeholder
    const imgPlaceholder = document.createElement("div");
    imgPlaceholder.classList.add("image-placeholder");
    // create text container
    const cardText = document.createElement("div");
    cardText.classList.add("card-text");
    // create name and desc
    const title = document.createElement("h3");
    title.textContent = item.name;
    const desc = document.createElement("p");
    desc.textContent = item.description;

    cardText.append(title, desc);
    card.append(imgPlaceholder, cardText);

    menuGrid.appendChild(card);
  });

  contentBox.appendChild(menuGrid);
  container.appendChild(contentBox);
}

export { displayMenu };
