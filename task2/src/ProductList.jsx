import  Card from "./Card";

function ProductList() {
    const products = [
        {id:1, name:"Laptop", price: 1000 },
        {id: 2, name: "Phone", price: 600},
        {id:3, name: "Tablet", price: 400}
    ];

    return (
        <> 
        {products.map(product => (
            <Card key={product.id} title={product.name}>
                <p>Price: ${product.price}</p>
            </Card>
        ))}
        </>

    );
}
export default ProductList;