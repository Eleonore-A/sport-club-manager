/* eslint-disable @typescript-eslint/restrict-template-expressions */
/* eslint-disable @typescript-eslint/no-unsafe-enum-comparison */
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import { HttpArgumentsHost } from '@nestjs/common/interfaces';
import { Prisma } from '../../../prisma/src/generated/prisma/client';
import { PrismaErrorEnum } from '../enum/prisma.error';

const GENERIC_MESSAGES: Record<number, string> = {
  [HttpStatus.CONFLICT]: 'Conflict',
  [HttpStatus.BAD_REQUEST]: 'Bad request',
  [HttpStatus.NOT_FOUND]: 'Not found',
};
@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(PrismaExceptionFilter.name);

  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const context: HttpArgumentsHost = host.switchToHttp();
    const response = context.getResponse<Response>();
    let status: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string = 'Internal server Error';
    let errorCode: string = 'error 500';

    switch (exception.code) {
      case PrismaErrorEnum.UniqueConstraintFailed: {
        status = HttpStatus.CONFLICT;
        message = `Conflict unicity key : ${(exception.meta?.driverAdapterError as any).cause.constraint.index} for table: ${exception.meta?.modelName}`;
        errorCode = 'unique constraint is violated';
        break;
      }

      case PrismaErrorEnum.ForeignKeyConstraintFailed: {
        status = HttpStatus.BAD_REQUEST;
        message = `Bad payload with table : ${exception.meta?.modelName} for col: ${(exception.meta?.driverAdapterError as any).cause.constraint.fields}`;
        errorCode = 'foreign key constraint is violated';
        break;
      }

      case PrismaErrorEnum.RecordDoesNotExist: {
        status = HttpStatus.NOT_FOUND;
        message = `record not found for table ${exception.meta?.modelName}`;
        errorCode = 'record does not exist in the database';
        break;
      }

      default:
        this.logger.error(exception.code);
        this.logger.error(exception.meta);
        break;
    }

    const isProd = process.env.PROD === 'true';

    response.status(status).json(
      isProd
        ? {
            statusCode: status,
            message: GENERIC_MESSAGES[status] ?? 'Internal server error',
          }
        : { statusCode: status, errorCode, message },
    );
  }
}
