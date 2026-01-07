//callbackhell-when many functions were written inside a function
const student_details = () => {
    console.log("student-info");
    setTimeout(
        () => {
            let rollno = [1,2,3,4];
            console.log(rollno);
            setTimeout(
                (rollno) => {
                    const data = {
                        sname:"keerthi",
                        qualification:"BTECH"

                    }
                    console.log(`name is ${data.sname} 
                        qualification is ${data.qualification}
                        rollno ${rollno}`)
                },2000,rollno[1]
            );
        },2000
    );
}
student_details();