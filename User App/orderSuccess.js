import { firebaseConfig } from './firebase_config.js'
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getFirestore, setDoc, doc, getDoc, getDocs, collection, query, where, orderBy,serverTimestamp } from 'https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js';

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const placeOrder = async () => {
    let data = JSON.parse(localStorage.getItem("products")) || []
    console.log(data)
    if (data.length != 0) {
        let totalBill = localStorage.getItem("TotalPrice")
        let totalPrice = totalBill
        let userId = localStorage.getItem("userId")
        let orderStatus = "pending"
        console.log(data)
        const OrderRef = doc(collection(db, "Orders"));
        await setDoc(OrderRef, {
            products: [...data],
            userId,
            totalPrice,
            orderStatus,
            orderId: OrderRef.id,
             createdAt: serverTimestamp()
        })
        alert("wow ypou done order")
        localStorage.removeItem("products")
        localStorage.removeItem("TotalPrice")
    }


}


placeOrder()

