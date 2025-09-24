import Interests from "./Interests";

function Setting({ data, setData }) {
  const { theme } = data;

  const handleDataChange = (e, name) => {
    setData((prevStata) => ({
      ...prevStata,
      theme: e.target.name,
    }));
  };
  return (
    <div>
      <div>
        <label htmlFor="">
          <input
            type="radio"
            name="dark"
            id=""
            checked={theme === "dark"}
            onChange={handleDataChange}
          />
          Dark
        </label>
      </div>
      <div>
        <label htmlFor="">
          <input
            type="radio"
            name="light"
            id=""
            checked={theme === "light"}
            onChange={handleDataChange}
          />
          Light
        </label>
      </div>
    </div>
  );
}
export default Setting;
