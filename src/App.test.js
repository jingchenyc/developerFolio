import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

it("renders the main sections without a phone number", () => {
  const root = document.createElement("div");
  window.matchMedia = () => ({matches: true});
  ReactDOM.render(<App />, root);
  expect(root.querySelector("h1")).not.toBeNull();
  expect(root.querySelector("#experience")).not.toBeNull();
  expect(root.querySelector('a[href^="tel:"]')).toBeNull();
  ReactDOM.unmountComponentAtNode(root);
});
