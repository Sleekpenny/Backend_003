const createValidationSchema = {
  username: {
    isLength: {
      options: {
        min: 5,
        max: 32,
      },
      errorMessage: "User name must be between 5 and 35 characters max",
    },
    notEmpty: { errorMessage: "User name must not be empty" },
    isString: true,
  },
  displayname: {
    notEmpty: true 
  },
  password: {
    isLength: {
        options:{
            min: 3,
            max:10
        },
        errorMessage: "Password must be between 3 - 10 characters"
    },
    isString: true,
    notEmpty: {errorMessage:"Password must no be empty"}
  }
};

const queryFilterValidation = {
    key: {
        isString:true,
        isLength: {
            options: {
                min:3,
                max:10
            }
        }
        
    }
}
export {createValidationSchema, queryFilterValidation };
