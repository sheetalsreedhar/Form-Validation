/**
* Path: Tasks/Form validation/js/register.js
* Filename: main.js
* Description: Form validation
* CreateAt: 31-05-2021
*/
//jquery regex validation
jQuery.validator.addMethod("noSpace", function(value, element) { 
    return value == '' || value.trim().length != 0;  
}, "No space please and don't leave it empty");
jQuery.validator.addMethod("customEmail", function(value, element) { 
  return this.optional( element ) || /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/.test( value ); 
}, "Please enter valid email address!");
jQuery.validator.addMethod("customPhone", function(value, element) { 
  return this.optional( element ) ||  /^\d{10}$/.test( value ); 
}, "Please enter valid Phone number upto 10!");
jQuery.validator.addMethod("customPsw", function(value, element) { 
  return this.optional( element ) ||   /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/.test( value ); 
}, "Password must contain an uppercase,a special character and a number!");
$.validator.addMethod( "alphanumeric", function( value, element ) {
return this.optional( element ) || /^\w+$/i.test( value );
}, "Letters, numbers, and underscores only please" );
var $registrationForm = $('#registration');
if($registrationForm.length){
  $registrationForm.validate({
      rules:{
          username: {
              required: true,
              alphanumeric: true
          },
          email: {
              required: true,
              customEmail: true
          },
          password: {
              required: true,
			  customPsw:true
          },
          confirmpsw: {
              required: true,
			  
              equalTo: '#password'
          },
          phoneno: {
              required: true,
			  customPhone:true
          },
          gender: {
              required: true
          },
          roles: {
              required: true
          },
          address: {
              required: true
          }
      },
      messages:{
          username: {
              required: 'Please enter username!'
          },
          email: {
              required: 'Please enter email!',
              email: 'Please enter valid email!'
          },
          password: {
              required: 'Please enter password!',
			  password:'Password must contain an uppercase,a special character and a number!'
          },
          confirmpsw: {
              required: 'Please enter confirm password!',
			  
              equalTo: 'Password Mismatch!'
          },
          phoneno: {
              required: 'Please enter phoneno!',
			  phoneno:'Please enter valid phoneno upto 10!'
          },
          roles: {
              required: 'Please select roles!'
          },
          address: {
              required: 'Please enter address!'
          }
      },
      errorPlacement: function(error, element) 
      {
        if (element.is(":radio")) 
        {
            error.appendTo(element.parents('.gender'));
        }
        else 
        { 
            error.insertAfter( element );
        }
        
       }
  });
  function handleFormSubmit(event) {
  event.preventDefault();
  
  const data = new FormData(event.target);
  
  const formJSON = Object.fromEntries(data.entries());
  
  const results = document.querySelector('.results pre');
  results.innerText = JSON.stringify(formJSON, null, 2);
}

const form = document.querySelector('.registration-form');
form.addEventListener('submit', handleFormSubmit);
}