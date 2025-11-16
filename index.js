fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {
        data.forEach(item => {
            let card = document.createElement('div');
            card.setAttribute("class", "card");

            let itemtitle = document.createElement('div');
            itemtitle.setAttribute("class", "itemtitle");
            itemtitle.innerText = item.title;

            let itemimage = document.createElement('img');
            itemimage.setAttribute("src", item.image);
            itemimage.setAttribute("alt", item.title);
            itemimage.setAttribute("width", "250px");
            itemimage.setAttribute("height", "200px");

            let itemprice = document.createElement('div');
            itemprice.setAttribute("class", "itemprice");
            itemprice.innerText = "Price: $" + item.price;

            let itembtn = document.createElement('button');
            itembtn.setAttribute("type", "button");
            itembtn.setAttribute("class", "itembtn");
            itembtn.innerText = "Add to Cart";

            card.append(itemtitle, itemimage, itemprice, itembtn);
            document.getElementById('products').appendChild(card);
        });
    })
    .catch(err => {
        console.log("Error in fetch data", err);
    });
