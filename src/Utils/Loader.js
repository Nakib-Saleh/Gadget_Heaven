export const loadProductById = async ({ params }) => {
    const response = await fetch(`/data.json`);

    if (!response.ok) {
        throw new Response("Page not found", { status: 404 });
    }

    const products = await response.json();
    const product = products.find(p => p.product_id === params.id);

    if (!product) {
        throw new Response("Product not found", { status: 404 });
    }

    return product;
};

export const loadProducts =async () =>{
    const response = await fetch(`/data.json`);
    if (!response.ok) {
        throw new Response("Page not found", { status: 404 });
    }
    else{
        return response.json();
    }
}