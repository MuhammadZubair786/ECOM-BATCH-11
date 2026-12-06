import { firebaseConfig } from './firebase_config.js'
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getFirestore, doc, getDoc, getDocs, collection, query, where, orderBy } from 'https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js';

const app = initializeApp(firebaseConfig)

const db = getFirestore(app)


const url = new URLSearchParams(location.search) //get from(?)
let cName = url.get("categoryName")
let cKey = url.get("categoryKey")
let productId = document.getElementById("products")

var categoryName = document.getElementById("categoryName")
categoryName.innerText = "category name " + cName

const productsRef = collection(db, "Products")


async function getAllProducts() {
    const q = query(
        productsRef,
        where("productCategoryKey", "==", cKey),

    );

    const data = await getDocs(q)
    console.log(data)

    let products = []

    data.forEach((doc) => {
        products.push({ id: doc.id, ...doc.data() });
    });
    console.log(products)
 

    productId.innerHTML=" "
       if(products.length==0){
        productId.innerHTML="<h1 class='text-center'>No item</h1>"

    }
   
    for (var value of products) {
        productId.innerHTML += `
        <div class="col col-lg-3 col-md-4 col-sm-6 col-12 mt-3">
        <div class="card" >
        <img class="card-img-top" src=${value["productImageUrl"]} alt="Card image cap">
        <div class="card-body">
            <h5 class="card-title">${value["productName"]}</h5>
            <p class="card-text">${value["productDescription"]}</p>
            <p class="card-text">$${value["productPrice"]}</p>

            <a href="#" class="btn btn-primary" onclick="AddToCard('${value.id}')">Add to card</a>
        </div>
        </div>
        </div>
        `
    } 
}

getAllProducts()

async function AddToCard(id){
    console.log(id)
    var previousData =  JSON.parse(localStorage.getItem("products")) || [] //get all item from local storage
    const productRef = doc(db, "Products", id);
    const productSnap = await getDoc(productRef);
    console.log(productSnap.data())
    console.log(previousData)

    let check =  previousData.some((data) => data.id == id);
    console.log(check)
    if(check==true){
        alert("item already add please increase quantity")
        return
    }
    let data = {
        ...productSnap.data(),
        quantity : 1,
        id
    }

    previousData.push(data) //variable store new item
    localStorage.setItem("products",JSON.stringify(previousData)) //again store return in to local storage
alert("yes item add in add to cart")
}

window.AddToCard= AddToCard




