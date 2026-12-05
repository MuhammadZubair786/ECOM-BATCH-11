

let data = JSON.parse(localStorage.getItem("products")) || []
let addToCard = document.getElementById("addToCard")
let totalPrice = 0 ;

function showAllItem() {
    for (var i in data) {
        if (data[i]["productPrice"].includes("$") == false) {
            data[i]["productPrice"] = "$" + data[i]["productPrice"]
        }
        let price = data[i]["productPrice"].replace("$","")
        console.log(price)

      totalPrice += price*Number(data[i]["quantity"])  
      console.log(totalPrice)

        addToCard.innerHTML += `
        <tr>
         <td>${Number(i) + 1}</td>
            <td>
            <img src='${data[i]["productImageUrl"]}'/></td>
            <td>${data[i]["productName"]}</td>
             <td>${data[i]["productCategoryKey"]}</td>
              <td>${data[i]["productPrice"]}</td> 
              <td>
              <button onclick="updateQuantity(${i})">+</button>
              ${data[i]["quantity"]}
              <button onclick="decQuantity(${i})">-</button>
              
              </td>
        </tr>
        `
    }

    addToCard.innerHTML += `
    <tr>
    <td colspan="3">Total</td>
    <td colspan="3">${totalPrice}</td>

    </tr>
    `

}


const updateQuantity = (index) => {
    console.log(data[index])
    data[index]["quantity"] += 1
    localStorage.setItem("products", JSON.stringify(data))
    addToCard.innerHTML = ""
    showAllItem()

}

const decQuantity = (index) => {
    console.log(data[index])
    if (data[index]["quantity"] > 1 ) {
        data[index]["quantity"] -= 1
        localStorage.setItem("products", JSON.stringify(data))
        addToCard.innerHTML = ""
        showAllItem()
    }


}

window.updateQuantity = updateQuantity
window.decQuantity = decQuantity
showAllItem()


