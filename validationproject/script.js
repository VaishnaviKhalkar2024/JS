function validation(){

    document.getElementById('errorfname').innerHTML="";
    document.getElementById('errorlname').innerHTML="";
     document.getElementById('erroremail').innerHTML="";
      document.getElementById('errorpass').innerHTML="";
       document.getElementById('errorgen').innerHTML="";
        document.getElementById('errorskill').innerHTML="";
        document.getElementById('errorcity').innerHTML="";

    var fname=document.getElementById('fname').value;
    var lname=document.getElementById('lname').value;
    var email=document.getElementById('email').value;
    var pass=document.getElementById('pass').value;
    var gender=document.querySelector('input[name="gender"]:checked');
    var skill=document.querySelectorAll('input[name="skill"]:checked');
    var city=document.getElementById('city').value;
    
    if(fname==""){
        document.getElementById('errorfname').innerHTML=('fname is required');
        return false;

    }
    if(lname==""){
        document.getElementById('errorlname').innerHTML=('lname is required');
        return false;

    }
    if(email==""){
        document.getElementById('erroremail').innerHTML=('email is required');
        return false;

    }
    
if(pass==""){
        document.getElementById('errorpass').innerHTML=('pass is required');
        return false;

    }
    if(!gender){
        document.getElementById('errorgen').innerHTML=('select your gender');
        return false;

    }
    if(skill.length==0){
        document.getElementById('errorskill').innerHTML=('select the skills');
        return false;

    }
    if(city==""){
        document.getElementById('errorcity').innerHTML=('select the city');
        return false;

    }
    return true;
    
}
