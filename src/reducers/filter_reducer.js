import {
  LOAD_PRODUCTS,
  SET_LISTVIEW,
  SET_GRIDVIEW,
  UPDATE_SORT,
  SORT_PRODUCTS,
  UPDATE_FILTERS,
  FILTER_PRODUCTS,
  CLEAR_FILTERS,
} from "../actions";

const filter_reducer = (state, action) => {
  if (action.type === LOAD_PRODUCTS) {
    const maxPrice = Math.max(...action.payload.map((p) => p.price));

    return {
      ...state,
      filteredProducts: [...action.payload],
      allProducts: [...action.payload],
      filters: { ...state.filters, maxPrice, price: maxPrice },
    };
  }

  if (action.type === SET_GRIDVIEW)
    return {
      ...state,
      gridView: true,
    };

  if (action.type === SET_LISTVIEW)
    return {
      ...state,
      gridView: false,
    };

  if (action.type === UPDATE_SORT)
    return {
      ...state,
      sort: action.payload,
    };

  if (action.type === SORT_PRODUCTS) {
    const { sort, filteredProducts } = state;

    let sorted = [...filteredProducts];

    if (sort === "price-lowest")
      sorted = sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-highest")
      sorted = sorted.sort((a, b) => b.price - a.price);
    if (sort === "name-a")
      sorted = sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "name-z")
      sorted = sorted.sort((a, b) => b.name.localeCompare(a.name));
    return { ...state, filteredProducts: sorted };
  }

  if (action.type === UPDATE_FILTERS) {
    const { name, value } = action.payload;
    return {
      ...state,
      filters: {
        ...state.filters,
        [name]: value,
      },
    };
  }

  if (action.type === FILTER_PRODUCTS) {
    const { allProducts } = state;
    const { text, category, company, color, price, shipping, maxPrice } =
      state.filters;
    let products = [...allProducts];

    if (text)
      products = products.filter((product) =>
        product.name.toLowerCase().startsWith(text)
      );

    if (category !== "all")
      products = products.filter((product) => product.category === category);

    if (company !== "all")
      products = products.filter((product) => product.company === company);

    if (color !== "all")
      products = products.filter((product) => product.colors.includes(color));

    if (price < maxPrice)
      products = products.filter((product) => product.price <= price);

    if (shipping) products = products.filter((product) => product.shipping);

    return {
      ...state,
      filteredProducts: products,
    };
  }

  if (action.type === CLEAR_FILTERS)
    return {
      ...state,
      filters: {
        ...state.filters,
        text: "",
        category: "all",
        company: "all",
        color: "all",
        price: state.filters.maxPrice,
        shipping: false,
      },
    };

  throw new Error(`No Matching "${action.type}" - action type`);
};

export default filter_reducer;
