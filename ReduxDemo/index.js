const redux = require("redux");
const ORDER_CAKE = "ORDER_CAKE";
const thunkMiddleware = require("redux-thunk").default;
const applyMiddleware = redux.applyMiddleware;
const axios = require("axios");

const createStore = redux.createStore;
const combineReducers = redux.combineReducers;

// function orderCake() {
//   return {
//     type: ORDER_CAKE,
//     quantity: 1,
//   };
// }

// const initialState = {
//   numOfcake: 10,
// };

// const cakeReducer = (state = initialState, action) => {
//   switch (action.type) {
//     case "ORDER_CAKE":
//       return { ...state, numOfcake: state.numOfcake - 1 };
//     default:
//       return state;
//   }
// };

// const iceCreamReducer = (state = initialState, action) => {
//   switch (action.type) {
//     case "ORDER_CAKE":
//       return { ...state, numOfcake: state.numOfcake - 1 };
//     default:
//       return state;
//   }
// };

// const rootReducer = redux.combineReducers({
//   cake: cakeReducer,
//   iceCream: iceCreamReducer,
// });
// const store = createStore(rootReducer, applyMiddleware);
// console.log("initial state", store.getState());

// const unsubscribe = store.subscribe(() => {
//   console.log("Updated state", store.getState());
// });

// store.dispatch(orderCake());
// store.dispatch(orderCake());
// store.dispatch(orderCake());
// unsubscribe();

const initialState = {
  loading: true,
  user: [],
  error: "",
};

const FETCH_USER_REQUESTED = "FETCH_USER_REQUESTED";
const FETCH_USER_SUCCESS = "FETCH_USER_SUCCESS";
const FETCH_USER_ERROR = "FETCH_USER_ERROR";

const fetchUserRequest = () => {
  return {
    type: FETCH_USER_REQUESTED,
  };
};
const fetchUserSuccess = () => {
  return {
    type: FETCH_USER_SUCCESS,
  };
};
const fetchUsererror = () => {
  return {
    type: FETCH_USER_ERROR,
  };
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_USER_REQUESTED":
      return {
        ...state,
        loading: true,
      };
    case "FETCH_USER_SUCCESS":
      return {
        ...state,
        loading: false,
        user: action.payload,
        error: "",
      };
    case "FETCH_USER_ERROR":
      return {
        ...state,
        loading: false,
        user: [],
        error: action.payload,
      };
  }
};

const fetchUsers = (state = initialState, action) => {
  return function (dispatch) {
    dispatch(fetchUserRequest);
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        const users = response.data.map((user) => {
          return user.id;
        });
        dispatch(fetchUserSuccess(users));
      })
      .catch((error) => dispatch(fetchUsererror(error.message)));
  };
};

const rootReducer = combineReducers({
  userReducer: fetchUsers,
});
const store = createStore(rootReducer, applyMiddleware(thunkMiddleware));
store.subscribe((state) => {
  console.log(store.getState());
});
store.dispatch(fetchUsers());
