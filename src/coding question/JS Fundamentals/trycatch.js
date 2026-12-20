const a = async () => {
  try {
    await Promise.reject("Something went wrong");
  } catch (err) {
    console.log(`we are facing ${err} issue`);
  }
};

a();

const apiCall = async () => {
  try {
    //error url
    const response = await fetch("http://dummyjon.com/users");
    // const response = await fetch("http://dummyjson.com/users");
    const users = await response.json();
  } catch (err) {
    console.log(`Gettting error in ${err}`);
  }
};

apiCall();
