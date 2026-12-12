
import { firebaseConfig } from './config/firebase_config.js'
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getFirestore, collection, where, getDocs, query, limit, orderBy } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";
// import * as XLSX from 'xlsx';


const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

let users = document.getElementById("users")
let Category = document.getElementById("Category")
let product = document.getElementById("product")


async function getAllStats() {
    const userRef = collection(db, "users")
    const data = await getDocs(userRef)
    console.log(data.docs)
    users.innerText = data.docs.length > 10 ? "10+" : data.docs.length
    for (var value of data.docs) {
        console.log(value.data())
    }

}

async function getAllStatsCategory() {
    const userRef = collection(db, "Category")
    const data = await getDocs(userRef)
    console.log(data.docs)
    Category.innerText = data.docs.length > 10 ? "10+" : data.docs.length
    for (var value of data.docs) {
        console.log(value.data())
    }

}

async function getAllStatsProducts() {
    const ProductsRef = collection(db, "Products")
    const data = await getDocs(ProductsRef)
    console.log(data.docs)
    product.innerText = data.docs.length > 10 ? "10+" : data.docs.length


}


async function getAllRecentOrder() {
    const q = query(
        collection(db, "Orders"),
        orderBy("createdAt", "desc"),
        limit(3)
    );
    let recentOrder = document.getElementById("recentOrder")

    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        console.log(doc.id, " => ", doc.data());
        recentOrder.innerHTML += `
        <tr>
           <th>${doc.data().orderId}</th>
           <th>${doc.data().userId}</th>
                    <th>${doc.data().totalPrice}</th>
                    <th>${doc.data().orderStatus}</th>
        </tr>
        `
    });

}

getAllStats()
getAllStatsCategory()
getAllStatsProducts()
getAllRecentOrder()


async function downloadExcel() {
    const data = [ ];
    const q = query(
        collection(db, "Orders"),
      
       
    );

    const querySnapshot = await getDocs(q);
    for (const doc of querySnapshot.docs) {
        data.push({
            ...doc.data()
        });
    }

    console.log(data);

    // Create a worksheet and a new workbook
    const worksheet = window.XLSX.utils.json_to_sheet(data);
    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(workbook, worksheet, "Employees");

    // Trigger the download
    window.XLSX.writeFile(workbook, "employees.xlsx");
}


window.downloadExcel = downloadExcel;
