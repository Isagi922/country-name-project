const products = [
    { id: 1, title: "Iphone 17 Pro Max: Orange", price: 1199.99, image: "https://main-cdn.sbermegamarket.ru/big2/hlr-system/-93/231/535/091/005/6/100074688731b1.png" },
    { id: 2, title: "Iphone 13 Pro Max: White", price: 349.99, image: "https://avatars.mds.yandex.net/i?id=353e0efa6fa96817c62297ef28439466_l-3765590-images-thumbs&n=13" },
    { id: 3, title: "Iphone 17 Pro: White", price: 999.9, image: "https://avatars.mds.yandex.net/get-mpic/15265369/2a00000199f2943575a17420bd8a75e95cc1/orig" },
    { id: 4, title: "Iphone 17 Pro Max: White", price: 1199.99, image: "https://avatars.mds.yandex.net/get-mpic/15265369/2a00000199f2943575a17420bd8a75e95cc1/orig" },
    { id: 5, title: "Iphone 12: Green", price: 249.99, image: "https://avatars.mds.yandex.net/get-mpic/14836541/2a000001997c27e9cf00f1100a5b9a8bf5b1/orig" },
    { id: 6, title: "Iphone 15 Pro Max: White", price: 1599.99, image: "https://avatars.mds.yandex.net/get-mpic/12491287/2a0000019248a1e540402ed38165a646524e/orig" },
    { id: 7, title: "Iphone 11: Blue", price: 149.49, image: "https://avatars.mds.yandex.net/get-mpic/16441222/2a0000019ad9a68bdc3d0854c3c49db946e8/orig" },
    { id: 8, title: "Iphone 13 Pro Max: Blue", price: 1099.99, image: "https://avatars.mds.yandex.net/get-mpic/15142316/2a00000197fdd4776c583206743f7c99ee04/orig" },
    { id: 9, title: "Iphone 12 Pro: Purple", price: 299.99, image: "https://ir.ozone.ru/s3/multimedia-7/6381443551.jpg" },
    { id: 10, title: "Iphone 14 Pro Max: White", price: 1099.99, image: "https://avatars.mds.yandex.net/get-mpic/1909520/2a00000191df73c274af4751bb7ed77034d4/orig" }
];

let totalPrice = 0;

function renderProducts() {
    const productList = document.getElementById('product-list');
    productList.innerHTML = ""; // очищаем список

    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.classList.add('product');

        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>Цена: $${product.price}</p>
            <button class="btn">Купить</button>
        `;

        const button = productDiv.querySelector('button');
        button.addEventListener('click', () => addToCart(product.price));

        productList.appendChild(productDiv);
    });
}

function addToCart(price) {
    totalPrice += price;
    document.getElementById('total-price').textContent = totalPrice.toFixed(2);
}

renderProducts();
