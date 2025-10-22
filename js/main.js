


// Begin Home Page

// Begin Navbar
// ============> Element <============
let navBarItems = document.querySelectorAll(".navbar-items li");
let linkNavBarItems = document.querySelectorAll(".navbar-items li a");
let iconBar = document.querySelector(".navbar-bar");
let navBar = document.querySelector(".navbar-market");
// ===================================

// Effect For Items in Navbar
navBarItems.forEach((el) => {
    el.onclick = () => {
        navBarItems.forEach((el) => {
            el.classList.remove("active");
        })
        el.classList.add("active");
        location.href = el.children[0].href;
        if(navBar.classList.contains("on")){
            scrollTo({
                top: window.scrollY - 320,
                behavior: 'smooth'
            })
        } else {
            scrollTo({
                top: window.scrollY - 100,
                behavior: 'smooth'
            })
        }
    }
});
iconBar.onclick = () => {
    navBar.classList.toggle("on");
    if(navBar.classList.contains("on")){
        navBar.classList.add("move");
    } else if(scrollY === 0){
        navBar.classList.remove("move");
    }
}

//=====> Scrolling <=====
let current = '';
let lastCurrent = '';

document.onscroll = () => {
    if(scrollY !== 0 && !navBar.classList.contains("on")){
        navBar.classList.add("move");
    }
    if(scrollY === 0 && !navBar.classList.contains("on")){
        navBar.classList.remove("move");
    }
    const sections = document.querySelectorAll('div[id]');
    let changeItem = false;
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const sectionTop = rect.top;
        const sectionHeight = rect.height;
        if (sectionTop <= window.innerHeight / 2 && sectionTop + sectionHeight >= window.innerHeight / 2) {
            current = section.id;
        }
    });
    if(lastCurrent != current){

        lastCurrent = current;
        let navBarItem = document.querySelector(`.navbar-items li a[href="#${current}"]`).parentNode;
        navBarItems.forEach(item => {
            item.classList.remove("active");
        });
        navBarItem.classList.add("active")
    }
}


//=======================

// End Navbar

// End Home Page

// Begin Basket
// ============> Element <============

let iconCloseBasket = document.querySelector(".close-basket");
let shoppingCartBtn = document.querySelector(".shopping-basket");
let basket = document.querySelector(".basket");
let mainBasket = document.querySelector(".main-basket");
// ===================================

// Open Basket
shoppingCartBtn.onclick = () => {

    basket.style.display = "block";
    setTimeout(() => {
        mainBasket.classList.add("on");
    },0);

}
// Close Basket
iconCloseBasket.onclick = () => {

    mainBasket.classList.remove("on");
    basket.style.display = "none";
}





// End Basket 


// Begin Contact Place

// Begin Transform Contact Dateils

let iconAngleDown = document.querySelectorAll(".foot .contact-us .contact-details div h2");

// Add Class On To Make Transform Contact Dateils
iconAngleDown.forEach((el) => {
    el.onclick = () => {
        el.parentNode.classList.toggle("on");
    }
})

// End Transform Contact Dateils

// End Contact Place



//====================================================================================
//=========>Create The Object And Save In Local Storage To Save The Purchesa<=========
//====================================================================================


//===============>Elements<===============

let productElement = document.querySelector(".products");
let purchasesElement = document.querySelector(".purchases");
let purchaseOptionsElement = document.querySelector(".purchase-options");
let emptyBasketElement = document.querySelector(".empty-basket");
let cancelAllBtnElement = document.querySelector(".purchase-options .cancel-btn");
let categoriesElement = document.querySelectorAll(".categories > a div");
let selectCategories = document.querySelector(".select-categories");
let emptyShopElement = document.querySelector(".empty-shop");
let countProductsElements = document.querySelector(".count-products span");
let totalSpanElement = document.querySelector(".main-basket .total span");
//========================================

//===============>Options<===============
let collectionItems = [];
let selectedItems = [];
let totalItemPrice = 0;

//=======================================

//==============>LocalStorage<===============

if(localStorage.products){
    selectedItems = JSON.parse(localStorage.products);
    for(let i = 0; i < selectedItems.length; i++)
        createBasketItem(selectedItems[i], i);
    emptyBasketElement.classList.add("off");
    countProductsElements.innerHTML = selectedItems.length;
    countProductsElements.parentNode.classList.remove("off");
}
if(selectedItems.length === 0){
    purchaseOptionsElement.style.display = "none";
    emptyBasketElement.classList.remove("off");
    countProductsElements.innerHTML = selectedItems.length;
    countProductsElements.parentNode.classList.add("off");
}
if(localStorage.totalPriceProduct){
    totalItemPrice = +localStorage.totalPriceProduct;
}
//===========================================


//====================>>>Main<<<====================

fetch("json/data.json")
.then(res => res.json())
.then(repos => {

    for(let i = 0; i < repos.length; i++){
        createNewItem(repos[i], i);
    }
    collectionItems = repos;
    selectCategory();
    totalSpanElement.innerHTML = totalItemPrice;
})

//==================================================

//===============>Functions<===============

// To Create New Item In Shop

function createNewItem(obj = {}, itemId){
    
    //====> Create Elements <====
    let productDiv = document.createElement("div");
    let imgDiv = document.createElement("div");
    let productImg = document.createElement("img");
    let productDes = document.createElement("h4");
    let weightSpan = document.createElement("span");
    let buyProductDiv = document.createElement("div")
    let pricSpan = document.createElement("span");
    let addBtnSpan = document.createElement("span");
    let iconPlusSolid = document.createElement("i");
    //===========================
    
    productDiv.setAttribute("data-category", obj.categoryName); // => Add Category Name
    addBtnSpan.id = itemId;
    
    //====> Add Classes <====
    productDiv.className = "product";
    imgDiv.className = "product-img";
    productDes.className = "product-des";
    weightSpan.className = "weight";
    buyProductDiv.className = "buy-product";
    pricSpan.className = "price";
    addBtnSpan.className = "add-btn";
    iconPlusSolid.className = "fa-solid fa-plus";
    // ======================
    
    //===> Create Text And Element To Into Elements <===
    
    productImg.src = obj.imgPath;
    let productDesTxt = document.createTextNode(obj.productDes);
    let weightSpanTxt = document.createTextNode(obj.weight + "gm");
    let addBtnSpanTxt = document.createTextNode("$" + (+obj.price).toFixed(2));
    //===========================
    
    //===> Add Into Elements <===
    imgDiv.appendChild(productImg);
    productDes.appendChild(productDesTxt);
    weightSpan.appendChild(weightSpanTxt);
    pricSpan.appendChild(addBtnSpanTxt)
    addBtnSpan.appendChild(iconPlusSolid);
    buyProductDiv.appendChild(pricSpan);
    buyProductDiv.appendChild(addBtnSpan);
    
    productDiv.appendChild(imgDiv);
    productDiv.appendChild(productDes);
    productDiv.appendChild(weightSpan);
    productDiv.appendChild(buyProductDiv);
    
    productElement.appendChild(productDiv);
    //===========================
    
    addBtnSpan.onclick = () => {
        selectProduct(addBtnSpan);
        addBtnSpan.classList.toggle("on");
    };
}

//To Select Product

function selectProduct(addBtnEle){
    
    let itemId = +addBtnEle.id;
    saveNewPurchesa(collectionItems[itemId]);
    
}

//To Save New Purchesa
function saveNewPurchesa(obj = {}){
    
    
    let newPurchesa = {
        categoryName: obj.categoryName,
        itemName: obj.productName,
        pathPhoto: obj.imgPath,
        descriptionItem: obj.productDes,
        weightItem: obj.weight,
        priceItem: obj.price
    }
    totalItemPrice += newPurchesa.priceItem;
    localStorage.totalPriceProduct = totalItemPrice;
    totalSpanElement.innerHTML = totalItemPrice;
    selectedItems.push(newPurchesa);
    localStorage.products = JSON.stringify(selectedItems);
    createBasketItem(newPurchesa, selectedItems.length - 1);
    purchaseOptionsElement.style.display = "flex";
    emptyBasketElement.classList.add("off");
    countProductsElements.innerHTML = selectedItems.length;
    countProductsElements.parentNode.classList.remove("off");
}

// Create Items In Basket

function createBasketItem(obj, productId){
    
    //Create Elements
    let itemDiv = document.createElement("div");
    let imgDiv = document.createElement("div");
    let productImg = document.createElement("img");
    let productNameSpan = document.createElement("span");
    let productPriceSpan = document.createElement("span");
    let buyBtnSpan = document.createElement("span");
    let cancelBtnSpan = document.createElement("span");

    //Add Classes and id
    itemDiv.id = `item-${productId}`;
    imgDiv.className = "product-img";
    productNameSpan.className = "product-name";
    productPriceSpan.className = "product-price";
    buyBtnSpan.className = "buy-btn";
    cancelBtnSpan.className = "cancel-btn";
    cancelBtnSpan.id = productId;
    buyBtnSpan.id = productId;
    
    // Add Text and attributes
    productImg.src= obj.pathPhoto;
    let productNameSpanTxt = document.createTextNode(obj.itemName);
    let productPriceSpanTxt = document.createTextNode("$" + obj.priceItem);
    let buyBtnSpanTxt = document.createTextNode("Purchase");
    let cancelBtnSpanTxt = document.createTextNode("Cancel");
    
    // Append Elements
    imgDiv.appendChild(productImg);
    productNameSpan.appendChild(productNameSpanTxt);
    productPriceSpan.appendChild(productPriceSpanTxt);
    buyBtnSpan.appendChild(buyBtnSpanTxt);
    cancelBtnSpan.appendChild(cancelBtnSpanTxt);
    
    itemDiv.appendChild(imgDiv);
    itemDiv.appendChild(productNameSpan);
    itemDiv.appendChild(productPriceSpan);
    itemDiv.appendChild(buyBtnSpan);
    itemDiv.appendChild(cancelBtnSpan);
    
    purchaseOptionsElement.before(itemDiv);
    
    cancelBtnSpan.onclick = () => {
        let checkMsg = confirm("Are your Sure ?");
        if(checkMsg)
            removeItem(cancelBtnSpan);
    }
}


// To Remove Item From Basket

function removeItem(cancelBtnEle){
    let itemid = +cancelBtnEle.id;
    let itemEle = document.getElementById(`item-${itemid}`);
    let priceEle = +itemEle.children[2].innerHTML.slice(1, itemEle.children[2].innerHTML.length); // Grab Price From Product
    totalSpanElement.innerHTML = totalItemPrice;
    itemEle.remove();
    totalItemPrice -= priceEle;
    localStorage.totalPriceProduct = totalItemPrice;
    totalSpanElement.innerHTML = totalItemPrice;
    selectedItems = selectedItems.filter((el, idx) => idx !== itemid);

    let remainItems = document.querySelectorAll(".purchases > div:not(:last-child)");
    let remainBuyBtn = document.querySelectorAll(".purchases > div:not(:last-child) .buy-btn");
    let remainCancelBtn = document.querySelectorAll(".purchases > div:not(:last-child) .cancel-btn");
    
    if(selectedItems.length > 0){
        for(let i = 0; i < selectedItems.length; i++){
            
            remainItems[i].id = `item-${i}`;
            remainBuyBtn[i].id = i;
            remainCancelBtn[i].id = i;
            
        }
    } else {
        purchaseOptionsElement.style.display = "none";
        emptyBasketElement.classList.remove("off");
        countProductsElements.parentNode.classList.add("off");
    }
    localStorage.products = JSON.stringify(selectedItems);

    countProductsElements.innerHTML = selectedItems.length;

}

// To Remove All Items From Basket

cancelAllBtnElement.onclick = () => {
    let checkMsg = confirm("Are You Sure ?");
    if(checkMsg)
        removeAllItems();
}

function removeAllItems(){
    let remainItems = document.querySelectorAll(".purchases > div:not(:last-child)");
    for(let i = 0; i < remainItems.length; i++){
        remainItems[i].remove();
    }
    totalItemPrice = 0;
    localStorage.totalPriceProduct = "";
    totalSpanElement.innerHTML = totalItemPrice;

    purchaseOptionsElement.style.display = "none";
    emptyBasketElement.classList.remove("off");
    countProductsElements.parentNode.classList.add("off");
    selectedItems = [];
    localStorage.products = "";
}


//To Category From Catelog Page
function selectCategory(){
    categoriesElement.forEach(el => {
        el.onclick = () => {
            let selectCategory = el.getAttribute("data-categoryName");
            selectCategories.value = selectCategory;
            sortItemsByCategory(selectCategory);
        }
    })
}

//To Category From Shop Page
selectCategories.oninput = () => {
    
    let selectCategory = selectCategories.value;
    console.log(selectCategory);
    sortItemsByCategory(selectCategory);
}


//To Sort By Category

function sortItemsByCategory(selectCategoryName){
    
    let checkEmpty = true;
    let productElements = document.querySelectorAll(".products .product");
    productElements.forEach(el => {

        let categoryNameItem = el.getAttribute("data-category");
        if(selectCategoryName === "all"){

            el.style.display = "flex";
            checkEmpty = false;

        } else if(categoryNameItem === selectCategoryName) {

            el.style.display = "flex";
            checkEmpty = false;

        } else {

            el.style.display = "none";

        }
    });

    if(checkEmpty){
        emptyShopElement.classList.add("off");
    }
    else{

        emptyShopElement.classList.remove("off");
    }
}
//========================================

