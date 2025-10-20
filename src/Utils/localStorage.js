const getCartList = () => {
    const storedCartList = localStorage.getItem('cart-list');
    if (storedCartList) {
        return JSON.parse(storedCartList);
    }
    return [];
};

const saveCartListLS = CartList => {
    const cartSTringified = JSON.stringify(CartList);
    localStorage.setItem('cart-list', cartSTringified);
};

const addToCartLs = id => {
    const cartList = getCartList();

    if(!cartList.includes(id)){
        cartList.push(id);
        saveCartListLS(cartList);
    }  
};

const removeFromCartLs = id => {
    const cartList = getCartList();
    const remaining = cartList.filter(idx => idx !== id);
    saveCartListLS(remaining);
};

const getWishList = () => {
    const storedWishList = localStorage.getItem('wish-list');
    if (storedWishList) {
        return JSON.parse(storedWishList);
    }
    return [];
};

const saveWishListToLs = wishList => {
    const WishListStringified = JSON.stringify(wishList);
    localStorage.setItem('wish-list', WishListStringified);
};

const addToWishlistLs = id => {
    const wishList = getWishList();
    if(!wishList.includes(id)){
        wishList.push(id);
        saveWishListToLs(wishList);
    }
};

const removeFromWishlistLs = id => {
    const wishList = getWishList();
    const remaining = wishList.filter(idx => idx !== id);
    saveWishListToLs(remaining);
};

export { addToCartLs, getCartList, removeFromCartLs, addToWishlistLs, getWishList, removeFromWishlistLs };