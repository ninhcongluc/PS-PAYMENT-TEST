import { BadRequestException } from '@nestjs/common';
import { ERROR_MESSAGES } from '../constants/error-message.constant';
import { ErrorCode } from '../constants/ error-code';

export class HttpBadRequestException extends BadRequestException {
  constructor(errorCode: ErrorCode) {
    super({
      errorCode,
      message: ERROR_MESSAGES[errorCode],
    });
  }
}
