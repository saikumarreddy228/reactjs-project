import React, { createContext, useReducer } from "react";

const FlightContext = createContext();

const initialState = {
  flights: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_FLIGHTS":
      return { ...state, flights: action.payload };
    default:
      return state;
  }
}

export function FlightProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <FlightContext.Provider value={{ state, dispatch }}>
      {children}
    </FlightContext.Provider>
  );
}

export default FlightContext;
