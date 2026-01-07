//multi line strings
// back tick (`)
let desc = `Vignans Lara Institute of Technology & Science, Guntur (VLITS), is a private, autonomous institute established in 2007.
 The institute is approved by the AICTE and is affiliated with JNTU Kakinada.`;
 console.log(desc);
 //string interpolation using $
 let firstName = "Sri Keerthi";
 let lastName = "Yarram";
 console.log(`${firstName}  ${lastName}`);
 //array destructing
 let pnames = ["Samsung", "Realme", "Vivo"];
 let [brand1,brand2,brand3] = pnames;
 console.log(brand1);
 console.log(brand2);
 console.log(brand3);
 //object destructing
 const movieInfo = {
    title:"Bahubali",
    Hero: "Prabhas",
    Director: "Rajamouli",
    Producer: "Shobu"
 }
 let {title, Hero, Director, Producer} = movieInfo;
 console.log(title);
 console.log(Hero);
 console.log(Director);
 console.log(Producer);
