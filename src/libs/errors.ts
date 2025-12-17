export enum HttpCode {
  OK = 200,
  CREATED = 201,
  NOT_MODIFIED = 304,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500,
}

export enum Message {
  // General Messages
  SOMETHING_WENT_WRONG = "Something went wrong!",
  NO_DATA_FOUND = "No data is found!",
  CREATE_FAILED = "Create operation failed!",
  UPDATE_FAILED = "Update operation failed!",
  DELETE_FAILED = "Delete operation failed!",

  // Authentication & Authorization
  NOT_AUTHENTICATED = "You are not authenticated, Please login first!",
  WRONG_PASSWORD = "Wrong password!",
  TOKEN_CREATION_FAILED = "Token creation failed!",
  INVALID_TOKEN = "Invalid or expired token!",

  // Member/User Related
  NO_MEMBER_NICK = "Nickname is not found!",
  MEMBER_NOT_FOUND = "Member not found!",
  USER_BLOCKED = "You are blocked!",
  USER_ALREADY_EXISTS = "User with this nickname or phone already exists!",
  PHONE_ALREADY_EXISTS = "Phone number already exists!",
  NICK_ALREADY_EXISTS = "Nickname already exists!",
  INVALID_CREDENTIALS = "Invalid credentials!",

  // Product Related
  PRODUCT_NOT_FOUND = "Product not found!",
  PRODUCT_ALREADY_EXISTS = "Product with this name already exists in this category!",
  INSUFFICIENT_STOCK = "Insufficient stock available!",
  PRODUCT_OUT_OF_STOCK = "Product is out of stock!",
  INVALID_PRODUCT_DATA = "Invalid product data!",

  // Order Related
  ORDER_NOT_FOUND = "Order not found!",
  ORDER_CREATE_FAILED = "Order creation failed!",
  ORDER_UPDATE_FAILED = "Order update failed!",
  CANNOT_CANCEL_SHIPPED_ORDER = "Cannot cancel shipped or delivered order!",
  CANNOT_CANCEL_ORDER = "Cannot cancel this order!",
  INVALID_ORDER_STATUS = "Invalid order status!",
  ORDER_ALREADY_CANCELLED = "Order is already cancelled!",
  ORDER_ALREADY_DELIVERED = "Order is already delivered!",
  EMPTY_CART = "Cart is empty!",

  // Order Items Related
  ORDER_ITEM_NOT_FOUND = "Order item not found!",
  INVALID_QUANTITY = "Invalid quantity!",

  // Feedback Related
  FEEDBACK_NOT_FOUND = "Feedback not found!",
  FEEDBACK_ALREADY_EXISTS = "You have already provided feedback for this product!",
  FEEDBACK_CREATE_FAILED = "Feedback creation failed!",
  FEEDBACK_DELETE_FAILED = "Feedback deletion failed!",

  // Message Related
  MESSAGE_NOT_FOUND = "Message not found!",
  MESSAGE_SEND_FAILED = "Message sending failed!",
  MESSAGE_DELETE_FAILED = "Message deletion failed!",
  CANNOT_MESSAGE_YOURSELF = "You cannot send message to yourself!",
  REPLY_TEXT_REQUIRED = "Reply text is required!",
  MESSAGE_STATUS_REQUIRED = "Message status is required!",
  INVALID_MESSAGE_STATUS = "Invalid message status!",

  // View Related
  VIEW_NOT_FOUND = "View not found!",
  VIEW_CREATE_FAILED = "View creation failed!",

  // File Upload Related
  NO_PHOTO = "Please insert at least one photo!",
  INVALID_FILE_TYPE = "Invalid file type!",
  FILE_TOO_LARGE = "File size is too large!",
  UPLOAD_FAILED = "File upload failed!",

  // Permission Related
  ACCESS_DENIED = "Access denied!",
  ADMIN_ONLY = "Only admins can access this!",
  NOT_AUTHORIZED = "You are not authorized to perform this action!",

  // Validation Related
  REQUIRED_FIELD = "Required field is missing!",
  INVALID_INPUT = "Invalid input data!",
  INVALID_EMAIL = "Invalid email format!",
  INVALID_PHONE = "Invalid phone number!",
  PASSWORD_TOO_SHORT = "Password must be at least 6 characters!",
  INVALID_PRICE = "Invalid price!",
  INVALID_DATE = "Invalid date format!",

  // Payment Related
  PAYMENT_FAILED = "Payment processing failed!",
  INSUFFICIENT_FUNDS = "Insufficient funds!",
  INVALID_PAYMENT_METHOD = "Invalid payment method!",

  // Points Related
  INSUFFICIENT_POINTS = "Insufficient points!",
  POINTS_UPDATE_FAILED = "Points update failed!",
  NOTE_CANNOT_BE_EMPTY = "Note can not be empty",
}

class Errors extends Error {
  public code: HttpCode;
  public message: Message;

  static standard = {
    code: HttpCode.INTERNAL_SERVER_ERROR,
    message: Message.SOMETHING_WENT_WRONG,
  };

  constructor(statusCode: HttpCode, statusMessage: Message) {
    super();
    this.code = statusCode;
    this.message = statusMessage;
  }
}

export default Errors;
