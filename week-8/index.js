// function random(){
//     console.log("Hello")
// }

setTimeout(() => {
    console.log("1");
    setTimeout(() => {
        console.log("2");
       setTimeout(() => {
        console.log("3");
        setTimeout(() => {
            console.log("4");
            setTimeout(() => {
                console.log("5");
            }, 1000);
        }, 1000);
       }, 1000);
    }, 1000);
}, 1000);

const delievryOrder = new Promise((resolve, reject) => {
  let deliver = false;
  if(deliver) resolve("Your order is delivered");
  reject("Your order is not delivered"); 
});

delievryOrder.then((message) => {
  console.log(message);
}).catch((error) => {
  console.log(error);
});

const fs = require('fs');

// fs.writeFile('data.txt','Hello World', (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("File created");
//   }
// });

fs.readFile('data.txt','utf-8', (err, data) => {
    if (err) {
      console.log(err.message);
    } else {
      console.log("File read");
      console.log(data);
    }
  });

  fs.promises.readFile('data1.txt','utf-8').then((data) => {
    console.log("File read");
    console.log(data);
  }).catch((err) => {
    console.log(err.message);
  });

fetch('https://jsonplaceholder.typicode.com/todos/1')
 .then(response => response.json())
 .then(data => console.log(data))
 .catch(err => console.log(err.message));
 
 function wakeUp(){
    return Promise.resolve("Wake up");
  }
  function brushTeeth(){
    return Promise.resolve("Brush teeth");
  }
  function eatBreakfast(){
    return Promise.resolve("Eat breakfast");
  }
  function goToWork(){
    return Promise.resolve("Go to work");
  }
  function goToSleep(){
    return Promise.resolve("Go to sleep");
  }
  
  wakeUp()
.then((msg) => {
  console.log(msg);
  return brushTeeth();
})
.then((msg) => {
  console.log(msg);
  return eatBreakfast();
})
.then((msg) => {
  console.log(msg);
  return goToWork();
})
.then((msg) => {
  console.log(msg);
  return goToSleep();
})
.then((msg) => {
  console.log(msg);
})
.catch(err => console.log(err.message));
