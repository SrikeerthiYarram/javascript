const bubbleGame =new Promise(
    (resolve,reject) => {
        let number = Math.floor(Math.random() * 10) + 1;//system generated input
        if(number>=5){
            resolve("High score");
        }
        else{
            reject("Low score");
        }
    }
) ;
//call promises
bubbleGame.then(
    (result) => {
        console.log(result);
    }
).catch(
    (result) => {
        console.log(result);
    }
);

 