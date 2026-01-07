const pinfo = {
    
    pDetails:function(rating,price){
        return this.pid+" "+this.pname+" "+rating+" "+price;

    }
};
const product = {
    pid:1001,
    pname:"samsung"
};
console.log(pinfo.pDetails.call(product,4,100000));
