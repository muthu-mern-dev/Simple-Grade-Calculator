        let n=prompt("Enter your student name");
        let x= parseInt(prompt("Enter Mark for Sunject1"));
        let y= parseInt(prompt("Enter Mark for Sunject2"));
        let z= parseInt(prompt("Enter Mark for Sunject3"));
        let a= parseInt(prompt("Enter Mark for Sunject4"));
        let b= parseInt(prompt("Enter Mark for Sunject5"));
        let total=x+y+z+a+b;
        let average=(x+y+z+a+b)/5;
        let result="";
        if(average>=90)
        {
             result="A+";
            
        }
        else if(average>=80 && average<=89)
        {
            result="A";
           
        }
        else if(average>=70 && average<=79)
        {
            result="B";
           
        }
        else if(average>=60 && average<=69)
        {
            result="C";
            
        }
        else if(average>=60 && average<=69)
        {
            result="D";
            
        }
        else{
            result="F"
        }
            document.write("<h1 style='color:#660066; text-align:center; margin:auto'> Student Record </h1> ")
            document.write("<div style='text-align:center; background-color:lightcoral; font-size:20px; margin:auto; width:50%; height:300px; padding:12px; line-height:1.5em; border:3px solid orange; border-radius:5px; font-family:Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin-top:10px;'>")
            document.write("Student Name: " + n + "<br>");
            document.write("Mark of Subject1"+ x + "<br>");
            document.write("Mark of Subject1"+ y + "<br>");
            document.write("Mark of Subject1"+ z + "<br>");
            document.write("Mark of Subject1"+ a + "<br>");
            document.write("Mark of Subject1"+ b + "<br>");
            document.write("Total Mark: " + total + "<br>");
            document.write("Average: " + average + "<br>");
            document.write("Grade: " + result + "<br>");
            document.write("</div>");
            alert(" Name: "+ n + "," + " Total Mark: " + total + "," + " Average: "+ average + " , " + "Grade:"  + result);
    