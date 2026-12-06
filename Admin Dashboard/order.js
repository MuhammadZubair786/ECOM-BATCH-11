
import { firebaseConfig } from './config/firebase_config.js'
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getFirestore, collection, where, getDocs, getDoc, query, doc } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
let orderdata = document.getElementById("orderdata")

const getAllOrder = async () => {

    const orderRef = collection(db, "Orders")
    const data = await getDocs(orderRef)
    console.log(data.docs)
    orderdata.innerHTML = `
     <tr>
                    <th>Order Id</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                </tr>
    
    `
    for (var value of data.docs) {
        console.log(value.data())
        const userDocRef = doc(db, "users", value.data()["userId"]);
        const userSnap = await getDoc(userDocRef);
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
                </tr>
    
    `

    }
}

getAllOrder()