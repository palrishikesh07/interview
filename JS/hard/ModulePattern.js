const userModule = (function(){
    // Private variable
    let username = "Rishi";

    // Private function
    function getMessage(){
        return "Welcome "+username
    }

     // Public methods
     return {
        showUser:function(){
            console.log(getMessage())
        },
        changeUser:function(name){
            username = name;
        }
     }

})();

// Access public methods
userModule.showUser()
userModule.changeUser("Raj")
userModule.showUser()
