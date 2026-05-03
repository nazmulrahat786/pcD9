import React, { useState } from 'react';

const UseInput = (defaultValue) => {
    const [fild ,setFild] = useState(defaultValue)
    const handleChange = e =>{
        setFild(e.target.value)
    }
    return [fild,handleChange]
}


export default UseInput;