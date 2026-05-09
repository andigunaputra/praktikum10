//let tasks = ["Belajar javaScript", "Belajar ES6"];
//cara imutable
//let newTasks = [...tasks, "Belajar react"];

//console.log("original:", tasks);
//console.log("immutable:", newTasks);


let state = {
    count: 0,
};

function increment() {
    state = {
        ...state,
        count: state.count + 1,
    };
    console.log(state);
}

increment();
increment();
increment();