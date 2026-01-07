//bind method-combines only objects
const mInfo = {
    mDetails:function(){
        return this.hero+" "+this.villain;
    }
};
const pushpa = {
    hero:"Allu Arjun",
    villain:"fahad fassil"
};
let res =mInfo.mDetails.bind(pushpa);
console.log(res());
