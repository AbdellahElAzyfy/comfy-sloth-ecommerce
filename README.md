# 🛍️ Comfy Sloth E-commerce

A React e-commerce application developed as part of **John Smilga's React course**. This project features a full-fledged shopping experience with user authentication, a detailed product catalog, and a complete checkout process.

---

## 🚀 **Features**

- **Product Display**: The application displays a wide range of products with details like images, descriptions, and prices.
- **Filtering and Sorting**: Users can filter products by category, color, and price, as well as sort them by different criteria.
- **Shopping Cart**: A functional shopping cart allows users to add, remove, and update product quantities.
- **User Authentication**: The application includes user registration and login functionality.
- **Checkout Process**: A multi-step checkout process is implemented, including payment processing using the Stripe API.
- **Responsive Design**: The application is fully responsive, ensuring a great user experience on both desktop and mobile devices.

---

## 🛠️ Installation and Setup

To get a local copy of the project up and running, follow these simple steps.

1.  **Clone the repository**:

    ```bash
    git clone https://github.com/AbdellahElAzyfy/comfy-sloth-ecommerce.git
    ```

2.  **Navigate to the project directory**:

    ```bash
    cd comfy-sloth-ecommerce
    ```

3.  **Install dependencies**:

    ```bash
    npm install
    ```

4.  **Set up environment variables**:
    Create a `.env` file in the root of the project and add your Auth0 and Stripe credentials.

    ```
    REACT_APP_AUTH_DOMAIN=your_auth0_domain
    REACT_APP_AUTH_CLIENT_ID=your_auth0_client_id
    REACT_APP_STRIPE_SECRET_KEY=your_stripe_secret_key
    REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
    ```

5.  **Run the application**:
    ```bash
    npm start
    ```
    The application will be accessible at `http://localhost:3000` in your web browser.

---

## 🛠️ **Technologies Used**

- **React**: A JavaScript library for building user interfaces.
- **JavaScript (ES6+)**: The core programming language used.
- **Styled-Components**: A library for writing CSS-in-JS, allowing for component-based styling.
- **React Router Dom**: A library for handling client-side routing and navigation.
- **Redux**: A predictable state container for managing the global state of the application (or a similar state management solution like Context API).
- **Axios**: A promise-based HTTP client for making API requests to fetch product data.
- **Stripe**: A payment processing platform used to handle secure payments.

---

## 📖 **Learning Outcomes**

This project was a fantastic learning experience, covering key React concepts such as:

- **Component-based architecture**: Building a user interface from a collection of smaller, reusable components.
- **Props**: Passing data from parent components to child components.
- **State management**: Using hooks like `useState` and `useReducer` to manage component-specific and global data.
- **Conditional rendering**: Displaying different UI elements based on specific conditions.
- **List rendering**: Displaying a list of items dynamically.
- **Data Fetching**: Handling asynchronous data from an API using `axios`.
- **Routing**: Managing client-side navigation with `react-router-dom`.
- **Styling in React**: Applying CSS to components using `styled-components`.
- **Global State Management**: Utilizing `Redux` or `Context API` to manage complex application state.
