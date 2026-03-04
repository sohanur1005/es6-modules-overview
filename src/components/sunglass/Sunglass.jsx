import React from 'react';
import './Sunglass.css'
import Watch from '../watch/watch';
import { add,multiply,divideFirstNumberBySecond as divide } from '../../Utils/Calculator';

const sunglass = () => {
    const first=10;
    const second=5;
    const sum=add(first,second);
    const multi=multiply(first,second);
    const vaag=divide(first,second)
    return (
        <div>
            <Watch></Watch>
        </div>
    );
};

export default sunglass;