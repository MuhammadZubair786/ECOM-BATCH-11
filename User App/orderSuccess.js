import { firebaseConfig } from './firebase_config.js'
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getFirestore, setDoc, doc, getDoc, getDocs, collection, query, where, orderBy } from 'https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js';

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const placeOrder = async () => {
    let data = JSON.parse(localStorage.getItem("products")) || []
    console.log(data)
    if (data.length  != 0) {
        let totalBill = localStorage.getItem("TotalPrice")
        data["totalPrice"] = totalBill
        data["userId"] = localStorage.getItem("userId")
        data["orderStatus"] = "pending"
        console.log(data)
        const OrderRef = doc(collection(db, "Orders"));
        await setDoc(OrderRef, { ...data , orderId: OrderRef.id})
        alert("wow ypou done order")
        localStorage.removeItem("products")
        localStorage.removeItem("TotalPrice")
    }


}


placeOrder()

