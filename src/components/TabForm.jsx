import { useState } from "react";
import Profile from "./Profile";
import Interests from "./Interests";
import Setting from "./Setting";

function TabForm() {
  // Create States
  const [activeTab, setActiveTab] = useState(0);
  // Make data persistent accross tabs : parent handles data using state
  const [data, setData] = useState({
    name: "Akshay",
    age: 29,
    email: "akshay@gmail.com",
    interests: ["coding", "sketching", "music"],
    theme: "dark",
  });

  // Create Config : array of objects -> each represents only one tab
  // Onlick  : tabs open
  const tabs = [
    {
      name: "Profile",
      component: Profile,
      validate: () => {
        const err = {};
        if (!data.name || data.name.length < 2) {
          err.name = "Name is not valid";
        }
        if (!data.age || data.age < 18) {
          err.age = "Age is not valid";
        }
        if (!data.email || data.email.length < 2) {
          err.email = "Email is not valid";
        }
        setErrors(err);
        return err.name || err.age || err.email ? false : true;
      },
    },
    {
      name: "Interests",
      component: Interests,
      validate: () => {
        const err = {};
        if (data.interests < 1) {
          err.interests = " Select atleast one interest";
        }
        setErrors(err); //err obj
        return err.interests ? false : true;
      },
    },
    {
      name: "Setting",
      component: Setting,
      validate: () => {
        return true;
      }
    },
  ];

  const [errors, setErrors] = useState({
    // name: "Name is not valid",
  });
  const ActiveTabComponent = tabs[activeTab].component;

  const handlePrevClick = () => {
    if (tabs[activeTab].validate()) {
      setActiveTab((prev) => prev - 1);
    }
  };
  const handleNextClick = () => {
    if (tabs[activeTab].validate()) {
      setActiveTab((prev) => prev + 1);
    }
  };
  const handleSubmitClick = () => {
    // Make API Call
    console.log(data);
  };

  return (
    <div>
      <div className="heading-container">
        {tabs.map((tab, index) => (
          <div
            key={index}
            className="heading bg-purple-800 hover:bg-purple-900"
            onClick={() => tabs[activeTab].validate() && setActiveTab(index)}
          >
            {tab.name}
          </div>
        ))}
      </div>
      <div className="tab-body">
        <ActiveTabComponent data={data} setData={setData} errors={errors} />
      </div>
      <div className="btn-container">
        {activeTab > 0 && <button onClick={handlePrevClick}>Previous</button>}
        {activeTab === tabs.length - 1 && (
          <button onClick={handleSubmitClick}>Submit</button>
        )}
        {activeTab < tabs.length - 1 && (
          <button onClick={handleNextClick}>Next</button>
        )}
      </div>
    </div>
  );
}

export default TabForm;
