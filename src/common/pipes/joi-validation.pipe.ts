import {
    Injectable,
    BadRequestException,
    PipeTransform,
} from '@nestjs/common';
import * as Joi from 'joi';

@Injectable()
export class JoiValidationPipe implements PipeTransform {
    constructor(private readonly schema: Joi.ObjectSchema) { }

    transform(value: unknown) {
        const { error } = this.schema.validate(value, { abortEarly: false });
        if (error) {
            const details = error.details.map((d) => ({
                message: d.message,
                path: d.path.join('.'),
            }));

            throw new BadRequestException(
                {
                    message: 'Validation failed',
                    errors: details,
                },
            );
        }
        return value;
    }
}
