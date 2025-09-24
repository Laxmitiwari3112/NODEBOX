function Profile({ data, setData, errors }) {
  // data handling via Parent
  const { name, age, email } = data;

  //   Handle data Change
  const handleDataChange = (e, item) => {
    setData((prevState) => ({
      ...prevState,
      [item]: e.target.value,
      // email: e.target.value,
    }));
  };
  return (
    <div>
      <div>
        <label htmlFor="">Name : </label>
        <input
          type="text"
          className=""
          placeholder="Enter your name"
          value={name}
          onChange={(e) => handleDataChange(e, "name")}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>
      <div>
        <label htmlFor="">Age : </label>
        <input
          type="number"
          className=""
          placeholder="Enter your age"
          value={age}
          onChange={(e) => handleDataChange(e, "age")}
        />
        {errors.age && <span className="error">{errors.age}</span>}
      </div>
      <div>
        <label htmlFor="">Email : </label>
        <input
          type="email"
          className=""
          placeholder="Enter your email"
          value={email}
          onChange={(e) => handleDataChange(e, "email")}
          required
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
    </div>
  );
}

export default Profile;
