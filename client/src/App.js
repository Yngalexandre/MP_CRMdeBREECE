import React, { useEffect, useState } from 'react';
import Routes from './components/Routes';
import { UidContext } from './components/AppContext';
import axios from 'axios';

const App = () => {
  const [uid, setUid] = useState(null);

  useEffect(() => {
    const fetchToken = async () => {
      await axios({
        method: "get",
        url: `${process.env.REACT_APP_API_URL}api/user/jwtid`,
        withCredentials: true
      })
      .then((res) => {
        console.log("Flux Auth - ID reçu :", res.data);
        if (res.data && res.data !== 'No token') {
          setUid(res.data);
        }
      })
      .catch((err) => console.log("Flux Auth - Session non trouvée"));
    };
    fetchToken();
  }, [uid]);

  return (
    <UidContext.Provider value={uid}>
      <Routes />
    </UidContext.Provider>
  )
};

export default App; 
