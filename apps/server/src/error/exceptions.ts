import {
  ARGUMENT_INVALID,
  ARGUMENT_NOT_PROVIDED,
  ARGUMENT_OUT_OF_RANGE,
  CONFLICT,
  EXPIRED,
  FORBIDDEN,
  INTERNAL_SERVER_ERROR,
  INVALID_STATE,
  NOT_FOUND,
  PARSE_ERROR,
  UNAUTHORIZED,
  UNSAVED_ENTITY,
  VALIDATION_FAIL,
} from '.';
import { ExceptionBase } from './exception.base';

/**
 * Used to indicate that an incorrect argument was provided to a method/function/class constructor
 *
 * @class ArgumentInvalidException
 * @extends {ExceptionBase}
 */
export class ArgumentInvalidAppException extends ExceptionBase {
  readonly code = ARGUMENT_INVALID;
}

/**
 * Used to indicate that an argument was not provided (is empty object/array, null of undefined).
 *
 * @class ArgumentNotProvidedException
 * @extends {ExceptionBase}
 */
export class ArgumentNotProvidedAppException extends ExceptionBase {
  readonly code = ARGUMENT_NOT_PROVIDED;
  public require: string[];
  constructor(message: string, requiredArg?: string[] | string){
    super(message, undefined);
    if(requiredArg)
      this.require = Array.isArray(requiredArg) ? requiredArg : [requiredArg];
  }

  requireString(){
    if(!this.require) return this.message;
    return this.require.join(", ")
  }
}

/**
 * Used to indicate that an argument is out of allowed range
 * (for example: incorrect string/array length, number not in allowed min/max range etc)
 *
 * @class ArgumentOutOfRangeException
 * @extends {ExceptionBase}
 */
export class ArgumentOutOfRangeAppException extends ExceptionBase {
  readonly code = ARGUMENT_OUT_OF_RANGE;
}

/**
 * Used to indicate conflicting entities (usually in the database)
 *
 * @class ConflictException
 * @extends {ExceptionBase}
 */
export class ConflictAppException extends ExceptionBase {
  readonly code = CONFLICT;
}

/**
 * Used to indicate that entity is not found
 *
 * @class NotFoundException
 * @extends {ExceptionBase}
 */
export class NotFoundAppException extends ExceptionBase {
  static readonly message = 'Not found';

  constructor(message = NotFoundAppException.message, cause?: Error, metadata?: Record<any, any>) {
    super(message, cause, metadata);
  }

  readonly code = NOT_FOUND;
}

/**
 * Used to indicate an internal server error that does not fall under all other errors
 *
 * @class InternalServerErrorException
 * @extends {ExceptionBase}
 */
export class InternalServerErrorAppException extends ExceptionBase {
  static readonly message = 'Internal server error';

  constructor(message = InternalServerErrorAppException.message) {
    super(message);
  }

  readonly code = INTERNAL_SERVER_ERROR;
}

export class ParseAppException extends ExceptionBase{
  code = PARSE_ERROR;
  static readonly message = 'Failed to parse';


  /**
   * 
   * @param message message string
   * @param cause Why this error should be thrown? does it caused by another error or just by logical checking? provide the cause it here
   */
  constructor(message: string, cause?: Error, parsedValue?: any)
  /**
   * 
   * @param message prove the type of initial value to targeted value, [initial value, targeted value]
   * @param cause  Why this error should be thrown? does it caused by another error or just by logical checking? provide the cause it here
   */
  constructor(message: [value: string, target: string], cause?: Error, parsedValue?: any)
  constructor(message: string | [value: string, target: string], cause?: Error, parsedValue?: any){


    let tempMessage = "";
    if(Array.isArray(message)){
      tempMessage = "Failed to parse from [ " + message[0] + " ] to [ " + message[1] + "]";
    }else{
      tempMessage = message;
    }
    
    super(tempMessage, cause, {parsedValue});
  }

  
}

export class ExpiredAppException extends ExceptionBase{
  static readonly message = "Expire";

  constructor(message = ExpiredAppException .message, cause?: Error){
    super(message, cause);
  }

  readonly code = EXPIRED
}


export class ForbiddenAppException extends ExceptionBase{
  readonly code = FORBIDDEN;
  static readonly message = "Forbidden to access this resource";

  constructor(message = ForbiddenAppException.message, cause?: Error, metadata?: Record<any, any>){
    super(message, cause, metadata);
  }
  
}

export class UnAuthorizedAppException extends ExceptionBase{
  readonly code = UNAUTHORIZED;
  static readonly message = "Unauthorize to access this resource";

  constructor(message = UnAuthorizedAppException.message, cause?: Error, metadata?: Record<any, any>){
    super(message, cause, metadata);
  }

}



/**
 * when the entity have not been saved in database before performing certain 
 * operation. like get the data or relation of related entity.
 */
export class UnsavedEntityAppException extends ExceptionBase {
  static readonly message = "Entity have not saved before processing";
  readonly code = UNSAVED_ENTITY;
  
  constructor(message = UnsavedEntityAppException.message, cause?: Error){
    super(message, cause)
  }
}

/**
 * when some of the domain properties have invalid value that
 * next operation can't be accesed.
 */
export class InvalidStateAppException extends ExceptionBase {
  static readonly message = "Invalid state";
  readonly code = INVALID_STATE;
  
  constructor(message = InvalidStateAppException.message, cause?: Error){
    super(message, cause)
  }
}