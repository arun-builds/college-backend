// const promise = new Promise((resolve, reject) => {
//     let delievry = false;
//     if (delievry) {
//         resolve("promise resolved");
//     } else {
//         reject("promise rejected");
//     }
// });


// promise.then((message) => {
//     console.log(message);
// }).catch((error) => {
//     console.log(error);
// });

// function wakeup() {
//     return new Promise.resolve("wakeup");
// }

// function takeShower() {
//     return new Promise.resolve("take shower");
// }

// function eatBreakfast() {
//     return new Promise.resolve("eat breakfast");
// }

// function goToWork() {
//     return new Promise.resolve("go to work");
// }

// wakeup().then((message) => {
//     console.log(message);
//     return takeShower();
// }).then((message) => {
//     console.log(message);
//     return eatBreakfast();
// }).then((message) => {
//     console.log(message);
//     return goToWork();
// }).then((message) => {
//     console.log(message);
//     console.log("I'm ready to go to work");
// }).catch((error) => {
//     console.log(error);
//     console.log("I'm not ready to go to work");
// });

