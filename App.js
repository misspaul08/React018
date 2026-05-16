// const heading=React.createElement(
//     "h1",
//     {id:"heading",xyz:"nothing"},
//     "hello from react");
// const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

const parent=React.createElement(
    "div",{id:"parent"},[React.createElement(
        "div",{id:"child1"},[React.createElement(
            "h1",{},"hlw react"
        ),React.createElement(
            "h2",{},"hlw react2"
        )]
    ),React.createElement(
        "div",{id:"child1"},[React.createElement(
            "h1",{},"hlw react"
        ),React.createElement(
            "h2",{},"hlw react2"
        )]
    )]
);

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);