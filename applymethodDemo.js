//applymethod
const stuInfo = {
    sdetails :function(qualification,mobileno){
        return this.sid+" "+this.sname+" "+qualification+" "+mobileno;
    }

};
const student = {
    sid:101,
    sname:"keerthi"
};
console.log(stuInfo.sdetails.apply(student,["Inter",7995981234]));//pass arguments in array for apply method