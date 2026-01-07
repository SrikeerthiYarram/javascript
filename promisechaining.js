//promises chaining
const ticketBooking = () => {
return new Promise(
    (resolve,reject) => {
        resolve("Book ticket,");
    }
);
}
const popCorn = (msg) => {
    return new Promise(
        (resolve,reject) => {
            resolve(msg+"Get Popcorn,");
        }
    );
}
const coke = (msg) => {
    return new Promise(
        (resolve,reject) => {
            resolve(msg+"Get Coke");
        }
    );
}
ticketBooking().then(
    (result) => {
        return popCorn(result); 
    }
).then(
    (result) => {
        return coke(result);
    }
).then(
    (result) => {
   console.log("Wanna go for a movie?"+result);
    }
).catch(
    (err) => {
        console.log(err);
    }
)