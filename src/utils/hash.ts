import bcrypt from 'bcryptjs';
import config from '../config/env/setup';

const saltRounds = 10;

export const hashData = (data: string) => {
    const salt = bcrypt.genSaltSync(saltRounds);
    const hashed = bcrypt.hashSync(data, salt);
    if (hashed && salt) {
        return { hashed, salt };
    }
    return false;
};