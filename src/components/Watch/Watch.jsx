import React from 'react';

const Watch = ({watch}) => {
    const {id,name,price}=watch;
66

    return (
        <div>
            <h2>ID: {id}</h2>
            <h3>Watch: {name} </h3>
            <p>Price: {price}</p>
        </div>
    );
};

export default Watch;