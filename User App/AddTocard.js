

let data = JSON.parse(localStorage.getItem("products")) || []
let addToCard = document.getElementById("addToCard")
let totalPrice = 0 ;
let pay = document.getElementById("pay")

function showAllItem() {
    addToCard.innerHTML+=`
     <tr>
            <td>S.no</td>
            <td>pic</td>
            <td>Name</td>
            <td>Cat</td>
            <td>price</td>
            <td>Quantity</td>
        </tr>
    `
    totalPrice=0
    if(data.length==0){
      pay.style.display="none"  

    }
    // alert("jahsjfhj")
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

function payAmount(){
    const stripeLink = `https://buy.stripe.com/test_dRmfZhcfR6SvfqQeOuao800`
    const cents = Math.round(totalPrice * 100);
    window.location.href=`${stripeLink}?prefilled_amount=${cents}&prefilled_email=test@yopamil.com`
    localStorage.setItem("TotalPrice",totalPrice)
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
window.payAmount= payAmount
showAllItem()


