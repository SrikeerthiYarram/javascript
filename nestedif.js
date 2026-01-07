let weight=50;
let height=5.2;
let age=21;

if(age>20 && age<60){
     if(weight>60 && weight<120){
         if(height>4.5 && height<7){
            console.log("Eligible for bunjee jumping")

        }
        else{
            console.log("not eligible");
        }
    }
    else{
        console.log("not eligible");
    }
}
else{
    console.log("Not eligible");
}