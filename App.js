import React from 'react';
import './App.css';

const products = [
    { id: 1, name: 'Wireless Headphones', price: '$99.99', image: 'https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=Headphones' },
    { id: 2, name: 'Smart Watch', price: '$199.99', image: 'https://via.placeholder.com/300x300/7ED321/FFFFFF?text=Watch' },
    { id: 3, name: 'Bluetooth Speaker', price: '$79.99', image: 'https://via.placeholder.com/300x300/F5A623/FFFFFF?text=Speaker' },
    { id: 4, name: 'Gaming Mouse', price: '$49.99', image: 'https://via.placeholder.com/300x300/50E3C2/FFFFFF?text=Mouse' },
    { id: 5, name: 'Laptop Stand', price: '$29.99', image: 'https://via.placeholder.com/300x300/9013FE/FFFFFF?text=Stand' },
    { id: 6, name: 'USB-C Hub', price: '$39.99', image: 'https://via.placeholder.com/300x300/A55EAA/FFFFFF?text=Hub' },
];

function App() {
    return ( <
        div className = "App" >
        <
        header >
        <
        nav className = "navbar" >
        <
        div className = "nav-brand" > Shopify < /div> <
        ul className = "nav-menu" >
        <
        li > < a href = "#home" > Home < /a></li >
        <
        li > < a href = "#products" > Products < /a></li >
        <
        li > < a href = "#about" > About < /a></li >
        <
        li > < a href = "#contact" > Contact < /a></li >
        <
        /ul> <
        div className = "nav-actions" >
        <
        button className = "cart-btn" > 🛒0 < /button> < /
        div > <
        /nav>

        <
        div className = "hero" >
        <
        div className = "hero-content" >
        <
        h1 > Discover Amazing Deals < /h1> <
        p > Up to 50 % off on electronics and gadgets.Shop now and save big! < /p> <
        button className = "cta-btn" > Shop Now < /button> < /
        div > <
        /div> < /
        header >

        <
        main >
        <
        section className = "featured" >
        <
        h2 > Featured Products < /h2> <
        div className = "products-grid" > {
            products.map(product => ( <
                div key = { product.id }
                className = "product-card" >
                <
                img src = { product.image }
                alt = { product.name }
                /> <
                h3 > { product.name } < /h3> <
                p className = "price" > { product.price } < /p> <
                button className = "add-to-cart" > Add to Cart < /button> < /
                div >
            ))
        } <
        /div> < /
        section > <
        /main>

        <
        footer >
        <
        p > & copy; 2026 Shopify.All rights reserved. < /p> < /
        footer > <
        /div>
    );
}

export default App;