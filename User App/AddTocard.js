

let data = JSON.parse(localStorage.getItem("products")) || []
let addToCard = document.getElementById("addToCard")

function showAllItem() {
    for (var i in data) {

        addToCard.innerHTML += `
        <tr>
         <td>${Number(i)+1}</td>
            <td>
            <img src='${data[i]["productImageUrl"]}'/></td>
            <td>${data[i]["productName"]}</td>
             <td>${data[i]["productCategoryKey"]}</td>
              <td>${data[i]["productPrice"]}</td> 
              <td>
              <button>+</button>
              ${data[i]["quantity"]}
              <button>-</button>
              
              </td>
        </tr>
        `
    }
}
showAllItem()


