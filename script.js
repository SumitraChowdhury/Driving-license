let age=prompt("What is your age?")
let exam=prompt("Do you pass the driving test?")
let drive=prompt("Do you know how to drive?")
let SSC=prompt("Do you pass the SSC exam?")
let dope=prompt("Do you pass the dope test?")
let nid=prompt("Do you have the NID card?")
if(age>=18)
{
    if(exam=="yes")
    {
        if(drive=="yes")
        {
            if(SSC=="yes")
            {
                if(dope=="yes")
                {
                    if(nid=="yes")
                    {
                        console.log("You can take the driving license");
                    }
                    else
                    {
                        console.log("You can not take the driving license");
                    }
                }
                else
                {
                    console.log("You have to pass the dope test");
                }
            }
            else
            {
                console.log("You have to pass the SSC exam");
            }
        }
        else
        {
            console.log("You have to know how to drive");
        }
    }
    else
    {
        console.log("You have to pass the driving test exam");
    }
}
else
{
    console.log("You can not take the driving license");   
}
