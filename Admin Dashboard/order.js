
import { firebaseConfig } from './config/firebase_config.js'
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getFirestore, collection, where, getDocs, getDoc, query, doc } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
let orderdata = document.getElementById("orderdata")
let body = document.getElementById("body")

let orderList = []

const getAllOrder = async () => {
    orderList = []
    orderdata.innerHTML = `
     <tr>
                    <th>Order Id</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>View</th>

                </tr>
    
    `

    const orderRef = collection(db, "Orders")
    const data = await getDocs(orderRef)
    console.log(data.docs)
    var i = 0;
    for (var value of data.docs) {

        console.log(value.data())
        const userDocRef = doc(db, "users", value.data()["userId"]);
        const userSnap = await getDoc(userDocRef);

        orderList.push({
            ...value.data(),
            ...userSnap.data()

        })

        orderdata.innerHTML += `
     <tr>
                    <th>${value.data()["orderId"]}</th>
                    <th>${userSnap.data()["name"]}</th>
                    <th>${value.data()["totalPrice"]}</th>
                    <th 
                    class=${value.data()["orderStatus"] == "pending" ? "pending" :
                value.data()["orderStatus"] == "cancel" ? "cancel" :
                    value.data()["orderStatus"] == "complete" ? "complete" :
                        ""}
                    
                    
                    >
                    
                    ${value.data()["orderStatus"]}</th>
                    <th>
                    <button class='btn btn-warning' onclick=viewItem(${i})> View Item</button>
                   </th>

                </tr>
    
    `
        i++;

    }
}

function viewItem(index) {
    console.log(orderList[index])
    const modalElement = document.getElementById('viewDetails');
    const myModal = bootstrap.Modal.getOrCreateInstance(modalElement);
    myModal.show();
    body.innerHTML = ""
    for (var value of orderList[index]["products"]) {
        body.innerHTML += `
    
  <table>
  <tr>
  <td>${value["productName"]}</td>
  <td>${value["quantity"]}</td>
  <td>${value["productCategory"]}</td>
  <td>${value["productPrice"]}</td>

  </tr>
    `
    }

}

window.viewItem = viewItem



getAllOrder()