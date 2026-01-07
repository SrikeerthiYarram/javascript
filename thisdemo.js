//this keyword
const empInfo = {
    fname:"Sri keerthi",
    lname:"yarram"
    fullname: function() {
        return this.fname+" "+this.lname;

    },
};
console.log(empInfo.fullname);