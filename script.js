const loadCatagory = () => {
  manageSpinner(true);
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => {
      loadIndcategory(data.categories);
      manageSpinner(false);
    })
    .catch((error) => {
      console.log(error);
    });
};
const categoryCont = document.getElementById("category-cont");
const loadIndcategory = (categories) => {
  categories.forEach((category) => {
    categoryCont.innerHTML += `<li id="active-btn-${category.id}" onclick="loadTreesByCategory(${category.id})" class="rounded-lg p-2 md:p-3 remove-class hover:bg-green-600"><button type="button">${category.category_name}</button></li>`;
  });
};
const loadTreesByCategory = (id) => {
  fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then((res) => res.json())
    .then((data) => {
      removeActiveClass();
      const btnClick = document.getElementById(`active-btn-${id}`);
      btnClick.classList.add("active");
      displayTreesByCategory(data.plants);
      manageSpinner(false);
    })
    .catch((error) => console.log(error), manageSpinner(false));
};
const displayCard = document.getElementById("card-cont");
const displayTreesByCategory = (trees) => {
  displayCard.innerHTML = "";
  trees.forEach((tree) => {
    console.log(tree);
    displayCard.innerHTML += `<!-- single card container start here  -->
                <div id="indCard"
                  class="flex flex-col justify-between gap-3 bg-white shadow-3xl p-4 rounded-2xl"
                >
                  <!-- image start  -->
                  <div>
                    <img class="w-full h-48 " src="${tree.image}" alt="" />
                  </div>
                  <!-- image close -->
                  <!-- heading start  -->
                  <div class="heading-btn">
                    <button id="${tree.id}" onclick="loadIndTree(${tree.id})" class=" text-lg font-semibold ">${tree.name}</button>
                  </div>
                  <!-- heading close -->
                  <!-- description start  -->
                  <div>
                    <p class="overflow-hidden text-gray-400 h-11">
                      ${tree.description}
                    </p>
                  </div>
                  <!-- description close -->
                  <!-- button and cost start here  -->
                  <div class="flex justify-between items-center">
                    <div><button  class="btn bg-green-200 rounded-3xl" type="button">
                      ${tree.name}
                    </button></div>
                    <div>&#2547;<span class="font-semibold"> ${tree.price}</span></div>
                  </div>
                  <!-- button and cost close here  -->
                  <!-- add to cart button start  -->
                  <div class="flex justify-center">
                    <button

                      type="button"
                      class="btn bg-green-800 text-white rounded-3xl flex-1 add-cart-btn"
                    >
                      Add to Cart
                    </button>
                  </div>
                  <!-- add to cart button close -->
                </div>
                <!-- single card container close here  -->`;
  });
};
const removeActiveClass = () => {
  const allActiveBtn = document.querySelectorAll(".remove-class");
  allActiveBtn.forEach((btn) => btn.classList.remove("active"));
};

const loadIndTree = (id) => {
  fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    .then((res) => res.json())
    .then((data) => displayIndTree(data.plants))
    .catch((error) => {
      console.log(error);
    });
};
const displayIndTree = (tree) => {
  const treeDetails = document.getElementById("details-tree");
  treeDetails.innerHTML = `<div class="flex flex-col gap-5">
                      <h1 class="text-2xl font-bold">${tree.name}</h1>
                      <img src="${tree.image}" alt="" class="h-56" />
                      <h2><span class="font-bold">Category:</span> ${tree.category}</h2>
                      <h2><span class="font-bold">Price:</span> &#2547;${tree.price}</h2>
                      <p><span class="font-bold">Description:</span> ${tree.description}</p>
                    </div>`;
  document.getElementById("modal_tree").showModal();
};
const manageSpinner = (isLoading) => {
  if (isLoading === true) {
    document.getElementById("spinner").classList.remove("hide");
    document.getElementById("container").classList.add("hide");
  } else {
    document.getElementById("container").classList.remove("hide");
    document.getElementById("spinner").classList.add("hide");
  }
};
const loadAllTree = () => {
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => displayTreesByCategory(data.plants))
    .catch((error) => {
      console.log(error);
    });

  const allActiveBtn = document.querySelectorAll(".active");
  allActiveBtn.forEach((remvClass) => {
    remvClass.classList.remove("active");
  });
  const btnClickAllTrees = document.getElementById("active-btn-0");
  btnClickAllTrees.classList.add("active");
};
let carts = [];

const addToCart = document.getElementById("card-cont");
addToCart.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-cart-btn")) {
    loadCart(e);
  }
});
const loadCart = (e) => {
  const heading =
    e.target.parentNode.parentNode.children[1].children[0].innerText;
  const id = e.target.parentNode.parentNode.children[1].children[0].id;
  const price = parseFloat(
    e.target.parentNode.parentNode.children[3].children[1].children[0].innerText
  );

  const existingItem = carts.find((item) => item.heading === heading);
  if (existingItem) {
    existingItem.quantity += 1;
    alert(`Another ${heading} has been added to the cart.`);
  } else {
    carts.push({
      heading: heading,
      price: price,
      quantity: 1,
    });
    alert(`${heading} has been added to the cart.`);
  }
  showCart(carts);
};

const addInCart = document.getElementById("cart-cont");
const showCart = (carts) => {
  addInCart.innerHTML = "";
  let total = 0;
  carts.forEach((cart) => {
    total += cart.price * cart.quantity;
    addInCart.innerHTML += `<div
                  class="bg-green-100 rounded-xl p-3 flex justify-between items-center gap-3 mb-4"
                >
                  <!-- name and money container start  -->
                  <div class="">
                    <h1 class="mb-2 font-medium">${cart.heading}</h1>
                    <div class="text-gray-400">
                      <span>&#2547;</span><span>${cart.price}</span> x <span>${cart.quantity}</span>
                    </div>
                  </div>
                  <!-- name and money container close -->
                  <!-- delete from cart start  -->
                  <div>
                    <button
                      id="delete-btn"
                      type="button"
                      onclick="cartDelete('${cart.heading}')"
                      class="btn bg-transparent text-red-700 text-lg border-0 "
                    >
                      X
                    </button>
                  </div>
                  <!-- delete from cart close -->
                </div>`;
  });
  document.getElementById("total-price").innerText = `৳${total}`;
};

const cartDelete = (cartId) => {
  const cartFiltered = carts.filter((cart) => cart.heading !== cartId);
  carts = cartFiltered;
  showCart(carts);
};
loadCatagory();
loadAllTree();
