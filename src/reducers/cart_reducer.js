import {
  ADD_TO_CART,
  CLEAR_CART,
  COUNT_CART_TOTALS,
  REMOVE_CART_ITEM,
  TOGGLE_CART_ITEM_AMOUNT,
} from "../actions";

const cart_reducer = (state, action) => {
  if (action.type === ADD_TO_CART) {
    const {
      id,
      color,
      amount,
      product: { name, images, price, stock },
    } = action.payload;

    const item = state.cart.find((i) => i.id === id + color);

    if (item) {
      const newCart = state.cart.map((cartItem) => {
        if (cartItem.id === id + color) {
          let newAmount = cartItem.amount + amount;
          if (newAmount > cartItem.max) newAmount = cartItem.max;
          return { ...cartItem, amount: newAmount };
        }
        return cartItem;
      });

      return { ...state, cart: newCart };
    }

    const newItem = {
      id: id + color,
      name,
      amount,
      color,
      image: images[0].url,
      price,
      max: stock,
    };

    return { ...state, cart: [...state.cart, newItem] };
  }

  if (action.type === REMOVE_CART_ITEM)
    return {
      ...state,
      cart: state.cart.filter((item) => item.id !== action.payload),
    };

  if (action.type === CLEAR_CART)
    return {
      ...state,
      cart: [],
    };

  if (action.type === TOGGLE_CART_ITEM_AMOUNT) {
    const { id, value } = action.payload;
    let newCart = state.cart.map((item) => {
      if (item.id === id) {
        let newAmount;
        if (value === "inc") {
          newAmount = item.amount + 1;
          if (newAmount > item.max) newAmount = item.max;
        }

        if (value === "dec") {
          newAmount = item.amount - 1;
          if (newAmount < 1) newAmount = 1;
        }

        return { ...item, amount: newAmount };
      }

      return item;
    });
    return { ...state, cart: newCart };
  }

  if (action.type === COUNT_CART_TOTALS) {
    const { totalItems, totalAmount } = state.cart.reduce(
      (total, item) => {
        const { amount, price } = item;
        total.totalItems += amount;
        total.totalAmount += amount * price;
        return total;
      },
      {
        totalItems: 0,
        totalAmount: 0,
      }
    );

    return { ...state, totalItems, totalAmount };
  }

  throw new Error(`No Matching "${action.type}" - action type`);
};

export default cart_reducer;
