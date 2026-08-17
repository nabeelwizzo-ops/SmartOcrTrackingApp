import React from 'react'

function InputField(props) {

  return (

    <div className="input-box">

      <label>

        {props.label}

      </label>

      <input
        type={props.type}
        placeholder={props.placeholder}
      />

    </div>

  );

}

export default InputField;
