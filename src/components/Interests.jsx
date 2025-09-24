import { useState } from "react";

function Interests({ data, setData, errors }) {
  const { interests } = data;

  const handleDataChange = (e, name) => {
    setData((prevState) => ({
      ...prevState,
      interests: e.target.checked
        ? [...prevState.interests, e.target.name]
        : prevState.interests.filter((item) => item !== e.target.name),
    }));
  };
  console.log(interests);
  return (
    <div>
      <div>
        <label htmlFor="">
          <input
            type="checkbox"
            name="coding"
            id=""
            checked={interests.includes("coding")}
            onChange={handleDataChange}
          />
          Coding
        </label>
        {errors.interests && <span className="error">{errors.interests}</span>}
      </div>
      <div>
        <label htmlFor="">
          <input
            type="checkbox"
            name="music"
            id=""
            checked={interests.includes("music")}
            onChange={handleDataChange}
          />
         Music
        </label>
      </div>
      <div>
        <label htmlFor="">
          <input
            type="checkbox"
            name="skteching"
            id=""
            checked={interests.includes("sketching")}
            onChange={handleDataChange}
          />
          Sketching
        </label>
      </div>
      <div>
        <label htmlFor="">
          <input
            type="checkbox"
            name="dancing"
            id=""
            // checked={interests.includes("dance")}
            onChange={handleDataChange}
          />
          Dancing
        </label>
      </div>
    </div>
  );
}
export default Interests;
